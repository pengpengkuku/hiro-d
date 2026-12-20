# HIRO D · Markdown reader

Choose the smallest layer that preserves the requested reading experience. All links in this guide resolve inside the skill. The specimens contain Chinese text so you can check punctuation, wrapping and mixed-script typography.

## An existing Markdown view

Open the [reading specimen](../gallery/reading.html). Keep the host parser, sanitization, link handling, code highlighting, math and component mappings. Apply [markdown.css](../packages/markdown/markdown.css) to the element containing the **rendered** headings, paragraphs, lists, blockquotes, code and tables.

```html
<article class="hd-markdown">
  <h1>White Porcelain</h1>
  <p>A line of light follows the rim.</p>
</article>
```

The default measure is 750 CSS px, with 1rem type and a 1.65 line-height. Keep the host responsible for outside gutters. Use `--hd-reading-width` for the text measure and `--hd-reading-offset` for fixed header clearance. Set `--hd-reading-scheme` to `light` or `dark` for an explicit theme. Remove the override for Auto. The theme uses CSS `light-dark()`. The sample's outline, theme switcher and download control live in the HTML. If the source article changes, regenerate or update the static specimen separately.

## A manuscript on tinted paper

Open the [manuscript](../lab/manuscript.html) or the [grayscale comparison](../lab/manuscript.html#gray). Load [reading-mask.css](../packages/markdown/reading-mask.css) after the base stylesheet. Wrap the article in a container with the class `hd-reader`. Apply the tint to the paper behind the glyphs. Keep image pixels, text opacity and control state independent.

The light paper defaults to #FBFAF6, with #000000 body text and #46474B captions. The specimen reproduces that paper with the warm swatch at 27%. Preserve the white option, type size, bold text, enhanced contrast, keyboard focus and reset. Compare the same line before and after changing paper. Use [the sample controls](../lab/manuscript.js) as a reference for state and restoration.

## A streaming page or a whole book

Open [the offline reader](../gallery/streamdown.html) or [start a replay](../gallery/streamdown.html?play). This independent layout uses 16 px body type, 1.45 paragraph line-height and a 750 px maximum measure. Avoid layering the static article rules over it.

- [BookMarkdown.jsx](../packages/streamdown/BookMarkdown.jsx) maps Markdown elements to React components. Pass the current text, stable page ID and whether the stream is active. Check heading IDs, duplicate titles, wrapped tables and incomplete syntax.
- [reader.jsx](../packages/streamdown/reader.jsx) owns chapter navigation, outline, search, theme, print, reading position and local replay. [reader.css](../packages/streamdown/reader.css) styles the whole page. Scope or isolate it when embedding. A chat message normally needs only article styles and the renderer.
- [build.mjs](../packages/streamdown/build.mjs) resolves local references and bundles the listed documents into [streamdown.js](../gallery/streamdown.js). It also produces [third-party notices](../packages/streamdown/THIRD-PARTY.txt). Keep the relative folder structure, fonts and [font license](../packages/streamdown/fonts/OPEN-SANS-LICENSE.txt).

The packaged HTML runs offline. Editing the JSX or changing chapters requires rebuilding with installed React, Streamdown and esbuild. From the skill root, supply the module directory and esbuild package directory as arguments. See the [tested versions and build instructions](../packages/streamdown/README.md). The bundle contains a local replay of trusted documents. A live host still owns input validation, permissions, streaming transport, attachments and cancellation.

## Acceptance checks

1. Open a deep heading. Change theme, resize the outline, collapse it on a narrow window and return. Keep the heading visible below the toolbar.
2. Press R to replay, P to pause or resume, F to change speed, and End to finish. Complete a partially visible article while scrolled. Preserve the reader's position and reconcile the final outline.
3. Search with / and follow a result. Change chapters during a replay. Previous text must stop arriving. Open an example from the new chapter and verify that it resolves inside this folder.
4. Test a long code block, a wide table, a Chinese heading and a keyboard-only return path. Confirm the surrounding page still fits and the focus indicator remains visible in each theme.
