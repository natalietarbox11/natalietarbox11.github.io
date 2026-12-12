# Site source

This folder holds the pieces that build the site's `index.html`. GitHub Pages does not publish it, because the folder name starts with an underscore.

## Rebuild the site

```
sh _src/build.sh
```

This refreshes the photo size map, assembles every piece, and writes `index.html` in the repo root. Commit and push to publish.

Start with `NOTES.md` for decisions, writing rules, and open ideas.

## Where things live

- `about.html`: the About text
- `offclock.html`: the Off the Clock heading and line
- `story.html`: the Highlights tab
- `experience.html`: the Experience tab
- `panels.html`: the Volunteering and Cats tabs
- `data.js`: Web Apps, Cartography, Highlights, cat slides, the project viewer, and the photo size map
- `story.js`: the Experience and Volunteering trail text, photos, critter drawings, and the Off the Clock photo list and layout
- `extra.css` and `story.css`: styles added on top of the base template
- `template_v1.html`: the base page, with the header, tabs, footer, and base styles
- `patch_template.py`: applies the page title, search tags, tab names, and intro text to the base page
- `assemble.py`: puts all the pieces together
- `cursor.json`, `topo_symbol.svg`, `geo_s.json`: the cursor, the topo background, and map shapes

## Adding photos

Save the full photo under `images/<folder>/` and a 760px version under `images/<folder>/thumbs/` with the same name, add it to `data.js` or `story.js`, then run the build.
