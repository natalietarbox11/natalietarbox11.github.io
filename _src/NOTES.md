# Handoff notes

Technical notes for picking the site back up. Last updated December 11, 2026.

## Building and publishing

- The live site is `index.html` in the repo root, built from the pieces in this folder. Run `sh _src/build.sh`, then commit and push. GitHub Pages publishes in about a minute.
- All site text is also kept in a separate private document. Keep the two in sync after any text change.
- Google Search Console is verified with a meta tag in `patch_template.py`, and `sitemap.xml` is submitted.
- GitHub sometimes shows cancelled Pages runs as red X's when two pushes overlap. They're harmless.

## Writing style

- No em dashes and no semicolons.
- Always use the serial (Oxford) comma.
- Project descriptions (Web Apps, Cartography, trail cards) are verb-first with no "I".
- Tab intro blurbs are in first person.
- Titles have no ":" or "/".
- Audubon groups go above Sunnyvale.

## Design

- Palette: dark green (`--storm #2f4a3a`, `--kelp #3c5a45`, `--slate #4d6455`), sand background (`#e8dfcf`), and purple accent. Squiggles and trail are `#8f6c9c`, and link text is the deeper `#6e4f7a` for contrast.
- Fonts: Oooh Baby (handwritten labels) and Karla (body).
- Cursor: green pine tree (purple on clickable things). The favicon is the same tree.
- Tabs: About, Highlights, Web Apps, Cartography, Experience, Volunteering, Cats. Off the Clock sits at the bottom of About. On phones, the tab row swipes sideways.
- Project tiles show only the picture, with the title on hover. Each project opens as its own page, with arrows (and arrow keys) to move between the projects on that tab. When a project has a slideshow, the arrow keys move through its slides.
- Off the Clock is a staggered four-column mosaic with a hand-picked plan in `story.js`. Photos are never cropped.
- Trail cards overlap gently: each card starts past about 72% of the card before it, with a 52px gap on the same side (`packStops` in `story.js`).
- Critters sit inside each card's top corner. They're flat, muted, and simple, with one easy motion each.
- Demo videos have controls and autoplay muted on a loop, except for people who turn off motion.
- Every photo has a description for screen readers (`OC_ALT` and `TRAIL_ALT` in `story.js`).
- Shared links use `images/about/share-card.jpg` (1200x630).
- Project pages show screenshots with an "Open the live app" button, not live map embeds. The site uses tabs, not one long scrolling page.
