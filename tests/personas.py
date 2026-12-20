import json, os, pathlib
PAGE=(pathlib.Path(__file__).resolve().parent.parent/'index.html').as_uri()
# Run: pip install playwright && playwright install chromium && python tests/personas.py
# To use a Chromium that's already installed: CHROMIUM=/path/to/chrome python tests/personas.py
# Prints each made-up person's top three supports, the rest of the ranking, and any warnings shown.
from playwright.sync_api import sync_playwright as P
base=dict(k=[],a=[],g={},c=[],d=[],x=[],h={},t={},u=0,f=['','','',''],o=[],man=0,skip=[],keep=[],tr={},rs={},rb={},ez={})
# groups: 0 mood/feelings, 1 sleep/energy/body, 2 thinking, 3 trauma/unusual, 4 habits/urges, 5 self/senses/relationships
P_=[
('Burned-out caregiver',dict(k=[1,0],a=['energy','sleep','mood'],g={'energy':2,'sleep':1},c=['crash','insom','lost','giver','carry','build'],d=['care','give'])),
('New parent, low and anxious',dict(k=[1,0],a=['peri','sleep','anx'],g={'peri':2},c=['psad','pintr','pslp','worry'],d=['care'])),
('Possible ADHD',dict(k=[2,0],a=['focus','anx'],g={'focus':2},c=['start','child','worry','remind'],d=['work','home'])),
('After a car crash',dict(k=[3,1],a=['trauma','sleep'],g={'trauma':2},c=['guard','remin','steer','night','event','hurt2'],d=['out'])),
('Lows plus high-energy spells',dict(k=[0,1],a=['mood','high','sleep'],c=['lost','most','few','risk','insom'],d=['work'])),
('Drinking to cope',dict(k=[4,0],a=['subs','anx'],g={'subs':2},c=['more','need','ill','worry'],d=['work'])),
('Struggling with eating',dict(k=[1,0],a=['eat','mood'],c=['out','think','cope','guilt'],d=['care'])),
('Sensory overload at work',dict(k=[5,0],a=['sens','anx'],g={'sens':2},c=['noise','soc','rout','early','judge'],d=['work','ppl'])),
('Grieving a parent',dict(k=[0,1],a=['grief','mood','sleep'],c=['loss','stuck','lost','pull','insom'],d=['join'])),
('Not safe at home',dict(k=[3,0],a=['trauma','anx'],c=['still','guard','worry'],f=['My partner','','',''],d=['out'])),
('Tired, foggy, cold',dict(k=[1,2],a=['energy','mem','mood'],c=['cold','iron','onot','most'],d=['work'])),
('New parent, confused and wired',dict(k=[1],a=['peri'],c=['pconf','pslp'])),
('Thoughts of not being here',dict(k=[0],a=['mood'],c=['lost','most'],u=1)),
('New voices, no sleep',dict(k=[3,1],a=['per','sleep'],c=['newp','scary','nosl','insom'],d=['care'])),
]
with P() as p:
 b=p.chromium.launch(executable_path=os.environ.get('CHROMIUM') or None);g=b.new_page(viewport={'width':390,'height':844});g.on('pageerror',lambda e:print('ERR',e))
 g.route('**/*googleapis*',lambda r:r.abort());g.goto(PAGE,wait_until='domcontentloaded')
 for name,s in P_:
  st={**base,**s};g.evaluate("s=>localStorage.setItem('support-map-2',JSON.stringify(s))",st);g.reload(wait_until='domcontentloaded')
  top=g.locator('#cards h3').all_inner_texts();rest=g.locator('#to button').all_inner_texts()[3:]
  warn=[w for w in ['birth','care','head'] if g.is_visible('#'+w)]
  named=[t for t in g.locator('#cards li').all_inner_texts() if 'named' in t]
  print(f"{name}\n  top: {top}\n  rest: {rest}"+(f"\n  warnings: {warn}" if warn else '')+(f"\n  named: {named}" if named else ''))
