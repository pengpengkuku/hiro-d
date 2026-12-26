# HIRO D · Visual vocabulary

Use a term when it changes what you would inspect, adjust or measure. The standard numbers refer to the ten HIRO D decisions in SKILL.md. The examples below are diagnostic prompts. The sources describe the concepts. The specific visual choices belong to HIRO D.

## Composition

Start with **07 · White Porcelain**. Look at a thumbnail, then the full image.

| Term | What to inspect or change |
| --- | --- |
| Visual hierarchy · focal point · emphasis | Identify the first thing to read and the next decision. If two plans are equally viable, give them the same weight. Reserve the largest figure for a result both plans actually share. |
| Visual salience · visual weight | A tiny saturated reflection may attract the first glance. A large dark area may pull the whole composition to one side. Mask each in turn to distinguish attention from balance. |
| Figure–ground relationship · silhouette | Trace the bowl against the wall. When the rim disappears at small scale, change the adjacent tone before adding a stroke. |
| Positive and negative space · whitespace | Read the shape around the subject. Space can isolate a title or connect related lines. Remove empty space left by a hidden control or an unnecessary minimum height. |
| Symmetry · asymmetrical balance · visual axis | A centered title can coexist with an off-center subject. Keep the visible horizon level. Test uneven lighting before centering the whole picture. |
| Scale · proportion · repetition · rhythm | Compare the size of the subject to its field, then inspect repeated intervals. Break the rhythm where the meaning changes. |
| Framing · aspect ratio · crop · focal point | Test wide and tall formats. A poster preview must show the entire work. If a crop is intentional, preserve the relationship between rim, foot and title. |
| Foreground · middle ground · background · depth cues | Trace overlap, contact shadows and contrast from near to far. Let the distant space invite exploration without taking over the subject. |

[Getty · Elements of art](https://www.getty.edu/education/teachers/building_lessons/formal_analysis.html) · [Principles of design](https://www.getty.edu/education/teachers/building_lessons/formal_analysis2.html)

## Space

Use **08 · Optical alignment** and **09 · Grouping** with guides off, on and off again.

| Term | What to inspect or change |
| --- | --- |
| Grid · column · gutter · margin · padding | Put peers on shared tracks. Gutters separate tracks, margins separate boxes, padding sits inside a box. Count each gap once. |
| Alignment axis · baseline grid · keyline | Align text on baselines, related left edges on a common vertical and the bottoms of adjacent toolbars on a common horizontal. A construction line need not become a visible divider. |
| Geometric center · optical center · optical alignment | Compare the element box with the visible ink. An icon with transparent padding can look low in a perfectly centered box. Adjust the artwork before moving the hit target. |
| Gestalt law of proximity · within-group spacing · between-group spacing | Ask which sentence belongs to which heading. Keep the heading closer to its own explanation. Repeat the test when the explanation wraps. |
| Similarity · common region · good continuation | Matching shapes imply peer choices. One enclosing surface can group them. Follow a shared bottom edge through an open drawer to catch a discontinuity. |
| Vertical rhythm · leading · half-leading | Compare line boxes and actual ink gaps. The caption margins add up to 46 px. Font metrics and leading contribute additional visible space. Do not turn 10–26–10 into a universal ratio. |
| Split view · drawer · intrinsic sizing · content fit | In a preview and inspector, inspect the shorter pane. Try adjusting the split or fitting the container to content before stretching an image or inserting a filler panel. |

[W3C · Line height and vertical alignment](https://www.w3.org/TR/CSS22/visudet.html#leading) · [IxDF · Proximity](https://ixdf.org/literature/topics/law-of-proximity)

## Typography

Use **01 · Decision hierarchy**, **05 · Visual continuity** and [19 · Precision typography](../standards/19.md). Compare a short and a long amount in the actual typeface.

| Term | What to inspect or change |
| --- | --- |
| Type hierarchy · type scale · font size · font weight | Assign roles to headline, value, unit, label and annotation. A short alternate entry path still deserves equal prominence if it serves the same task. |
| Glyph · ink bounds · line box · baseline | The painted glyph, its line box and the baseline answer different questions. Measure the line box for layout. Judge alignment from the visible text. |
| Cap height · x-height · CJK em box · font fallback | Compare uppercase, lowercase, numerals and ideographs on the target platform. Equal CSS sizes can produce different apparent sizes. Check fallback fonts before adding offsets. |
| Typographic color · rag | Compare stroke density across the paragraph and the shape of its uneven edge. Keep ink color fixed while tuning type size, line height and measure. |
| Optical centering · ink bounds | A centered advance box can leave the visible title off axis. Test punctuation, measure the painted edges and check with guides hidden. |
| Fallback metrics · font swap · layout shift | Compare line counts and the next paragraph’s position before and after the font changes. Try a width near a wrap boundary. |
| Tracking · kerning · sidebearings | Tracking changes spacing across a run. Kerning adjusts pairs. Sidebearings affect space beside a glyph. Inspect the ends of a button label before centering it by eye. |
| Measure · line height · paragraph spacing | Measure is line length. Check whether the reader finds the next line and whether a paragraph break is distinguishable from a line wrap. |
| Tabular figures · proportional figures · monospace | Use tabular figures for changing amounts when the font supports them. Reserve space for the widest full value including sign and unit. Use monospace for character-by-character identifiers where helpful. |
| Decimal alignment · right alignment · nonbreaking space | Align comparable decimal positions. Right alignment works with consistent precision and suffixes. Keep currency and value together. Group related values without forcing the entire row onto one line. |
| Line breaking · punctuation prohibition · orphaned text | Inspect mixed-script wrapping and CJK punctuation at narrow widths. Rework the measure if a unit, closing mark or final word is stranded. |

[W3C · Chinese text layout](https://www.w3.org/TR/clreq/) · [MDN · Numeric variants](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/font-variant-numeric)

## Color

Use **02 · Depth in blue**, **04 · Product swatches** and **10 · Marker tabs**. Hold shape and position steady while changing one color relationship.

| Term | What to inspect or change |
| --- | --- |
| Hue · chroma · lightness · saturation | Name the dimension being changed and its color space. If a blue feels loud, try lowering chroma while holding lightness and hue steady, then recheck the rendered result. Saturation controls vary by color model. |
| Color space · sRGB · gamut · gamut mapping | Check the intended color on an ordinary sRGB display before relying on wider-gamut color. Inspect clipped gradients and lost detail. |
| Relative luminance · contrast ratio · perceived brightness | Calculate contrast from the foreground and actual background after compositing. A ratio alone cannot tell you where attention goes. |
| Simultaneous contrast · color context | Put identical blue patches on two surrounds. If they appear different, vary the surround before changing the brand value. |
| Semantic color · design token · accent color | Assign roles for surface, primary text, secondary text, action, selection, warning and success. Map roles to the host theme. A single hex value will not satisfy every background. |
| Swatch · palette · variant | Match the entire verified color name. A name containing “Black” may denote a different shade. Keep the original text for an unknown shade or incomplete multicolor match. |
| Redundant coding · color vision deficiency · grayscale | Pair color with a shape, text or persistent surface cue. Remove hue to inspect hierarchy. A grayscale pass cannot establish usability for every color vision difference. |
| Text contrast · non-text contrast · focus indicator | Under WCAG 2.2 AA, ordinary text needs 4.5:1 and qualifying large text 3:1. Required visual information identifying controls and states generally needs 3:1 against adjacent colors. Check focus separately. A decorative gray bar cannot be the sole evidence of an action. |

[CSS Color 4](https://www.w3.org/TR/css-color-4/) · [WCAG · Use of color](https://www.w3.org/TR/WCAG22/#use-of-color) · [Text contrast](https://www.w3.org/TR/WCAG22/#contrast-minimum) · [Non-text contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast)

## Light

Use **02 · Depth in blue**, **03 · Lighting consistency** and **06 · Awake**. Isolate the surface, transmitted light and shadow before adjusting the whole object.

| Term | What to inspect or change |
| --- | --- |
| Key light · fill light · lighting consistency | Trace one dominant light direction across the scene. Fill reveals the dark side. Curvature changes the position of the highlight on each object. |
| Diffuse reflection · specular reflection · specular highlight · roughness | Compare a broad matte response with the narrow reflection on polished metal. Inspect the width and clarity of the reflected source before increasing brightness. |
| Transmission · refraction · absorption | Transmission describes light passing through. Refraction changes direction. Selective absorption can give depth its color. A gradient can suggest this effect without simulating optics. |
| Rim light · edge highlight · contact shadow · cast shadow | A fine bright rim reveals thickness. The tight shadow at the foot anchors the bowl. A longer cast shadow helps establish direction. Remove each separately. |
| Falloff · glow · bloom · light spill | Follow brightness away from the source. Keep glow local and preserve a dark neighbor. Spill colors a nearby surface. Excess bloom can erase the letter edge. |
| Opacity · translucency · backdrop blur · compositing | Test the control over contrasting real content. Keep glyphs on a clean foreground layer. Provide an opaque alternative when the underlying detail obscures state. |
| Gradient banding · aliasing · rasterization | Inspect smooth ramps for discrete steps and diagonal edges for stair-stepping. Compare zoom levels and pixel densities before blaming the display. |
| SDR · HDR · dynamic range | A luminous-looking SDR image can use local contrast. Claim HDR output only with evidence about source, rendering pipeline and display. |
| Material study · art direction | The crystal study maps +22° to a glow center near 66% of the width. It is a specimen control. Awake uses a centered strip with flat ends. Neither establishes a physical light angle for every object. |

[Apple · Icon Composer](https://developer.apple.com/icon-composer/) · [HIRO D light study](../assets/light.html)

## Targeting

Use **01 · Decision hierarchy** and **06 · Awake**. Put the pointer where the previous action ends.

| Term | What to inspect or change |
| --- | --- |
| Task flow · pointer trajectory · travel distance | Walk from editing a field to previewing the result. For a frequent vertical path place the next action within reach of that path. Moving every control to one corner can lengthen another journey. |
| Fitts's law · target acquisition | Compare travel distance and target width along the approach direction. Shorten the detour or enlarge the usable target. Report actual errors and times separately from this prediction. |
| Hit area · hit testing · target spacing | Test the icon, label, padding and gap. Check the actual recipient at each boundary. A visible glow has no input area of its own. |
| Affordance · signifier · feedback | A control supports an action. The visual cue tells someone what can be done. Feedback confirms what the system registered. Test recognition before the first hover. |
| Snapping · pointer magnetism · proximity feedback | Snapping attracts a displayed pointer to a target. Magnetism may use direction or predicted landing. Awake changes light with distance while leaving the pointer and hit test alone. |
| Direct manipulation · pointer capture · cancellation | Drag a control past its edge, reverse, release outside and cancel. Capture routes pointer events during a gesture. Keep unrelated targets from firing. Offer a keyboard or button alternative. |

[NN/g · Fitts's law](https://www.nngroup.com/articles/fitts-law/) · [Apple · Pointer design](https://developer.apple.com/videos/play/wwdc2020/10640/) · [W3C · Pointer Events](https://www.w3.org/TR/pointerevents3/)

## Controls

Use [10 · Marker tabs](../standards/10.md) for peer views and [17 · Topics and views](../standards/17.md) for two levels. Keep [11 · Saved conversations](../standards/11.md) independent of the active row. Choose a control by the consequence of activation.

| Term | What to inspect or change |
| --- | --- |
| Tabs · tablist · tabpanel · active indicator | Each peer view owns a panel. Keep one selected tab and one corresponding panel. The leading marker is visual. Expose selection with aria-selected. |
| Current item · whole-row hit target · optical alignment | One selection covers the title and every visible supporting line. Align the marker with the first and last glyphs after reflow. Keep padding clickable and outside the marker. In the [record list](../lab/marker-list.html), aria-current identifies the record shown in the detail view. |
| Segmented control · single selection | A segmented appearance can represent a setting or a view switch. Use radio semantics for one stored value and tabs for peer panels. Copy the appropriate behavior as well as the surface. |
| Command button · toggle button · checkbox · radio group | Submit immediately with a named action. Use a pressed state for a persistent toggle, checkboxes for independent choices and radios for one choice awaiting confirmation. |
| Hover · focus-visible · pressed · selected · disabled | Compare the item under the pointer, the keyboard target, the held control, the stored choice and unavailable actions. The blue marker denotes the current view even when the pointer passes over another. |
| Roving tabindex · automatic activation · manual activation | In a horizontal tablist, Tab reaches one tab, arrows move among peers. Activate on focus when content is immediately available. For slow panels keep focus independent until Enter or Space. |
| Accessible name · role · state · focus order | Check the accessibility tree. Name controls by their outcome, associate each tab with its panel and preserve logical focus order through reflow. |
| Modal dialog · nonmodal drawer · focus restoration | A modal keeps keyboard navigation inside until dismissal. An ordinary inspector can coexist with page actions. On close restore the initiating control or a logical successor if it disappeared. |
| Transient preview · pinned view · disclosure | Let a quick comparison end on release or cancellation. Give a person copying values explicit control over dismissal. Details opened from a preview must keep that version. |
| Loading · empty · error · pending · confirmation | Reserve space for first load. Distinguish an empty result from a failed query. On interrupted submission keep the last confirmed version identifiable until the new result is known. |

[WAI-ARIA · Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/) · [Buttons](https://www.w3.org/WAI/ARIA/apg/patterns/button/) · [Keyboard interaction](https://www.w3.org/WAI/ARIA/apg/practices/keyboard-interface/) · [Modal dialogs](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/)

## Motion

Use **05 · Visual continuity**. Watch the result, then the control, then both together.

| Term | What to inspect or change |
| --- | --- |
| Incremental rendering · DOM identity · scroll anchoring | In [conversation progress](../standards/20.md), append new evidence below the active line. Update a count without replacing its row. Check selection and focus while the preceding text changes. Compare node churn, layout and paint separately. |
| Visual continuity · spatial constancy · layout shift | Hold a fixed point over a digit or the next button. Compare coordinates and visible ink before, during and after a change. A fixed container may still contain shifting text. |
| Duration · delay · easing · ease-out | Duration sets how long, delay sets when and easing sets progress through time. The marker uses a 95 ms ease-out for color. The panel switches immediately. |
| Keyframe · transition · choreography | Inspect endpoints and intermediate frames, then play continuously. In a reveal, order changes by what the person must understand first. Avoid replaying a sequence for every routine click. |
| Fade · crossfade · direct replacement | A crossfade overlaps old and new images. Two readable amounts superimposed create a false figure. For a number, briefly attenuate a single value or replace it directly. |
| Interruptibility · reversal · state continuity | Turn around halfway through a transition. Resume from the current intensity without snapping to the start or queuing obsolete states. The latest valid selection wins. |
| Object identity · scroll anchoring · focus retention | Keep the same record in view during a reorder. Restore focus to its control. While reading history, signal new content without forcing a jump to the end. |
| Caret · selection range · IME composition | Type with a composing input method while updating a dependent value. Preserve unfinished characters, the caret and any selection. |
| Reduced motion · reduced transparency · forced colors | Exercise these modes separately. Retain meaning with immediate updates, opaque surfaces and system-visible focus and selection cues. |

[CSS · Easing functions](https://www.w3.org/TR/css-easing-1/) · [MDN · Reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion) · [Forced colors](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/forced-colors)

## Verification

| Term | What to inspect or change |
| --- | --- |
| Responsive layout · breakpoint · reflow · intrinsic sizing | Change available width, zoom and label length independently. Use the widest label to size peer controls. If they no longer fit, reflow the group and preserve readable labels. |
| Viewport · CSS pixel · device pixel ratio | Record viewport width and scale. A 3 CSS px marker can occupy 6 device pixels at 2×. Compare like units when inspecting screenshots. |
| Input modality · fine pointer · coarse pointer | Test mouse, keyboard and touch. Activate by touch without prior hover. Check that larger targets still respect neighboring actions. |
| Markdown rendering · typography layer · semantic HTML | Inspect the parsed heading outline, lists, links, code and tables. A stylesheet controls appearance. The renderer and host control parsing, sanitization and behavior. |
| Streaming · partial Markdown · incremental rendering | Pause inside an incomplete list or code fence. Complete the stream. Check final structure, stable anchors, focus and reading position. A local replay demonstrates the reader, not a production feed. |
| Table of contents · heading hierarchy · anchor · scroll offset | Open a deep heading through the outline. Confirm it remains visible below the toolbar after changing theme, folding the sidebar and returning. |
| Controlled comparison · confounding variable | Isolate one property. For grouping, compare equal total spacing first. If both the distribution and total change, state that the result measures their combined effect. |
| Order effect · counterbalancing · blind comparison · retest | Hide labels, vary order, swap sides and repeat the same candidate. Random order alone cannot guarantee balance. A single person's repeated preference supports a personal choice. |
| Baseline · counterexample · regression | Preserve the approved result and a case that should fail. For tabs, make the shorter label active. Check both boxes and the text within them. |

[WCAG 2.2 · Reflow](https://www.w3.org/TR/WCAG22/#reflow) · [Target size](https://www.w3.org/TR/WCAG22/#target-size-minimum) · [Focus visible](https://www.w3.org/TR/WCAG22/#focus-visible)
