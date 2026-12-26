# HIRO D · Markdown reader

Choose the smallest layer that preserves the requested reading experience. All links in this guide resolve inside the skill. The specimens contain Chinese text so you can check punctuation, wrapping and mixed-script typography.

## An existing Markdown view

Open the [reading specimen](../gallery/reading.html). Keep the host parser, sanitization, link handling, code highlighting, math and component mappings. Apply [markdown.css](../packages/markdown/markdown.css) to the element containing the **rendered** headings, paragraphs, lists, blockquotes, code and tables.

```html
<link rel="stylesheet" href="packages/markdown/markdown.css">
<link rel="stylesheet" href="packages/markdown/precision.css">
<article class="hd-markdown hd-precision">
  <h1>White Porcelain</h1>
  <p>A line of light follows the rim.</p>
</article>
```

The first example assumes paths relative to the skill root. For [conversation progress](../standards/20.md), apply the article layer to the answer only. The base stylesheet alone uses 750 CSS px, with 1rem type and a 1.65 line-height. Keep the host responsible for outside gutters. Use `--hd-reading-width` for the text measure and `--hd-reading-offset` for fixed header clearance. Set `--hd-reading-scheme` to `light` or `dark` for an explicit theme. Remove the override for Auto. The theme uses CSS `light-dark()`. The sample's outline, theme switcher and download control live in the HTML. If the source article changes, regenerate or update the static specimen separately.

## Precision typography

Both gallery readers start with [chapter 19](../standards/19.md) in immersive mode. Select **紧凑** for quick lookup or **沉浸** to return to sustained reading. Load [precision.css](../packages/markdown/precision.css) after the host reader CSS. Use one class on the existing article or on the direct parent of the Streamdown chapter. Keep the current renderer, heading anchors, navigation and sanitization.

```html
<article class="hd-markdown hd-precision">
  <p>展品<span class="hd-latin">Quiet Objects</span>编号<span class="hd-identifier">HD-019</span>，厚度<span class="hd-quantity">1.8 mm</span>。</p>
</article>
```

```jsx
<main className="hd-precision">
  <BookMarkdown pageId={page.id} text={text} streaming={playing} />
</main>
```

The class also works directly on `.chapter`. For an existing book, apply it to the existing main element. Preserve the component identity through streaming. The prose rules apply without inline markup. Supply the optional inline spans through trusted render components where the value’s meaning is known. Avoid rewriting raw Markdown, code, links or incomplete tokens. For plain text, a nonbreaking space between a short value and unit can suffice.

On the element with `hd-precision`, set `data-density="compact"` for 750 px / 16 px / 10 px (maximum measure / body / paragraph gap). Remove that attribute or use `data-density="immersive"` for 680 px / 17 px / 12 px. Values assume a 16 px base. Keep the class in both modes so mixed-script settings survive. Respect user scaling. Check host overrides of `--hd-reading-width` and `--hd-prose-size`. Removing the class opts out of both modes. When changing while reading, retain the visible paragraph and its offset. The host owns reading position, display-title alignment and webfont loading.

## A manuscript on tinted paper

Open the [manuscript](../lab/manuscript.html) or the [grayscale comparison](../lab/manuscript.html#gray). Load [reading-mask.css](../packages/markdown/reading-mask.css) after the base stylesheet. Wrap the article in a container with the class `hd-reader`. Apply the tint to the paper behind the glyphs. Keep image pixels, text opacity and control state independent.

The light paper defaults to #FBFAF6, with #000000 body text and #46474B captions. The specimen reproduces that paper with the warm swatch at 27%. Preserve the white option, type size, bold text, enhanced contrast, keyboard focus and reset. Compare the same line before and after changing paper. Use [the sample controls](../lab/manuscript.js) as a reference for state and restoration.

## A streaming page or a whole book

Open [the offline reader](../gallery/streamdown.html) or [start a replay](../gallery/streamdown.html?play). Both readers use [markdown.css](../packages/markdown/markdown.css) for article typography and [precision.css](../packages/markdown/precision.css) for the two densities and shared chapter rhythm. Load the book’s reader.css between them to apply navigation, theme colors and anchor clearance. Keep both article sheets when embedding BookMarkdown. Only the book needs the shell.

- [BookMarkdown.jsx](../packages/streamdown/BookMarkdown.jsx) maps Markdown elements to React components. Pass the current text, stable page ID and whether the stream is active. Check heading IDs, duplicate titles, wrapped tables and incomplete syntax.
- [reader.jsx](../packages/streamdown/reader.jsx) owns chapter navigation, outline, search, theme, print, reading position and local replay. [reader.css](../packages/streamdown/reader.css) styles the whole page. Scope or isolate it when embedding. A chat message normally needs only article styles and the renderer.
- [build.mjs](../packages/streamdown/build.mjs) resolves local references and bundles the listed documents into [streamdown.js](../gallery/streamdown.js). It also produces [third-party notices](../packages/streamdown/THIRD-PARTY.txt). Keep the relative folder structure, fonts and [font license](../packages/streamdown/fonts/OPEN-SANS-LICENSE.txt).

The packaged HTML runs offline. Editing the JSX or changing chapters requires rebuilding with installed React, Streamdown and esbuild. From the skill root, supply the module directory and esbuild package directory as arguments. See the [tested versions and build instructions](../packages/streamdown/README.md). The bundle contains a local replay of trusted documents. A live host still owns input validation, permissions, streaming transport, attachments and cancellation.

## Acceptance checks

1. Open a deep heading. Change theme, resize the outline, collapse it on a narrow window and return. Keep the heading visible below the toolbar.
2. Press R to replay, P to pause or resume, F to change speed, and End to finish. Complete a partially visible article while scrolled. Preserve the reader's position and reconcile the final outline.
3. Search with / and follow a result. Change chapters during a replay. Previous text must stop arriving. Open an example from the new chapter and verify that it resolves inside this folder.
4. Test a long code block, a wide table, a Chinese heading and a keyboard-only return path. Confirm the surrounding page still fits and the focus indicator remains visible in each theme.
