**Retired Dec 25 2026: the user wants single-image prompts, no grids. See CLAUDE.md.**

# Style template: 2x2 grid prompts (copied from the Religion & Geography prompt file)

Use one box per grid. Each box is self-contained: paste it, generate one 1:1 image with four scenes.

## Box layout (one per grid)

Scene numbers, quoted script lines and reading order, then a single prompt block:

    ## Grid NN (scenes a-b)
    1. Top-left: <script line>
    2. Top-right: <script line>
    3. Bottom-left: <script line>
    4. Bottom-right: <script line>

    ```text
    <base style block, identical in every grid>
    GRID: Four panels in a 2x2 layout, top-left, top-right, bottom-left, bottom-right. <one line per panel below>
    Top-left: <scene description, one sentence, ~30-50 words>
    Top-right: <scene description>
    Bottom-left: <scene description>
    Bottom-right: <scene description>
    No text, letters, numbers or labels anywhere in the image.
    ```

## Base style block (copy exactly)

Square 1:1 hand-drawn storybook stick-figure doodle illustration on warm beige parchment paper texture. Characters are simple black-outline stick figures with round cream-colored heads, small dot eyes, tiny minimal faces, thin line limbs, and a small tuft of hair strands on top. Each panel is a soft painterly muted earthy scene in olive green, dusty blue and sandy brown, with light pencil-sketch shading and gentle paper grain. Calm, respectful, thoughtful mood. No watermark.

## Scene description rules

- One sentence per scene, starting with the setting, then the stick figures and the key object.
- Name the place and mood ("Respectful solemn scene in a green riverside forest in India: ...").
- End the prompt with: no text, letters, numbers or labels anywhere.
- No quoted script lines inside any panel.

## Title rule

No title text and no other text in any panel (user, Dec 2026).

## Quality rules

- 30-50 words per scene, always with a finished background. Short lines gave bare paper and wrong objects.
- Name real places by how they look (Buckingham Palace: flat roof, columned balcony).
- Ask for scenes painted to the edges; say that tags, signs and pages are blank.
- Put the middle CTA between two full sentences, never inside one.

## Second approved base: muted creamy theme (user, Dec 25 2026; "52 Factorial" file)

Used for christmas_date and rich_indians. The verbatim base and the 2x2 wording are BASE and GRID in
prompts/build_dec25.py. Thin lines, plain cream background, calm outdoor scenes, no glow or strong colour,
about 6 words per scene line and 30-37 words per scene description.
