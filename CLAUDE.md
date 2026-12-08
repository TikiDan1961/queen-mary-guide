# Queen Mary Guide

A mobile interactive guest guide for the RMS Queen Mary, a hotel and historic ship in Long Beach, CA.

## Audience

Hotel guests and visitors, using their own phones while aboard. The ship has patchy signal, so the guide should work offline.

## Where everything is

- **This project folder:** `C:\Users\Dan\Desktop\Queen Mary Guide\`
  - `Docs\` for research and design notes.
  - `Concepts\` Dan's concept material (video, images, documents) for the look and content. Reference only.
  - `Prototypes\` throwaway tests. `ship-animation-test\index.html` (2026-12-06): the concept's ship picture animated in code (rocking, waves, smoke), plain HTML/JS, open the file in a browser.
  - `Prototypes\queen-mary-test-image.png` (1498×1050): the hi-res ship still Dan made with ChatGPT and used as the Runway source. KEEP. AI-generated, so ownership and rights follow the tool's terms (not yet checked). Not in git yet.
  - `Prototypes\queen-mary-video.mp4`: Dan's Runway clip (28.6 MB, 10 s, HEVC, has audio). Original, not in git. `Prototypes\video-test\`: the live test page (`index.html`, video hero screen) with a silent looped web clip (`ship-loop.mp4`, 9.0 s: 8.5 s loop plus 0.5 s repeat of the start) and a separate sound track (`ship-audio.m4a`). Two stacked copies of the video hand off to each other so the loop has no pause; sound loops through Web Audio. The video tries to autostart muted when the page opens (not yet working on Dan's phone; a status line in the test panel shows why); tapping the ship turns sound on or off (browsers block autoplay with sound). Subtitle reads INTERACTIVE GUIDE EXPERIENCE. Netlify publishes this folder (see `netlify.toml`). `Prototypes\compare.html`: code animation and video side by side, local only.
  - `Prototypes\runway-source\ship-still-1280x720.png`: upscaled (not true high-res) ship still cut from the concept video, for trying Runway.
  - `Photo Reference\` Dan's own photos of the ship's interior. Reference only: do not copy into the app without asking.
- This project is separate from the Tabletop Drive-In project (`C:\Users\Dan\Desktop\Tabletop Drive-In\`). Do not touch those files.

## Working rules

- Dan works in his own words; keep explanations short and plain.
- Any facts about the ship, its history, decks, rooms, tours, hours or businesses must be verified by search before they are stated. No guessing. Save sources in `Docs\`.
- Design choices are Dan's. Propose options with a recommendation; do not decide on your own.
- Do not invent features, history or content.
- Commit or publish nothing unless Dan asks.

## Decisions (Dan, 2026-11-30)

- **Format:** a web app while we build, a phone app later.
- **Technology:** a Vite web app that works offline (PWA), wrapped later as a phone app (e.g. with Capacitor).
- **Coverage:** ship history, deck-by-deck map, tours, dining, events, finding your room, and more. Engaging game activities will also be added.
- **Content:** the ship will supply official content later. Until then our own research, animation and content in the art deco style are placeholders to be replaced.
- **Sources:** every fact still needs a source saved in `Docs\`.
- **Research:** history and practical guest items (tours, dining, events, hours, decks, rooms) side by side.
- **Look:** art deco, based on researched photos of the ship's interior plus Dan's own photos in `Photo Reference\`. Dan chose the look of his concept video `Concepts\5BC0BA0C-C90D-415B-AAFE-240DC1296C11.MP4` (2026-12-06): deep navy with polished gold, cinematic sunset-sky ship hero image, gold serif title with ornamental double-line banner, dark rounded buttons with gold line icons and a gold glow on the active one, art deco skyline with rays at the bottom, slow ship and wave motion. It replaces the earlier A/B/C options. The menu labels in the video ("Begin Your Voyage", "Choose Your Era", "Play the Games", "Time Travel Photo Studio", "My Passenger Passport") are from the concept; they are not yet confirmed as features. Menu buttons (Dan's reference image, 2026-12-08): dark navy glass, thin gold border with a soft top highlight, round-cornered, gold icon on the left (circled compass and clock; solid game controller, camera, open book), white sans label, gold chevron on the right; all five buttons have the same frame, and a button glows gold for about a second when tapped (Dan, 2026-12-08). Built in `Prototypes\video-test\index.html` (Lato for labels, icons are inline SVG).
- **Images:** no photos go into the app. Openly licensed Wikimedia Commons photos may be downloaded into `Docs\reference-photos\` for study only, with each file's source and licence recorded.

## Status

Folder created 2026-11-30. Research on the ship's interior look started (`Docs\interior-look-sources-2026-11-30.md`). The app's goals, screens and content are still not fully defined. App design and building have not started.
