# Handoff notes

Read this first when picking the site back up. Last updated December 11, 2026.

## How the site is built and kept in sync

- The live site is `index.html` in the repo root, built from the pieces in this folder. Run `sh _src/build.sh`, then commit and push. GitHub Pages publishes in about a minute.
- The Google Doc "Portfolio Site Text" (Drive, id `1mpHCuTLEdJ_sjHxCibKc6zwl1XbucF-GRUCPDx90-3I`) mirrors every piece of text on the site, including button text, photo descriptions, and section labels. As of December 11, 2026 it matches the site exactly.
- Workflow: Natalie edits the doc, then asks for the site to be updated from it. After any site text change, update the doc to match.
- Google Search Console is verified with a meta tag in `patch_template.py`, and `sitemap.xml` is submitted.
- GitHub sometimes shows cancelled Pages runs as red X's when two pushes overlap. They're harmless.

## Writing rules

- No em dashes and no semicolons.
- Always use the serial (Oxford) comma.
- Project descriptions (Web Apps, Cartography, trail cards) are verb-first with no "I".
- Tab intro blurbs are in Natalie's voice, first person.
- Titles have no ":" or "/".
- No invented details. Use light edits on her drafts, not rewrites.
- Lead with Audubon and conservation work: Audubon groups go above Sunnyvale.

## Design decisions

- Palette: dark green (`--storm #2f4a3a`, `--kelp #3c5a45`, `--slate #4d6455`), sand background (`#e8dfcf`), and purple accent. Squiggles and trail are `#8f6c9c`, and link text is the deeper `#6e4f7a` for contrast.
- Fonts: Oooh Baby (handwritten labels) and Karla (body).
- Cursor: green pine tree (purple on clickable things). The favicon is the same tree.
- Tabs: About, Highlights, Web Apps, Cartography, Experience, Volunteering, Cats. Off the Clock sits at the bottom of About. On phones, the tab row swipes sideways.
- Project tiles show only the picture, with the title on hover. Each project opens as its own page with no arrows between projects. Photo galleries and slideshows have arrows.
- Off the Clock is a staggered four-column mosaic with a hand-picked plan in `story.js`. Never crop those photos.
- Trail cards overlap gently: each card starts past about 72% of the card before it, with a 52px gap on the same side (`packStops` in `story.js`).
- Critters sit inside each card's top corner. Keep them simple, flat, and muted, with one easy motion. Natalie disliked detailed, multi-color, or "AI-looking" drawings.
- Demo videos have controls and autoplay muted on a loop, except for people who turn off motion. Their softness comes from the original screen recordings, so re-record at a higher resolution to sharpen them.
- Every photo has a description for screen readers (`OC_ALT` and `TRAIL_ALT` in `story.js`).
- Shared links use `images/about/share-card.jpg` (1200x630).

## Decided against

- A resume on the site.
- Live map embeds. Screenshots with an "Open the live app" button are used instead.
- One long scrolling page. Tabs are staying.

## Ideas not done yet

- "Next: [tab]" links at the bottom of each tab, to guide readers through in order.
- A custom domain such as natalietarbox.com.
- Re-recorded, sharper app demo videos.
- Possibly adding the Flood Risk app and Housing Element viewer to Web Apps (never decided).
