/* =========================================================
   YOUR STORY
   Newest first. Each stop has a short tagline, and "critter"
   picks the little animation that plays when it scrolls into view.
   ========================================================= */
const STORIES = [
  { when: "Aug 2026 – Present", role: "GIS Specialist", org: "City of Sunnyvale", critter: "pin",
    text: "Building accessible public maps and web apps and keeping the city's GIS data current across ArcGIS Online and Enterprise. Rebuilt the city's Zoning and General Plan maps with ADA-compliant interfaces, led updates to the open data hub, and made a map series to inform a new tobacco retailer ordinance. Teach and mentor five GIS interns.",
    more: 'See my work on the <a href="#apps">Web Apps</a> and <a href="#cartography">Cartography</a> tabs' },
  { when: "Jun 2025 – Jun 2026", role: "Dangermond Fellow", org: "National Audubon Society", critter: "bird",
    text: "Building conservation GIS web apps and outreach maps that connect people with birds, public nature centers, and community science initiatives within the Enterprise GIS Team. Developed and managed over 30 public and internal GIS applications across the Esri Suite to support conservation planning and outreach. Administered the organization's ArcGIS Online environment of over 850 users and served as primary GIS Helpdesk contact. Built 24 of the 37 interactive visitor maps in a system for Audubon Centers and Sanctuaries and trained staff to leverage ArcGIS as both developers and end-users. Wrote issues of Audubon's quarterly Enterprise GIS Newsletter and presented my work to the Society for Conservation GIS and Jack and Laura Dangermond at Esri headquarters.", images: ["images/trail/audubon-dangermond.jpg", "images/trail/audubon-presenting.jpg", "images/trail/audubon-globe.jpg", "images/trail/audubon-team.jpg"],
    more: 'See my work on the <a href="#apps">Web Apps</a> and <a href="#cartography">Cartography</a> tabs' },
  { when: "Dec 2021 – Jun 2024", role: "Coastal Conservation Docent", org: "Coal Oil Point Reserve", critter: "plover",
    text: "Leading outreach and education programs that engaged local communities in protecting federally listed shorebirds like the western snowy plover and California least tern. Shared habitat protection guidelines with visitors and supported monitoring of snowy plover nests and chick development. Led tours and educational groups around the reserve to build community knowledge of threatened shorebird species and protection efforts.", images: ["images/trail/copr-pelicans.jpg", "images/trail/copr-plover-chick.jpg", "images/trail/copr-binoculars.jpg", "images/trail/video/copr-plover.mp4"] },
  { when: "Feb 2024 – May 2024", role: "GIS Research Assistant", org: "Environmental Markets Lab (emLab), UC Santa Barbara", critter: "scroll",
    text: "Digitizing hand-drawn historical maps of Chile to inform land-use research in Mapuche Indigenous territories. Onboarded additional GIS research assistants to expand the project team. Produced an authoritative GIS dataset used to study governmental land-use exploitation within Mapuche communities." },
  { when: "Jun 2023 – Aug 2023, Jan 2024 – May 2024", role: "GIS Research Intern", org: "NASA Jet Propulsion Laboratory", critter: "satellite",
    text: "Analyzing NASA remote sensing data to support agricultural drought research in low-income communities and wildfire and prescribed burn research for the U.S. Forest Service. Mapped drought in New Mexico's top three farming counties with ECOSTRESS data for the New Mexico Office of the State Engineer, and performed case studies on how wildfire and prescribed burning shaped forest recovery in Arizona's North Kaibab Ranger District.",
    images: ["images/trail/jpl-team.jpg"],
    more: 'See my work on the <a href="#cartography">Cartography</a> tab' },
  { when: "Mar 2023 – Jun 2023", role: "Marine Research Assistant", org: "California Sea Grant", critter: "crab",
    text: "Studying how parasitic barnacles affect local crab species and the ecological ripple effects across their range along the California coast. Developed laboratory techniques for parasite dissection and classification and cared for the affected crabs.", images: ["images/trail/seagrant-crab.jpg"] },
  { when: "Sep 2022 – Dec 2022", role: "Prescribed Burn Research Assistant", org: "Bren School of Environmental Science & Management, UC Santa Barbara", critter: "leaf",
    images: ["images/trail/sedgwick-oaks.jpg"],
    text: "Assessing oak tree health before a CAL FIRE-funded prescribed burn at Sedgwick Reserve, California, to support oak tree resilience research. Field data was used to evaluate the burn's ecological impacts within the oak tree forest and identify future prescribed burn sites." },
  { when: "Jun 2022 – Aug 2022", role: "Trail Restoration Crew Member", org: "AmeriCorps", critter: "sign",
    text: "Backpacking in national forest wilderness to restore degraded stretches of the Pacific Crest Trail in California to improve ecological health and safe recreation practices. The U.S. Forest Service made a mini documentary about our crew's work, funded by the Great American Outdoors Act Legacy Restoration Fund.", more: '<a href="https://www.youtube.com/watch?v=USH_YgL8ZCk" target="_blank" rel="noopener">Watch the Forest Service documentary</a>', images: ["images/trail/pct-crew-lake.jpg", "images/trail/pct-crew.jpg", "images/trail/pct-pickaxe.jpg", "images/trail/pct-crew-claws.jpg"] },
  { when: "Feb 2021 – Jun 2022", role: "Bird Collisions Research Intern", org: "UCSB Geography", critter: "window",
    text: "Collecting migrational bird-window collision data on the UC Santa Barbara campus to propose bird-safe retrofits to university leadership. Produced a public flyer series to raise awareness of our project and bird-window collisions, how to prevent collisions at home, and what to do if you find an injured bird.",
    images: ["images/outreach/flyer-overview.jpg", "images/outreach/flyer-prevent.jpg", "images/outreach/flyer-injured.jpg"] },
  { when: "Jun 2021 – Nov 2021", role: "Environmental Outreach Intern", org: "NASA", critter: "globe",
    text: "Writing and designing public outreach one-pagers on NASA Applied Sciences projects advancing the UN Sustainable Development Goals across 14 countries to provide non-technical insight into project statuses. The series covered project topics including ecological forecasting, aquaculture siting, invasive plant management, habitat mapping, and forest resilience.",
    images: ["images/outreach/sdg-palau.jpg", "images/outreach/sdg-benin.jpg", "images/outreach/sdg-tigers.jpg", "images/outreach/sdg-forests.jpg"] }
];

/* Volunteer roles get their own trail on the Volunteering tab */
const VOLUNTEERING = [
  { when: "Feb 2025 – Oct 2025", role: "Wildlife and Habitat Connectivity Volunteer", org: "National Wildlife Federation", critter: "paws",
    text: "Sharing the story of the Wallis Annenberg Wildlife Crossing at community events like P-22 Day, honoring a famous Los Angeles mountain lion who lived in Griffith Park. Studied the crossing and Southern California land connectivity to share the project with the public.", images: ["images/trail/nwf-crossing.jpg"] },
  { when: "Mar 2022 – Jun 2024", role: "Lead Environmental Educator", org: "Sprout Up", critter: "sprout",
    text: "Leading hands-on environmental science and civic engagement lessons for elementary students to build young stewardship. Designed lesson plans, managed classroom logistics, and supervised a team of volunteer educators throughout the school year.", images: ["images/trail/sprout-up.jpg"] },
  { when: "Sep 2023 – Dec 2023", role: "Gardener", org: "Pontificia Universidad Católica de Chile", critter: "araucaria",
    text: "Volunteering as a gardener while studying social-ecological sustainability in Chile. Worked with Indigenous communities on place-based conservation and studied community gardens as sources of shared resilience through participatory mapping, gardening, and interviews with Mapuche women gardeners.", images: ["images/trail/chile-chard.jpg"] },
  { when: "Sep 2022 – Dec 2022", role: "Civic Science Educator", org: "Kids in Nature", critter: "seastar",
    text: "Designing and leading outdoor marine science lessons for fifth grade students. Developed lesson plans on topics including coastal dune plant adaptations and oil rig decommissioning strategies in Santa Barbara.", images: ["images/trail/kids-in-nature.jpg"] },
  { when: "Sep 2021 – Dec 2021", role: "Coastal Conservation Volunteer", org: "Coal Oil Point Reserve", critter: "plover",
    text: "Leading outreach and education programs that engaged local communities in protecting federally listed shorebirds like the western snowy plover and California least tern. Transitioned into a paid role after first volunteering." }
];

/* ---------- Critters ----------
   One small, cute character per stop, each doing one simple thing. */
const S = "#526a5a", P = "#8f6c9c", G = "#6f8a68", D = "#c4975a", SAND = "#d8c3a0", SHELL = "#fdfbf8";

const CRITTERS = {
  pin: `<svg width="44" height="60" viewBox="0 0 44 60">
    <ellipse class="shadow" cx="22" cy="55" rx="8" ry="2.6" fill="rgba(47,74,58,.22)"/>
    <g class="drop"><path d="M22 54 C15 43 8 36 8 24 A14 14 0 1 1 36 24 C36 36 29 43 22 54Z" fill="${P}"/><circle cx="22" cy="24" r="5.5" fill="${SHELL}"/></g></svg>`,

  bird: `<svg width="60" height="40" viewBox="0 0 60 40"><g fill="${S}">
    <path class="fly-in" style="--i:0" d="M6 24 Q13 15 21 22 Q29 15 36 24 Q28 20 21 27 Q14 20 6 24Z"/>
    <path class="fly-in" style="--i:1" d="M34 12 Q39 6 45 11 Q51 6 56 12 Q50 9 45 14 Q40 9 34 12Z"/></g></svg>`,

  paws: `<svg width="64" height="46" viewBox="0 0 64 46"><g class="seq" fill="${S}" opacity=".85">${[[11,32],[31,14],[53,30]].map(([x,y],n) =>
    `<g style="--i:${n}" transform="translate(${x} ${y}) rotate(70)"><ellipse cx="0" cy="3" rx="5.5" ry="4.5"/><circle cx="-6" cy="-4" r="2"/><circle cx="-2" cy="-7" r="2"/><circle cx="2.5" cy="-7" r="2"/><circle cx="6.5" cy="-4" r="2"/></g>`).join("")}</g></svg>`,

  sprout: `<svg width="50" height="56" viewBox="0 0 50 56">
    <ellipse cx="25" cy="51" rx="14" ry="4" fill="#b89c74"/>
    <path class="grow" d="M25 50 L25 26" stroke="${G}" stroke-width="3" stroke-linecap="round"/>
    <path class="grow late" d="M25 35 Q13 34 11 23 Q22 23 25 35Z" fill="#8bb174"/>
    <path class="grow later" d="M25 29 Q28 17 40 16 Q39 28 25 29Z" fill="#8bb174"/></svg>`,

  plover: `<svg width="64" height="46" viewBox="0 0 64 46"><g class="seq" stroke="${S}" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".9">${[[11,32],[31,16],[53,30]].map(([x,y],n) =>
    `<g style="--i:${n}" transform="translate(${x} ${y}) rotate(70)"><path d="M0 4 L0 -7 M0 -1 L-6 -7 M0 -1 L6 -7"/></g>`).join("")}</g></svg>`,


  scroll: `<svg width="60" height="44" viewBox="0 0 60 44"><g class="unroll">
    <path d="M4 8 L20 4 L20 38 L4 42Z" fill="#d8c3a0"/><path d="M20 4 L38 8 L38 42 L20 38Z" fill="#e8dcc3"/><path d="M38 8 L56 4 L56 38 L38 42Z" fill="#d8c3a0"/>
    <path d="M9 32 C16 26 22 30 28 22 S42 16 50 12" fill="none" stroke="${P}" stroke-width="1.8" stroke-dasharray="1 4" stroke-linecap="round"/></g></svg>`,

  satellite: `<svg width="60" height="44" viewBox="0 0 60 44"><g class="tilt-in"><g transform="rotate(-18 30 22)">
    <rect x="4" y="16" width="16" height="12" rx="1" fill="${S}"/><rect x="40" y="16" width="16" height="12" rx="1" fill="${S}"/>
    <path d="M20 22 L40 22" stroke="${S}" stroke-width="2"/><rect x="24" y="14" width="12" height="16" rx="2" fill="${D}"/></g></g></svg>`,

  araucaria: `<svg width="56" height="64" viewBox="0 0 56 64"><g class="grow" stroke-linecap="round" fill="none">
    <path d="M28 62 L28 16" stroke="#7a5a3a" stroke-width="3"/>
    <path d="M5 36 C12 41 21 39 28 33 C35 39 44 41 51 36" stroke="${G}" stroke-width="3.4"/>
    <path d="M10 26 C16 30 23 28 28 23 C33 28 40 30 46 26" stroke="${G}" stroke-width="3.2"/>
    <path d="M16 17 C20 19 25 18 28 14 C31 18 36 19 40 17" stroke="${G}" stroke-width="3"/>
    <g fill="${G}"><circle cx="5" cy="35" r="2"/><circle cx="51" cy="35" r="2"/><circle cx="10" cy="25" r="1.8"/><circle cx="46" cy="25" r="1.8"/><circle cx="28" cy="10" r="2.6"/></g></g></svg>`,

  crab: `<svg width="60" height="42" viewBox="0 0 60 42"><g class="scuttle">
    <g fill="none" stroke="#b9805f" stroke-linecap="round" stroke-linejoin="round" stroke-width="2.4">
      <path d="M24 26 L13 28 L9 33 M25 28.5 L15 32.5 L12 38 M36 26 L47 28 L51 33 M35 28.5 L45 32.5 L48 38"/>
      <path d="M24 21 L16 14.5 M36 21 L44 14.5" stroke-width="2.8"/>
      <path d="M27 18 L26 13 M33 18 L34 13" stroke-width="1.8"/></g>
    <g fill="#b9805f"><circle cx="14" cy="11" r="5"/><circle cx="46" cy="11" r="5"/><ellipse cx="30" cy="25" rx="13" ry="8"/></g>
    <g fill="#3d2f27"><circle cx="26" cy="12.5" r="1.7"/><circle cx="34" cy="12.5" r="1.7"/></g>
    <g fill="#e2b58f"><circle cx="24.5" cy="24" r="1.3"/><circle cx="30" cy="21.5" r="1.3"/><circle cx="35.5" cy="24" r="1.3"/></g></g></svg>`,

  leaf: `<svg width="48" height="48" viewBox="0 0 48 48"><g class="blow">
    <path d="M24 4 C28 5 26 10 30 11 C35 11 33 17 30 18 C35 19 35 25 30 26 C33 30 28 34 25 36 L24 44 L23 36 C20 34 15 30 18 26 C13 25 13 19 18 18 C15 17 13 11 18 11 C22 10 20 5 24 4Z" fill="${G}"/>
    <path d="M24 8 L24 42" stroke="#58704f" stroke-width="1.3" stroke-linecap="round"/></g></svg>`,

  seastar: `<svg width="52" height="52" viewBox="0 0 52 52"><g class="spin">
    <path d="M26 7 L30.5 20 L45 20.5 L33.5 29 L37.5 43 L26 34.5 L14.5 43 L18.5 29 L7 20.5 L21.5 20 Z" fill="#c9926a" stroke="#c9926a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
    <g fill="#ecc98f"><circle cx="26" cy="13" r="1.6"/><circle cx="40" cy="21.5" r="1.6"/><circle cx="35" cy="38" r="1.6"/><circle cx="17" cy="38" r="1.6"/><circle cx="12" cy="21.5" r="1.6"/><circle cx="26" cy="26" r="2.2"/></g></g></svg>`,

  sign: `<svg width="60" height="60" viewBox="0 0 60 60"><g class="grow">
    <rect x="27" y="20" width="6" height="38" rx="1.5" fill="#8a6a4a"/>
    <path d="M8 12 L44 12 L52 20 L44 28 L8 28Z" fill="#a9825a"/>
    <text x="27" y="24.5" text-anchor="middle" font-family="Karla, sans-serif" font-weight="600" font-size="11" fill="${SHELL}">PCT</text></g></svg>`,

  window: `<svg width="56" height="56" viewBox="0 0 56 56">
    <rect x="6" y="6" width="44" height="44" rx="2" fill="#dbe6d6" stroke="${S}" stroke-width="2.2"/>
    <path d="M28 6 L28 50 M6 28 L50 28" stroke="${S}" stroke-width="2.2"/>
    <g class="seq-fast" fill="${P}">${[11,17,23,33,39,45].flatMap((x) => [11,17,23,33,39,45].map((y) => [x, y])).map(([x,y],n) => `<circle style="--i:${n % 6 + Math.floor(n / 6)}" cx="${x}" cy="${y}" r="1.4"/>`).join("")}</g></svg>`,


  globe: `<svg width="52" height="52" viewBox="0 0 52 52"><g class="spin" fill="none" stroke="${S}" stroke-width="2">
    <circle cx="26" cy="26" r="20" fill="#dbe6d6"/><ellipse cx="26" cy="26" rx="9" ry="20"/><path d="M6 26 L46 26 M9.5 16 L42.5 16 M9.5 36 L42.5 36"/></g></svg>`
};

/* ---------- Trails ---------- */
const TRAIL_ALT = { "images/trail/audubon-dangermond.jpg": "Dangermond Fellows with Jack Dangermond", "images/trail/audubon-presenting.jpg": "Presenting my work to Esri leadership", "images/trail/audubon-globe.jpg": "Dangermond Fellows at Esri headquarters", "images/trail/audubon-team.jpg": "Birding at the Debs Park Audubon Center in Los Angeles, CA", "images/trail/copr-pelicans.jpg": "Walking along the water at Coal Oil Point Reserve", "images/trail/copr-plover-chick.jpg": "Just-hatched baby plover chick", "images/trail/copr-binoculars.jpg": "Using binoculars at Coal Oil Point Reserve", "images/trail/video/copr-plover.mp4": "Baby plover chick snuggles under the parent for warmth", "images/trail/jpl-team.jpg": "NASA JPL Earth Science GIS team", "images/trail/seagrant-crab.jpg": "Small crab found in Santa Barbara, CA", "images/trail/sedgwick-oaks.jpg": "Measuring an oak tree at Sedgwick Reserve, CA", "images/trail/pct-crew-lake.jpg": "Trail crew sitting along restored trail section", "images/trail/pct-crew.jpg": "Trail crew sitting on newly-built rock steps", "images/trail/pct-pickaxe.jpg": "Digging a hole to install a rock step", "images/trail/pct-crew-claws.jpg": "Sitting on top of a newly-built rock step", "images/outreach/flyer-overview.jpg": "Bird-window collisions project overview flyer", "images/outreach/flyer-prevent.jpg": "How to prevent collisions at home flyer", "images/outreach/flyer-injured.jpg": "What to do if you find an injured bird flyer", "images/outreach/sdg-palau.jpg": "Aquaculture in Palau one-pager", "images/outreach/sdg-benin.jpg": "Forest health in Benin flyer", "images/outreach/sdg-tigers.jpg": "Biodiversity mapping in tiger range states flyer", "images/outreach/sdg-forests.jpg": "Forest resilience in the United States flyer", "images/trail/nwf-crossing.jpg": "Standing near the Wallis Annenberg Wildlife Crossing", "images/trail/sprout-up.jpg": "Teaching a lesson on Indigenous environmental justice", "images/trail/chile-chard.jpg": "Holding harvested chard", "images/trail/kids-in-nature.jpg": "Student examining a tidepool" };
const trailAlt = (p) => TRAIL_ALT[p] || "";
const isVid = (p) => /\.mp4$/.test(p);
const posterOf = (p) => (isVid(p) ? p.replace(/video\/([^/]+)\.mp4$/, "$1.jpg") : p);
function buildTrail(trail, stops) {
  const ol = trail.querySelector(".trail-stops");
  ol.innerHTML = stops.map((s, i) => {
    const c = CRITTERS[s.critter];
    return `<li class="stop"><span class="marker" aria-hidden="true"></span>
      <div class="note"><span class="tape" aria-hidden="true"></span>
        <p class="when">${s.when}</p>
        <h3>${s.role}</h3><p class="meta">${s.org}</p>
        <p class="story-text">${s.text}</p>
        ${s.images ? `<div class="stop-pics">${s.images.map((p, n) => `<button type="button" data-kind="trail" data-trail="${trail.dataset.trail}" data-i="${i}" data-n="${n}" aria-label="${trailAlt(p) ? trailAlt(p) + ", " : ""}see ${isVid(p) ? "video" : "image"} larger"><span class="zoom"><img src="${thumb(posterOf(p))}" alt="" loading="lazy" width="72" height="72"></span>${isVid(p) ? `<span class="play-badge" aria-hidden="true"></span>` : ""}</button>`).join("")}</div>` : ""}
        ${s.more ? `<p class="stop-more">${s.more}</p>` : ""}
        ${c ? `<div class="egg egg-${s.critter}" aria-hidden="true">${c}</div>` : ""}
      </div></li>`;
  }).join("");

  const line = trail.querySelector(".trail-line path");
  /* Cards on the two sides overlap a little: each one starts past the middle of the card
     before it, so the order stays easy to follow, and never closer than a small gap to the
     card above it on its own side */
  function packStops() {
    const stops = [...trail.querySelectorAll(".stop")];
    stops.forEach((st) => { st.style.marginTop = ""; st.style.marginBottom = ""; });
    if (window.matchMedia("(max-width: 820px)").matches || stops.length < 2) return;
    const h = stops.map((st) => st.offsetHeight), t = [0], GAP = 52;
    for (let i = 1; i < stops.length; i++) t[i] = Math.max(t[i - 1] + h[i - 1] * 0.72, i > 1 ? t[i - 2] + h[i - 2] + GAP : 0);
    const end = Math.max(...stops.map((_, i) => t[i] + h[i]));
    stops.forEach((st, i) => {
      st.style.marginTop = i ? `${t[i] - (t[i - 1] + h[i - 1])}px` : "0px";
      st.style.marginBottom = i === stops.length - 1 ? `${end - (t[i] + h[i])}px` : "0px";
    });
  }
  function drawLine() {
    packStops();
    const box = trail.getBoundingClientRect();
    const ends = [...trail.querySelectorAll(".trail-end")].map((e) => e.getBoundingClientRect());
    const marks = [...trail.querySelectorAll(".marker")].map((m) => m.getBoundingClientRect());
    if (!marks.length || !box.width) return;
    const cx = (r) => r.left + r.width / 2 - box.left, cy = (r) => r.top + r.height / 2 - box.top;
    const x0 = cx(marks[0]);
    const pts = [[x0, ends[0].bottom - box.top + 4], ...marks.map((m) => [cx(m), cy(m)]), [x0, ends[1].top - box.top - 4]];
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    const swing = box.width > 700 ? 46 : 14;
    for (let n = 1; n < pts.length; n++) {
      const [xa, ya] = pts[n - 1], [xb, yb] = pts[n], s = n % 2 ? swing : -swing;
      d += ` C${xa + s} ${ya + (yb - ya) * 0.35} ${xb + s} ${ya + (yb - ya) * 0.65} ${xb} ${yb}`;
    }
    line.setAttribute("d", d);
  }
  window.addEventListener("resize", drawLine);
  document.fonts && document.fonts.ready.then(drawLine);
  new ResizeObserver(drawLine).observe(trail);
  drawLine();

  /* Critters play when a note comes into view, and reset once it leaves,
     so they play again every time you scroll back */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.intersectionRatio >= 0.5) e.target.classList.add("play");
      else if (!e.isIntersecting) e.target.classList.remove("play");
    });
  }, { threshold: [0, 0.5] });
  trail.querySelectorAll(".stop").forEach((s) => io.observe(s));
}
const TRAILS = { work: STORIES, volunteer: VOLUNTEERING };
buildTrail(document.querySelector('[data-trail="work"]'), STORIES);
document.addEventListener("click", (e) => {
  const b = e.target.closest('[data-kind="trail"]');
  if (!b) return;
  const s = TRAILS[b.dataset.trail][+b.dataset.i];
  openLightbox(s.images.map((p) => (isVid(p) ? { src: posterOf(p), video: p, alt: trailAlt(p) } : { src: p, alt: trailAlt(p) })), +b.dataset.n);
});
buildTrail(document.querySelector('[data-trail="volunteer"]'), VOLUNTEERING);

/* Off the clock photo strip */
const OFF_CLOCK = ["the-wave", "chicken", "point-reyes", "arches", "orcas-island", "desolation-2", "zion-subway", "savannah-kayak", "orcas-dog", "acadia-tent", "chile-araucaria"]
  .map((n) => `images/offclock/${n}.jpg`);
const OC_ALT = {"savannah-kayak": "Kayaking near Savannah, GA", "chicken": "Holding a chicken on Orcas Island, WA", "arches": "Hiking in Arches National Park, UT", "point-reyes": "Hiking in Point Reyes National Seashore, CA", "chile-araucaria": "Hiking near Villarrica, Chile", "acadia-tent": "In my tent at Acadia National Park, ME", "desolation-2": "Backpacking in Desolation Wilderness, CA", "the-wave": "Hiking The Wave, UT", "orcas-island": "Hiking in Turtleback Mountain Preserve, WA", "zion-subway": "Hiking in Zion National Park, UT", "orcas-dog": "Hiking in Turtleback Mountain Preserve, WA, with the dog I was dogsitting"};
const ocAlt = (p) => OC_ALT[p.split("/").pop().replace(".jpg", "")] || "";
/* Off the Clock: whole photos, never cropped. The first row keeps the order above, and the rest
   are spread across the columns in whatever way leaves the bottoms most even. */
function layoutOffClock() {
  const box = document.getElementById("offclock-grid");
  const n = innerWidth < 520 ? 2 : innerWidth < 820 ? 3 : 4;
  const colW = ((box.clientWidth || 1176) - 12 * (n - 1)) / n, gap = 12 / colW;
  const ratio = (p) => { const s = IMG_SIZES[thumb(p)]; return s ? s[1] / s[0] : 1.33; };
  const items = OFF_CLOCK.map((p, i) => ({ p, i, r: ratio(p) }));
  /* On a full-width screen, a hand-picked mosaic: column tops of different heights, longest columns in the middle */
  if (n === 4) {
    const at = (name) => items.find((it) => it.p.endsWith("/" + name + ".jpg"));
    const plan = [["savannah-kayak", "chicken", "arches"], ["point-reyes", "chile-araucaria", "acadia-tent"],
      ["desolation-2", "the-wave", "orcas-island"], ["zion-subway", "orcas-dog"]];
    const used = plan.flat();
    if (used.every((x) => at(x)) && items.every((it) => used.some((x) => it.p.endsWith("/" + x + ".jpg")))) {
      box.innerHTML = plan.map((col) => `<div class="oc-col">${col.map((x) => { const { p, i } = at(x);
        return `<button type="button" data-kind="offclock" data-n="${i}" aria-label="${esc(ocAlt(p))}, see larger">${zoomImg(p, ocAlt(p))}</button>`; }).join("")}</div>`).join("");
      return;
    }
  }
  const first = items.slice(0, n), rest = items.slice(n);
  let best = null, bestSpread = Infinity;
  const total = Math.pow(n, rest.length);
  for (let code = 0; code < total; code++) {
    const h = first.map((it) => it.r);
    let c = code;
    for (const it of rest) { const k = c % n; c = (c - k) / n; h[k] += gap + it.r; }
    const spread = Math.max(...h) - Math.min(...h);
    if (spread < bestSpread - 1e-9) { bestSpread = spread; best = code; }
  }
  const cols = first.map((it) => [it]);
  let c = best;
  for (const it of rest) { const k = c % n; c = (c - k) / n; cols[k].push(it); }
  /* Put the longest columns in the middle and the shortest on the outside, so the bottom edge reads as balanced */
  const height = (col) => col.reduce((t, it, j) => t + it.r + (j ? gap : 0), 0);
  const sorted = cols.slice().sort((x, y) => height(x) - height(y));
  const order = n === 4 ? [0, 3, 2, 1] : n === 3 ? [0, 2, 1] : [0, 1];
  order.forEach((k, pos) => { cols[pos] = sorted[k]; });
  box.innerHTML = cols.map((col) => `<div class="oc-col">${col.map(({ p, i }) =>
    `<button type="button" data-kind="offclock" data-n="${i}" aria-label="${esc(ocAlt(p))}, see larger">${zoomImg(p, ocAlt(p))}</button>`).join("")}</div>`).join("");
}
layoutOffClock();
addEventListener("resize", layoutOffClock);
document.addEventListener("click", (e) => {
  const b = e.target.closest('[data-kind="offclock"]');
  if (b) openLightbox(OFF_CLOCK.map((p) => ({ src: p, alt: ocAlt(p) })), +b.dataset.n);
});
