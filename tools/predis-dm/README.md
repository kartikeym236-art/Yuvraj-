# Predis comment auto-DM (Cloudflare Worker)

Replies privately to anyone who comments "PREDIS" on the latest things__explained reel
(media ID `18171672262489787`) with the Predis link.

## Deploy

```bash
cd tools/predis-dm
npx wrangler login
npx wrangler secret put VERIFY_TOKEN        # any random string you choose
npx wrangler secret put IG_ACCESS_TOKEN     # Instagram Login token for things__explained
npx wrangler deploy
```

The deploy prints a URL like `https://predis-comment-dm.<you>.workers.dev`.

## Connect Meta

In the Meta app (Instagram product → Webhooks):

1. Callback URL: the Worker URL. Verify token: the same `VERIFY_TOKEN` value.
2. Subscribe the `comments` field for the things__explained account.
3. The app must be in Live mode with Advanced Access for the comments and
   messaging permissions, and business verification done.

## Notes

- Meta allows one private reply per comment, and only within about 7 days of the comment.
- Errors are written to the Worker logs: `npx wrangler tail`.
- Not tested against Meta from here: the first real comment is the test.
