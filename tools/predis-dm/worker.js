// Instagram comment -> private reply automation for the Predis reel.
//
// When someone comments "PREDIS" (any case) on the target reel, Meta sends a
// webhook here and we send a private reply (DM) to that comment with the link.
//
// Secrets (set with `wrangler secret put`):
//   VERIFY_TOKEN     any random string; must match the one entered in the Meta app
//   IG_ACCESS_TOKEN  Instagram Login access token for the things__explained account
//
// Vars (wrangler.toml):
//   TARGET_MEDIA_ID  the reel the automation runs on
//   IG_API_VERSION   Graph API version, e.g. v26.0

const KEYWORD = "predis";
const MESSAGE =
  "Thanks for Commenting. Here's the link: https://predis.ai/?utm_source=influencer&utm_medium=social&utm_campaign=things__explained";

export default {
  // Meta's one-time webhook verification (GET with hub.* params).
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET") {
      const mode = url.searchParams.get("hub.mode");
      const token = url.searchParams.get("hub.verify_token");
      const challenge = url.searchParams.get("hub.challenge");
      if (mode === "subscribe" && token === env.VERIFY_TOKEN && challenge) {
        return new Response(challenge, { status: 200 });
      }
      return new Response("forbidden", { status: 403 });
    }

    if (request.method !== "POST") {
      return new Response("method not allowed", { status: 405 });
    }

    // Always answer 200 quickly so Meta does not keep retrying; do work in waitUntil.
    let body;
    try {
      body = await request.json();
    } catch {
      return new Response("bad json", { status: 400 });
    }

    const jobs = [];
    for (const entry of body.entry ?? []) {
      for (const change of entry.changes ?? []) {
        if (change.field !== "comments") continue;
        jobs.push(handleComment(change.value ?? {}, env));
      }
    }
    await Promise.allSettled(jobs);
    return new Response("ok", { status: 200 });
  },
};

async function handleComment(comment, env) {
  const mediaId = comment.media?.id;
  const commentId = comment.id;
  const text = (comment.text ?? "").toLowerCase();

  if (!commentId || mediaId !== env.TARGET_MEDIA_ID) return;
  if (!text.includes(KEYWORD)) return;

  const version = env.IG_API_VERSION || "v26.0";
  const res = await fetch(
    `https://graph.instagram.com/${version}/me/messages`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.IG_ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        recipient: { comment_id: commentId },
        message: { text: MESSAGE },
      }),
    }
  );

  if (!res.ok) {
    // Logged in the Worker's logs (wrangler tail). Meta returns a JSON error body.
    console.log("private reply failed", res.status, await res.text());
  }
}
