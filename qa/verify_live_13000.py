#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Tagalog v2.0 — LIVE QA on https://tl.malpop.com/ (13,000-item club).

Polls until GitHub Pages serves v2.0 (13,000), then verifies over the real network:
  • 13,000-item global search index · tab counts 45 / 6,000 / 50 / 4,000 / 2,000 / 400 / 275 / 200
  • lazy packs reachable (data-vocab-ext2.js · data-survival-ext2.js · data-patterns-ext.js · data-survival-pack2.js · data-vocab-ext1k.js …)
  • native pronunciation MP3 reachable (audio/pron/pr-vowels-01.mp3) + data-pron-src on the Sounds detail
  • PC 1280×900 + mobile 390×844: console errors 0 · page errors 0 · failed requests 0 · broken images 0 · overflow 0
  • Search modal total shows 13,000 · new words/phrases searchable · ja screen shows Japanese meaning + example translation (no English)
  • Evidence screenshot → downloads/malpop-tl-13k-live-2026-12-30.png (PC top, 1280×900)

Usage: python3 qa/verify_live_13000.py [--wait 240] [--shot /workspace/downloads/malpop-tl-13k-live-2026-12-30.png]
"""
import argparse, json, os, re, sys, time, urllib.request

LIVE = 'https://tl.malpop.com/'
SHOT = '/workspace/downloads/malpop-tl-13k-live-2026-12-30.png'
L10 = ['en', 'ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'pt']
FILES = ['data-vocab-ext2.js', 'data-survival-ext2.js', 'data-patterns-ext.js', 'data-survival-pack2.js',
         'data-vocab-ext1k.js', 'data-connectors-pack2.js', 'data-regional-2.js', 'data-textbook-2.js',
         'assets/og-card.png', 'audio/pron/pr-vowels-01.mp3']

results = []
def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail != '' else ''))
    return ok


def live_ready():
    try:
        req = urllib.request.Request(LIVE + '?qa=' + str(int(time.time())), headers={'Cache-Control': 'no-cache', 'User-Agent': 'MalPopQA/2.0'})
        html = urllib.request.urlopen(req, timeout=25).read().decode('utf-8', 'replace')
        ok_idx = ('v2.0' in html and '13,000' in html and '11,000' not in html and 'data-vocab-ext2.js' not in html)
        codes = {}
        for f in FILES:
            try:
                r = urllib.request.Request(LIVE + f + '?qa=' + str(int(time.time())), method='HEAD', headers={'Cache-Control': 'no-cache'})
                codes[f] = urllib.request.urlopen(r, timeout=25).status
            except Exception as e:  # noqa: BLE001
                codes[f] = str(e)[:40]
        return ok_idx, codes
    except Exception as e:  # noqa: BLE001
        return False, {'err': str(e)[:80]}


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--wait', type=int, default=300)
    ap.add_argument('--shot', default=SHOT)
    args = ap.parse_args()
    deadline = time.time() + args.wait
    ok_idx = False; codes = {}
    while time.time() < deadline:
        ok_idx, codes = live_ready()
        print('probe:', ok_idx, codes, flush=True)
        if ok_idx and all(c == 200 for c in codes.values()):
            break
        time.sleep(12)
    check('GitHub Pages serves v2.0 13,000 (index · 13,000 · all 10 files 200)', ok_idx and all(c == 200 for c in codes.values()), codes)

    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright

    stamp = str(int(time.time()))
    url = LIVE + '?qa=' + stamp
    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])

        # ── PC 1280×900 ──
        cctx = browser.new_context(viewport={'width': 1280, 'height': 900}, device_scale_factor=1, locale='en-US', color_scheme='light')
        pg = cctx.new_page()
        cerr, perr, fail = [], [], []
        pg.on('console', lambda m: cerr.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: perr.append(str(e)))
        pg.on('requestfailed', lambda r: fail.append(r.url))
        pg.goto(url, wait_until='load')
        pg.wait_for_selector('.pr-tile', timeout=30000)
        pg.wait_for_function('() => window.MalPopTL && window.MalPopTL.vocabReady && window.MalPopTL.vocabReady()', timeout=60000)
        for tab in ['patterns', 'survival', 'connectors']:
            pg.click('#tab-' + tab); pg.wait_for_timeout(1500)
        pg.wait_for_function('() => !!(window.MALPOP_TL_SURVIVAL_EXT2 && window.MALPOP_TL_SURVIVAL_EXT2.items)', timeout=30000)
        pg.click('#tab-vocab'); pg.wait_for_timeout(700)
        pc = pg.evaluate('''() => ({ gs: window.MalPopTL.gsIndex().length, tabs: Array.from(document.querySelectorAll('.mode-tab')).map(x => x.textContent.trim()), hero: document.querySelector('#heroSub').textContent, wp: document.querySelector('.wp-txt').textContent, sw: document.documentElement.scrollWidth, iw: window.innerWidth, imgs: Array.from(document.images).filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).length, voc: window.MalPopTL.vocabData().items.length, vocCats: window.MalPopTL.vocabData().categories.length, pat: window.MalPopTL.patternsData().items.length, surv: window.MalPopTL.survival().items.length, survCats: window.MalPopTL.survival().categories.length, tb: window.MalPopTL.textbookData().items.length, rg: window.MalPopTL.regionalData().items.length, gw: window.MalPopTL.connectorsData().items.length, og: (document.querySelector('meta[property="og:image"]') || {}).content || '', desc: (document.querySelector('meta[name=description]') || {}).content || '' })''')
        check('LIVE PC 1280: search index = 13,000 · Vocab 6,000 (23 cats) · Patterns 4,000 · Survival 2,000 (19 cats) · Regional 400 · Textbook 275 · Glue 200',
              pc['gs'] == 13000 and pc['voc'] == 6000 and pc['vocCats'] == 23 and pc['pat'] == 4000 and pc['surv'] == 2000 and pc['survCats'] == 19 and pc['tb'] == 275 and pc['rg'] == 400 and pc['gw'] == 200,
              {k: pc[k] for k in ['gs', 'voc', 'vocCats', 'pat', 'surv', 'survCats', 'tb', 'rg', 'gw']})
        check('LIVE PC 1280: tabs 45 · 6,000 · 50 · 4,000 · 2,000 · 400 · 275 · 200 · v2.0 live bar', all(s in ' | '.join(pc['tabs']) for s in ['(45)', '(6,000)', '(50)', '(4,000)', '(2,000)', '(400)', '(275)', '(200)']) and pc['wp'] == 'tl.malpop.com · v2.0' and all(s in pc['hero'] for s in ['6,000', '2,000']), pc['tabs'])
        check('LIVE PC 1280: OG/meta v2.0 (og:image ?v=13000 · description has 13,000 · 6,000 · 2,000)', pc['og'] == 'https://tl.malpop.com/assets/og-card.png?v=13000' and all(s in pc['desc'] for s in ['13,000', '6,000', '2,000']) and 'v2.0' in pc['desc'], pc['og'])
        check('LIVE PC 1280: no overflow · 0 broken images · 0 console errors · 0 page errors · 0 failed requests',
              pc['sw'] <= pc['iw'] + 1 and pc['imgs'] == 0 and len(cerr) == 0 and len(perr) == 0 and len(fail) == 0, (pc['sw'], pc['iw'], cerr[:3], perr[:3], fail[:3]))

        # search modal
        pg.click('#gSearchBtn'); pg.wait_for_timeout(500)
        gsm = pg.evaluate('''() => ({ vis: !document.querySelector('#gSearchModal').hidden, meta: document.querySelector('#gsMeta').textContent })''')
        check('LIVE PC: global search modal shows "13,000 items searchable"', gsm['vis'] and '13,000' in gsm['meta'], gsm)
        pg.fill('#gSearchInput', 'pigsa'); pg.wait_for_timeout(700)
        gsr = pg.evaluate('''() => ({ meta: document.querySelector('#gsMeta').textContent, groups: Array.from(document.querySelectorAll('.gs-group')).map(x => x.getAttribute('data-gs-group')), vocabHits: document.querySelectorAll('.gs-group[data-gs-group="vocab"] .gs-item').length })''')
        check('LIVE PC: search "pigsa" → new Vocab (health) hit', gsr['vocabHits'] >= 1 and 'vocab' in gsr['groups'], gsr)
        pg.fill('#gSearchInput', 'Hanggang anong oras'); pg.wait_for_timeout(700)
        gsr2 = pg.evaluate('''() => ({ groups: Array.from(document.querySelectorAll('.gs-group')).map(x => x.getAttribute('data-gs-group')), survHits: document.querySelectorAll('.gs-group[data-gs-group="survival"] .gs-item').length })''')
        check('LIVE PC: search "Hanggang anong oras" → new Survival (nightlife) hit', gsr2['survHits'] >= 1, gsr2)
        pg.keyboard.press('Escape'); pg.wait_for_timeout(300)
        pg.evaluate('() => { const m = document.querySelector("#gSearchModal"); if (m && !m.hidden) window.MalPopTL.closeGSearch(); }')

        # pronunciation MP3 over live
        live_base = LIVE
        try:
            r = urllib.request.urlopen(live_base + 'audio/pron/pr-vowels-01.mp3?qa=' + stamp, timeout=25)
            data = r.read()
            audio_live = {'status': r.status, 'bytes': len(data), 'head': data[:3].hex()}
            ok_audio_live = r.status == 200 and len(data) > 2000
        except Exception as e:  # noqa: BLE001
            audio_live = {'err': str(e)[:80]}; ok_audio_live = False
        mp3 = pg.evaluate('''async () => {
            window.MalPopTL.selectTab('pron');
            await new Promise(r => setTimeout(r, 300));
            const tiles = Array.from(document.querySelectorAll('.pr-tile'));
            if (tiles.length) tiles[0].click();
            await new Promise(r => setTimeout(r, 300));
            const btns = Array.from(document.querySelectorAll('#prDetail [data-pron-src]'));
            const audio = new window.Audio();
            return { tiles: tiles.length, srcBtns: btns.length, src: btns.length ? btns[0].getAttribute('data-pron-src') : '', playMp3: typeof window.MalPopTL.playMp3 === 'function', canPlay: audio.canPlayType('audio/mpeg') };
        }''')
        check('LIVE PC: pronunciation MP3 (Sounds tab 45 tiles · data-pron-src · playMp3 · audio/pron/pr-vowels-01.mp3 200 over network)',
              mp3['tiles'] == 45 and mp3['srcBtns'] >= 1 and mp3['src'].startswith('audio/pron/') and mp3['playMp3'] and mp3['canPlay'] != '' and ok_audio_live,
              (mp3, audio_live))

        # ja screen over live
        pg.click('#langJa'); pg.wait_for_timeout(400)
        pg.click('#tab-vocab'); pg.wait_for_timeout(600)
        ja = pg.evaluate('''() => ({ mean: (document.querySelector('#vocList .voc-card .meaning') || {}).textContent || '', ex: (document.querySelector('#vocList .voc-card .voc-ex-t') || {}).textContent || '', lang: document.documentElement.lang })''')
        check('LIVE PC ja screen: meaning + example translation in Japanese (no English left)', ja['lang'] == 'ja' and re.search(r'[\u3040-\u30ff\u4e00-\u9fff]', ja['mean']) is not None and re.search(r'[\u3040-\u30ff\u4e00-\u9fff]', ja['ex']) is not None, ja)

        # evidence screenshot: back to EN, top of page (PC)
        pg.click('#langEn'); pg.wait_for_timeout(300)
        pg.click('#tab-pron'); pg.wait_for_timeout(300)
        pg.evaluate('() => window.scrollTo(0, 0)'); pg.wait_for_timeout(400)
        os.makedirs(os.path.dirname(args.shot), exist_ok=True)
        pg.screenshot(path=args.shot, full_page=False)
        check('LIVE PC evidence screenshot saved → ' + args.shot, os.path.isfile(args.shot) and os.path.getsize(args.shot) > 30000, os.path.getsize(args.shot) if os.path.isfile(args.shot) else 0)
        cctx.close()

        # ── mobile 390×844 ──
        mctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light')
        mp = mctx.new_page()
        mcerr, mperr, mfail = [], [], []
        mp.on('console', lambda m: mcerr.append(m.text) if m.type == 'error' else None)
        mp.on('pageerror', lambda e: mperr.append(str(e)))
        mp.on('requestfailed', lambda r: mfail.append(r.url))
        mp.goto(url, wait_until='load')
        mp.wait_for_selector('.pr-tile', timeout=30000)
        mp.wait_for_function('() => window.MalPopTL && window.MalPopTL.vocabReady && window.MalPopTL.vocabReady()', timeout=60000)
        over = {}
        for tab in ['pron', 'vocab', 'vibe', 'patterns', 'survival', 'regional', 'textbook', 'connectors', 'quiz']:
            mp.click('#tab-' + tab); mp.wait_for_timeout(900)
            over[tab] = mp.evaluate('''() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, body: document.body.scrollWidth })''')
        mres = mp.evaluate('''() => ({ gs: window.MalPopTL.gsIndex().length, voc: window.MalPopTL.vocabData().items.length, surv: window.MalPopTL.survival().items.length, imgs: Array.from(document.images).filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).length, tabs: Array.from(document.querySelectorAll('.mode-tab')).map(x => x.textContent.trim()), hero: document.querySelector('#heroSub').textContent })''')
        check('LIVE mobile 390: search index 13,000 · Vocab 6,000 · Survival 2,000 · tabs/hero show 6,000 · 4,000 · 2,000 · 400 · 275 · 200',
              mres['gs'] == 13000 and mres['voc'] == 6000 and mres['surv'] == 2000 and all(s in ' | '.join(mres['tabs']) for s in ['(6,000)', '(4,000)', '(2,000)', '(400)', '(275)', '(200)']) and all(s in mres['hero'] for s in ['6,000', '4,000', '2,000', '400', '275', '200']), (mres['gs'], mres['tabs']))
        check('LIVE mobile 390: zero horizontal overflow on all 9 tabs', all(o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1 for o in over.values()), {k: v for k, v in over.items() if not (v['sw'] <= v['iw'] + 1)})
        check('LIVE mobile 390: 0 broken images · 0 console errors · 0 page errors · 0 failed requests', mres['imgs'] == 0 and len(mcerr) == 0 and len(mperr) == 0 and len(mfail) == 0, (mres['imgs'], mcerr[:3], mperr[:3], mfail[:3]))
        mctx.close()
        browser.close()

    npass = sum(1 for _, ok, _ in results if ok); total = len(results)
    outp = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'out', 'report_live_13000.txt')
    os.makedirs(os.path.dirname(outp), exist_ok=True)
    with open(outp, 'w', encoding='utf-8') as fh:
        fh.write('MalPop Tagalog v2.0 [13,000] LIVE QA — %d/%d PASS\n\n' % (npass, total) + '\n'.join(('PASS ' if ok else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') for n, ok, d in results) + '\n')
    print('\nRESULT %d/%d PASS → %s' % (npass, total, outp))
    sys.exit(0 if npass == total else 1)


if __name__ == '__main__':
    main()
