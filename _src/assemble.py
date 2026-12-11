import json
import os
B = os.path.dirname(os.path.abspath(__file__)) + '/'
g=json.load(open(B+'geo_s.json'))
s=open(B+'template.html').read()
part=open(B+'story.html').read().replace('{{CA}}',g['ca']).replace('{{NBRS}}',g['nbrs']).replace('{{CHILE}}',g['chile']).replace('{{SX}}',str(g['santiago'][0])).replace('{{SY}}',str(g['santiago'][1]))
js=open(B+'story.js').read().replace('{{GEO}}',json.dumps({'pins':g['pins']})).replace('querySelectorAll(".pin, .postcard-pin")','querySelectorAll(".pin")')
css=open(B+'story.css').read()
a=s.index('        <div class="prose">'); b=s.index('        </ul>\n',a)+len('        </ul>\n')
s=s[:a]+open(B+'about.html').read()+s[b:]
i=s.index('  <!-- ================= WEB APPS'); j=s.rindex('  </section>',0,i)
s=s[:j]+open(B+'offclock.html').read()+s[j:]
i=s.index('  <!-- ================= WEB APPS')
s=s[:i]+part+'\n'+s[i:]
i=s.index('  <!-- ================= WEB APPS')
s=s[:i]+open(B+'experience.html').read()+'\n'+s[i:]
s=s.replace('    /* ---------- Footer', css+'\n    /* ---------- Footer',1)
s=s.replace('show(location.hash.slice(1));\n','show(location.hash.slice(1));\n\n'+js+'\n',1)
open(B+'template_story.html','w').write(s)
open(B+'site/index.html','w').write(s.replace('{{TOPO}}',open(B+'topo_symbol.svg').read()))
