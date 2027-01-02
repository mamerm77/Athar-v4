"""User journeys, addresses, the way back and the backup, checked in a real browser.
Run: python3 -m http.server 8811 (from web/), then python3 tools/flow-check.py [http://localhost:8811]"""
import asyncio, json, sys
from playwright.async_api import async_playwright
U = (sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8811') + '/index.html'; bad = 0
def ok(c, m, x=''):
    global bad; bad += not c; print(('PASS ' if c else 'FAIL ') + m, '' if c else x)
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome'); c = await b.new_context(viewport={'width': 390, 'height': 844}, timezone_id='Asia/Dubai', reduced_motion='reduce'); pg = await c.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)[:160]))
        ev = pg.evaluate; W = pg.wait_for_timeout
        async def load(h=''): await pg.goto('about:blank'); await pg.goto(U + h, wait_until='domcontentloaded'); await W(4500)
        await load(); await ev("()=>{const s=JSON.parse(localStorage.getItem('athar.v2'));s.lang='en';s.seenWelcome=1;s.locSet=true;localStorage.setItem('athar.v2',JSON.stringify(s))}")
        cur = lambda: ev("()=>[__AX.cur.r,JSON.stringify(__AX.cur.p||{}),location.hash,document.title,(document.querySelector('#nav .on')||{}).textContent]")
        # addresses: open, refresh, bad values
        for h, r, want in (('#adhkar/26', 'adhkar', '"c":26'), ('#adhkar/0/e', 'adhkar', '"tod":"e"'), ('#dhikr/msb', 'dhikr', '"t":"tas"'), ('#athar', 'dhikr', '"t":"tas"'), ('#dhikr/more', 'dhikr', '"t":"tas"'), ('#salah/alerts', 'salah', '"t":"alerts"'), ('#settings/read', 'settings', '"sec":"read"'), ('#heart/sad', 'heart', '"f":"sad"'), ('#explore', 'explore', ''), ('#adhkar', 'dhikr', ''), ('#adhkar/%3Cscript%3E', None, ''), ('#nosuchpage', 'notfound', '')):
            await load(h); x = await cur(); ok((r is None and '<' not in x[1]) or (x[0] == r or (h == '#adhkar' and x[0] in ('adhkar', 'dhikr'))) and want in x[1], 'opens ' + h, x)
            if h == '#adhkar/26':
                await pg.reload(wait_until='domcontentloaded'); await W(4500); y = await cur(); ok(y[:2] == x[:2], 'refresh keeps the chapter', y)
                await ev("()=>{const b=document.querySelector('#app [data-back]');b?b.click():__AX.back()}"); await W(500); y = await cur(); ok(y[0] == 'dhikr', 'back from a shared link goes to its section, not away', y)
        await pg.goto('about:blank'); await pg.goto(U + '#explore', wait_until='domcontentloaded'); early = []
        for _ in range(20): early.append(await ev("()=>window.__AX&&__AX.cur?__AX.cur.r:''")); await W(100)
        ok('notfound' not in early, 'a page still starting is never called missing', early); await load()
        # the living scene is the main page: nothing may hide it, the prayer arc or the quick row
        await W(5000); h = await ev("()=>{const q=s=>{const e=document.querySelector('#app .scr>'+s);return e?e.offsetHeight:0};const c=[...document.querySelectorAll('#app .hero canvas')].some(c=>c.offsetHeight>300);const f=[...document.querySelector('#app .scr').children].find(e=>e.offsetHeight);return [q('.hero.living'),q('[data-qt-arc]'),q('.tmore'),c,f&&f.classList.contains('hero')]}")
        ok(h[0] > 500 and h[1] > 0 and h[2] > 0 and h[3] and h[4], 'Today opens on the living scene, arc and quick row showing', h)
        # journeys, by touch on what is on the screen
        async def tap(sel, m): 
            e = await pg.query_selector(sel); ok(bool(e), m); 
            if e: await e.evaluate("e=>e.click()"); await W(1100)
        await tap('#nav [data-tab=dhikr]', 'journey 1: Today to Athar'); x = await cur(); ok(x[2] == '#/en/dhikr/tas', '  address of the misbaha', x); ok(await ev("()=>!!document.querySelector('.tsimple')&&document.querySelectorAll('.ts-views').length===1"), '  opens full screen with its menu'); n0 = await ev("()=>{const t=()=>Object.values(__AX.S.dtally||{}).reduce((a,x)=>a+x.total,0),b=t(),m=document.querySelector('.ts-main');for(const e of ['pointerdown','pointerup'])m.dispatchEvent(new PointerEvent(e,{bubbles:true}));return t()-b}"); ok(n0 == 1, '  one tap is one count', n0)
        await tap('.ts-x', '  closed'); x = await cur(); ok(x[0] == 'today', '  close returns to Today', x); await tap('#nav [data-tab=dhikr]', '  opened again'); await tap('[data-ts-adh]', '  adhkar tab'); await tap('#app [data-goto=adhkar]', '  morning adhkar'); x = await cur(); ok(x[0] == 'adhkar' and x[2].startswith('#/en/dhikr/adhkar/0'), '  chapter open', x)
        await ev("__AX.back()"); await W(700); x = await cur(); ok(x[0] == 'dhikr' and 'adh' in x[1], '  back returns to the adhkar tab', x)
        await tap('#nav [data-tab=salah]', 'journey 2: Prayer'); await tap('#app [data-goto=nafl]', '  voluntary prayers'); x = await cur(); ok('Pray' in (x[4] or ''), '  the Prayers tab stays lit', x); ok('Voluntary' in x[3], '  browser tab names the page', x)
        await tap('#nav [data-tab=quran]', 'journey 3: Quran'); await ev("__athar2.go('mtafsir',{})"); await W(1200); x = await cur(); ok('Quran' in (x[4] or ''), '  tafsir lights the Quran tab', x)
        await tap('#nav [data-tab=more]', 'journey 4: More'); n = await ev("()=>document.querySelectorAll('#app [data-big]>button').length"); ok(n == 8, '  eight sections', n); n = await ev("()=>{const B=ATHAR_HUB.big(),on=B.flatMap(b=>b.subs.flatMap(x=>x[1])),h=['more','salah','today','gaps','explore',...Object.keys(ATHAR_MAP.SAME)];return [[...ATHAR_HUB.all().keys()].filter(r=>!on.includes(r)&&!h.includes(r)),on.filter((r,i)=>on.indexOf(r)!==i)]}"); ok(not n[0] and not n[1], '  every page in exactly one place', n); inn = await ev("()=>{const b=document.querySelector('#app [data-ms]');b.value='zakat';b.dispatchEvent(new Event('input',{bubbles:true}));return document.querySelectorAll('#app [data-hub] [data-goto=zakat]').length}"); ok(inn > 0, '  search finds zakat')
        # the coloured tajweed page: the last double tap of any mushaf of pages opens the same page in it, and its own last one goes back
        await load('#printed/new/50'); seen = []
        for _ in range(5):
            await pg.mouse.click(195, 420); await W(90); await pg.mouse.click(195, 420); await W(1400); seen.append(await ev("()=>{const i=document.querySelector('#app img[data-img]');return [__AX.cur.p.copy,__AX.cur.p.page,i&&i.naturalWidth>300,__AX.S.last.copy]}"))
        ok([x[0] for x in seen] == ['new'] * 3 + ['tj', 'new'] and all(x[1] == 50 and x[2] and x[3] == 'new' for x in seen), 'double tap reaches the coloured tajweed page and returns', seen)
        # auto-scroll goes on, joined page to page, when the mushaf is changed on the way
        await load('#printed/new/50'); await ev("()=>{const s=JSON.parse(localStorage.getItem('athar.v2'));document.querySelector('[data-as-btn]').click()}"); await W(3000); await ev("()=>document.querySelector('[data-tj-step]').click()"); await W(2500)
        g = await ev("()=>{const v=__PR.VS.el;if(!v)return null;const s=[...v.querySelectorAll('section')];return [__AX.cur.p.copy,!!window.__asOn,Math.max(...s.slice(1).map((x,i)=>x.offsetTop-s[i].offsetTop-s[i].offsetHeight))]}"); ok(g and g[0] == 'tj' and g[1] and g[2] <= 1, 'auto-scroll stays joined when the mushaf changes', g); await ev("()=>document.querySelector('[data-as-btn]').click()")
        # every Quran reader: three seconds untouched and nothing is left over the page; a tap brings the controls back
        for h in ('#printed/new/50', '#majeed', '#tayiba', '#qpages', '#qpage', '#reader/3/1'):
            await load(h); await W(6000); ok(await ev("()=>document.body.classList.contains('qclean')&&!['.as-pill:not(.as-in-bar)','.mp-top','.tj-step','#snd-fab'].some(q=>{const e=document.querySelector(q);return e&&e.getBoundingClientRect().height&&getComputedStyle(e).visibility!='hidden'&&+getComputedStyle(e).opacity>.05})"), 'the page alone after 3 seconds ' + h)
        await W(6000); m = await ev("()=>{const a=ATHAR_HUB.groups().flatMap(x=>x[2]);return ATHAR_MAP.SECTIONS.flatMap(x=>x[2]).filter(x=>!a.includes(x)&&x!='salah'&&x!='more')}"); ok(not m, '  every tool on the map is in More and its search', m)
        # backup: small stores leave and return; nothing else is written
        r = await ev("""()=>{localStorage.setItem('athar-azkar-plus-v1',JSON.stringify({awrad:[{t:'x'}],salawat:{life:7}}));localStorage.setItem('athar-miclog','[]');const p=ATHAR_MAP.pack();const keep=localStorage.getItem('athar-azkar-plus-v1');localStorage.removeItem('athar-azkar-plus-v1');
          const n=ATHAR_MAP.unpack({...p,'evil':'1','athar.v2':'{}','athar.profile.v1':'{broken','athar.flow.v1':'{"__proto__":{"a":1}}'});return {has:'athar-azkar-plus-v1' in p,mic:'athar-miclog' in p,back:localStorage.getItem('athar-azkar-plus-v1')===keep,evil:localStorage.getItem('evil'),main:localStorage.getItem('athar.v2')!=='{}',prof:localStorage.getItem('athar.profile.v1')==='{broken',flow:(localStorage.getItem('athar.flow.v1')||'').includes('__proto__')}}""")
        ok(r['has'] and r['back'], 'backup carries awrad and salawat', r); ok(not r['mic'] and r['evil'] is None and r['main'] and not r['prof'] and not r['flow'], 'restore refuses unknown, broken and unsafe values', r)
        await ev("__athar2.go('salawat',{})"); await W(900); await ev("()=>{for(let i=0;i<4;i++)document.querySelector('[data-sal-count]').click()}"); await W(400)
        await ev("__athar2.go('account',{})"); await W(1500); b0 = await pg.query_selector('#app [data-bf],#app [data-ex],#app [data-file],#app .btn')
        async with pg.expect_download(timeout=8000) as d: await ev("()=>{const b=[...document.querySelectorAll('#app button')].find(x=>/Save backup/.test(x.textContent));b.click()}")
        f = await (await d.value).path(); j = json.load(open(f)); ok('athar-azkar-plus-v1' in j.get('extra', {}), 'saved file has the small stores', list(j)); life = json.loads(j['extra']['athar-azkar-plus-v1'])['salawat']
        await ev("()=>{localStorage.clear()}"); await load('#account'); await pg.set_input_files('#app [data-fi]', {'name': 'b.json', 'mimeType': 'application/json', 'buffer': json.dumps(j).encode()}); await W(7000)
        z = await ev("()=>JSON.parse(localStorage.getItem('athar-azkar-plus-v1')||'{}').salawat"); ok(z and z['life'] == life['life'] and life['life'] > 0, 'a new phone gets the salawat count back', (z, life)); ok(not errs, 'no page errors', errs); await b.close()
    print('FLOWS ALL PASS' if not bad else f'{bad} FAILED'); sys.exit(1 if bad else 0)
asyncio.run(main())
