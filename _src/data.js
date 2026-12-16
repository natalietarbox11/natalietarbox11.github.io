const IMG_SIZES = {"images/about/portrait.jpg":[1050,1400],"images/about/share-card.jpg":[1200,630],"images/about/thumbs/portrait.jpg":[560,700],"images/apps/thumbs/bird-friendly-maple.jpg":[1100,812],"images/apps/thumbs/birdability.jpg":[1100,624],"images/apps/thumbs/cbc-trends.jpg":[1100,618],"images/apps/thumbs/climate-watch.jpg":[1100,685],"images/apps/thumbs/fellowship-storymap.jpg":[1100,576],"images/apps/thumbs/general-plan.jpg":[1100,577],"images/apps/thumbs/gis-newsletter.jpg":[1100,763],"images/apps/thumbs/icm-centers.jpg":[1100,670],"images/apps/thumbs/sunnyvale-hub.jpg":[1100,573],"images/apps/thumbs/trbl-dashboard.jpg":[1100,613],"images/apps/thumbs/zoning.jpg":[1100,577],"images/cats/thumbs/frank-and-winnie.jpg":[525,700],"images/cats/thumbs/frank.jpg":[525,700],"images/cats/thumbs/pitch-slide-1.jpg":[760,428],"images/cats/thumbs/pitch-slide-2.jpg":[760,428],"images/cats/thumbs/pitch-slide-3.jpg":[760,428],"images/cats/thumbs/pitch-slide-4.jpg":[760,428],"images/cats/thumbs/pitch-slide-5.jpg":[760,428],"images/cats/thumbs/pitch-slide-6.jpg":[760,428],"images/cats/thumbs/throwback.jpg":[700,508],"images/cats/thumbs/winnie.jpg":[525,700],"images/maps/thumbs/chaves-dairy.jpg":[1100,765],"images/maps/thumbs/chaves-leases.jpg":[1100,646],"images/maps/thumbs/constitution-marsh.jpg":[850,1100],"images/maps/thumbs/curry-county.jpg":[1100,796],"images/maps/thumbs/dona-ana-crops.jpg":[1100,778],"images/maps/thumbs/dona-ana-pecans.jpg":[1100,685],"images/maps/thumbs/grocery-access.jpg":[850,1100],"images/maps/thumbs/guana-river.jpg":[850,1100],"images/maps/thumbs/hermits-peak.jpg":[1100,604],"images/maps/thumbs/kaibab-inset.jpg":[1093,1100],"images/maps/thumbs/mangum-et.jpg":[1100,443],"images/maps/thumbs/mangum-lst.jpg":[1100,459],"images/maps/thumbs/range-ecologists.jpg":[850,1100],"images/maps/thumbs/salish-sea.jpg":[1100,850],"images/maps/thumbs/slurry-seal-a.jpg":[850,1100],"images/maps/thumbs/slurry-seal-b.jpg":[850,1100],"images/maps/thumbs/sunnyvale-parks.jpg":[850,1100],"images/maps/thumbs/tobacco-1000.jpg":[850,1100],"images/maps/thumbs/tobacco-300.jpg":[850,1100],"images/maps/thumbs/tobacco-500.jpg":[850,1100],"images/maps/thumbs/tobacco-all.jpg":[850,1100],"images/maps/thumbs/tobacco-daycare-1000.jpg":[850,1100],"images/maps/thumbs/tobacco-daycare-500.jpg":[850,1100],"images/maps/thumbs/warm-fire.jpg":[1100,992],"images/offclock/thumbs/acadia-beach.jpg":[700,525],"images/offclock/thumbs/acadia-forest.jpg":[525,700],"images/offclock/thumbs/acadia-summit.jpg":[525,700],"images/offclock/thumbs/acadia-tent.jpg":[525,700],"images/offclock/thumbs/arches.jpg":[525,700],"images/offclock/thumbs/cat-friend.jpg":[525,700],"images/offclock/thumbs/chicken.jpg":[525,700],"images/offclock/thumbs/chile-araucaria.jpg":[570,760],"images/offclock/thumbs/chile-coast.jpg":[525,700],"images/offclock/thumbs/chile-lake.jpg":[525,700],"images/offclock/thumbs/desolation-2.jpg":[700,525],"images/offclock/thumbs/desolation.jpg":[525,700],"images/offclock/thumbs/ghost-ranch.jpg":[700,525],"images/offclock/thumbs/grand-canyon.jpg":[570,760],"images/offclock/thumbs/orcas-dog.jpg":[525,700],"images/offclock/thumbs/orcas-island.jpg":[525,700],"images/offclock/thumbs/oregon-coast.jpg":[525,700],"images/offclock/thumbs/point-reyes.jpg":[525,700],"images/offclock/thumbs/road-trip.jpg":[700,525],"images/offclock/thumbs/savannah-kayak.jpg":[700,525],"images/offclock/thumbs/scotland.jpg":[525,700],"images/offclock/thumbs/sequoia-lake.jpg":[700,525],"images/offclock/thumbs/sequoia-sunset.jpg":[700,525],"images/offclock/thumbs/tar-pits.jpg":[525,700],"images/offclock/thumbs/the-wave.jpg":[525,700],"images/offclock/thumbs/utah-sunset.jpg":[700,525],"images/offclock/thumbs/zion-subway.jpg":[428,760],"images/outreach/thumbs/flyer-injured.jpg":[760,943],"images/outreach/thumbs/flyer-overview.jpg":[760,983],"images/outreach/thumbs/flyer-prevent.jpg":[760,896],"images/outreach/thumbs/sdg-benin.jpg":[760,506],"images/outreach/thumbs/sdg-forests.jpg":[760,506],"images/outreach/thumbs/sdg-palau.jpg":[760,506],"images/outreach/thumbs/sdg-tigers.jpg":[760,506],"images/trail/thumbs/audubon-dangermond.jpg":[700,525],"images/trail/thumbs/audubon-globe.jpg":[700,525],"images/trail/thumbs/audubon-presenting.jpg":[700,323],"images/trail/thumbs/audubon-team.jpg":[760,428],"images/trail/thumbs/chile-chard.jpg":[525,700],"images/trail/thumbs/copr-binoculars.jpg":[525,700],"images/trail/thumbs/copr-docents.jpg":[700,470],"images/trail/thumbs/copr-pelicans.jpg":[700,525],"images/trail/thumbs/copr-plover-chick.jpg":[525,700],"images/trail/thumbs/copr-plover.jpg":[427,760],"images/trail/thumbs/jpl-team.jpg":[760,570],"images/trail/thumbs/kids-in-nature.jpg":[525,700],"images/trail/thumbs/nwf-crossing.jpg":[525,700],"images/trail/thumbs/pct-crew-claws.jpg":[700,525],"images/trail/thumbs/pct-crew-lake.jpg":[700,474],"images/trail/thumbs/pct-crew.jpg":[525,700],"images/trail/thumbs/pct-pickaxe.jpg":[525,700],"images/trail/thumbs/seagrant-crab.jpg":[525,700],"images/trail/thumbs/sedgwick-oaks.jpg":[570,760],"images/trail/thumbs/sprout-up.jpg":[700,525]};
/* =========================================================
   YOUR PROJECTS
   Add, remove or reorder entries here. "group" sets the
   heading a project sits under. Leave "images" empty to show
   a placeholder until you have a picture. The first image is
   the one shown on the card. Small copies live in a "thumbs"
   folder next to each image.
   ========================================================= */
const SV = "City of Sunnyvale", NAS = "National Audubon Society", JPL = "NASA Jet Propulsion Laboratory";

const APPS = [
  { group: NAS, title: "Interactive Centers Mapping", linkNote: "To see each map, scroll down to the section titled “Your Guide to [Center Name]” and click the “Open Center Map” button.", related: "Building Skills and Community StoryMap", video: "images/apps/video/icm.mp4", tools: "Field Maps, Survey123, Experience Builder, Vector Tile Style Editor, ArcGIS Notebooks, OpenAI API", context: "National Audubon Society", year: "2025 – 2026",
    noEmbed: true, link: "https://www.audubon.org/spring-creek-prairie/visit", linkText: "Open the Spring Creek Prairie map",
    moreLinks: [
      ["Aullwood, OH", "https://www.audubon.org/aullwood/visit"],
      ["Beidler Forest, SC", "https://www.audubon.org/beidler-forest/visit"],
      ["Corkscrew Swamp, FL", "https://www.audubon.org/corkscrew"],
      ["Debs Park, CA", "https://www.audubon.org/debs-park/explore#navigation_2"],
      ["The Discovery Center, PA", "https://www.audubon.org/discovery/visit"],
      ["Dogwood Canyon, TX", "https://www.audubon.org/dogwood-canyon/visit"],
      ["Edwin M. Brigham III, ND", "https://www.audubon.org/brigham-sanctuary"],
      ["Grange Insurance, OH", "https://www.audubon.org/grange/visit"],
      ["Green Mountain, VT", "https://www.audubon.org/green-mountain/visit"],
      ["Hog Island, ME", "https://www.audubon.org/hog-island"],
      ["Iain Nicolson at Rowe, NE", "https://www.audubon.org/rowe/visit"],
      ["John James at Mill Grove, PA", "https://www.audubon.org/john-james/visit"],
      ["Little Rock, AR", "https://www.audubon.org/little-rock/visit"],
      ["Mitchell Lake, TX", "https://www.audubon.org/mitchell-lake/visit"],
      ["Montezuma, NY", "https://www.audubon.org/montezuma/visit"],
      ["Pascagoula River, MS", "https://www.audubon.org/pascagoula-river/visit"],
      ["Pine Island, NC", "https://www.audubon.org/pine-island/visit"],
      ["Randall Davey, NM", "https://www.audubon.org/randall-davey/visit"],
      ["Richardson Bay, CA", "https://www.audubon.org/richardson-bay/visit"],
      ["Rio Salado, AZ", "https://www.audubon.org/rio-salado/visit"],
      ["Sabal Palm, TX", "https://www.audubon.org/sabal-palm"],
      ["Seward Park, WA", "https://www.audubon.org/seward-park/visit"],
      ["Silver Bluff, SC", "https://www.audubon.org/silver-bluff/visit"],
      ["Spring Creek Prairie, NE", "https://www.audubon.org/spring-creek-prairie/visit"],
      ["Strawberry Plains, MS", "https://www.audubon.org/strawberry-plains/visit"],
      ["Todd Wildlife Sanctuary, ME", "https://www.audubon.org/todd-wildlife"],
      ["Trinity River, TX", "https://www.audubon.org/trinity-river/visit"]
    ], images: ["images/apps/icm-centers.jpg"],
    description: "Built 24 new interactive visitor maps for Audubon Centers and Sanctuaries as part of Audubon's effort to modernize and standardize their websites, and updated three of the 13 maps from an earlier pilot phase, for a system of 37 maps in all. Maps show trails and visitor amenities including visitor centers, viewpoints, educational exhibits, bathrooms, and more. Trained staff across experience levels to collect data in ArcGIS Field Maps with hands-on sessions, a quickstart guide, and a custom FAQ site, and set up a daily script that flags staff edits for review. Used the OpenAI API to write feature descriptions in one consistent voice, with a human review step before anything went live, and presented the workflow to Esri leadership, including Jack Dangermond." },
  { group: NAS, title: "Bird-Friendly Maple Experience Builder & Dashboard", video: "images/apps/video/bird-friendly-maple.mp4", tools: "Survey123 Connect, ArcGIS Notebooks, Experience Builder, Dashboards, Arcade, Vector Tile Style Editor", context: "National Audubon Society", year: "2025 – 2026",
    link: "https://gis.audubon.org/maple/", images: ["images/apps/bird-friendly-maple.jpg"],
    description: "Built to connect people with maple producers who manage their sugarbush forests using bird-friendly practices across Vermont, New York, Maine, Wisconsin, and Connecticut. Designed a staff survey and a producer survey that feed a public site with a custom basemap, an embedded dashboard, and a daily script that swaps a scarlet tanager placeholder for producer photos as they come in." },
  { group: NAS, title: "Birdability Experience Builder & StoryMap", video: "images/apps/video/birdability.mp4", tools: "StoryMaps, Survey123 Connect, Experience Builder, Arcade", context: "National Audubon Society", year: "2025 – 2026",
    link: "https://gis.audubon.org/birdability/", images: ["images/apps/birdability.jpg"],
    description: "Redesigned the map for accessibility and usability by addressing filtering and unit errors, making feature tables readable on every screen size, rewriting text for screen readers, and adding an at-a-glance summary for each site. Set up a daily script that converts units and fills in the state and country for every new site submitted through the survey." },
  { group: NAS, title: "Enterprise GIS Newsletter StoryMaps", tools: "StoryMaps, Dashboards, Experience Builder, Vector Tile Style Editor, ArcGIS Notebooks, ArcGIS Pro, Arcade", context: "National Audubon Society", year: "2025 – 2026",
    link: "https://data-library-audubon.hub.arcgis.com/pages/gis-newsletters", linkText: "Read the newsletters", images: ["images/apps/gis-newsletter.jpg"],
    description: "Wrote, edited, and published Volume 5 of Audubon's quarterly Enterprise GIS Newsletter (issues 5.1 to 5.5) with my fellowship cohort, built in ArcGIS StoryMaps and covering ArcGIS updates, team highlights, trainings, and tips like working with x,y coordinates and dashboard grouping." },
  { group: NAS, title: "Building Skills and Community StoryMap", related: "Interactive Centers Mapping", context: "Dangermond Fellowship, National Audubon Society", year: "2026", tools: "ArcGIS StoryMaps",
    link: "https://storymaps.arcgis.com/stories/3c078f6d185a4df49440d43a556695e5", linkText: "Open the StoryMap", images: ["images/apps/fellowship-storymap.jpg"],
    description: "Gives an in-depth look at Interactive Centers Mapping, my favorite and most complex project, and at my Dangermond Fellowship as a whole. Presented to the Society for Conservation GIS, Audubon staff, and Jack and Laura Dangermond at Esri headquarters." },
  { group: NAS, title: "California Tricolored Blackbird Dashboard", video: "images/apps/video/trbl.mp4", tools: "Dashboards, Arcade", context: "National Audubon Society", year: "2026",
    link: "", images: ["images/apps/trbl-dashboard.jpg"],
    description: "Built an internal dashboard to track colony trends and statistics for the threatened California tricolored blackbird species, supporting Audubon's work with landowners in the Central Valley. Wrote Arcade expressions to analyze field data in a variety of ways and chart colony behaviors by week. Wrote an SOP so the California team can swap in each new season's data." },
  { group: NAS, title: "Christmas Bird Count Trends Experience Builder", video: "images/apps/video/cbc-trends.mp4", tools: "ArcGIS Pro, Experience Builder, Arcade", context: "National Audubon Society", year: "2025 – 2026",
    link: "https://experience.arcgis.com/experience/1c8c150b58cd408aa0ab4e7353e62674", images: ["images/apps/cbc-trends.jpg"],
    description: "Led a data and interface overhaul of the trends viewer for North America's longest-running community science bird survey, building a clean, authoritative layer and workflow for data updates." },
  { group: NAS, title: "Climate Watch Experience Builder & Dashboard", video: "images/apps/video/climate-watch.mp4", tools: "ArcGIS Pro, Experience Builder, Dashboards", context: "National Audubon Society", year: "2025 – 2026",
    link: "https://experience.arcgis.com/experience/df8e63644679430ba8777d67ec0618c9", images: ["images/apps/climate-watch.jpg"],
    description: "Updated the 2025 dataset for Climate Watch, Audubon's community science program where volunteers survey 12 bird species twice a year to track how birds respond to climate change, and managed the program's data reviewer dashboard and app." },
  { group: SV, title: "GIS Open Data Hub", tools: "ArcGIS Hub, ArcGIS Pro", context: "City of Sunnyvale", year: "2026",
    link: "https://sunnyvale-geohub-cityofsunnyvale.hub.arcgis.com/", images: ["images/apps/sunnyvale-hub.jpg"],
    description: "Led major updates to the city's open data hub, refreshing the interface and datasets and making the site ADA-compliant." },
  { group: SV, title: "Zoning Experience Builder", tools: "Experience Builder, ArcGIS Pro", context: "City of Sunnyvale, Community Development", year: "2026",
    link: "https://experience.arcgis.com/experience/91e1679ff3b943ebbffe2288d789145d", images: ["images/apps/zoning.jpg"],
    description: "Rebuilt the city's Zoning map in Experience Builder with an ADA-compliant interface." },
  { group: SV, title: "General Plan Experience Builder", tools: "Experience Builder, ArcGIS Pro", context: "City of Sunnyvale, Community Development", year: "2026",
    link: "https://experience.arcgis.com/experience/ac037ba839a3418299152e4531db2546", images: ["images/apps/general-plan.jpg"],
    description: "Rebuilt the city's General Plan map in Experience Builder with an ADA-compliant interface." }
];

const MAPS = [
  { group: NAS, title: "Salish Sea Coasts Outreach Map", tools: "ArcGIS Pro, Vector Tile Style Editor", context: "National Audubon Society, Washington Coasts Program", year: "2025", images: ["images/maps/salish-sea.jpg"],
    description: "Designed an education and outreach map for Audubon's Washington coasts program strategy and species handouts, newsletters, and public presentations. Highlighted key estuaries and Important Bird Areas across the Salish Sea, with an inset placing the region in the Pacific Flyway." },
  { group: NAS, title: "Range Ecologist Staff Coverage Map", tools: "ArcGIS Pro, Vector Tile Style Editor", context: "National Audubon Society, Audubon Conservation Ranching", year: "Fall 2025", images: ["images/maps/range-ecologists.jpg"],
    description: "Shows where Audubon Conservation Ranching's 25 range ecologists work across 22 states, for program planning and inventory." },
  { group: NAS, title: "Constitution Marsh Audubon Center Enhancements Map", tools: "ArcGIS Pro, Vector Tile Style Editor", context: "National Audubon Society", year: "2025 – 2026", images: ["images/maps/constitution-marsh.jpg"],
    description: "Lays out phased plans for new accessible trails, an improved hillside viewing area, and a new floating boardwalk at Constitution Marsh in New York." },
  { group: NAS, title: "Guana River System Map", tools: "ArcGIS Pro, Vector Tile Style Editor", context: "National Audubon Society", year: "2025 – 2026", images: ["images/maps/guana-river.jpg"],
    description: "Shows the Guana River system and its waterbodies near Ponte Vedra Beach, Florida, for an outreach presentation." },
  { group: SV, title: "Tobacco Retailer Proximity to Schools and Parks Maps", tools: "ArcGIS Pro, Vector Tile Style Editor", context: "City of Sunnyvale", year: "2026",
    images: ["images/maps/tobacco-all.jpg", "images/maps/tobacco-300.jpg", "images/maps/tobacco-500.jpg", "images/maps/tobacco-1000.jpg", "images/maps/tobacco-daycare-500.jpg", "images/maps/tobacco-daycare-1000.jpg"],
    description: "Built to inform the city's new tobacco retailer ordinance. Shows all 67 tobacco retailers alongside schools and parks with 300, 500, and 1,000 foot buffers. Additional versions include the city's 100 daycare centers and show where retailer buffers overlap with buffers around schools, parks, and daycares." },
  { group: SV, title: "Slurry Seal 2027 Maps", tools: "ArcGIS Pro, Vector Tile Style Editor", context: "City of Sunnyvale", year: "2026", images: ["images/maps/slurry-seal-a.jpg", "images/maps/slurry-seal-b.jpg"],
    description: "Shows the streets and parking lots scheduled for slurry seal in 2027, for public and internal outreach." },
  { group: SV, title: "Sunnyvale Parks and City Facilities Map", tools: "ArcGIS Pro, Vector Tile Style Editor", context: "City of Sunnyvale", year: "2026", images: ["images/maps/sunnyvale-parks.jpg"],
    description: "Shows Sunnyvale's parks, libraries, community centers, Caltrain stations, and other city facilities for public outreach." },
  { group: SV, title: "Grocery Store Access Map", tools: "ArcGIS Pro, Vector Tile Style Editor", context: "City of Sunnyvale", year: "2026", images: ["images/maps/grocery-access.jpg"],
    description: "Shows the areas within reach of convenience stores, neighborhood markets, and supermarkets to help the city prioritize where new grocery stores are needed." },
  { group: JPL, title: "Curry County Satellite Data and the US Drought Monitor Map", tools: "QGIS, RStudio", context: JPL, year: "Summer 2023", images: ["images/maps/curry-county.jpg"],
    description: "Compares ECOSTRESS Evaporative Stress Index with US Drought Monitor categories through 2022, showing how much more detail the satellite data captures for grain and corn fields." },
  { group: JPL, title: "Dairy Farms and Rangeland in Chaves County Maps", tools: "QGIS, RStudio", context: JPL, year: "Summer 2023", images: ["images/maps/chaves-dairy.jpg", "images/maps/chaves-leases.jpg"],
    description: "Shows plant water stress around dairy farms and active State Land Office agricultural leases in the New Mexico county with the most dairy cattle." },
  { group: JPL, title: "Doña Ana Pecan Fields Maps", tools: "QGIS, RStudio", context: JPL, year: "Summer 2023", images: ["images/maps/dona-ana-crops.jpg", "images/maps/dona-ana-pecans.jpg"],
    description: "Breaks down drought by crop type and tracks pecan field water stress season by season through 2022 in the top pecan-producing county in the US." },
  { group: JPL, title: "Hermit's Peak and Calf Canyon Fire Map", tools: "QGIS, RStudio", context: JPL, year: "Summer 2023", images: ["images/maps/hermits-peak.jpg"],
    description: "Compares plant water stress in the year before New Mexico's largest wildfire with post-fire soil burn severity, to explore whether plant water stress can flag fire-prone areas." },
  { group: JPL, title: "North Kaibab Ranger District Map", tools: "QGIS, RStudio", context: JPL, year: "Spring 2024", images: ["images/maps/kaibab-inset.jpg"],
    description: "Locates the 2020 Mangum wildfire and the 2019 J/R West prescribed burn in northern Arizona, the case study for my fire management analysis with the U.S. Forest Service." },
  { group: JPL, title: "Mangum Fire Land Surface Temperature and Vegetation Map", tools: "QGIS, RStudio", context: JPL, year: "Spring 2024", images: ["images/maps/mangum-lst.jpg"],
    description: "Tracks weekly ECOSTRESS land surface temperature before, during, and after the Mangum wildfire, next to the vegetation types it burned through." },
  { group: JPL, title: "Mangum Fire Evapotranspiration and Burn Severity Map", tools: "QGIS, RStudio", context: JPL, year: "Spring 2024", images: ["images/maps/mangum-et.jpg"],
    description: "Compares ECOSTRESS evapotranspiration with burn severity across the fire. The prescribed burn area stands out as the only patch showing both unburned and greener conditions after the wildfire." },
  { group: JPL, title: "Warm Fire Burn Scar Map", tools: "QGIS, RStudio", context: JPL, year: "Spring 2024", images: ["images/maps/warm-fire.jpg"],
    description: "Shows the 2006 Warm Fire scar still visible in evapotranspiration imagery 18 years later, pointing to the next case study for this work." }
];

/* Highlights on the About tab: [tab, title] pairs, in the order shown */
const HIGHLIGHTS = [
  ["app", "Interactive Centers Mapping"], ["app", "Bird-Friendly Maple Experience Builder & Dashboard"], ["app", "Birdability Experience Builder & StoryMap"],
  ["map", "Salish Sea Coasts Outreach Map"], ["app", "Enterprise GIS Newsletter StoryMaps"], ["app", "Building Skills and Community StoryMap"],
  ["map", "Tobacco Retailer Proximity to Schools and Parks Maps"], ["fire", "New Mexico and Arizona Wildfire Maps"]
];
const FIRE_MAPS = ["Hermit's Peak and Calf Canyon Fire Map", "North Kaibab Ranger District Map", "Mangum Fire Land Surface Temperature and Vegetation Map",
  "Mangum Fire Evapotranspiration and Burn Severity Map", "Warm Fire Burn Scar Map"];

const CAT_SLIDES = [1, 2, 3, 4, 5, 6].map((n) => `images/cats/pitch-slide-${n}.jpg`);

/* ---------- Rendering (no need to edit below) ---------- */
const placeholder = (label) =>
  `<div class="ph"><svg class="topo" aria-hidden="true"><use href="#topo"/></svg><span>${label}</span></div>`;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const thumb = (p) => p.replace(/\/([^/]+)$/, "/thumbs/$1");
const metaLine = (x) => esc([x.context, x.year].filter(Boolean).join(", "));
function grouped(list, render, wrapClass) {
  const groups = [...new Set(list.map((x) => x.group))];
  return groups.map((g) => `<h3 class="group-label">${esc(g)}</h3>
    <div class="${wrapClass}">${list.map((x, i) => [x, i]).filter(([x]) => x.group === g).map(([x, i]) => render(x, i)).join("")}</div>`).join("");
}


/* Tiles: just the picture. The title shows on hover, and the words live in the viewer */
const dims = (p) => { const s = IMG_SIZES[p]; return s ? ` width="${s[0]}" height="${s[1]}"` : ""; };
const zoomImg = (src, alt) => `<span class="zoom"><img src="${esc(thumb(src))}"${dims(thumb(src))} alt="${esc(alt)}" loading="lazy"></span>`;
const moreList = (x) => `<div class="more-links"><p class="more-title">${x.moreLinks.length} maps (24 built, 3 updated)</p>
  <p class="more-note">To see each map, scroll down to the section titled “Your Guide to [Center Name]” and click the “Open Center Map” button.</p>
  <ul>${x.moreLinks.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join("")}</ul></div>`;
const live = () => false;
function tile(x, i, kind, cls = "") {
  const pic = x.images.length ? zoomImg(x.images[0], x.title) : `<span class="zoom">${placeholder("")}</span>`;
  return `<button class="tile ${x.images.length ? "" : "no-pic"} ${cls}" type="button" data-kind="${kind}" data-i="${i}" aria-label="${esc(x.title)}">
    ${pic}
    <span class="tile-hover"><span class="tile-title">${esc(x.title)}</span></span>
    ${x.moreLinks ? `<span class="more">${x.moreLinks.length} maps</span>` : x.images.length > 1 ? `<span class="more">${x.images.length} ${x.unit || "maps"}</span>` : ""}
  </button>`;
}
document.getElementById("map-grid").innerHTML = grouped(MAPS, (m, i) => tile(m, i, "map"), "tiles");
document.getElementById("app-list").innerHTML = grouped(APPS, (a, i) => tile(a, i, "app"), "tiles");
document.getElementById("app-list").classList.remove("apps");

/* Every project in a tab becomes one viewer sequence. Live apps open as the real app. */
function captioned(list) {
  const items = [], first = [];
  list.forEach((x) => {
    first.push(items.length);
    const base = { title: x.title, meta: [x.context, (x.year || "").replace(/ – /g, "\u00a0–\u00a0")].filter(Boolean).join(", "), desc: x.description,
      tools: x.tools || "", video: x.video || "", link: x.link, linkText: x.link ? (x.linkText || "Open the live app") : "", more: x.moreLinks ? moreList(x) : "", related: x.related || "", linkNote: x.linkNote || "" };
    if (live(x)) items.push({ ...base, embed: x.link, linkText: "Open in a new tab" });
    else if (x.video) items.push({ ...base, src: x.images[0], video: x.video });
    else items.push({ ...base, src: x.images[0] || null, images: x.images });
  });
  return { items, first };
}
const MAP_VIEW = captioned(MAPS), APP_VIEW = captioned(APPS);

/* Highlights */
const byTitle = (list, t) => list.find((x) => x.title === t);
const HL = HIGHLIGHTS.map(([k, t]) => {
  if (k === "fire") { const ms = FIRE_MAPS.map((f) => byTitle(MAPS, f));
    return { group: JPL, title: t, context: JPL, year: "2023 – 2024", images: ms.flatMap((m) => m.images), tools: "QGIS, RStudio",
      description: "Five wildfire maps from my remote sensing research at NASA JPL, covering New Mexico's Hermit's Peak and Calf Canyon Fire and Arizona's Mangum and Warm fires. Each map's full description is on the Cartography tab." }; }
  return byTitle(k === "app" ? APPS : MAPS, t);
});
const HL_VIEW = { items: [], first: [] };
HL.forEach((x) => { HL_VIEW.first.push(HL_VIEW.items.length); HL_VIEW.items.push(...captioned([x]).items); });
const HL_WIDE = [];
document.getElementById("highlight-grid").innerHTML = grouped(HL, (x, i) => tile(x, i, "hl"), "tiles");

/* Slideshow: one picture at a time with arrows on the picture. Used for the cat slides and multi-map projects. */
function slideshow(srcs, alt) {
  return `<div class="ss" data-n="0" data-slides="${esc(JSON.stringify(srcs))}">
    <img src="${esc(srcs[0])}" alt="${esc(alt)}">
    <button class="ss-prev" type="button" aria-label="Previous"></button>
    <button class="ss-next" type="button" aria-label="Next"></button>
    <span class="ss-count">1 / ${srcs.length}</span></div>`;
}
function ssGo(box, k) {
  const srcs = JSON.parse(box.dataset.slides), n = (+box.dataset.n + k + srcs.length) % srcs.length;
  box.dataset.n = n;
  box.querySelector("img").src = srcs[n];
  box.querySelector(".ss-count").textContent = `${n + 1} / ${srcs.length}`;
}
document.addEventListener("click", (e) => {
  const b = e.target.closest(".ss-prev, .ss-next");
  if (!b) return;
  e.stopPropagation();
  ssGo(b.closest(".ss"), b.classList.contains("ss-next") ? 1 : -1);
});
const preload = (srcs) => srcs.forEach((s) => { new Image().src = s; });

/* Cats */
const CAT_PHOTOS = ["images/cats/winnie.jpg", "images/cats/frank-and-winnie.jpg", "images/cats/frank.jpg"];
const CAT_TALK = { title: "Intercultural Lessons from Chilean Cats Presentation", unit: "slides", images: CAT_SLIDES,
  description: "I was very fortunate to live with three cats in my Chilean homestay, and they made my experience so special that I made a whole presentation about them!" };
document.getElementById("cat-talk").innerHTML = tile(CAT_TALK, 0, "talk");

/* The viewer. Photos open on their own. Projects open as a full page: title, the map or live app, then the words. */
const TAB_IDS = { "About": "about", "Highlights": "highlights", "Web Apps": "apps", "Cartography": "cartography", "Experience": "experience", "Volunteering": "volunteering", "Cats": "cats" };
const tabLinks = (h) => h.replace(/\b(About|Highlights|Web Apps|Cartography|Experience|Volunteering|Cats) tab/g, (m, t) => `<a class="tab-link" href="#${TAB_IDS[t]}">${t}</a> tab`);
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const lb = document.getElementById("lightbox");
lb.addEventListener("click", (e) => { if (e.target.closest('a[href^="#"]')) lb.close(); });
let LB = [], LBi = 0;
function lbRender() {
  const it = LB[LBi], page = !!it.title;
  lb.classList.toggle("bare", !page);
  lb.classList.remove("full");
  document.getElementById("lb-head").innerHTML = page ? `<p class="lb-cat">${esc(it.meta || "")}</p><h3>${esc(it.title)}</h3>
    ${it.link ? `<a class="go go-top" href="${esc(it.link)}" target="_blank" rel="noopener">${esc(it.linkText)}</a>` : ""}${it.linkNote ? `<p class="lb-linknote">${esc(it.linkNote)}</p>` : ""}` : "";
  document.getElementById("lb-img").innerHTML = it.embed
    ? `<iframe src="${esc(it.embed)}" title="${esc(it.title)}" loading="lazy" allow="geolocation; fullscreen" allowfullscreen></iframe>`
    : it.video ? `<video src="${esc(it.video)}" poster="${esc(it.src || "")}" aria-label="${esc(it.title || it.alt || "")}" ${REDUCED ? "" : "autoplay "}muted loop playsinline controls></video>`
    : it.images && it.images.length > 1 ? slideshow(it.images, it.title)
    : it.src ? `<img src="${esc(it.src)}" alt="${esc(it.title || it.alt || "")}">` : placeholder("Image coming soon");
  document.getElementById("lb-cap").innerHTML = page ? `${it.desc ? `<p>${tabLinks(esc(it.desc))}</p>` : ""}${it.related ? `<p class="lb-related">Related project: <button type="button" class="rel-link" data-rel="${esc(it.related)}">${esc(it.related)}</button></p>` : ""}${it.more || ""}
    ${it.tools ? `<p class="lb-tools"><strong>Tools:</strong> ${esc(it.tools)}</p>` : ""}
    ${it.src ? `<p class="meta lb-hint">${it.video ? "Use the video controls to pause it or see it full screen." : "Click the image to see it full screen."}</p>` : ""}` : "";
  const vid = document.querySelector("#lb-img video");

  const im = document.querySelector("#lb-img img");
  if (im && page) im.addEventListener("click", () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (im.requestFullscreen) im.requestFullscreen().catch(() => lb.classList.toggle("full"));
    else if (im.webkitRequestFullscreen) im.webkitRequestFullscreen();
    else lb.classList.toggle("full");
  });
  document.getElementById("lb-count").textContent = LB.length > 1 ? `${LBi + 1} / ${LB.length}` : "";
  lb.querySelectorAll(".lb-prev, .lb-next").forEach((b) => (b.hidden = LB.length < 2));
  lb.scrollTop = 0;
  if (it.images && it.images.length > 1) preload(it.images);
  [1, -1].forEach((k) => { const n = LB[(LBi + k + LB.length) % LB.length]; if (n.src) new Image().src = n.src; });
}
function openLightbox(items, i = 0) {
  LB = items.map((x) => (typeof x === "string" ? { src: x } : x)); LBi = i;
  lbRender(); if (!lb.open) { lb.showModal(); document.body.style.overflow = "hidden"; }
}
const lbStep = (k) => { LBi = (LBi + k + LB.length) % LB.length; lbRender(); };
lb.querySelector(".lb-prev").addEventListener("click", () => lbStep(-1));
lb.querySelector(".lb-next").addEventListener("click", () => lbStep(1));
lb.querySelector(".lb-close").addEventListener("click", () => lb.close());
lb.addEventListener("close", () => { document.body.style.overflow = ""; document.getElementById("lb-img").innerHTML = ""; });
lb.addEventListener("click", (e) => { if (lb.classList.contains("bare") && (e.target === lb || e.target.matches(".lb-page, .lb-img"))) lb.close(); });
lb.addEventListener("keydown", (e) => {
  const k = e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
  if (!k) return;
  const ss = lb.querySelector("#lb-img .ss");
  if (ss) ssGo(ss, k); else if (LB.length > 1) lbStep(k);
});

document.addEventListener("click", (e) => {
  const r = e.target.closest("[data-rel]");
  if (r) { const j = APPS.findIndex((a) => a.title === r.dataset.rel); if (j > -1) openLightbox(APP_VIEW.items, APP_VIEW.first[j]); return; }
  const b = e.target.closest("[data-kind]");
  if (!b) return;
  const i = +b.dataset.i;
  if (b.dataset.kind === "map") openLightbox(MAP_VIEW.items, MAP_VIEW.first[i]);
  if (b.dataset.kind === "app") openLightbox(APP_VIEW.items, APP_VIEW.first[i]);
  if (b.dataset.kind === "cat") openLightbox(CAT_PHOTOS, i);
  if (b.dataset.kind === "portrait") openLightbox(["images/about/portrait.jpg"]);
  if (b.dataset.kind === "hl") openLightbox(HL_VIEW.items, HL_VIEW.first[i]);
  if (b.dataset.kind === "talk") openLightbox(captioned([CAT_TALK]).items);
});

/* Phones: keep the chosen tab in view in the swipeable tab row */
function showActiveTab() {
  const list = document.querySelector('[role="tablist"]'), t = list && list.querySelector('[aria-selected="true"]');
  if (!t || list.scrollWidth <= list.clientWidth) return;
  const left = t.offsetLeft - list.offsetLeft, right = left + t.offsetWidth;
  if (left < list.scrollLeft || right > list.scrollLeft + list.clientWidth - 28) list.scrollLeft = Math.max(0, right - list.clientWidth + 40);
}
document.querySelectorAll('[role="tab"]').forEach((t) => t.addEventListener("click", () => requestAnimationFrame(showActiveTab)));
window.addEventListener("hashchange", () => requestAnimationFrame(showActiveTab));
window.addEventListener("load", showActiveTab);
