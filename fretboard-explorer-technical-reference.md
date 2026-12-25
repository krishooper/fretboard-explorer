# Fretboard Explorer — Technical reference

Version 32 · December 2026

## Architecture

The distributable is one offline-capable HTML file, `index.html`, with embedded CSS and vanilla JavaScript. No frameworks, build step or third-party runtime dependencies. Git history starts with version 32, originally committed as `lap-steel-32.html`.

Typography: DM Sans upright variable font (weight 100–1000, optical size 9–40), converted from the supplied official TTF to WOFF2 and embedded as a data URL in CSS. The original SIL Open Font License 1.1 is included in an HTML comment. No network request is needed. Sharp and flat glyphs are absent in DM Sans and use the system fallback stack. The full upright font is retained, not subsetted.

- Configuration: `TUNING_DEFINITIONS`, `TUNINGS`, `CHORDS`, pitch and interval tables. Tuning definitions specify instrument, sounding pitches in scientific pitch notation, and optional string thickness. String 1 comes first. `pitchToMidi` derives numeric pitches.
- Music theory: `pitchClass`, `midiToFrequency`, `recogniseChords`, `intervalLabel`, `formatNoteName`, `formatPitchName`, `presentChords`. Recognition returns root and suffix, independent of spelling, reference or DOM. Presentation sorts reference-matching chords first and formats spellings.
- State and persistence: `defaults`, `normaliseState`, `updateState`, `serialiseState`, `parseHash`, `saveHash`, `restoreHash`. State contains tuning ID, selected pitch-class Set, optional reference, display mode, spelling, fret count. Normalisation enforces valid settings and note-only display without reference. URL keys retain v30 compatibility: t, n, r, d, s, f.
- Audio: `playMidi`, `AUDIO_PARTIALS`, shared frequency helper. The six harmonic amplitudes and decay values are unchanged; tuning references retain 2.5× decay. Browser AudioContext is created on interaction.
- Rendering: `render` coordinates instrument controls, note selector, reference selector, chord recognition, display controls and fretboard. `renderFretboard` preserves the scroll position and attempts to restore focused position. Full rebuild is retained for simplicity.
- Interaction and startup: `init` builds native tuning groups, binds events, restores URL state and handles portrait prompt. The DOM-facing adapters read state; core music helpers accept explicit parameters.

## Testing

Run `node fretboard-explorer-tests.cjs` to test `index.html` and compare it against the bundled version 30 baseline, `lap-steel-30.html`. Keep this file unchanged so future versions use the same reference. To use a baseline stored elsewhere, run `node fretboard-explorer-tests.cjs index.html /path/to/lap-steel-30.html`. Node is a development-only dependency; the application does not need it.

Verified: unit checks for pitches, intervals, exact recognition, ambiguity, hash parsing/round-trip and state normalisation; all 4,096 pitch-class subsets agree with v30 for default reference and dual spelling; all tuning MIDI pitches and string-thickness definitions agree. Chromium smoke checks on v30, v31 technical checkpoint and v31 final covered selection, reference changes via chord links, disabled display/None states, four/six strings, 22 frets and spelling. Final 390px portrait view had no page overflow after dismissing the prompt. Desktop and portrait screenshots inspected; no page JavaScript errors during these checks.

Version 32: musical regression suite rerun successfully; Chromium offline rendering verified with loaded embedded font and no external requests or page errors.

## Limits and follow-up

Safari and actual listening, clipboard and browser address-bar persistence were not verified; hash functions were tested independently. Exhaustive UI, focus/scroll, accessibility and spatial-stability tests remain outstanding. CSS grid and label rules were consolidated selectively, but older layered overrides remain; avoid a wholesale rewrite without visual regression checks. No granular DOM diffing was introduced. Some existing compact event handlers remain; favour readability when touching these next. Keep musical behaviour stable and avoid gratuitous abstraction.
