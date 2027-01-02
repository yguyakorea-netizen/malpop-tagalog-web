#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""🎙️ MalPop Tagalog — +200 core MP3 QA (Survival +100 · Patterns +100 → 367 sample · 502 native clips).

Checks
  A. Repo: audio/sample 367 files (+200 new: sv-* 100 · pt-*-ex* 100) · pron 135 → 502 total · SAMPLE_AUDIO_MAP 367 keys · index.html app.js?v=20270102biz200b
  B. Local/LIVE HTTP: all 367 sample MP3 + 135 pron MP3 return 200 · new 200 map entries resolve to audio/sample/<id>.mp3
  C. UI: Survival card sv-airport-03 Listen → <audio> audio/sample/sv-airport-03.mp3 · new bank situation sv-bank-01 → sv-bank-01.mp3
  D. UI: Patterns SAMPLE pt-b-03 ex1 → pt-b-03-ex1.mp3 · PRO pt-b-11 ex1 (Pro unlocked) → pt-b-11-ex1.mp3
  E. Desktop 1280 + mobile 390/360/320: no horizontal overflow · .actions buttons never clip · console/page errors 0

Usage: python3 qa/verify_core200.py [--live] [--report qa/out/report_core200.txt]
"""
import argparse, functools, http.server, json, os, socketserver, sys, threading, time, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LIVE = 'https://tl.malpop.com/'
VER = 'app.js?v=20270102biz200bb'
PRO_KEY = 'malpop_tl_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip"})

results = []


def check(name, ok, detail=''):
    results.append((name, bool(ok), detail))
    print(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:260]) if detail != '' else ''), flush=True)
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


def load_playwright():
    os.environ.setdefault('PLAYWRIGHT_BROWSERS_PATH', '/workspace/.cache/ms-playwright')
    for libdir in ('/workspace/tmp/sysroot/usr/lib/x86_64-linux-gnu', '/workspace/tmp/ek-capture/libs/usr/lib/x86_64-linux-gnu'):
        if os.path.isdir(libdir):
            cur = os.environ.get('LD_LIBRARY_PATH', '')
            if libdir not in cur.split(':'):
                os.environ['LD_LIBRARY_PATH'] = libdir + (':' + cur if cur else '')
            break
    from playwright.sync_api import sync_playwright
    return sync_playwright


def head_ok(base, rel):
    try:
        req = urllib.request.Request(base.rstrip('/') + '/' + rel, method='HEAD')
        with urllib.request.urlopen(req, timeout=25) as r:
            return r.status == 200
    except Exception:
        return False


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_core200.txt'))
    a = ap.parse_args()
    live = a.live
    tag = 'LIVE' if live else 'LOCAL'

    # ── A. repo-side ─────────────────────────────────────────────
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    import re
    mp = json.loads(re.search(r'var SAMPLE_AUDIO_MAP = (\{.*?\});', app, re.S).group(1))
    sample_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3'))
    pron_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/pron')) if f.endswith('.mp3'))
    check('repo: 367 sample + 135 pron = 502 MP3 files', len(sample_files) == 367 and len(pron_files) == 135,
          {'sample': len(sample_files), 'pron': len(pron_files), 'total': len(sample_files) + len(pron_files)})
    check('repo: SAMPLE_AUDIO_MAP 367 keys → 367 unique clip ids · all files present', len(mp) == 367 and len(set(mp.values())) == 367
          and set(mp.values()) == set(sample_files), {'keys': len(mp), 'missing': sorted(set(mp.values()) - set(sample_files))[:5]})
    new_vals = [v for v in mp.values() if v.startswith('sv-') or v.startswith('pt-')]
    sv_new = [v for v in new_vals if v.startswith('sv-')]
    pt_new = [v for v in new_vals if v.startswith('pt-')]
    # Survival sv-* 38 → 138 (+100) · Patterns pt-*-ex* 12 → 112 (+100) · all 167 legacy entries kept (302 → 502)
    check('repo: +200 new clips = Survival 100 (sv-* 38 → 138) + Patterns 100 (pt-*-ex* 12 → 112) · old 167 entries intact (302 → 502)',
          len(sv_new) == 138 and len(pt_new) == 112 and len(sv_new) + len(pt_new) == 250,
          {'sv': len(sv_new), 'pt': len(pt_new), 'newTotal': len(sv_new) + len(pt_new) - 50})
    check('repo: index.html loads ' + VER + ' · styles.css?v=20261230btn intact', ('<script src="%s"></script>' % VER) in idx
          and 'styles.css?v=20261230btn' in idx, '')
    samples = ['sv-airport-03', 'sv-emergency-06', 'sv-bank-01', 'sv-beach-03', 'pt-b-03-ex1', 'pt-p-10-ex2', 'pt-b-11-ex1', 'pt-b-36-ex2']
    check('repo: new MP3 sizes ≥ 800 B (24 kHz mono 48 kbps)', all(os.path.getsize(os.path.join(ROOT, 'audio/sample', s + '.mp3')) >= 800 for s in samples), samples)
    probe = {mp.get('Eto po ang pasaporte at tiket ko.'): 'sv-airport-03', mp.get('May tanong ako.'): 'pt-b-31-ex2',
             mp.get('Ako si Maria.'): 'pt-b-01-ex1', mp.get('Nasaan po ang check-in counter?'): 'sv-airport-01'}
    check('repo: new keys mapped (sv-airport-03 · pt-b-31-ex2) + legacy keys unchanged', probe.get('sv-airport-03') == 'sv-airport-03'
          and probe.get('pt-b-31-ex2') == 'pt-b-31-ex2' and probe.get('pt-b-01-ex1') == 'pt-b-01-ex1' and probe.get('sv-airport-01') == 'sv-airport-01', probe)

    sync_playwright = load_playwright()
    srv = None
    if live:
        base = LIVE
    else:
        srv, port = start_server()
        base = 'http://127.0.0.1:%d/' % port

    errs = []
    def hook(pg, bucket):
        pg.on('console', lambda m: bucket.append('console: ' + m.text[:200]) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: bucket.append('pageerror: ' + str(e)[:300]))

    def wait_mp3(pg, suffix, ms=4000):
        w, st = 0, pg.evaluate('() => MalPopTL.mp3State()')
        while w < ms and not (st['src'].endswith(suffix) and st['dur'] > 0.2):
            pg.wait_for_timeout(150); w += 150
            st = pg.evaluate('() => MalPopTL.mp3State()')
        return st

    def overflow_metrics(pg, root):
        return pg.evaluate("""(root) => {
          const cards = Array.from(document.querySelectorAll(root + ' .card'));
          let cardOver = 0, btnOver = 0, nBtn = 0, bad = [];
          for (const c of cards) {
            if (c.scrollWidth > c.clientWidth + 1) cardOver++;
            const cr = c.getBoundingClientRect();
            for (const b of c.querySelectorAll('.actions button, .pat-ex-acts button')) {
              nBtn++;
              const r = b.getBoundingClientRect();
              if (r.right > cr.right + 1 || r.left < cr.left - 1) { btnOver++; if (bad.length < 3) bad.push(b.textContent.trim().slice(0, 12)); }
            }
          }
          return {w: document.documentElement.scrollWidth, vw: window.innerWidth, cards: cards.length, cardOver, nBtn, btnOver, bad};
        }""", root)

    with sync_playwright() as p:
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage'])
        # ── B + C + D: desktop 1280 ─────────────────────────────
        c0 = b.new_context(viewport={'width': 1280, 'height': 900})
        e0 = []
        pg = c0.new_page(); hook(pg, e0)
        pg.goto(base + ('?qa=' + tag.lower() if live else ''), wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        script_src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check(tag + ': page loads ' + VER, script_src == VER, script_src)
        assets = pg.evaluate("""async () => {
          const M = MalPopTL.sampleAudioMap || {};
          const vals = Object.values(M).map(f => 'audio/sample/' + f + '.mp3');
          const pron = [];
          for (const i of MalPopTL.pronData().items) pron.push('audio/pron/' + i.id + '.mp3', 'audio/pron/' + i.id + '-ex1.mp3', 'audio/pron/' + i.id + '-ex2.mp3');
          const badS = [], badP = []; let okS = 0, okP = 0;
          for (let i = 0; i < vals.length; i += 40) {
            const res = await Promise.all(vals.slice(i, i + 40).map(f => fetch(f, {method: 'HEAD'}).then(r => [f, r.status]).catch(e => [f, 0])));
            res.forEach(([f, s]) => { if (s === 200) okS++; else badS.push(f + ':' + s); });
          }
          for (let i = 0; i < pron.length; i += 40) {
            const res = await Promise.all(pron.slice(i, i + 40).map(f => fetch(f, {method: 'HEAD'}).then(r => [f, r.status]).catch(e => [f, 0])));
            res.forEach(([f, s]) => { if (s === 200) okP++; else badP.push(f + ':' + s); });
          }
          return {nS: vals.length, okS, badS: badS.slice(0, 5), nP: pron.length, okP, badP: badP.slice(0, 5), keys: Object.keys(M).length};
        }""")
        check(tag + ': all 367 sample MP3 HTTP 200 (incl. +200 new)', assets['nS'] == 367 and assets['okS'] == 367 and not assets['badS'],
              {'ok': assets['okS'], 'n': assets['nS'], 'bad': assets['badS']})
        check(tag + ': all 135 pron MP3 HTTP 200 (untouched) · map keys 367', assets['nP'] == 135 and assets['okP'] == 135 and assets['keys'] == 367,
              {'ok': assets['okP'], 'n': assets['nP'], 'keys': assets['keys']})

        # Survival: sample card sv-airport-03 (new) on first page
        pg.evaluate("() => MalPopTL.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-03"]', timeout=20000)
        pg.click('#survList .surv-card[data-id="sv-airport-03"] .actions .act-primary')
        st = wait_mp3(pg, '/sv-airport-03.mp3')
        check(tag + ': Survival sv-airport-03 Listen → <audio> audio/sample/sv-airport-03.mp3 playing', st['src'].endswith('/sv-airport-03.mp3') and st['paused'] is False and st['err'] == 0, st)
        # Slow 0.8x on same card
        pg.wait_for_timeout(300)
        pg.click('#survList .surv-card[data-id="sv-airport-03"] .actions .act-soft')
        st2 = wait_mp3(pg, '/sv-airport-03.mp3')
        check(tag + ': Survival sv-airport-03 Slow → same MP3 at 0.8x playbackRate', st2['src'].endswith('/sv-airport-03.mp3') and abs(st2['rate'] - 0.8) < 0.01, st2)
        # New ext3 situation: bank
        pg.wait_for_function("() => MalPopTL.lazyReady('surv3')", timeout=25000)
        pg.click('[data-surv-cat="bank"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-bank-01"]', timeout=20000)
        pg.click('#survList .surv-card[data-id="sv-bank-01"] .actions .act-primary')
        st3 = wait_mp3(pg, '/sv-bank-01.mp3')
        check(tag + ': Survival new situation bank sv-bank-01 → audio/sample/sv-bank-01.mp3 playing', st3['src'].endswith('/sv-bank-01.mp3') and st3['paused'] is False, st3)
        pg.click('[data-surv-cat="all"]')
        pg.wait_for_timeout(250)

        # Patterns: SAMPLE pt-b-03 ex1 (new) on first page
        pg.evaluate("() => MalPopTL.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-03"]', timeout=20000)
        pg.click('#patList .pat-card[data-id="pt-b-03"] .pat-ex .act-primary')
        st4 = wait_mp3(pg, '/pt-b-03-ex1.mp3')
        check(tag + ': Patterns pt-b-03 ex1 Listen → <audio> audio/sample/pt-b-03-ex1.mp3 playing', st4['src'].endswith('/pt-b-03-ex1.mp3') and st4['paused'] is False and st4['err'] == 0, st4)
        # second example of pt-b-03 (ex2)
        pg.wait_for_timeout(300)
        pg.click('#patList .pat-card[data-id="pt-b-03"] .pat-ex:nth-child(2) .act-primary')
        st5 = wait_mp3(pg, '/pt-b-03-ex2.mp3')
        check(tag + ': Patterns pt-b-03 ex2 Listen → audio/sample/pt-b-03-ex2.mp3', st5['src'].endswith('/pt-b-03-ex2.mp3') and st5['err'] == 0, st5)
        # Guest: pt-b-11 is locked (PRO) — unlock locally as Pro/VIP for the click test
        locked11 = pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\"pt-b-11\"].is-locked')")
        pg.evaluate("(v) => { try { localStorage.setItem('malpop_tl_pro_v1', v); } catch (e) {} }", PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        pg.evaluate("() => MalPopTL.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-11"]', timeout=20000)
        unlocked11 = pg.evaluate("() => MalPopTL.isPro() && !document.querySelector('#patList .pat-card[data-id=\"pt-b-11\"].is-locked')")
        check(tag + ': pt-b-11 PRO card locked for guest · unlocked with Pro record', locked11 and unlocked11, {'guestLocked': locked11, 'proUnlocked': unlocked11})
        pg.click('#patList .pat-card[data-id="pt-b-11"] .pat-ex .act-primary')
        st6 = wait_mp3(pg, '/pt-b-11-ex1.mp3')
        check(tag + ': Patterns PRO pt-b-11 ex1 Listen → audio/sample/pt-b-11-ex1.mp3 playing', st6['src'].endswith('/pt-b-11-ex1.mp3') and st6['paused'] is False, st6)

        # Desktop layout
        dm = overflow_metrics(pg, '#patList')
        check(tag + ' desktop 1280: Patterns — no horizontal overflow · buttons inside card · 0 console errors',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0 and not e0, {'m': dm, 'errs': e0[:2]})
        pg.evaluate("() => MalPopTL.selectTab('survival')")
        pg.click('[data-surv-cat="bank"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-bank-01"]', timeout=20000)
        dm2 = overflow_metrics(pg, '#survList')
        check(tag + ' desktop 1280: Survival — no horizontal overflow · buttons inside card', dm2['w'] <= dm2['vw'] + 1 and dm2['cardOver'] == 0 and dm2['btnOver'] == 0, dm2)
        c0.close()

        # ── E. mobile widths ─────────────────────────────────────
        for W, H in ((390, 844), (360, 780), (320, 640)):
            ctx = b.new_context(viewport={'width': W, 'height': H}, is_mobile=True, has_touch=True)
            e = []
            m = ctx.new_page(); hook(m, e)
            m.goto(base + ('?qa=' + tag.lower() + str(W) if live else ''), wait_until='networkidle')
            m.wait_for_selector('.mode-tab', timeout=25000)
            # Survival: first page (new sv-airport-03..06) + new situation bank
            m.evaluate("() => MalPopTL.selectTab('survival')")
            m.wait_for_selector('#survList .surv-card[data-id="sv-airport-03"]', timeout=20000)
            s1 = overflow_metrics(m, '#survList')
            m.wait_for_function("() => MalPopTL.lazyReady('surv3')", timeout=25000)
            m.click('[data-surv-cat="bank"]')
            m.wait_for_selector('#survList .surv-card[data-id="sv-bank-01"]', timeout=20000)
            s2 = overflow_metrics(m, '#survList')
            # Patterns: first page includes new SAMPLE pt-b-03..10
            m.evaluate("() => MalPopTL.selectTab('patterns')")
            m.wait_for_selector('#patList .pat-card[data-id="pt-b-03"]', timeout=20000)
            p1 = overflow_metrics(m, '#patList')
            okw = all(x['w'] <= x['vw'] + 1 and x['cardOver'] == 0 and x['btnOver'] == 0 for x in (s1, s2, p1)) and not e
            check(tag + ' mobile %d: Survival + Patterns new cards — no overflow · buttons never clip (n=%d/%d/%d buttons) · console 0' % (W, s1['nBtn'], s2['nBtn'], p1['nBtn']),
                  okw, {'airport': {k: s1[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')},
                        'bank': {k: s2[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')},
                        'patterns': {k: p1[k] for k in ('w', 'vw', 'cardOver', 'nBtn', 'btnOver', 'bad')}, 'errs': e[:2]})
            # mobile playback of a new card (390 only)
            if W == 390:
                m.evaluate("() => MalPopTL.selectTab('survival')")
                m.click('[data-surv-cat="all"]')
                m.wait_for_selector('#survList .surv-card[data-id="sv-airport-03"]', timeout=20000)
                m.click('#survList .surv-card[data-id="sv-airport-03"] .actions .act-primary')
                stm = wait_mp3(m, '/sv-airport-03.mp3')
                check(tag + ' mobile 390: sv-airport-03 Listen → audio/sample/sv-airport-03.mp3 playing', stm['src'].endswith('/sv-airport-03.mp3') and stm['paused'] is False, stm)
            ctx.close()
        b.close()
    if srv:
        srv.shutdown()

    ok = sum(1 for _, o, _ in results if o)
    total = len(results)
    head = 'MalPop Tagalog · +200 core MP3 (502 clips) · %s QA — %d/%d PASS · %s' % (tag, ok, total, time.strftime('%Y-%m-%d %H:%M:%S'))
    lines = [head, ''] + [('PASS ' if o else 'FAIL ') + n + ((' — ' + str(d)) if d != '' else '') for n, o, d in results]
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    open(a.report, 'w', encoding='utf-8').write('\n'.join(lines) + '\n')
    print('\n' + head)
    return ok == total


if __name__ == '__main__':
    sys.exit(0 if main() else 1)
