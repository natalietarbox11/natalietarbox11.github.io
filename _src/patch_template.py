s=open('template_v1.html').read()
def rep(a,b):
    global s
    assert s.count(a)==1, a[:70]
    s=s.replace(a,b)
rep('<p>A short line about who you are and the kind of work you do.</p>','<p>Conservation GIS and cartography</p>')
rep('''      <button role="tab" id="tab-cats"''','''      <button role="tab" id="tab-volunteering" aria-controls="panel-volunteering" data-tab="volunteering">Volunteering</button>
      <button role="tab" id="tab-cats"''')
rep('<p class="lede">A sentence introducing your interactive maps, apps and sites.</p>','<p class="tab-intro">Interactive maps, dashboards, and data hubs I&#39;ve built and managed. Click any project to see it in action, the tools I used, and a link to the live app.</p>')
rep('<p class="lede">A sentence introducing your static maps. Select a map to see it larger.</p>','<p class="tab-intro">Maps I&#39;ve designed for conservation outreach, city decisions, and remote sensing research. Click any map to see it up close.</p>')
rep('<p class="lede">A sentence introducing your teaching, mentoring and public education work.</p>','<p class="lede">Teaching, mentoring and community education, from elementary classrooms to coastal reserves.</p>')
rep("<p class=\"lede\">A sentence introducing the work you've done outdoors.</p>","<p class=\"lede\">Work with my boots on the ground, from the High Sierra to Santa Barbara's beaches to southern Chile.</p>")
rep('<div class="maps" id="map-grid"></div>','<div id="map-grid"></div>')
a=s.index('  <!-- ================= CATS ================= -->'); b=s.index('</main>')
s=s[:a]+open('panels.html').read()+s[b:]
rep('    /* ---------- Footer ----------', open('extra.css').read()+'\n    /* ---------- Footer ----------')
rep('      .about, .app, .dlg, .outreach, .field-list, .cat-photos { grid-template-columns: 1fr; gap: 28px; }',
    '      .about, .app, .dlg, .outreach, .field-list, .cat-photos { grid-template-columns: 1fr; gap: 28px; }\n      .slide-grid { grid-template-columns: 1fr 1fr; }')
for tab in ['outreach','fieldwork']:
    i=s.index(f'      <button role="tab" id="tab-{tab}"'); j=s.index('\n',i)+1; s=s[:i]+s[j:]
    i=s.index(f'  <!-- ================= {tab.upper()} ================= -->'); j=s.index('  </section>',i)+len('  </section>\n\n'); s=s[:i]+s[j:]
a=s.index('const ph = (title) => ({'); b=s.index('/* Tabs: one section at a time')
s=s[:a]+open('data.js').read()+'\n'+s[b:]
rep('''        <div class="ph" style="height:100%"><svg class="topo"><use href="#topo"/></svg><span>Add portrait</span></div>''','''        <img src="images/about/portrait.jpg" alt="Natalie Tarbox smiling at a campsite in Zion">''')
rep('<button role="tab" id="tab-apps"','<button role="tab" id="tab-experience" aria-controls="panel-experience" data-tab="experience">Experience</button>\n      <button role="tab" id="tab-apps"')
a=s.index('<dialog id="map-dialog"'); b=s.index('</dialog>',a)+9
s=s[:a]+'''<dialog id="lightbox" class="lightbox" aria-label="Project viewer">
  <div class="lb-bar"><span id="lb-count"></span><button class="lb-close" type="button" aria-label="Close"></button></div>
  <div class="lb-page">
    <header class="lb-head" id="lb-head"></header>
    <div class="lb-img" id="lb-img"></div>
    <div class="lb-cap" id="lb-cap"></div>
  </div>
  <button class="lb-prev" type="button" aria-label="Previous"></button>
  <button class="lb-next" type="button" aria-label="Next"></button>
</dialog>'''+s[b:]
rep('<title>Natalie Tarbox | GIS portfolio</title>','<title>Natalie Tarbox | GIS and Conservation Portfolio</title>')
rep('<meta name="description" content="GIS portfolio of Natalie Tarbox">','''<meta name="description" content="Natalie Tarbox is a GIS specialist and conservation storyteller in the San Francisco Bay Area. See her conservation GIS, web apps, and cartography for the National Audubon Society, the City of Sunnyvale, and NASA JPL.">
  <link rel="canonical" href="https://natalietarbox11.github.io/">
  <meta property="og:type" content="website">
  <meta name="google-site-verification" content="K7w5Shth5ufFeHDNNd3vpZabaw6itYs_Yd4xwtXDSPE">
  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="icon" href="favicon-32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="apple-touch-icon.png">
  <meta property="og:site_name" content="Natalie Tarbox">
  <meta name="twitter:card" content="summary_large_image">
  <meta property="og:title" content="Natalie Tarbox | GIS and Conservation Portfolio">
  <meta property="og:description" content="Conservation GIS, web apps, and cartography by Natalie Tarbox.">
  <meta property="og:url" content="https://natalietarbox11.github.io/">
  <meta property="og:image" content="https://natalietarbox11.github.io/images/about/share-card.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Natalie Tarbox, conservation GIS and cartography">
  <script type="application/ld+json">{"@context":"https://schema.org","@type":"Person","name":"Natalie Tarbox","jobTitle":"GIS Specialist","url":"https://natalietarbox11.github.io/","image":"https://natalietarbox11.github.io/images/about/portrait.jpg","worksFor":{"@type":"GovernmentOrganization","name":"City of Sunnyvale"},"alumniOf":{"@type":"CollegeOrUniversity","name":"University of California, Santa Barbara"},"sameAs":["https://www.linkedin.com/in/natalie-tarbox-78b8a515b/","https://github.com/natalietarbox11"]}</script>''')
rep('      --wrap: 1120px;','      --wrap: 1240px;')
rep('    footer h2 { font-size: 2.8rem; }','''    footer .sec-head h2 { font-size: 1.9rem; color: var(--storm); line-height: 1.1; padding-bottom: 12px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 16' preserveAspectRatio='none'%3E%3Cpath d='M0 8 C30 3 70 3.5 100 8 S170 12.5 200 8 S268 4 300 8 S370 13 400 8' fill='none' stroke='%238f6c9c' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E") left bottom / 200px 12px repeat-x; }
    footer nav a { color: var(--storm); text-decoration: none; padding-bottom: 8px; background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 16' preserveAspectRatio='none'%3E%3Cpath d='M0 8 C30 3 70 3.5 100 8 S170 12.5 200 8 S268 4 300 8 S370 13 400 8' fill='none' stroke='%238f6c9c' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round' vector-effect='non-scaling-stroke'/%3E%3C/svg%3E") left bottom / 120px 9px repeat-x; }''')
rep('      min-height: min(52vh, 460px);','      min-height: 0;')
rep('      padding: 120px 32px 56px;','      padding: 40px 32px 26px;')
rep('      font-size: clamp(3.8rem, 10vw, 7.2rem);','      font-size: clamp(2.8rem, 6vw, 4.4rem);')
rep('      .band-inner { padding: 96px 22px 40px; }','      .band-inner { padding: 64px 22px 28px; }')
# Tab order: About, Web Apps, Cartography, Experience, Volunteering, Cats
s=s.replace('<button role="tab" id="tab-experience" aria-controls="panel-experience" data-tab="experience">Experience</button>\n      ','',1)
s=s.replace('<button role="tab" id="tab-volunteering"','<button role="tab" id="tab-experience" aria-controls="panel-experience" data-tab="experience">Experience</button>\n      <button role="tab" id="tab-volunteering"',1)
s=s.replace('''      <div class="portrait">''','''      <button class="portrait" type="button" data-kind="portrait" aria-label="See the photo larger"><span class="zoom">''',1)
s=s.replace('''        <img src="images/about/portrait.jpg" alt="Natalie Tarbox smiling at a campsite in Zion">
      </div>''','''        <img src="images/about/portrait.jpg" alt="Natalie Tarbox smiling at a campsite in Zion"></span>
      </button>''',1)
s=s.replace('    <div class="about">','    <div class="sec-head"><h2>About</h2></div>\n    <div class="about">',1)
s=s.replace('        <div class="sec-head"><h2>About</h2></div>\n','',1)
s=s.replace('<button role="tab" id="tab-apps"','<button role="tab" id="tab-highlights" aria-controls="panel-highlights" data-tab="highlights">Highlights</button>\n      <button role="tab" id="tab-apps"',1)
s=s.replace('<img src="images/about/portrait.jpg" alt=','<img src="images/about/portrait.jpg" width="1050" height="1400" alt=')
s=s.replace('font-weight: 400; font-display: swap; }','font-weight: 400; font-display: block; }').replace('font-weight: 500; font-display: swap; }','font-weight: 500; font-display: block; }').replace('font-weight: 600; font-display: swap; }','font-weight: 600; font-display: block; }')
s=s.replace('<link rel="preload" href="fonts/karla-400.woff2" as="font" type="font/woff2" crossorigin>','<link rel="preload" href="fonts/karla-400.woff2" as="font" type="font/woff2" crossorigin>\n  <link rel="preload" href="fonts/karla-500.woff2" as="font" type="font/woff2" crossorigin>\n  <link rel="preload" href="fonts/karla-600.woff2" as="font" type="font/woff2" crossorigin>')
import re as _re, json as _json
_cur=_json.load(open('cursor.json'))
for _k in ('auto','pointer'):
    s,_n=_re.subn(r'cursor: url\("data:image/svg\+xml,[^"]*"\) 24 24, '+_k+';', lambda m: 'cursor: url("'+_cur[_k]+'") 16 2, '+_k+';', s)
    assert _n==1
open('template.html','w').write(s)
print('ok')
