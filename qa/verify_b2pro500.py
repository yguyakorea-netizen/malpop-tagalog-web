#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop Tagalog — +500 PRO MP3 on Backblaze B2 QA (Survival 188 · Patterns 312 → 502 local + 500 B2 = 1,002 clips).

Checks
  A. Repo: 367 sample + 135 pron = 502 local MP3 untouched (no new MP3 added to the repo) · SAMPLE_AUDIO_MAP 367 keys
     B2_AUDIO_MAP 500 keys → 500 unique ids · disjoint from SAMPLE_AUDIO_MAP · B2_AUDIO_BASE / B2_AUDIO_DIR
     · audio/b2_map.json mirrors B2_AUDIO_MAP · index.html app.js?v=20261230b2pro500 · styles.css?v=20261230btn · id="vipPass"
     · sv-airport-07/08/09 texts mapped (「Dalawang bagahe po ang ipapa-check in ko.」 · 「Sobra po ba ang bigat ng bagahe ko?」 · 「Isang hand-carry lang po ang dala ko.」)
  B. Backblaze B2: all 500 public URLs (https://f004.backblazeb2.com/file/malpop-audio/tagalog/audio/b2/<id>.mp3)
     → HTTP 200 · Content-Type audio/mpeg · Content-Length matches local out file · CORS preflight from https://tl.malpop.com
  C. LOCAL / LIVE UI (Playwright 1280×900): app.js?v=20261230b2pro500 · Pro unlock · Survival → Airport →
     sv-airport-07 / 08 / 09 Listen → <audio> src = B2 URL · playing (paused=False, dur>0.2, err=0) · Slow 0.8x · 🔁 3x loop
     · local-first: sv-airport-01 still plays repo-local audio/sample/sv-airport-01.mp3
     · Patterns PRO pt-b-37 ex1/ex2 → B2 URL
  D. Mobile 390: sv-airport-08 B2 playback · no horizontal overflow · 0 console/page errors

Usage: python3 qa/verify_b2pro500.py [--live] [--report qa/out/report_b2pro500.txt]
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LIVE = 'https://tl.malpop.com/'
VER = 'app.js?v=20261230b2pro500'
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/tagalog/'
B2_DIR = 'audio/b2/'
PRO_KEY = 'malpop_tl_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip"})
OUTDIR = '/workspace/work-tl-b2-500/out'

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


def b2_head(item):
    fid, url = item
    try:
        req = urllib.request.Request(url, method='HEAD')
        with urllib.request.urlopen(req, timeout=30) as r:
            ct = r.headers.get('Content-Type', '')
            cl = int(r.headers.get('Content-Length', '0'))
            return fid, r.status, ct, cl
    except Exception as e:  # noqa
        return fid, 0, str(e)[:80], 0


def b2_cors(origin):
    url = B2_BASE + B2_DIR + 'sv-airport-07.mp3'
    req = urllib.request.Request(url, method='OPTIONS', headers={
        'Origin': origin, 'Access-Control-Request-Method': 'GET', 'Access-Control-Request-Headers': 'range'})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, r.headers.get('Access-Control-Allow-Origin', ''), r.headers.get('Access-Control-Allow-Headers', '')
    except Exception as e:  # noqa
        return 0, str(e)[:80], ''


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--live', action='store_true')
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro500.txt'))
    ap.add_argument('--skip-b2', action='store_true')
    a = ap.parse_args()
    live = a.live
    tag = 'LIVE' if live else 'LOCAL'

    # ── A. repo-side ─────────────────────────────────────────────
    app = open(os.path.join(ROOT, 'app.js'), encoding='utf-8').read()
    idx = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    mp = json.loads(re.search(r'var SAMPLE_AUDIO_MAP = (\{.*?\});', app, re.S).group(1))
    b2 = json.loads(re.search(r'var B2_AUDIO_MAP = (\{.*?\});', app, re.S).group(1))
    base = re.search(r"var B2_AUDIO_BASE = '([^']+)';", app).group(1)
    bdir = re.search(r"var B2_AUDIO_DIR = '([^']+)';", app).group(1)
    sample_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/sample')) if f.endswith('.mp3'))
    pron_files = sorted(f[:-4] for f in os.listdir(os.path.join(ROOT, 'audio/pron')) if f.endswith('.mp3'))
    check('repo: 367 sample + 135 pron = 502 local MP3 untouched (no new MP3 in repo)',
          len(sample_files) == 367 and len(pron_files) == 135,
          {'sample': len(sample_files), 'pron': len(pron_files)})
    check('repo: SAMPLE_AUDIO_MAP 367 keys → 367 local clip ids (unchanged)',
          len(mp) == 367 and set(mp.values()) == set(sample_files), {'keys': len(mp)})
    check('repo: B2_AUDIO_MAP 500 keys → 500 unique ids · disjoint from SAMPLE_AUDIO_MAP',
          len(b2) == 500 and len(set(b2.values())) == 500 and not (set(b2) & set(mp)) and not (set(b2.values()) & set(mp.values())),
          {'keys': len(b2), 'ids': len(set(b2.values()))})
    check('repo: B2_AUDIO_BASE / B2_AUDIO_DIR constants',
          base == B2_BASE and bdir == B2_DIR, {'base': base, 'dir': bdir})
    sv_ids = [v for v in b2.values() if v.startswith('sv-')]
    pt_ids = [v for v in b2.values() if re.match(r'pt-[btp]-\d+-ex[12]$', v)]
    check('repo: B2 batch = Survival 188 + Patterns 312',
          len(sv_ids) == 188 and len(pt_ids) == 312 and len(sv_ids) + len(pt_ids) == 500,
          {'sv': len(sv_ids), 'pt': len(pt_ids)})
    must = {'Dalawang bagahe po ang ipapa-check in ko.': 'sv-airport-07',
            'Sobra po ba ang bigat ng bagahe ko?': 'sv-airport-08',
            'Isang hand-carry lang po ang dala ko.': 'sv-airport-09'}
    check('repo: sv-airport-07 / 08 / 09 PRO sentences mapped in B2_AUDIO_MAP',
          all(b2.get(k) == v for k, v in must.items()) and all(v in set(b2.values()) for v in must.values()),
          {k: b2.get(k) for k in must})
    check('repo: base 9 situations PRO (sv-airport-07 … sv-emergency-20) all covered',
          all(v in set(b2.values()) for v in ['sv-airport-07', 'sv-airport-30', 'sv-immigration-07', 'sv-hotel-07',
                                               'sv-restaurant-07', 'sv-taxi-07', 'sv-cafe-07', 'sv-shopping-07',
                                               'sv-hospital-07', 'sv-emergency-07', 'sv-emergency-20',
                                               'sv-airport-031', 'sv-airport-032']), '')
    b2json_path = os.path.join(ROOT, 'audio/b2_map.json')
    b2json = json.load(open(b2json_path, encoding='utf-8')) if os.path.exists(b2json_path) else {}
    check('repo: audio/b2_map.json mirrors B2_AUDIO_MAP (500 keys)',
          b2json.get('count') == 500 and b2json.get('map') == b2, {'count': b2json.get('count')})
    check('repo: index.html loads ' + VER + ' · styles.css?v=20261230btn · id="vipPass" intact',
          ('<script src="%s"></script>' % VER) in idx and 'styles.css?v=20261230btn' in idx and 'id="vipPass"' in idx, '')
    snap = '/workspace/work-tl-b2-500/legacy_sha256_before.txt'
    if os.path.exists(snap):
        import hashlib
        bad = []
        for line in open(snap, encoding='utf-8'):
            parts = line.strip().split(None, 1)
            if len(parts) != 2:
                continue
            h, rel = parts
            if rel in ('index.html', 'app.js'):
                continue  # patched this batch
            p = os.path.join(ROOT, rel.lstrip('./'))
            if not os.path.exists(p) or hashlib.sha256(open(p, 'rb').read()).hexdigest() != h:
                bad.append(rel)
        check('repo: all 502 legacy MP3 + styles.css + privacy.html sha256 unchanged', not bad, bad[:5])

    # ── B. Backblaze B2 ──────────────────────────────────────────
    if not a.skip_b2:
        items = [(v, base + bdir + v + '.mp3') for v in b2.values()]
        okn, bad = 0, []
        with ThreadPoolExecutor(8) as ex:
            for fid, st, ct, cl in ex.map(b2_head, items):
                p = os.path.join(OUTDIR, fid + '.mp3')
                want = os.path.getsize(p) if os.path.exists(p) else 0
                size_ok = (cl == want and want > 800) if want else (cl > 800)
                if st == 200 and ct.startswith('audio/mpeg') and size_ok:
                    okn += 1
                else:
                    bad.append((fid, st, ct, cl, want))
        check('B2: all 500 public URLs HTTP 200 · audio/mpeg · Content-Length == local clip', okn == 500 and not bad,
              {'ok': okn, 'bad': bad[:4]})
        s1, ao1, ah1 = b2_cors('https://tl.malpop.com')
        s2, ao2, _ = b2_cors('https://malpop.com')
        s3, ao3, _ = b2_cors('https://evil.example')
        check('B2: CORS preflight tl.malpop.com / malpop.com → 200 allow-origin+range · evil.example refused',
              s1 == 200 and ao1 == 'https://tl.malpop.com' and 'range' in ah1.lower() and s2 == 200 and s3 != 200,
              {'tl': (s1, ao1, ah1), 'malpop': (s2, ao2), 'evil': (s3, ao3)})

    # ── C. Playwright ────────────────────────────────────────────
    sync_playwright = load_playwright()
    srv = None
    if live:
        base_url = LIVE
    else:
        srv, port = start_server()
        base_url = 'http://127.0.0.1:%d/' % port

    errs = []

    def hook(pg, bucket):
        pg.on('console', lambda m: bucket.append('console: ' + m.text[:200]) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: bucket.append('pageerror: ' + str(e)[:300]))

    def wait_mp3(pg, suffix, ms=6000):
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
        b = p.chromium.launch(args=['--no-sandbox', '--disable-dev-shm-usage', '--autoplay-policy=no-user-gesture-required'])
        # ── C1. desktop 1280 — guest, then Pro ─────────────────────
        c0 = b.new_context(viewport={'width': 1280, 'height': 900})
        e0 = []
        pg = c0.new_page(); hook(pg, e0)
        pg.goto(base_url + ('?qa=' + tag.lower() if live else ''), wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        script_src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check(tag + ': page loads ' + VER, script_src == VER, script_src)
        api = pg.evaluate("""() => ({
          b2keys: Object.keys(MalPopTL.b2AudioMap || {}).length,
          base: MalPopTL.b2AudioBase, dir: MalPopTL.b2AudioDir,
          local: MalPopTL.sampleAudioFor('Nasaan po ang check-in counter?'),
          b2u: MalPopTL.sampleAudioFor('Sobra po ba ang bigat ng bagahe ko?'),
          none: MalPopTL.sampleAudioFor('hindi ito nasa mapa'),
          sampleKeys: Object.keys(MalPopTL.sampleAudioMap || {}).length
        })""")
        check(tag + ': MalPopTL.b2AudioMap 500 keys · local-first -> B2 -> null',
              api['b2keys'] == 500 and api['sampleKeys'] == 367 and api['base'] == B2_BASE and api['dir'] == B2_DIR
              and api['local'] == 'audio/sample/sv-airport-01.mp3'
              and api['b2u'] == B2_BASE + B2_DIR + 'sv-airport-08.mp3' and api['none'] is None, api)

        # Guest: PRO Survival cards locked
        pg.evaluate("() => MalPopTL.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-01"]', timeout=20000)
        pg.click('[data-surv-cat="airport"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-08"]', timeout=20000)
        locked_guest = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\"sv-airport-08\"].is-locked')")
        check(tag + ': guest — sv-airport-08 PRO card is locked', locked_guest, '')

        # Pro unlock (localStorage record, like verify_core200)
        pg.evaluate("(v) => { try { localStorage.setItem('malpop_tl_pro_v1', v); } catch (e) {} }", PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        pg.evaluate("() => MalPopTL.selectTab('survival')")
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-01"]', timeout=20000)
        pg.click('[data-surv-cat="airport"]')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-09"]', timeout=20000)
        unlocked = pg.evaluate("() => MalPopTL.isPro() && !document.querySelector('#survList .surv-card[data-id=\"sv-airport-08\"].is-locked')")
        check(tag + ': Pro unlocked — sv-airport-08 no longer locked', unlocked, '')

        # sv-airport-07 Listen → B2
        pg.click('#survList .surv-card[data-id="sv-airport-07"] .actions .act-primary')
        st07 = wait_mp3(pg, '/audio/b2/sv-airport-07.mp3')
        check(tag + ': Survival sv-airport-07 Listen → B2 sv-airport-07.mp3 playing (1.0x)',
              st07['src'] == B2_BASE + B2_DIR + 'sv-airport-07.mp3' and st07['paused'] is False and st07['err'] == 0 and abs(st07['rate'] - 1) < 0.01, st07)
        # sv-airport-08 (user's reported line) Listen → B2 · Slow 0.8x → same B2 URL at 0.8x
        pg.wait_for_timeout(250)
        pg.click('#survList .surv-card[data-id="sv-airport-08"] .actions .act-primary')
        st08 = wait_mp3(pg, '/audio/b2/sv-airport-08.mp3')
        check(tag + ': Survival sv-airport-08 「Sobra po ba ang bigat ng bagahe ko?」 Listen → B2 playing',
              st08['src'] == B2_BASE + B2_DIR + 'sv-airport-08.mp3' and st08['paused'] is False and st08['err'] == 0, st08)
        pg.wait_for_timeout(250)
        pg.click('#survList .surv-card[data-id="sv-airport-08"] .actions .act-soft')
        st08s = wait_mp3(pg, '/audio/b2/sv-airport-08.mp3')
        check(tag + ': sv-airport-08 Slow → same B2 MP3 at 0.8x playbackRate',
              st08s['src'].endswith('/audio/b2/sv-airport-08.mp3') and abs(st08s['rate'] - 0.8) < 0.01 and st08s['paused'] is False, st08s)
        # sv-airport-09 → B2
        pg.wait_for_timeout(250)
        pg.click('#survList .surv-card[data-id="sv-airport-09"] .actions .act-primary')
        st09 = wait_mp3(pg, '/audio/b2/sv-airport-09.mp3')
        check(tag + ': Survival sv-airport-09 「Isang hand-carry lang po ang dala ko.」 Listen → B2 playing',
              st09['src'] == B2_BASE + B2_DIR + 'sv-airport-09.mp3' and st09['paused'] is False and st09['err'] == 0, st09)
        # 🔁 3x loop on sv-airport-08 → B2 MP3
        pg.wait_for_timeout(250)
        pg.click('#survList .surv-card[data-id="sv-airport-08"] .actions .act-loop')
        pg.wait_for_timeout(900)
        lp = pg.evaluate("() => ({st: MalPopTL.mp3State(), looping: !!document.querySelector('#survList .surv-card[data-id=\"sv-airport-08\"] .act-loop.is-looping')})")
        check(tag + ': sv-airport-08 🔁 3x loop → B2 MP3 looping (is-looping, src = B2)',
              lp['looping'] and lp['st']['src'].endswith('/audio/b2/sv-airport-08.mp3'), {'looping': lp['looping'], 'src': lp['st']['src'][-48:], 'rate': lp['st']['rate']})
        pg.click('#survList .surv-card[data-id="sv-airport-08"] .actions .act-loop')  # stop loop
        pg.wait_for_timeout(200)
        # local-first: sv-airport-01 (SAMPLE, local file) still plays repo-local audio/sample
        pg.click('#survList .surv-card[data-id="sv-airport-01"] .actions .act-primary')
        st01 = wait_mp3(pg, '/audio/sample/sv-airport-01.mp3')
        check(tag + ': local-first — sv-airport-01 still plays repo-local audio/sample/sv-airport-01.mp3',
              st01['src'].endswith('/audio/sample/sv-airport-01.mp3') and 'f004.backblazeb2.com' not in st01['src'] and st01['paused'] is False, st01)

        # ── C2. Patterns PRO (B2) ──────────────────────────────────
        pg.evaluate("() => MalPopTL.selectTab('patterns')")
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-01"]', timeout=20000)
        pg.click('#patMore')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-37"]', timeout=20000)
        pg.wait_for_timeout(250)
        pg.click('#patList .pat-card[data-id="pt-b-37"] .pat-ex:nth-child(1) .act-primary')
        stp1 = wait_mp3(pg, '/audio/b2/pt-b-37-ex1.mp3')
        check(tag + ': Patterns PRO pt-b-37 ex1 Listen → B2 pt-b-37-ex1.mp3 playing',
              stp1['src'] == B2_BASE + B2_DIR + 'pt-b-37-ex1.mp3' and stp1['paused'] is False and stp1['err'] == 0, stp1)
        pg.wait_for_timeout(250)
        pg.click('#patList .pat-card[data-id="pt-b-37"] .pat-ex:nth-child(2) .act-primary')
        stp2 = wait_mp3(pg, '/audio/b2/pt-b-37-ex2.mp3')
        check(tag + ': Patterns PRO pt-b-37 ex2 Listen → B2 pt-b-37-ex2.mp3 playing',
              stp2['src'] == B2_BASE + B2_DIR + 'pt-b-37-ex2.mp3' and stp2['paused'] is False and stp2['err'] == 0, stp2)

        if live:
            # real browser fetch on tl.malpop.com origin → CORS + 200 audio/mpeg
            fr = pg.evaluate("""async () => {
              const u = MalPopTL.b2AudioBase + MalPopTL.b2AudioDir + 'sv-airport-08.mp3';
              const r = await fetch(u, {method: 'HEAD'});
              return {u, status: r.status, ct: r.headers.get('content-type'), len: r.headers.get('content-length'), ar: r.headers.get('accept-ranges')};
            }""")
            check('LIVE: browser fetch (tl.malpop.com origin) B2 URL → 200 audio/mpeg + CORS',
                  fr['status'] == 200 and (fr['ct'] or '').startswith('audio/mpeg') and fr['ar'] == 'bytes', fr)

        dm = overflow_metrics(pg, '#patList')
        check(tag + ' desktop 1280: Patterns — no horizontal overflow · 0 console/page errors',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0 and not e0, {'m': dm, 'errs': e0[:3]})
        c0.close()

        # ── D. mobile 390 ─────────────────────────────────────────
        c1 = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, device_scale_factor=2)
        e1 = []
        pm = c1.new_page(); hook(pm, e1)
        pm.goto(base_url + ('?qa=' + tag.lower() + 'm' if live else ''), wait_until='networkidle')
        pm.wait_for_selector('.mode-tab', timeout=25000)
        pm.evaluate("(v) => { try { localStorage.setItem('malpop_tl_pro_v1', v); } catch (e) {} }", PRO_VAL)
        pm.reload(wait_until='networkidle')
        pm.wait_for_selector('.mode-tab', timeout=25000)
        pm.evaluate("() => MalPopTL.selectTab('survival')")
        pm.wait_for_selector('#survList .surv-card[data-id="sv-airport-01"]', timeout=20000)
        pm.click('[data-surv-cat="airport"]')
        pm.wait_for_selector('#survList .surv-card[data-id="sv-airport-08"]', timeout=20000)
        mm = overflow_metrics(pm, '#survList')
        pm.click('#survList .surv-card[data-id="sv-airport-08"] .actions .act-primary')
        stm = wait_mp3(pm, '/audio/b2/sv-airport-08.mp3')
        check(tag + ' mobile 390: sv-airport-08 Listen → B2 playing · no overflow · 0 console errors',
              stm['src'] == B2_BASE + B2_DIR + 'sv-airport-08.mp3' and stm['paused'] is False and stm['err'] == 0
              and mm['w'] <= mm['vw'] + 1 and mm['cardOver'] == 0 and mm['btnOver'] == 0 and not e1,
              {'src': stm['src'][-46:], 'dur': stm['dur'], 'm': mm, 'errs': e1[:2]})
        c1.close()
        b.close()
    if srv:
        srv.shutdown()

    passed = sum(1 for _, ok, _ in results if ok)
    print('\n== %s: %d/%d PASS ==' % (tag, passed, len(results)))
    os.makedirs(os.path.dirname(a.report), exist_ok=True)
    with open(a.report, 'w', encoding='utf-8') as f:
        for name, ok, detail in results:
            f.write(('PASS ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:400]) if detail != '' else '') + '\n')
        f.write('\n%s: %d/%d PASS\n' % (tag, passed, len(results)))
    json.dump({'tag': tag, 'passed': passed, 'total': len(results),
               'results': [{'name': n, 'ok': bool(o), 'detail': str(d)[:400]} for n, o, d in results]},
              open(os.path.join(HERE, 'out', 'b2pro500_%s.json' % tag.lower()), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    sys.exit(0 if passed == len(results) else 1)


if __name__ == '__main__':
    main()
