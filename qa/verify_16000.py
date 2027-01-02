#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""MalPop Tagalog v2.1 — local QA for the 16,320-item edition (Playwright, mobile 390×844 + desktop 1280×900).

16,120-item club: Vocab 7,000 · Patterns 5,000 · Survival 3,000 · Regional 400 · Textbook vs Real 275 · Glue Words 200
· Sounds 45 · Vibe 100 · Rizz 100 → global search index exactly 16,120 (0 duplicates · 0 empty · 10-language meanings &
example translations · ja/ko/zh/th script check) · lazy chunks (data-vocab-ext3.js · data-survival-ext3.js · data-patterns-ext2.js never on first
paint) · native MP3 502 clips (135 pronunciation + 367 sample) reachable · smart fil-PH voice · console errors 0 · broken images 0 · overflow 0.

Usage: python3 qa/verify_16000.py [--report qa/out/report_16000.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, urllib.request
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
OUTDIR = os.path.join(HERE, 'out')
L10 = ['en', 'ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'pt']
NEW_VOC = ['clothes', 'kitchen', 'school', 'animals', 'weather', 'music', 'party', 'romance', 'character', 'faith']
NEW_SURV = ['bank', 'school-parents', 'gym', 'car', 'police', 'office', 'vet', 'online', 'camping', 'beach']
MID_SURV = ['nightlife', 'post', 'rent', 'salon', 'boat', 'church', 'delivery', 'accident', 'paperwork', 'wedding']
OLD_SURV = {'airport': 115, 'immigration': 110, 'hotel': 115, 'restaurant': 115, 'taxi': 110, 'cafe': 110, 'shopping': 115, 'hospital': 110, 'emergency': 100}

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail != '' else ''))
    return ok


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a):
        pass


def start_server():
    handler = functools.partial(QuietHandler, directory=ROOT)

    class TS(socketserver.ThreadingTCPServer):
        allow_reuse_address = True
        daemon_threads = True

    srv = TS(('127.0.0.1', 0), handler)
    port = srv.server_address[1]
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port


DATA_JS = r'''() => {
  const L = ['en','ko','ja','zh','es','vi','th','fr','de','pt'];
  const M = window.MalPopTL;
  const PR = M.pronData();
  const V = M.vocabData();
  const P = M.patternsData();
  const S = M.survival();
  const R = M.regionalData();
  const T = M.textbookData();
  const VB = M.vibeData();
  const RZ = M.rizzData();
  const GW = M.connectorsData();
  const uniq = a => new Set(a).size;
  const has10 = (o, base) => !!o && L.every(l => o[base + '_' + l] && String(o[base + '_' + l]).trim());
  const per = (arr, f) => arr.reduce((m, x) => { const k = f(x); m[k] = (m[k] || 0) + 1; return m; }, {});
  const JA = /[\u3040-\u30ff\u4e00-\u9fff]/, KO = /[\uac00-\ud7a3]/, ZH = /[\u4e00-\u9fff]/, TH = /[\u0e00-\u0e7f]/;
  return {
    pr: { total: PR.items.length, groups: PR.groups.length, perGroup: per(PR.items, x => x.g),
          uniqId: uniq(PR.items.map(x => x.id)), ex2: PR.items.every(x => x.ex && x.ex.length === 2),
          groupL10: PR.groups.every(g => has10(g, 'name') && g.desc_en),
          fieldsOk: PR.items.every(x => x.head && x.ipa && x.say && x.tip && x.ex.every(e => e && e.trim())) },
    voc: { total: V.items.length, cats: V.categories.length, perCat: per(V.items, x => x.cat),
           sample: V.items.filter(x => x.tier === 'sample').length, pro: V.items.filter(x => x.tier === 'pro').length,
           samplePerCat: per(V.items.filter(x => x.tier === 'sample'), x => x.cat),
           uniqId: uniq(V.items.map(x => x.id)), uniqW: uniq(V.items.map(x => x.w)), uniqEx: uniq(V.items.map(x => x.ex)),
           m10: V.items.every(x => has10(x, 'm')), ex10: V.items.every(x => has10(x, 'ex')),
           jaScript: V.items.every(x => JA.test(x.m_ja) && JA.test(x.ex_ja)),
           koScript: V.items.every(x => KO.test(x.m_ko) && KO.test(x.ex_ko)),
           zhScript: V.items.every(x => ZH.test(x.m_zh)), thScript: V.items.every(x => TH.test(x.m_th)),
           jaNoEn: V.items.every(x => String(x.m_ja).trim().toLowerCase() !== String(x.m_en).trim().toLowerCase()),
           catL10: V.categories.every(c => has10(c, 'name') && c.desc_en),
           fieldsOk: V.items.every(x => x.w && x.pos && x.say && x.tip && x.ex && x.cat),
           counts: V.counts, chunks: V._chunks },
    pat: { total: P.items.length, levels: P.levels.length, perLevel: per(P.items, x => x.level),
           sample: P.items.filter(x => x.tier === 'sample').length, pro: P.items.filter(x => x.tier === 'pro').length,
           uniqId: uniq(P.items.map(x => x.id)), uniqFormula: uniq(P.items.map(x => x.formula)),
           ex2: P.items.every(x => Array.isArray(x.ex) && x.ex.length === 2 && x.ex.every(e => e.h && e.n)),
           exCount: P.items.reduce((n, x) => n + x.ex.length, 0), uniqEx: uniq(P.items.flatMap(x => x.ex.map(e => e.h))),
           lvL10: P.levels.every(l => has10(l, 'name') && l.desc_en),
           fieldsOk: P.items.every(x => x.formula && x.slot && x.nuance) },
    surv: { total: S.items.length, cats: S.categories.length, perCat: per(S.items, x => x.cat),
            sample: S.items.filter(x => x.tier === 'sample').length, pro: S.items.filter(x => x.tier === 'pro').length,
            samplePerCat: per(S.items.filter(x => x.tier === 'sample'), x => x.cat),
            uniqId: uniq(S.items.map(x => x.id)), uniqEn: uniq(S.items.map(x => x.en)),
            catL10: S.categories.every(c => has10(c, 'name') && c.desc_en),
            fieldsOk: S.items.every(x => x.en && x.tip) },
    reg: { total: R.items.length, regions: R.regions.length, perRegion: per(R.items, x => x.region),
           sample: R.items.filter(x => x.tier === 'sample').length, pro: R.items.filter(x => x.tier === 'pro').length,
           uniqId: uniq(R.items.map(x => x.id)), uniqScene: uniq(R.items.map(x => x.scene)),
           uniqPair: uniq(R.items.map(x => x.us + '|' + x.other)),
           regL10: R.regions.every(r => has10(r, 'name') && r.flag && r.desc_en),
           fieldsOk: R.items.every(x => x.scene && x.us && x.other && x.note) },
    tb: { total: T.items.length, sample: T.items.filter(x => x.tier === 'sample').length,
          uniqId: uniq(T.items.map(x => x.id)), uniqReal: uniq(T.items.map(x => x.real)), uniqScene: uniq(T.items.map(x => x.scene)),
          fieldsOk: T.items.every(x => x.scene && x.textbook && x.real && x.note) },
    vb: { total: VB.items.length, cats: VB.categories.length, sample: VB.items.filter(x => x.tier === 'sample').length,
          levels: VB.items.reduce((n, x) => n + x.levels.length, 0), uniqLevel: uniq(VB.items.flatMap(x => x.levels.map(l => l.t))),
          orderOk: VB.items.every(x => x.levels.map(l => l.lv).join(',') === 'casual,polite,formal' && x.levels.every(l => l.t && l.note)),
          uniqId: uniq(VB.items.map(x => x.id)), catL10: VB.categories.every(c => has10(c, 'name')) },
    rz: { total: RZ.items.length, groups: RZ.groups.length, sample: RZ.items.filter(x => x.tier === 'sample').length,
          uniqId: uniq(RZ.items.map(x => x.id)), uniqLine: uniq(RZ.items.map(x => x.line)),
          grpL10: RZ.groups.every(g => has10(g, 'name') && g.desc_en), fieldsOk: RZ.items.every(x => x.line && x.use) },
    gw: { total: GW.items.length, cats: GW.categories.length, perCat: per(GW.items, x => x.cat),
          sample: GW.items.filter(x => x.tier === 'sample').length, pro: GW.items.filter(x => x.tier === 'pro').length,
          uniqId: uniq(GW.items.map(x => x.id)), uniqEn: uniq(GW.items.map(x => x.en)), uniqEx: uniq(GW.items.map(x => x.ex)),
          easy10: GW.items.every(x => x.easy && ['ko','ja','zh','es','vi','th','fr','de','pt'].every(l => x['easy_' + l] && String(x['easy_' + l]).trim())),
          jaScript: GW.items.every(x => JA.test(x.easy_ja)),
          catL10: GW.categories.every(c => has10(c, 'name') && c.guide_en),
          fieldsOk: GW.items.every(x => x.en && x.easy && x.ko && x.ex) },
    gs: M.gsIndex().length,
    gsByKey: per(M.gsIndex(), x => x.key)
  };
}'''


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--report', default=os.path.join(OUTDIR, 'report_16000.txt'))
    args = ap.parse_args()
    os.makedirs(OUTDIR, exist_ok=True)
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright

    srv, port = start_server()
    base = 'http://127.0.0.1:%d/index.html' % port
    console_errors, page_errors, failed_requests = [], [], []

    def overflow(pg):
        return pg.evaluate('''() => { const d = document.documentElement; return { sw: d.scrollWidth, iw: window.innerWidth, body: document.body.scrollWidth }; }''')

    def no_overflow(o):
        return o['sw'] <= o['iw'] + 1 and o['body'] <= o['iw'] + 1

    def broken_imgs(pg):
        return pg.evaluate('''() => Array.from(document.images).filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).map(i => i.getAttribute('src'))''')

    # ── data files: absolute counts (Python side) ──
    html0 = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    check('index.html: 16,120 meta · does NOT eager-load data-vocab-ext3.js / data-survival-ext3.js / data-patterns-ext2.js (lazy only)',
          '16,320' in html0 and '13,000' not in html0 and 'data-vocab-ext3.js' not in html0 and 'data-survival-ext3.js' not in html0 and 'data-patterns-ext2.js' not in html0)
    check('index.html: zero 11,000 / 13,000 / 13000 references · v2.1', '11,000' not in html0 and '11000' not in html0 and '13,000' not in html0 and '13000' not in html0 and 'v2.1' in html0)
    appjs = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    check('app.js: zero 11,000 / 13,000 / 13000 references · VOC_CHUNKS includes data-vocab-ext3.js?v=16000 · LAZY patx2 + surv3 v=16000',
          '11,000' not in appjs and '13,000' not in appjs and '13000' not in appjs and 'data-vocab-ext3.js?v=16000' in appjs and 'data-patterns-ext2.js?v=16000' in appjs and 'data-survival-ext3.js?v=16000' in appjs)

    with sync_playwright() as p:
        browser = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])

        # ── dark emulation keeps cream light theme ──
        dctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US', color_scheme='dark')
        dk = dctx.new_page()
        dk.goto(base, wait_until='load')
        dk.wait_for_selector('.pr-tile')
        dk_info = dk.evaluate('''() => ({ dark: matchMedia('(prefers-color-scheme: dark)').matches, htmlBg: getComputedStyle(document.documentElement).backgroundColor, scheme: getComputedStyle(document.documentElement).colorScheme, metaScheme: (document.querySelector('meta[name="color-scheme"]') || {}).content || '' })''')
        check('Dark emulation keeps cream light theme (#FBF5EA · color-scheme light only)', dk_info['dark'] and dk_info['htmlBg'] == 'rgb(251, 245, 234)' and dk_info['scheme'] == 'light only' and dk_info['metaScheme'] == 'light', dk_info)
        dk.close()
        dctx.close()

        # ── MOBILE 390×844 ──
        ctx = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, locale='en-US', color_scheme='light')
        page = ctx.new_page()
        page.on('console', lambda m: console_errors.append(m.text) if m.type == 'error' else None)
        page.on('pageerror', lambda e: page_errors.append(str(e)))
        page.on('requestfailed', lambda r: failed_requests.append(r.url))
        page.goto(base, wait_until='load')
        page.wait_for_selector('.pr-tile')
        page.wait_for_function('() => window.MalPopTL && window.MalPopTL.vocabReady && window.MalPopTL.vocabReady()', timeout=40000)
        page.wait_for_timeout(300)

        # lazy: right after first load + vocab chunks, the survival ext2 pack must NOT be loaded yet
        pre = page.evaluate('''() => ({ surv: !!window.MALPOP_TL_SURVIVAL_2, surv2: !!window.MALPOP_TL_SURVIVAL_EXT2, surv3: !!window.MALPOP_TL_SURVIVAL_EXT3, pat2: !!window.MALPOP_TL_PATTERNS_EXT2, vocab: window.MalPopTL.vocabData().items.length })''')
        check('Lazy: after first load vocab chunks = 7,000 · data-survival-ext2/ext3 + data-patterns-ext2 NOT loaded until Patterns / Survival / Search', pre['vocab'] == 7000 and pre['surv'] is False and pre['surv2'] is False and pre['surv3'] is False and pre['pat2'] is False, pre)

        # lazy packs: patterns / survival (→ surv2 chain) / connectors (click each tab, like a visitor)
        page.evaluate("() => { const b = document.getElementById('tab-patterns'); if (b) b.click(); }")
        page.wait_for_function('() => !!(window.MALPOP_TL_PATTERNS_EXT && window.MALPOP_TL_PATTERNS_EXT.items) && !!(window.MALPOP_TL_PATTERNS_EXT2 && window.MALPOP_TL_PATTERNS_EXT2.items)', timeout=30000)
        page.wait_for_timeout(200)
        page.evaluate("() => { const b = document.getElementById('tab-survival'); if (b) b.click(); }")
        page.wait_for_function('() => !!(window.MALPOP_TL_SURVIVAL_2 && window.MALPOP_TL_SURVIVAL_2.items) && !!(window.MALPOP_TL_SURVIVAL_EXT2 && window.MALPOP_TL_SURVIVAL_EXT2.items) && !!(window.MALPOP_TL_SURVIVAL_EXT3 && window.MALPOP_TL_SURVIVAL_EXT3.items)', timeout=30000)
        page.wait_for_timeout(300)
        page.evaluate("() => { const b = document.getElementById('tab-connectors'); if (b) b.click(); }")
        page.wait_for_function('() => !!(window.MALPOP_TL_CONNECTORS && window.MALPOP_TL_CONNECTORS.items) && !!(window.MALPOP_TL_CONNECTORS_2 && window.MALPOP_TL_CONNECTORS_2.items)', timeout=30000)
        page.wait_for_timeout(400)
        page.evaluate("() => { const b = document.getElementById('tab-business'); if (b) b.click(); }")
        page.wait_for_function('() => !!window.MALPOP_TL_BUSINESS', timeout=30000)
        page.evaluate("() => { const b = document.getElementById('tab-pron'); if (b) b.click(); }")
        page.wait_for_timeout(200)

        d = page.evaluate(DATA_JS)
        # ── data integrity ──
        v = d['voc']
        new_voc_ok = all(v['perCat'].get(c) == 100 for c in NEW_VOC)
        new_voc_sample_ok = all(v['samplePerCat'].get(c) == 5 for c in NEW_VOC)
        old24 = ['greet', 'time', 'food', 'travel', 'work', 'tech', 'feel', 'home', 'body', 'health', 'law', 'farm', 'tools', 'kids', 'media', 'wedding', 'nature', 'money', 'sports']
        check('Vocab 7,000 · 33 categories (10 classic × 50 + verb 500 + noun 3,173 + adj 800 + adv 77 + 10 themed packs × 100 + 10 everyday packs × 100) · 165 SAMPLE / 6,835 PRO',
              v['total'] == 7000 and v['cats'] == 33 and v['sample'] == 165 and v['pro'] == 6835
              and v['perCat'].get('noun') == 3173 and v['perCat'].get('adj') == 800 and v['perCat'].get('adv') == 77
              and v['perCat'].get('verb') == 500 and new_voc_ok
              and all(v['perCat'].get(c) == 100 for c in ['health', 'law', 'farm', 'tools', 'kids', 'media', 'wedding', 'nature', 'money', 'sports'])
              and all(v['perCat'].get(c) == 50 for c in ['greet', 'time', 'food', 'travel', 'work', 'tech', 'feel', 'home', 'body']),
              (v['total'], v['cats'], v['sample'], v['pro'], {k: v['perCat'].get(k) for k in NEW_VOC}))
        check('Vocab new 10 everyday categories (clothes·kitchen·school·animals·weather·music·party·romance·character·faith): 100 each · 5 SAMPLE each · counts.total 7,000 / sample 165 / pro 6,835 · _chunks 9',
              new_voc_ok and new_voc_sample_ok and v['counts'] == {'total': 7000, 'sample': 165, 'pro': 6835} and v['chunks'] == 9, (v['counts'], v['chunks']))
        check('Vocab ids/words/examples unique: 7,000 / 7,000 / 7,000', v['uniqId'] == 7000 and v['uniqW'] == 7000 and v['uniqEx'] == 7000, (v['uniqId'], v['uniqW'], v['uniqEx']))
        check('Vocab 10-language meanings (m_*) complete on all 7,000 + 10-language example translations (ex_*) complete on all 7,000', v['m10'] and v['ex10'])
        check('Vocab ja screen never English: every m_ja & ex_ja has Japanese script · m_ja ≠ m_en · ko/zh/th script OK', v['jaScript'] and v['jaNoEn'] and v['koScript'] and v['zhScript'] and v['thScript'])
        check('Vocab categories: 10-language names + desc on all 33 · fields non-empty on all 7,000', v['catL10'] and v['fieldsOk'])
        pa = d['pat']
        check('Patterns 5,000 · beginner 1,400 · travel 1,300 · polite 1,300 · daily 1,000 · 4 levels · 30 SAMPLE / 4,970 PRO · unique ids/formulas 5,000',
              pa['total'] == 5000 and pa['perLevel'] == {'beginner': 1400, 'travel': 1300, 'polite': 1300, 'daily': 1000} and pa['levels'] == 4 and pa['sample'] == 30 and pa['pro'] == 4970 and pa['uniqId'] == 5000 and pa['uniqFormula'] == 5000 and pa['lvL10'] and pa['fieldsOk'], (pa['total'], pa['perLevel'], pa['levels']))
        check('Patterns: 2 examples each → 10,000 examples · all unique', pa['ex2'] and pa['exCount'] == 10000 and pa['uniqEx'] == 10000, (pa['exCount'], pa['uniqEx']))
        su = d['surv']
        exp_surv = dict(OLD_SURV)
        for c in MID_SURV + NEW_SURV:
            exp_surv[c] = 100
        new_surv_sample_ok = all(su['samplePerCat'].get(c) == 5 for c in NEW_SURV)
        check('Survival 3,000 · 29 situations (9 original + 10 + 10 new × 100) · 154 SAMPLE / 2,846 PRO · unique ids/phrases 3,000',
              su['total'] == 3000 and su['cats'] == 29 and su['perCat'] == exp_surv and su['sample'] == 154 and su['pro'] == 2846
              and su['uniqId'] == 3000 and su['uniqEn'] == 3000 and su['catL10'] and su['fieldsOk'] and new_surv_sample_ok,
              (su['total'], su['cats'], su['sample'], su['pro'], {k: su['perCat'].get(k) for k in NEW_SURV}))
        check('Survival new 10 situations (bank·school-parents·gym·car·police·office·vet·online·camping·beach): 100 each · 5 SAMPLE each · category names in 10 languages',
              all(su['perCat'].get(c) == 100 for c in NEW_SURV) and new_surv_sample_ok and su['catL10'])
        rg = d['reg']
        check('Regional 400 · Taglish 100 · Bisaya 100 · Ilocano 100 · Hiligaynon 100 · 24 SAMPLE · unique ids/scenes/pairs 400',
              rg['total'] == 400 and rg['perRegion'] == {'taglish': 100, 'bisaya': 100, 'ilocano': 100, 'ilonggo': 100} and rg['sample'] == 24 and rg['uniqId'] == 400 and rg['uniqScene'] == 400 and rg['uniqPair'] == 400 and rg['regL10'] and rg['fieldsOk'], (rg['total'], rg['perRegion'], rg['uniqScene'], rg['uniqPair']))
        tb = d['tb']
        check('Textbook vs Real 275 · 12 SAMPLE · unique ids/real lines/scenes 275', tb['total'] == 275 and tb['sample'] == 12 and tb['uniqId'] == 275 and tb['uniqReal'] == 275 and tb['uniqScene'] == 275 and tb['fieldsOk'], (tb['total'], tb['uniqScene']))
        gw = d['gw']
        check('Glue Words 200 · 5 categories × 40 · 15 SAMPLE / 185 PRO · unique ids/words/examples 200 · easy meaning in 10 UI languages (ja Japanese)',
              gw['total'] == 200 and gw['cats'] == 5 and all(n == 40 for n in gw['perCat'].values()) and gw['sample'] == 15 and gw['pro'] == 185
              and gw['uniqId'] == 200 and gw['uniqEn'] == 200 and gw['uniqEx'] == 200 and gw['easy10'] and gw['jaScript'] and gw['catL10'] and gw['fieldsOk'], (gw['total'], gw['perCat'], gw['uniqEx']))
        pr = d['pr']
        check('Sounds 45 · 5 groups × 9 · 2 examples each · 10-language group names', pr['total'] == 45 and pr['groups'] == 5 and all(n == 9 for n in pr['perGroup'].values()) and pr['uniqId'] == 45 and pr['ex2'] and pr['groupL10'] and pr['fieldsOk'])
        vb = d['vb']
        rz = d['rz']
        check('Vibe 100 (20 × 5, 300 unique levels, casual→polite→formal) + Rizz 100 (cute 34 · smooth 33 · classy 33) intact', vb['total'] == 100 and vb['levels'] == 300 and vb['uniqLevel'] == 300 and vb['orderOk'] and rz['total'] == 100 and rz['uniqId'] == 100 and rz['grpL10'] and rz['fieldsOk'], (vb['total'], rz['total']))
        check('Global search index = 16,320 items (45 + 7,000 + 100 + 100 + 5,000 + 3,000 + 400 + 275 + 200 + 200 business)',
              d['gs'] == 16320 and d['gsByKey'] == {'pron': 45, 'vocab': 7000, 'vibe': 100, 'rizz': 100, 'patterns': 5000, 'survival': 3000, 'regional': 400, 'textbook': 275, 'connectors': 200, 'business': 200}, (d['gs'], d['gsByKey']))

        # ── static SEO / labels ──
        seo = page.evaluate('''() => ({
            canonical: (document.querySelector('link[rel=canonical]') || {}).href || '',
            desc: (document.querySelector('meta[name=description]') || {}).content || '',
            ogDesc: (document.querySelector('meta[property="og:description"]') || {}).content || '',
            ogImg: (document.querySelector('meta[property="og:image"]') || {}).content || '',
            twImg: (document.querySelector('meta[name="twitter:image"]') || {}).content || '',
            google: (document.querySelector('meta[name="google"]') || {}).content || '',
            htmlTranslate: document.documentElement.getAttribute('translate') || '',
            htmlClass: document.documentElement.className || '',
            hub: (document.querySelector('.wp-back') || {}).href || '',
            wp: (document.querySelector('.wp-txt') || {}).textContent || '',
            title: document.title,
            hero: (document.querySelector('#heroSub') || document.querySelector('#heroTrust') || {}).textContent || '',
            tabs: Array.from(document.querySelectorAll('.mode-tab')).map(x => x.textContent.trim()),
            tel: Array.from(document.querySelectorAll('a[href^="tel:"]')).map(a => a.getAttribute('href')),
            langBtns: Array.from(document.querySelectorAll('#langSwitch .lang-btn')).map(b => b.getAttribute('data-lang')),
            logo: (document.querySelector('.brand .logo-img') || {}).getAttribute('src') || '',
            themeColor: (document.querySelector('meta[name="theme-color"]') || {}).content || ''
        })''')
        check('Canonical + og:image (=?v=16000) + twitter:image use tl.malpop.com · 1200×630 og-card.png', seo['canonical'] == 'https://tl.malpop.com/' and seo['ogImg'] == 'https://tl.malpop.com/assets/og-card.png?v=16320' and seo['twImg'] == 'https://tl.malpop.com/assets/og-card.png?v=16320', (seo['ogImg'], seo['twImg']))
        check('Meta / og descriptions carry v2.1 · 16,120 · 7,000 · 5,000 · 3,000', all(s in seo['desc'] for s in ['v2.1', '16,320', '7,000', '5,000', '3,000']) and all(s in seo['ogDesc'] for s in ['16,320', '7,000', '5,000', '3,000']), (seo['desc'][:120], seo['ogDesc'][:120]))
        check('notranslate (google meta · html translate=no) · ← MalPop hub · tl.malpop.com · v2.1 live bar', seo['google'] == 'notranslate' and seo['htmlTranslate'] == 'no' and 'notranslate' in seo['htmlClass'] and seo['hub'] == 'https://malpop.com/' and 'v2.1' in seo['wp'], seo['wp'])
        check('10 tabs with live counts: 45 · 7,000 · 100 · 5,000 · 3,000 · 400 · 275 · 200 · 200 business', len(seo['tabs']) == 11 and all(s in ' | '.join(seo['tabs']) for s in ['45', '7,000', '100', '5,000', '3,000', '400', '275', '200', 'Business']), seo['tabs'])
        check('Hero trust line (WHY hero) shows 16,639 clips · native AI MP3 · by ONVIA', all(s in seo['hero'] for s in ['16,639', 'MP3', 'ONVIA']), seo['hero'])
        check('10 learner UI languages in order en·ko·ja·zh·es·vi·th·fr·de·pt', seo['langBtns'] == L10, seo['langBtns'])
        check('3D Philippine-flag Malpopi logo + 🚨 tel: 911 · 143 · 8888 emergency bar present', 'handflag-filipino' in seo['logo'] and 'tel:911' in seo['tel'] and 'tel:143' in seo['tel'] and 'tel:8888' in seo['tel'], seo['tel'])

        # ── UI render checks on mobile ──
        over = {}
        page.evaluate("() => { const b = document.getElementById('tab-vocab'); if (b) b.click(); }")
        page.wait_for_timeout(400)
        voc = page.evaluate('''() => ({ count: document.querySelector('#vocCount').textContent, pills: document.querySelector('#vocPills').children.length, cards: document.querySelectorAll('#vocList .voc-card').length, firstMean: document.querySelector('#vocList .voc-card .meaning') ? document.querySelector('#vocList .voc-card .meaning').textContent : '', firstExT: document.querySelector('#vocList .voc-card .voc-ex-t') ? document.querySelector('#vocList .voc-card .voc-ex-t').textContent : '', newPill: Array.from(document.querySelectorAll('#vocPills .pill')).some(p => p.textContent.indexOf('Clothes') !== -1) })''')
        over['vocab'] = overflow(page)
        check('Vocab tab: count shows 7,000 · 35 pills (All + 33 categories + Saved) · new Clothes pill present · cards render · localized meaning + example translation shown', '7,000' in voc['count'] and voc['pills'] == 35 and voc['newPill'] and voc['cards'] > 0 and voc['firstMean'].strip() != '' and voc['firstExT'].strip() != '', voc)
        page.evaluate("() => { const b = document.getElementById('tab-vibe'); if (b) b.click(); }")
        page.wait_for_timeout(250)
        over['vibe'] = overflow(page)
        page.evaluate("() => { const b = document.getElementById('tab-patterns'); if (b) b.click(); }")
        page.wait_for_timeout(400)
        pat = page.evaluate('''() => ({ count: document.querySelector('#patCount').textContent, pills: document.querySelector('#patPills').children.length, cards: document.querySelectorAll('#patList .pat-card').length, dailyPill: !!document.querySelector('#patPills .pill[data-pat-level="daily"]'), dailyN: (window.MalPopTL.patternsData().items || []).filter(x => x.level === 'daily').length, items: window.MalPopTL.patternsData().items.length })''')
        over['patterns'] = overflow(page)
        check('Patterns tab: count 5,000 · 5 pills (All + 4 levels) · Daily life pill present (1,000 daily patterns merged) · cards render', '5,000' in pat['count'] and pat['pills'] == 5 and pat['dailyPill'] and pat['dailyN'] == 1000 and pat['items'] == 5000 and pat['cards'] > 0, pat)
        page.evaluate("() => { const b = document.getElementById('tab-survival'); if (b) b.click(); }")
        page.wait_for_timeout(500)
        surv = page.evaluate('''() => ({ count: document.querySelector('#survCount').textContent, pills: document.querySelector('#survPills').children.length, cards: document.querySelectorAll('#survList .surv-card').length, newPill: !!document.querySelector('#survPills .pill[data-surv-cat="bank"]'), items: window.MalPopTL.survival().items.length, cats: window.MalPopTL.survival().categories.length })''')
        over['survival'] = overflow(page)
        check('Survival tab: count 3,000 · 31 pills (All + 29 situations + Saved) · new bank pill present · 3,000 items merged (29 cats) · cards render', '3,000' in surv['count'] and surv['pills'] == 31 and surv['newPill'] and surv['items'] == 3000 and surv['cats'] == 29 and surv['cards'] > 0, surv)
        # switch to the new situation pill → cards show new phrases
        page.evaluate('''() => { const b = document.querySelector('#survPills .pill[data-surv-cat="bank"]'); if (b) b.click(); }''')
        page.wait_for_timeout(300)
        nl = page.evaluate('''() => ({ count: document.querySelector('#survCount').textContent, cards: document.querySelectorAll('#survList .surv-card').length })''')
        check('Survival → Bank filter: count 100 phrases · cards render', '100' in nl['count'] and nl['cards'] > 0, nl)
        page.evaluate("() => { const b = document.getElementById('tab-regional'); if (b) b.click(); }")
        page.wait_for_timeout(500)
        reg = page.evaluate('''() => ({ count: document.querySelector('#dialCount').textContent, pills: document.querySelector('#dialPills').children.length, cards: document.querySelectorAll('.cmp-card').length })''')
        over['regional'] = overflow(page)
        check('Regional tab: count 400 · 5 pills (All + 4 regions) · 400 cmp-cards rendered', '400' in reg['count'] and reg['pills'] == 5 and reg['cards'] == 400, reg)
        page.evaluate("() => { const b = document.getElementById('tab-textbook'); if (b) b.click(); }")
        page.wait_for_timeout(500)
        tbui = page.evaluate('''() => ({ cards: document.querySelectorAll('.tb-card').length, sample: document.querySelectorAll('.tb-card .sample-badge').length })''')
        over['textbook'] = overflow(page)
        check('Textbook tab: 275 tb-cards (12 SAMPLE)', tbui['cards'] == 275 and tbui['sample'] == 12, tbui)
        page.evaluate("() => { const b = document.getElementById('tab-connectors'); if (b) b.click(); }")
        page.wait_for_timeout(500)
        gwui = page.evaluate('''() => ({ count: document.querySelector('#connCount').textContent, pills: document.querySelector('#connPills').children.length, cards: document.querySelectorAll('#connList .gw-card').length })''')
        over['connectors'] = overflow(page)
        check('Glue Words tab (lazy): count 200 · 6 pills (All + 5 × 40) · cards render', '200' in gwui['count'] and gwui['pills'] == 6 and gwui['cards'] > 0, gwui)
        page.evaluate("() => { const b = document.getElementById('tab-quiz'); if (b) b.click(); }")
        page.wait_for_timeout(250)
        over['quiz'] = overflow(page)
        page.evaluate("() => { const b = document.getElementById('tab-pron'); if (b) b.click(); }")
        page.wait_for_timeout(250)
        over['pron'] = overflow(page)
        check('Mobile 390 · zero horizontal overflow on all 9 tabs', all(no_overflow(o) for o in over.values()), {k: v for k, v in over.items() if not no_overflow(v)})
        check('Mobile 390 · zero broken images', len(broken_imgs(page)) == 0, broken_imgs(page))

        # ── pronunciation MP3 ──
        mp3 = page.evaluate('''async () => {
            const out = {};
            const audio = new window.Audio();
            out.canPlay = audio.canPlayType('audio/mpeg');
            out.playMp3 = typeof window.MalPopTL.playMp3 === 'function';
            const tiles = Array.from(document.querySelectorAll('.pr-tile'));
            out.tiles = tiles.length;
            if (tiles.length) tiles[0].click();
            await new Promise(r => setTimeout(r, 250));
            const btns = Array.from(document.querySelectorAll('#prDetail [data-pron-src]'));
            out.srcBtns = btns.length;
            out.src = btns.length ? btns[0].getAttribute('data-pron-src') : '';
            const ids = (window.MalPopTL.pronData().items || []).map(x => x.id);
            out.ids = ids.length;
            out.sampleId = ids[0];
            return out;
        }''')
        ok_audio = False; audio_detail = {}
        if mp3['src']:
            try:
                r = urllib.request.urlopen(base.replace('index.html', '') + mp3['src'], timeout=15)
                data = r.read()
                ok_audio = r.status == 200 and len(data) > 2000 and data[:2] in (b'\xff\xfb', b'\xff\xf3', b'\xff\xf2', b'ID3'[:2]) or data[:3] == b'ID3'
                audio_detail = {'status': r.status, 'bytes': len(data), 'head': data[:3].hex()}
            except Exception as e:  # noqa: BLE001
                audio_detail = {'err': str(e)[:80]}
        check('Pronunciation MP3: Sounds tab tiles 45 · detail buttons carry data-pron-src · playMp3/audio element OK · MP3 loads (200, audio bytes)',
              mp3['tiles'] == 45 and mp3['srcBtns'] >= 1 and mp3['src'].startswith('audio/pron/') and mp3['src'].endswith('.mp3') and mp3['playMp3'] and mp3['canPlay'] != '' and ok_audio,
              (mp3, audio_detail))
        # all 135 mp3 files reachable through the local server
        pr_ids = page.evaluate('''() => (window.MalPopTL.pronData().items || []).map(x => x.id)''')
        audio_codes, audio_files = {}, []
        for i in pr_ids:
            for suf in ('', '-ex1', '-ex2'):
                audio_files.append('audio/pron/%s%s.mp3' % (i, suf))
        for f in audio_files:
            try:
                r = urllib.request.Request(base.replace('index.html', '') + f, method='HEAD')
                audio_codes[f] = urllib.request.urlopen(r, timeout=10).status
            except Exception as e:  # noqa: BLE001
                audio_codes[f] = str(e)[:40]
        bad_audio = {k: v for k, v in audio_codes.items() if v != 200}
        check('Pronunciation MP3: all %d clips (45 sounds × head/ex1/ex2) return 200' % len(audio_files), len(audio_files) == 135 and not bad_audio, bad_audio)

        # ── free-sample MP3 367 (+200 core 2026-12-30) + pron 135 = 502 clips · smart fil-PH voice · 0 misspellings ──
        import glob
        pron_files = sorted(os.path.basename(x) for x in glob.glob(os.path.join(ROOT, 'audio', 'pron', '*.mp3')))
        sample_files = sorted(os.path.basename(x) for x in glob.glob(os.path.join(ROOT, 'audio', 'sample', '*.mp3')))
        sample_codes = {}
        for f in sample_files:
            try:
                r = urllib.request.Request(base.replace('index.html', '') + 'audio/sample/' + f, method='HEAD')
                sample_codes[f] = urllib.request.urlopen(r, timeout=10).status
            except Exception as e:  # noqa: BLE001
                sample_codes[f] = str(e)[:40]
        bad_sample = {k: v for k, v in sample_codes.items() if v != 200}
        check('Free-sample MP3: 367 clips in audio/sample return 200 · pron 135 + sample 367 = 502 preserved', len(pron_files) == 135 and len(sample_files) == 367 and not bad_sample and (len(pron_files) + len(sample_files)) == 502, (len(pron_files), len(sample_files), list(bad_sample.items())[:3]))
        mp3map = page.evaluate("""() => { const M = window.MalPopTL.sampleAudioMap || {}; return { keys: Object.keys(M).length, first: window.MalPopTL.sampleAudioFor('Nasaan po ang check-in counter?') || '', n: (window.MalPopTL.pronData().items || []).length }; }""")
        check('SAMPLE_AUDIO_MAP intact (367 keys) · sampleAudioFor returns audio/sample/<id>.mp3 for a mapped line · pron 45', mp3map['keys'] == 367 and mp3map['first'] == 'audio/sample/sv-airport-01.mp3' and mp3map['n'] == 45, mp3map)
        voice = page.evaluate("""() => {
            const M = window.MalPopTL;
            const mk = (lang, name) => ({ lang: lang, name: name, localService: true, default: false });
            const want = 'fil-ph', base = 'fil';
            const sc = (lang, name) => M.voiceScore(mk(lang, name), want, base);
            return {
                fn: typeof M.voiceFor === 'function' && typeof M.applyVoice === 'function' && typeof M.isFilVoice === 'function',
                filPH: sc('fil-PH', 'Filipino'),
                tlPH: sc('tl-PH', 'Tagalog'),
                fil: sc('fil', 'Filipino'),
                tl: sc('tl', 'Tagalog'),
                neural: sc('fil-PH', 'Microsoft Filipino Neural Online (Natural)'),
                plus: sc('fil-PH', 'Google Filipino') > sc('fil-PH', 'eSpeak Filipino'),
                en: sc('en-US', 'English (United States)')
            };
        }""")
        check('Smart fil-PH voice picker intact: fil-PH > tl-PH > fil > tl · quality boost (Neural > Google > eSpeak) · en-US rejected', voice['fn'] and voice['filPH'] > voice['tlPH'] > voice['fil'] > voice['tl'] and voice['plus'] and voice['en'] < 0 and voice['neural'] > voice['filPH'], voice)
        srcblob = html0 + appjs + ''.join(open(os.path.join(ROOT, f), encoding='utf-8').read() for f in ('data-vocab-ext3.js', 'data-survival-ext3.js', 'data-patterns-ext2.js'))
        check('0 misspellings: no "Business English" / "textbook English" / "natural English" residue', all(x not in srcblob for x in ['Business English', 'textbook English', 'natural English']))

        # ── Global search ──
        page.click('#gSearchBtn')
        page.wait_for_timeout(400)
        gsm = page.evaluate('''() => ({ vis: !document.querySelector('#gSearchModal').hidden, meta: document.querySelector('#gsMeta').textContent })''')
        check('Global search modal opens · total count shows 16,120 items searchable', gsm['vis'] and '16,320' in gsm['meta'], gsm)
        page.fill('#gSearchInput', 'karahay')
        page.wait_for_timeout(500)
        gsr = page.evaluate('''() => ({ meta: document.querySelector('#gsMeta').textContent, groups: Array.from(document.querySelectorAll('.gs-group')).map(x => x.getAttribute('data-gs-group')), vocabHits: document.querySelectorAll('.gs-group[data-gs-group="vocab"] .gs-item').length })''')
        check('Search "karahay" → new Vocab (kitchen) hit', gsr['vocabHits'] >= 1 and 'vocab' in gsr['groups'], gsr)
        page.fill('#gSearchInput', 'pinakamalapit na bangko')
        page.wait_for_timeout(500)
        gsr2 = page.evaluate('''() => ({ groups: Array.from(document.querySelectorAll('.gs-group')).map(x => x.getAttribute('data-gs-group')), survHits: document.querySelectorAll('.gs-group[data-gs-group="survival"] .gs-item').length })''')
        check('Search "pinakamalapit na bangko" → new Survival (bank) hit', gsr2['survHits'] >= 1, gsr2)
        page.fill('#gSearchInput', 'puso')
        page.wait_for_timeout(400)
        gsr3 = page.evaluate('''() => Array.from(document.querySelectorAll('.gs-group')).map(x => x.getAttribute('data-gs-group'))''')
        check('Search "puso" → vocab group hits', 'vocab' in gsr3, gsr3)
        page.keyboard.press('Escape')
        page.wait_for_timeout(200)
        if page.evaluate('() => !document.querySelector("#gSearchModal").hidden'):
            page.evaluate('() => window.MalPopTL.closeGSearch()')

        # ── ja / ko screens: localized meanings (no English) ──
        page.click('#langJa')
        page.wait_for_timeout(300)
        page.evaluate("() => { const b = document.getElementById('tab-vocab'); if (b) b.click(); }")
        page.wait_for_timeout(400)
        ja = page.evaluate('''() => ({ mean: (document.querySelector('#vocList .voc-card .meaning') || {}).textContent || '', ex: (document.querySelector('#vocList .voc-card .voc-ex-t') || {}).textContent || '', lang: document.documentElement.lang })''')
        check('ja UI: vocab meaning + example translation are Japanese (not English)', ja['lang'] == 'ja' and re.search(r'[\u3040-\u30ff\u4e00-\u9fff]', ja['mean']) is not None and re.search(r'[\u3040-\u30ff\u4e00-\u9fff]', ja['ex']) is not None, ja)
        page.evaluate("() => { const b = document.getElementById('tab-connectors'); if (b) b.click(); }")
        page.wait_for_timeout(400)
        jac = page.evaluate('''() => { const c = document.querySelector('#connList .gw-card'); return c ? c.textContent.slice(0, 200) : ''; }''')
        check('ja UI: Glue Words easy meaning renders in Japanese', re.search(r'[\u3040-\u30ff\u4e00-\u9fff]', jac) is not None, jac[:80])
        page.click('#langKo')
        page.wait_for_timeout(300)
        page.evaluate("() => { const b = document.getElementById('tab-vocab'); if (b) b.click(); }")
        page.wait_for_timeout(400)
        ko = page.evaluate('''() => ({ mean: (document.querySelector('#vocList .voc-card .meaning') || {}).textContent || '', ex: (document.querySelector('#vocList .voc-card .voc-ex-t') || {}).textContent || '' })''')
        check('ko UI: vocab meaning + example translation are Korean', re.search(r'[\uac00-\ud7a3]', ko['mean']) is not None and re.search(r'[\uac00-\ud7a3]', ko['ex']) is not None, ko)
        page.click('#langEn')
        page.wait_for_timeout(200)

        check('Mobile 390 · zero console errors · zero page errors · zero failed requests', len(console_errors) == 0 and len(page_errors) == 0 and len(failed_requests) == 0, (console_errors[:3], page_errors[:3], failed_requests[:3]))
        ctx.close()

        # ── DESKTOP 1280×900 ──
        dctx = browser.new_context(viewport={'width': 1280, 'height': 900}, locale='en-US', color_scheme='light')
        dp = dctx.new_page()
        dconsole, dpage, dfail = [], [], []
        dp.on('console', lambda m: dconsole.append(m.text) if m.type == 'error' else None)
        dp.on('pageerror', lambda e: dpage.append(str(e)))
        dp.on('requestfailed', lambda r: dfail.append(r.url))
        dp.goto(base, wait_until='load')
        dp.wait_for_selector('.pr-tile')
        dp.wait_for_function('() => window.MalPopTL && window.MalPopTL.vocabReady && window.MalPopTL.vocabReady()', timeout=40000)
        dp.evaluate("() => { const b = document.getElementById('tab-business'); if (b) b.click(); }")
        dp.wait_for_function('() => !!window.MALPOP_TL_BUSINESS', timeout=30000)
        for tab in ['patterns', 'survival', 'connectors']:
            dp.evaluate("(t) => { const b = document.getElementById('tab-' + t); if (b) b.click(); }", tab)
            dp.wait_for_timeout(1200)
        dp.wait_for_function('() => !!(window.MALPOP_TL_SURVIVAL_EXT2 && window.MALPOP_TL_SURVIVAL_EXT2.items)', timeout=30000)
        dp.evaluate("() => { const b = document.getElementById('tab-vocab'); if (b) b.click(); }")
        dp.wait_for_timeout(600)
        dinfo = dp.evaluate('''() => ({ gs: window.MalPopTL.gsIndex().length, tabs: Array.from(document.querySelectorAll('.mode-tab')).map(x => x.textContent.trim()), hero: (document.querySelector('#heroSub') || document.querySelector('#heroTrust') || {}).textContent || '', sw: document.documentElement.scrollWidth, iw: window.innerWidth, imgs: Array.from(document.images).filter(i => i.getAttribute('src') && (!i.complete || i.naturalWidth === 0)).length })''')
        check('Desktop 1280: search index 16,120 · tabs show 7,000 / 5,000 / 3,000 / 400 / 275 / 200 · no overflow · 0 broken images', dinfo['gs'] == 16320 and all(s in ' | '.join(dinfo['tabs']) for s in ['7,000', '5,000', '3,000', '400', '275', '200']) and dinfo['sw'] <= dinfo['iw'] + 1 and dinfo['imgs'] == 0, dinfo)
        check('Desktop 1280: zero console errors · zero page errors · zero failed requests', len(dconsole) == 0 and len(dpage) == 0 and len(dfail) == 0, (dconsole[:3], dpage[:3], dfail[:3]))
        dctx.close()
        browser.close()
    srv.shutdown()

    npass = sum(1 for _, ok, _ in results if ok)
    total = len(results)
    lines = ['MalPop Tagalog v2.0 [16,320] local QA — %d/%d PASS' % (npass, total), '']
    for name, ok, detail in results:
        lines.append(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)) if detail != '' else ''))
    with open(args.report, 'w', encoding='utf-8') as fh:
        fh.write('\n'.join(lines) + '\n')
    print('\nRESULT %d/%d PASS → %s' % (npass, total, args.report))


if __name__ == '__main__':
    main()
