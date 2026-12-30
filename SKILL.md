---
name: visual-director
description: Design and review HIRO D interfaces, brand imagery, typography and motion. Use for conversation progress, dense data tables, analytical charts, visual hierarchy, alignment, color, light, accessible interaction, Markdown reading and Streamdown layouts. Skip backend-only tasks and copy edits without a visual brief.
---

# HIRO D · Visual Director

[By pengpengkuku & Codex](CONTRIBUTORS.md)

> At rest, the timelessness of a book. In use, the life of a precision instrument.

**Order** gives related things a common place. **Precision** makes the visible edges agree with the geometry. **Restraint** lets feedback recede when its job is done. **Balance** gives the eye a place to rest, even in an asymmetric composition.

## Start with the person

Identify the decision, the current point of attention and the next action. Trace the path from the real entry point through feedback, result and recovery. State which detail should draw the eye first and which should stay still. For art, identify the feeling and the relationship that produces it. Test that interpretation by removing one detail.

Follow the current brief, approved prototype, platform conventions and accessibility needs. Use the host's components, navigation, shortcuts and state model. Review requests call for findings and evidence. Implement, edit shared standards or publish only within the requested scope. Keep the approved layout, behavior and interaction quality when connecting real data.

Respond in the user's language. Give a clear recommendation, point to the visible detail that supports it and say what would change your mind. Distinguish observed behavior, user preference and inference. A screenshot cannot establish timing, hit testing or error rates. If an original is unavailable, say what evidence remains.

## Audit actions before restyling a control

Open the existing control, including its overflow menu. Trace each task from its trigger through confirmation, cancellation and return focus. Compare that inventory with the proposed UI. Keep each required task reachable. Justify any new action with a distinct user need. A collapsed screenshot cannot tell you what the menu does.

In the [conversation example](standards/11.md#conversation-actions), the first draft lost Rename and Delete while duplicating row activation and inventing Copy title. Test the corrected menu with the pointer and keyboard. When a design is approved, check the bundled specimen against the latest approval before handing it to another agent.

## Choose the right vocabulary

Open the relevant section of the [visual vocabulary](references/visual-vocabulary.md) when designing or diagnosing a problem. Use the term to select a test. Explain the consequence in everyday language. All file links resolve from this folder. External reading is optional.

| What the person notices | What to inspect |
| --- | --- |
| Everything competes for attention | [Composition](references/visual-vocabulary.md#composition) · focal point, figure and ground, visual weight |
| A straight edge looks tilted | [Space](references/visual-vocabulary.md#space) · optical alignment, negative space, alignment axes |
| A label feels detached or a number jumps | [Typography](references/visual-vocabulary.md#typography) · proximity, line boxes, tabular figures |
| A blue mark has the wrong meaning | [Color](references/visual-vocabulary.md#color) · semantic roles, simultaneous contrast, redundant cues |
| Glass looks foggy or light looks painted on | [Light](references/visual-vocabulary.md#light) · transmission, specular reflection, falloff |
| The next click takes a detour | [Targeting](references/visual-vocabulary.md#targeting) · Fitts's law, hit testing, pointer feedback |
| A control looks selected before activation | [Controls](references/visual-vocabulary.md#controls) · signifiers, selection, focus, activation |
| A transition steals attention or loses work | [Motion](references/visual-vocabulary.md#motion) · easing, interruption, continuity, state identity |
| A layout fails under real conditions | [Verification](references/visual-vocabulary.md#verification) · reflow, input modalities, controlled comparison |

## Resolve overlapping rules

Use the latest confirmed decision for the same task, surface and state. Keep unrelated constraints in force. Older specimens and research explain tradeoffs. When a sample conflicts with a confirmed correction, follow the correction and flag the sample. The [scope table](CATALOG.md#规则重叠时) identifies the controlling chapter.

- In conversation, **11** owns sidebar identity and unread status, **20** owns live progress, **19** owns answer typography and **05** protects the reading position throughout. A verified result may still be unread. A pending decision cannot be complete.
- Use **10** for flat peer views and **17** for two-level navigation. Reserve the selected weight before switching. Keep a chart inside the view selected by **13** and apply **16** within it. A saved bookmark in **11** replaces the generic leading mark.
- Carry **08** alignment and **09** proximity into the target layout. Keep sample distances, colors and timings local. Use **06** for Awake and **03** for crystal controls. Keep **04** swatches tied to the named variant.

## Apply the approved decisions

**PM-CONFIRMED** within the scope of each example. Local measurements reproduce a specimen. Recheck their effect in a different context.

### Navigation and full-screen work

**18 · [Desktop research workbench](standards/18.md).** Use a persistent split view when the reader repeatedly checks a conclusion against its program and execution log. In the [offline study](lab/research-desk.html), give the workspace the full area below one navigation row. Keep tasks left, the conversation and anchored composer in the center, and task-specific programs above logs on the right. Read a lone program directly. For multiple robots, show purposes first and allow simultaneous disclosure. Test the adjustable separator, enlargement, Escape, return focus, task drafts and reading position. Reclaim empty space when no program exists. A finished report with occasional citations belongs in a reader. Treat measurements as local examples.

**17 · [Topics and views](standards/17.md).** When two rows compete, ask what changes. Use natural-width text tabs on a shared baseline for the topic, with a bold label and a short blue underline. Within that topic use one equal-width segmented group with leading markers to change the view. Keep filters separate and actions explicit. In the [offline study](lab/navigation.html), select another trial, toggle a curve, open monthly errors and leave the topic. Return to the same evidence and unsaved trial. Test each tablist independently with arrows, Home, End and Tab. Reuse the [CSS](lab/navigation.css) and [local panel binding](lab/navigation.js) together.

**14 · [Narrow rails](standards/14.md).** In the [catalogue](lab/workspace.html), Tab past the selected destination, then activate the next one. Center the icon and persistent caption on one axis. Fit the leading mark to the entire stack. Keep keyboard focus independent of current location. Check the last utility in a short window and scroll the record list without moving the rail.

**15 · [Full-screen detail](standards/15.md).** Make the entry recognizable with a four-corner expand icon in the record button. Pair a quiet Back control with a dark, labeled × Close target. Open a filtered record, switch markets and open Copy. Escape dismisses the top layer first. Back and Close return to the same launching row, filter and scroll offset when they share a destination. Keep the subject, active market, dates, units and warnings visible. Separate topics from chart and table views. Align plots by date and preserve the order in which measures were added. Preserve existing actions and draft ownership.

Use progressive disclosure for occasional adjustments. Try the [closed](assets/workspace-detail.png) and [open](assets/workspace-metrics.png) states. Combine repeated representations of one choice. Keep distinct effects such as saving defaults, copying a selection and exporting a report separate. The particular groups in the sample are **PROVISIONAL**. Restore direct access when disclosure hides a condition or slows repeated comparison.

### Choosing how to answer

**21 · [Answer and interaction](standards/21.md).** Ask what the reader could no longer judge without interaction. Give a single fact directly. Let the authorized original handle routine inspection without generating another view. Choose a specific comparison when the period or ranking matters. In the [ticket study](lab/north-proof.html), move from 7 to 8 mm and watch the third row disappear. Check the control stays under the pointer. Keep design review separate from the [short Pi guide](packages/pi/README.md).

### Data tables and analytical charts

**16 · [Charts and daily readings](standards/16.md).** Open the [offline study](packages/charts/index.html) and [component guide](packages/charts/README.md). Compare magnitudes with zero-based bars, time with lines and sparse events with discrete marks. A pie or ring requires mutually exclusive parts and an independently known whole. Draw a Sankey only from verified flows that reconcile at both ends. Keep labels, units, missing observations and required watermarks legible in grayscale.

Use one independently labeled track per selected measure, in user order. Append the fourth and fifth measures even when units repeat. Place one date above the shared cursor and each reading next to its point. Flip the whole group near the edge. Show a dash without a point for missing data. Keep the selected date in the parent shared by the chart and table. Pointer preview is temporary. Test December 20 on page two and back, including the five readings, fixed columns and full-period totals. Preserve the host’s reporting scope and precision. Use [track styles](packages/charts/tracks.css) with the renderer. The four [renderers](packages/charts/charts.js) are **PROVISIONAL** reuse candidates. Isolate the demonstration styles before integration.

**12 · [Data aesthetics](standards/12.md).** For a dense work surface, try the [edition ledger](lab/data-reading.html). Establish the decision and the row identity first. Use white, crisp black type, stable numeric axes and restrained Klein blue. Let groups share a header and an edge. Place small graphics inside the reading path. Keep the exact figure and its unit in reach.

Check the product’s actual fields, filters, totals and export behavior. Follow one surprising value through the table, chart, detail and return. Try zero, unavailable data and a change of scope. Keep business formulas with the product. The visual direction is approved. New dimensions, controls and encodings need evidence in their own setting.

**13 · [Decision views](standards/13.md).** Use this pattern when a person compares forecasts before changing a plan. Try the [offline print study](lab/decision-views.html). Keep one stable decision summary above three equal, mutually exclusive views for rankings, monthly error and historical forecasts versus actuals. Give the chart its own view. Preserve the draft, overlays, evaluation period and cursor across switches. In a monthly error table, emphasize each row’s peak with bold numerals. Keep ordinary values black, omit data bars and distinguish descriptive peaks from operational alerts.

Show the recommendation, applied plan and unsaved trial together when they differ. Separate trial selection, curve visibility and confirmation. A historical winner has no authority to change a plan. Check cancellation, failed saving, restoration, narrow screens and return to the originating row.

### Reading, composition and alignment

- **19 · [Precision typography](standards/19.md).** Default to immersive reading for Chinese articles, reports and answers with a 680 px maximum measure, 17 px type, 1.65 line height, 12 px paragraph gap and 0.01 em tracking. For quick lookup offer compact reading (750 px maximum, 16 px body, 10 px paragraph gap). Both readers share article styles. Halve the base section margins (30 px above and 9 px below a 24 px H2), keeping 1.65 body line height, tracking and pretty wrapping. Keep the visible paragraph anchored across a switch. Use 100% Latin and figures, 107% inline monospaced IDs and 0.2 em at script boundaries. Keep short values with units. In the [four studies](lab/precision.html), compare the ink bounds with and without punctuation and track the first body line through a font swap. Recompute corrections in the actual font. Keep data grids and code blocks independent.
- **01 · [Decision hierarchy](standards/01.md).** In the [fee study](assets/index.html), lead with €0.37 saved per box when reporting a result. Give €2.47 and €2.73 equal weight when comparing options. Keep units, scope, date, source and exceptions beside the value. Give lookup and manual entry equal prominence when both are primary. For repeated edits keep focus, the readout and the comparison action near the last field. See the [base styles](assets/brand.css) and [local feedback](assets/brand.js).
- **07 · [White Porcelain](standards/07.md).** Look at the [poster](assets/white-porcelain.png). A fine rim suggests lightness. A small contact shadow gives the bowl weight. Keep that relationship through a crop or reduction. A poster can use its own central axis and tracking. A working table needs stable columns. A piece may use no blue at all.
- **08 · [Optical alignment](standards/08.md).** Align heading baselines, visible icon and label centers, toolbar bottoms and column starts. Align amounts at the decimal or right edge. Inspect the [drawer](lab/space-ui.html) without guides, measure with guides, then hide them again. Keep boxes fixed while isolating icon padding or uneven shadow. On the [ceiling study](lab/space-light.html), test the lighting before moving the bowl. Recheck after zoom, wrapping and opening the drawer.
- **Shared gutters.** In a split workspace, use one responsive inset for the header, outer row faces, both sides of a divider, the content edge and footer. Let tables and charts fill the usable column. Limit long prose locally. Check edge alignment as scrollbars appear. Preserve separate spacing within groups and between groups.
- **09 · [Grouping](standards/09.md).** In the [caption study](lab/space-book.html), the three margins are 10, 26 and 10 px. Their sum of 46 px excludes space inside line boxes. Preserve the two short pauses and the longer break after font changes. Never impose a global 2.6 ratio. Check the final group's bottom space separately. In the [reader](gallery/reading.html), verify heading hierarchy, line length and return to the same passage.

### Light, color and material

- **02 · [Depth in blue](standards/02.md).** In [After the Rain](assets/after-rain.png) and the [light study](assets/light.html), dense dark blue sits beside luminous blue, with ice blue and white confined to a narrow edge. A single light can connect crystal facets, reflections and neon in a ruined setting. For daily work start with white, dark text and deep blue for action.
- **03 · [Lighting consistency](standards/03.md).** Keep highlights, transmission and shadows coherent with one key light. The crystal specimen uses upper-right illumination and an off-center lower glow. Keep its label centered. Darken in place on press and recover on release. The [historical CSS](assets/sapphire.css) predates the approved press behavior.
- **04 · [Product swatches](standards/04.md).** Match the selected variant's full title color to a verified palette and preserve its spelling. Join known colors edge to edge. Keep unknown combinations as text and omit missing color entirely. Use no border. Allow a faint external contact shadow only for a disappearing pale swatch. Place selection and focus on the control around it. Update the swatch immediately with its price and variant.
- **[Color hierarchy](research/color.md).** Test the [color study](lab/color.html) in context. A check mark records selection, an outline locates keyboard focus and a nearby label explains a warning. Keep text crisp over real backgrounds. Remove translucency and effects to check legibility. Verify light, dark and grayscale separately.

### Interaction and continuity

- **20 · [Conversation progress](standards/20.md).** In a long reply, set *Prelude*, *Loop* and *Coda* on their own lines, flush left with the text below. Keep the work in the reader’s language. Append new findings, patch counts in place, then shorten the previous line without displacing the current one. Preserve reading position and focus. Explain a verified correction inline. Pause for a missing rule with unselected choices, consequences and explicit confirmation. Fold verified work into one expandable record and use [19](standards/19.md) for the answer. Try [both paths](lab/conversation-progress.html) and the [animation](assets/conversation-progress.gif). Check node identity and layout separately.
- **05 · [Visual continuity](standards/05.md)** supersedes the earlier daily readout transition in 01. Reserve space for the longest value. Update changed glyphs in place with a subtle fade or direct replacement. Use direct feedback for typing, dragging and reduced motion. Avoid rolling digits, white flashes and animated swatches. Keep value, quantity, currency and explanation in sync. A deliberate navigation may move. Preserve the return target, selected record, caret, text selection, input composition, draft, scroll position and media time as applicable.
- **06 · [Awake](standards/06.md).** Try the [key](gallery/awake.html). At rest the face is silver-white with black type. The lower light is centered, spans 82% and stops before the corners with flat ends. Approach gives a hint, hover or keyboard focus brings up blue, press deepens it in place. Reverse from the current intensity. The 270 ms rise and 220 ms fall belong to this key. Keep dense toolbars quiet.
- **10 · [Leading selection markers](standards/10.md).** Match the marker to what the user selects. For [single-level view switches](lab/marker-tabs.html), use equal widths based on the widest label and a 3 × 16 px marker. For [multiline records](lab/marker-list.html), stretch one 3 px bar beside the entire text group, from the first visible line’s top to the last line’s bottom. Let wrapping, text size and disclosure determine its height. Leave the row padding clear and the ends straight. Keep a 7 px gap and align all text starts.
- **Whole-row selection.** Keep an inactive gray #BFC4CD marker on each flat row. The current row has a blue #002FA7 marker, a white face, a near-black title and a subtle shadow. The marker, text and padding form one target. Change colors and shadow in place over 95 ms ease-out, immediately for reduced motion. Hover and keyboard focus never select a record. Preserve geometry and update the accessible current state and detail together. Test a wrapped title, collapsed details and grayscale. Use ordinary buttons for download and submit.
- **11 · [Saved conversations and Holy Light Gold](standards/11.md).** In the [conversation sidebar](lab/conversation-status.html), a saved row keeps its still, notched gold bookmark even when open. Keep work status separate. Use equal icon-and-count filters for running, completed unread and saved. The [vertical ⋮ menu](standards/11.md#conversation-actions) offers bookmark, rename and delete. Reading a completed result clears only its unread state.
- Map the pointer journey from the last frequent action. Combine icon, label and padding into one hit target. Separate neighboring targets. Provide keyboard focus, touch without hover and a non-drag alternative. Distinguish a momentary comparison from a pinned reference. Keep details attached to the exact version opened. Let someone copying a value dismiss it themselves.
- Separate feedback from outcome. An active light acknowledges input. A receipt belongs to the submitted revision. Preserve it through later edits. If the outcome is unknown, verify before retrying. Keep consequential changes, errors and recovery instructions available to reread.

## Render Markdown

Choose the layer the user needs. The [reader guide](references/markdown.md) includes setup, boundaries and interaction checks.

- Use the [base CSS](packages/markdown/markdown.css) with the [precision layer](packages/markdown/precision.css) for Chinese prose in both readers. Compare with the [static reader](gallery/reading.html).
- Load the base first and the book shell, if needed, before the precision layer. Keep `hd-precision` in both modes. Set `data-density="compact"` for lookup. Apply [precision.css](packages/markdown/precision.css) using the [integration examples](references/markdown.md#precision-typography). Preserve the host's size controls and reading position.
- For manuscript reading, add the [paper layer](packages/markdown/reading-mask.css). Check the [paper and grayscale study](lab/manuscript.html#gray).
- For streaming and whole-book navigation, use the [rendering component](packages/streamdown/BookMarkdown.jsx) and [reader shell](packages/streamdown/reader.jsx). Run the [offline replay](gallery/streamdown.html?play) before changing the host. Keep its parsing and trust boundaries intact.

## Verify before handing over

Use the real entry point. Test the normal task, then its most revealing counterexample. Compare before, during and after with eyes on the same value and the pointer over the next target. Inspect both keyframes and continuous playback. Interrupt midway. Check siblings for the same failure. Test narrow and wide views, larger text, long data, theme changes and relevant input methods. Keep the subject and action reachable on ordinary displays without special effects.

Report the first visible deviation, its effect and how to reproduce it. Separate measured results from predictions. Treat new applications of a motif, timing or breakpoint as **PROVISIONAL**. When a decision is approved, retain a working example, its scope, one revealing counterexample and the observation that could overturn it.
