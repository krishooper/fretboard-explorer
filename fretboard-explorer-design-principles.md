# Fretboard Explorer
## Design principles & guidelines

**Living document · Revision 3 · December 2026**  
Baseline: HTML version 32. Git history begins with this version.

## 1. Purpose

An interactive map of the fretboard for exploring the spatial relationships between notes and intervals across different tunings.

The application helps musicians develop their own understanding of an instrument. It reveals musical relationships without prescribing how they should be interpreted or played. The physical instrument remains central to the experience.

It is not a chord dictionary, scale finder, voicing generator, virtual instrument or comprehensive music theory resource. Audio is a useful secondary reference, not the main event.

## 2. Enduring principles

- **Exploration over prescription.** Selecting individual tones is a meaningful act of musical thinking. Do not replace that act with ready-made answers.
- **Recognition over generation.** Reflect the musician's choices back to them; do not silently choose a harmony, root or fingering on their behalf.
- **Relationships over shapes.** Make notes, intervals and spatial patterns visible across tunings, rather than catalogue predetermined chord shapes.
- **Ambiguity is informative.** Multiple valid chord interpretations are welcome. No match is not an error.
- **Function determines form.** Take inspiration from the clarity of mid-century Fender industrial design and Swiss modernist composition, not their period styling. Avoid nostalgia, ornament and simulated hardware.
- **The grid is a governing principle.** Use alignment, repetition, proportion and spacing to communicate structure. Depart from the grid only for a demonstrable musical, interaction or responsive-layout reason.
- **Equivalent functions receive equivalent treatment.** Typography and colour express meaningful hierarchy, not arbitrary distinctions.
- **More capability, less interface.** Integrate related actions with information where the relationship is natural and discoverable; do not add a control when an existing element can serve the purpose clearly.
- **Progressive familiarity.** The tool should be understandable on first use and increasingly effortless with practice. Maintain visible focus, meaningful labels and accessible hit areas even when the visual treatment is compact.
- **Simplicity is a feature.** Preserve a lightweight, portable, offline-capable tool that requires little maintenance.

- **Economy of distinction.** Use the fewest visual distinctions necessary to communicate a meaningful difference. Let the grid establish structure and typography establish meaning.
- **Spatial stability.** Preserve the user's orientation through changes in selection, reference, spelling and display. Movement should reflect meaningful changes in content; allow genuine content growth rather than clip it.
- **Quiet delight.** A sober but delightful tool with a job to quietly do. Precision, responsiveness and musical discovery provide character; ornament does not need to.
- **Make the source as understandable as the interface.** Prefer explicit relationships, descriptive names, predictable behaviour and minimal dependencies. Introduce abstraction only when it clarifies an existing responsibility.

## 3. Musical interaction model

Three independent concepts underpin the application:

| Concept | Role |
| --- | --- |
| Selected notes | Which pitch classes to locate (any subset of twelve). |
| Reference tone | Optional independent point of orientation, even if not selected. |
| Possible chords | Passive recognition of exact pitch-class sets. |

Changing the selection does not change the reference; changing the reference does not change the selection. Recognition never assigns a root automatically. Clicking a recognised chord is an explicit shortcut to adopting its root as reference. List matches with the current reference first when applicable.

Recognise common triads, suspended, sixth, seventh, added-note and ninth chords (19 types in v30). No implied missing tones, exhaustive altered chords, scale recognition or inferred inversions. An inversion requires a known sounding bass, which pitch-class selection alone cannot establish.

Use **R** in interval labels only when the reference is a root of an exactly recognised chord; otherwise use **1**. Without a reference, disable interval-dependent display modes and return to note names. Use simple pitch-class interval labels rather than claim exhaustive theory-aware spelling.

Provide sharps, flats and both spellings. Dual labels are peers. Keep pitch classes separate from sounding MIDI pitches and octave information. Show the open note name without its octave. On portrait phones, pin the name in a 48px column and stack dual spellings. Elsewhere, show the string number alongside the name. Keep the octave in the tuning tooltip and accessible label, and include the string number in the accessible label.

Clear removes all selected notes. None clears the reference tone. Disable each action when its selection is empty. Changing tuning preserves musical selections and display preferences.

Initial state: C6, C–E–G selected, C reference, note names, dual spelling, 22 frets.

## 4. Composition and grid

**Explore → Observe → Configure.**

- Header: keep the page title at the top and Copy link at upper right.
- Exploration surface: Selected notes and Reference tone form one coordinated two-row chromatic selector. Twelve aligned pitch columns share labels; the reference row uses diamonds instead of repeating note names. Place Clear beside Selected notes and None beside Reference tone. Preserve both selectors' independence.
- Recognition: Possible chords follows both rows, aligned to the content axis. A fine rule and larger clickable chord names provide emphasis without another container. Reserve space for an empty result; allow wrapping for multiple matches.
- Fretboard: an open diagram on the page with no enclosing border. Show the instrument and tuning in the header. Keep the header outside horizontal scrolling.
- On landscape phones, show the aligned Selected notes and Reference tone rows on entry. Put Hide controls beside the tuning and Possible chords. When collapsed, show Edit notes with the selection and reference tone, and fit six strings and 12 frets when space permits. Show part of fret 13 as a cue to scroll through fret 22. Keep the Possible chords label visible even when there are no matches.
- Display: subordinate controls beneath the fretboard, with consistent peer treatment for Display and Spelling. Always show How to use beneath both controls, with a matching heading and two short tips in muted text.

Use a shared label axis and musical content axis where practical, without suggesting that chromatic selector columns correspond to physical fret positions. The grid should be felt rather than seen. Do not add boxes merely to establish relationships already expressed by alignment.

### Layout guidance

| Element | Guideline |
| --- | --- |
| Spacing | 4px base rhythm; use optical judgement for exceptions |
| Desktop outer padding | 32px |
| Shared label column | Approximately 132px; adjust for legibility |
| Note buttons | 44–48px high, 4px gaps |
| Reference controls | Small visible diamonds; generous independent hit areas; 8px additional vertical separation from note controls |
| Major section spacing | Approximately 20–24px |
| Container and ordinary control radius | 4px |
| Rules | 2px primary introduction rule; fine chord-result rule; light internal board rule |

Compactness is not density. Give related controls enough room to distinguish their actions without breaking visual association. On narrow screens, move labels above the rows together; keep pitch columns aligned. Allow board scrolling rather than shrinking markers below legibility; pin string labels. Adapt fret widths within sensible bounds (v30: 44–72px), rather than stretch indefinitely.

## 5. Visual language

### Typography

Use locally installed fonts in this order: `-apple-system, BlinkMacSystemFont, Inter, "IBM Plex Sans", "Segoe UI", Helvetica, Arial, sans-serif`. Keep the app lightweight by avoiding embedded or downloaded fonts.

Use a confident, tightly tracked title, restrained body copy and 13px semibold sentence-case control labels in primary text colour with normal tracking. Equivalent labels share size, weight, colour and tracking. Typical weights: 400, 500 and 600. Reserve small uppercase, letterspaced typography for instrument metadata. Use tabular numerals throughout the fretboard and metadata. String numbers are muted and regular; open-note spellings are darker and heavier. Do not hide essential information in faint text.

### Colour

Use one white surface for the page and fretboard. Reserve amber for the reference tone. When scanning a dense selection, the same amber diamond should be easy to follow from the selector down to the strings.

| Role | Value |
| --- | --- |
| Page and fretboard | `#FFFFFF` |
| Primary text, selected note buttons and circular markers | `#202020` |
| Text on selected notes | `#FFFFFF` |
| Muted text | `#626262` |
| Unselected note buttons and selected segments | `#EFEFEF` |
| Dividers and frets | `#DFDFDF`, `#D5D5D5` |
| Strings, octave line and inactive diamonds | `#888888` |
| Reference diamonds | `#FCB219` with `#202020` outline and lettering |

### Geometry and interaction cues

- Circular markers locate selected notes. Rounded diamonds identify reference tones. Keep text upright and allow for the rotated footprint at the nut and at narrow widths. Flat pigment-like fills, no decorative shadows; reference outline is functional.
- Inactive reference diamonds have a grey outline. The chosen reference has a dark outline and amber fill in both the selector and fretboard.
- Chevrons indicate editable properties. Underline text actions so they stay recognisable in monochrome.

- Segmented controls indicate mutually exclusive options. Separate note buttons indicate multiple selection. Do not use the same treatment for these two interaction models.
- Fret lines stay inside the instrument, not the number or marker legends. No string lines behind the nut. Use 1px fret lines and a darker 2px line at the octave; preserve negative space for pattern recognition.

### Interaction states

Use pale grey for available note buttons and near-black for selected notes. Keep segmented controls quieter with a grey inset for the current option. Keyboard focus uses a dark outline. Disabled actions are visibly unavailable. Keep Clear and None muted and free of underlines when disabled.

## 6. Instrument and playback behaviour

The renderer derives string count from the tuning definition. Guitar includes lap steel and resonator tunings without redundant categories; Ukulele and Bass form their own option groups. Define tunings in readable scientific pitch notation, then derive actual open-string MIDI values, including reentrant ukulele and bass octaves. Draw every string at the same thickness across all tunings. Show 22 frets for every tuning, with the open strings at the left and the string labels pinned during scrolling.

Open-string names and fretboard positions audition accurate pitches regardless of selection. Open-string tuning references have a longer decay. Audio uses lightweight additive synthesis, with no samples or external services. Do not add strumming or a voicing engine merely to improve audio fidelity.

## 7. Implementation and maintenance

Keep one standalone HTML file with vanilla JavaScript and CSS. State is the single source of truth (tuning, selected notes, reference tone, display mode and spelling). Derive recognition, labels, string count and fretboard positions rather than store duplicated state. Preserve bookmarkable URL state and validate input. Use native controls where practical, and keep keyboard access and focus intact across rendering.

Maintain semantic colour and spacing variables, including a common label width, column gap, selector gap and selector inset. Derive the board alignment from these relationships. Consolidate accumulated CSS overrides once composition is stable; do not bundle a large refactor with a visual experiment unless necessary. Keep the app in `index.html` and use Git history to compare revisions.

Test musical pitch and interval correctness, exact chord recognition and ambiguous matches; test selection independence, state restoration, four- and six-string layouts, reentrant tuning, scrolling to fret 22, clipping at the nut, keyboard focus and mobile overflow. Inspect actual browser rendering, especially Safari on macOS/iOS. Source inspection or syntax validation alone is not a visual or audio test.

## 8. Current decisions and open work

**Implemented in version 32:** DM Sans adopted and embedded with its original SIL Open Font License; 12px spacing above the note selector and below the reference selector, using a shared inset variable.

**Implemented in version 31:** sentence-case labels, additional selector spacing, aligned Display and Spelling controls, shared grid variables, metadata hierarchy, tabular numerals, interaction-state refinements and JavaScript restructuring. See the technical reference for verification and limitations. A broader CSS cleanup and comprehensive spatial-stability audit remain open.

**Deferred:** additional chord interpretation diamond (may duplicate existing signals), dark mode (prefer system appearance with verified contrast), optional keyboard shortcuts, custom tunings and printing. Reconsider only when use demonstrates a need. Capo, strum, presets and voicing generation were removed to preserve focus.

## 9. Review questions

Before adding or changing anything, ask:

1. Does it help a musician explore the instrument, or does it do the exploration for them?
2. Is the information already communicated elsewhere? Can an existing element serve the function?
3. Does the visual hierarchy reflect the musical or functional hierarchy?
4. Does the change respect the grid and established visual language? If not, what functional benefit justifies the departure?
5. Does it preserve musical correctness, accessibility, negative space and portability?
6. Can we verify the improvement in actual use, rather than merely in a mockup?

**Instrumental modernism:** a digital instrument panel with the visual qualities of a beautifully printed technical reference. Design for repeated use, not first-impression novelty.
