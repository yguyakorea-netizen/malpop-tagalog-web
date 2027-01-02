#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""☁️ MalPop Tagalog — Backblaze B2 PRO MP3 17차 QA (⚠️ HISTORICAL · 17호기 2027-01-01 시점 고정 — 이후 배포(18호기 Business 200)에서는 수치·해시 핀이 맞지 않는 것이 정상. 현재 게이트는 `qa/verify_biz200.py`) (B2_AUDIO_MAP 15,937 · 총 502 local + 15,937 B2 = 16,439 clips · 19호기 · 타갈로그어 16K 완주).

Checks
  A. Repo: 367 sample + 135 pron = 502 local MP3 untouched (no new MP3 in repo) · SAMPLE_AUDIO_MAP 367 keys
     B2_AUDIO_MAP 15,937 keys → 15,937 unique ids · disjoint from SAMPLE_AUDIO_MAP · B2_AUDIO_BASE / B2_AUDIO_DIR
     split Survival 2,843 + Patterns 9,874 + Rizz 94 (70 + 24) + Vibe 269 (150 + 119) + Glue Words 368
       + Textbook 518 (489 + 29) + Vocab 1,971 (971 + 1,000) = 15,937
     · 1호기~B2 16차 anchors unchanged
     · B2 17차 (19호기) anchors mapped — 0 overlap with the 15,304 previous keys:
       Vocab PRO part 2 — 1,000 clips = 500 words + 500 examples (499 complete word+example pairs
       voc-noun-062 … voc-noun-560 + the example of voc-noun-061 (word spoken in 18호기) + the word of voc-noun-561)
       · voc-noun-061-ex 「Hindi po ba kayo ang may-ari ng bahay na ito?」 … voc-noun-561 「katungkulan」 · 0 skipped
       — next cursor voc-noun-561-ex 「Ito ang katungkulan na hinahanap ko.」
     · Patterns tab: 5,000 patterns × examples 10,000 all mapped (own id 9,986 + existing-text collision 14) — unchanged
     · Textbook tab: 275 cards × 2 lines = 550 lines — own id 526 + existing-text 8 = 534 · unmapped 16 (all 12 SAMPLE cards)
       · PRO unmapped 0 → Textbook PRO 100%
     · audio/b2_map.json mirrors 15,937 keys (+ wave17 block · wave16 kept) · index.html app.js?v=20270101onvia1
       · hermes.css/hermes.js · scroll-tabs.js · tab-polish.js · stamp.js/stamp.css · id="vipPass"
       · wave17 post-patch sha256 snapshot unchanged (680 files)
  B. Backblaze B2 via S3 ListObjectsV2 (Class C only — NO per-file HTTP HEAD loop):
     prefix tagalog/audio/b2/ = exactly 15,937 keys · every mapped id exists · object size == local out mp3
     (B2 17차 1,000 work-tl-b2-wave17/out · 16차 1,000 · 15차 1,000 · 14차 217 · 13차~5차 1,000 × 10 · 4호기~1호기 · Rizz 70 · Vibe 150).
     With --http (Class B · only when the daily cap is available): 3 anchor URLs HEAD → 200 audio/mpeg + CORS preflight.
  C. Playwright (default, offline for B2): page loads app.js?v=20270101onvia1 · MalPopTL.b2AudioMap 15,937 keys
     · sampleAudioFor(): local-first → 1호기…16차 → B2 17차 (Hindi po ba kayo ang may-ari ng bahay na ito? → voc-noun-061-ex ·
       kuha → voc-noun-062 · Kuha ba sa labas ang mga larawang ito? → voc-noun-062-ex · palagay → voc-noun-063 ·
       katungkulan → voc-noun-561 …) → next cursor 「Ito ang katungkulan na hinahanap ko.」 null → null
     · guest sv-bank-07 locked · guest wave15 Vibe PRO vb-greeting-02 locked · guest wave16 Vocab PRO voc-greet-06 locked
       · guest wave16 Textbook PRO tb-261 locked · guest wave17 Vocab PRO voc-noun-561 locked · Pro unlock → patterns cards
     · hermes cleanup v1.0 regression: 9 tabs → 5 core + #hxMoreBtn → More → 9 visible → real click hidden Vibe tab → collapse safe-switch · #hxBar kept
     · wave15 UI regression: Vibe vb-greeting-02 (lv0 casual → B2 vb-greeting-02-lv0.mp3 · lv2 formal slow 0.8x) · Textbook tb-14 · Glue gw-004 / gw-064-ex
     · wave16 UI regression: Textbook tb-261 real 「Ang init-init!」 → tb-261-real.mp3 · Vocab voc-greet-06 「salamat po」 word 🔊 → voc-greet-06.mp3
     · wave17 UI: Vocab voc-noun-061-ex 「Hindi po ba kayo ang may-ari ng bahay na ito?」 example → voc-noun-061-ex.mp3
       · search 「palagay」 → voc-noun-063 word 🔊 → voc-noun-063.mp3 · example → voc-noun-063-ex.mp3
       · search 「katungkulan」 → voc-noun-561 word 🔊 → voc-noun-561.mp3
     · Daily pill 1,000 · hermes MORE regression · 0 console/page errors · no overflow
     With --play: <audio> plays the B2 17차 URLs above + regression (pt-d-899-ex1, pt-d-1000-ex2, pt-d-88-ex2, pt-t-51-ex2 …) · mobile 390 (voc-noun-063 wave17 + voc-greet-06 + pt-d-1 + tb-261-real).

Usage:
  python3 qa/verify_b2pro15937.py              # LOCAL repo + B2 list (Class C) + UI without audio
  python3 qa/verify_b2pro15937.py --http       # + 3 anchor HEAD + CORS preflight (Class B)
  python3 qa/verify_b2pro15937.py --play       # LOCAL + real <audio> B2 playback
  python3 qa/verify_b2pro15937.py --live       # LIVE UI without audio (no B2 Class B)
  python3 qa/verify_b2pro15937.py --live --play --http   # full LIVE playback QA on https://tl.malpop.com/
"""
import argparse, functools, http.server, json, os, re, socketserver, sys, threading, time, urllib.request
from concurrent.futures import ThreadPoolExecutor

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)
LIVE = 'https://tl.malpop.com/'
VER = 'app.js?v=20270101onvia1'
B2_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/tagalog/'
B2_DIR = 'audio/b2/'
BUCKET = 'malpop-audio'
PRO_KEY = 'malpop_tl_pro_v1'
PRO_VAL = json.dumps({"pro": True, "plan": "vip"})
OUT_W17 = '/workspace/work-tl-b2-wave17/out'
OUT_W16 = '/workspace/work-tl-b2-wave16/out'
OUT_W15 = '/workspace/work-tl-b2-wave15/out'
OUT_W14 = '/workspace/work-tl-b2-wave14/out'
OUT_W13 = '/workspace/work-tl-b2-wave13/out'
OUT_W12 = '/workspace/work-tl-b2-wave12/out'
OUT_W11 = '/workspace/work-tl-b2-wave11/out'
OUT_W10 = '/workspace/work-tl-b2-9720/out'
OUT_W9 = '/workspace/work-tl-b2-8720/out'
OUT_W8 = '/workspace/work-tl-b2-7720/out'
OUT_W7 = '/workspace/work-tl-b2-6720/out'
OUT_W6 = '/workspace/work-tl-b2-5720/out'
OUT_W5 = '/workspace/work-tl-b2-4500/out'
OUT_W4 = '/workspace/work-tl-b2-3500/out'
OUT_RIZZ = '/workspace/work-rizz100/out/tl'
OUT_VIBE = '/workspace/work-vibe100/out/tl'
OUT_W3 = '/workspace/work-tl-b2-2500/out'
OUT_NEW = '/workspace/work-tl-b2-1000/out'
OUT_OLD = '/workspace/work-tl-b2-500/out'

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


def local_size(fid):
    for d in (OUT_W17, OUT_W16, OUT_W15, OUT_W14, OUT_W13, OUT_W12, OUT_W11, OUT_W10, OUT_W9, OUT_W8, OUT_W7, OUT_W6, OUT_W5, OUT_W4, OUT_W3, OUT_NEW, OUT_OLD, OUT_RIZZ, OUT_VIBE):
        p = os.path.join(d, fid + '.mp3')
        if os.path.exists(p):
            return os.path.getsize(p)
    return None


def b2_list_prefix(prefix='tagalog/audio/b2/'):
    """S3 ListObjectsV2 (Class C — free daily cap 2,500) → {key: size}."""
    import boto3
    from botocore.config import Config
    key_id = open('/workspace/work-b2/key_id.txt').read().strip()
    s3 = boto3.client('s3', endpoint_url='https://s3.us-west-004.backblazeb2.com', aws_access_key_id=key_id,
                      aws_secret_access_key=os.environ['B2_APPLICATION_KEY'], region_name='us-west-004',
                      config=Config(signature_version='s3v4', retries={'max_attempts': 3}))
    out = {}
    for page in s3.get_paginator('list_objects_v2').paginate(Bucket=BUCKET, Prefix=prefix):
        for o in page.get('Contents', []):
            out[o['Key']] = o['Size']
    return out


def b2_head(url):
    try:
        req = urllib.request.Request(url, method='HEAD')
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, r.headers.get('Content-Type', ''), int(r.headers.get('Content-Length', '0'))
    except Exception as e:  # noqa
        return 0, str(e)[:120], 0


def b2_cors(origin, path='voc-noun-061-ex.mp3'):
    url = B2_BASE + B2_DIR + path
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
    ap.add_argument('--play', action='store_true', help='real <audio> B2 playback checks (needs B2 Class B available)')
    ap.add_argument('--http', action='store_true', help='3 anchor HEAD + CORS preflight (counts as Class B)')
    ap.add_argument('--skip-b2', action='store_true')
    ap.add_argument('--report', default=os.path.join(HERE, 'out', 'report_b2pro15937.txt'))
    a = ap.parse_args()
    live = a.live
    play = a.play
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
    check('repo: B2_AUDIO_MAP 15,937 keys → 15,937 unique ids · disjoint from SAMPLE_AUDIO_MAP',
          len(b2) == 15937 and len(set(b2.values())) == 15937 and not (set(b2) & set(mp)) and not (set(b2.values()) & set(mp.values())),
          {'keys': len(b2), 'ids': len(set(b2.values()))})
    check('repo: B2_AUDIO_BASE / B2_AUDIO_DIR constants',
          base == B2_BASE and bdir == B2_DIR, {'base': base, 'dir': bdir})
    sv_ids = [v for v in b2.values() if v.startswith('sv-')]
    pt_ids = [v for v in b2.values() if re.match(r'pt-[a-z]+-\d+-ex[12]$', v)]
    rz_ids = [v for v in b2.values() if v.startswith('rz-')]
    vb_ids = [v for v in b2.values() if v.startswith('vb-')]
    gw_ids = [v for v in b2.values() if re.match(r'gw-\d+(-ex)?$', v)]
    tb_ids = [v for v in b2.values() if re.match(r'tb-\d+-(tb|real)$', v)]
    voc_ids = [v for v in b2.values() if v.startswith('voc-')]
    check('repo: B2 split = Survival 2,843 + Patterns 9,874 + Rizz 94 (70 + 24) + Vibe 269 (150 + 119) + Glue Words 368 + Textbook 518 (489 + 29) + Vocab 1,971 (971 + 1,000) = 15,937',
          len(sv_ids) == 2843 and len(pt_ids) == 9874 and len(rz_ids) == 94 and len(vb_ids) == 269
          and len(gw_ids) == 368 and len(tb_ids) == 518 and len(voc_ids) == 1971
          and len(sv_ids) + len(pt_ids) + len(rz_ids) + len(vb_ids) + len(gw_ids) + len(tb_ids) + len(voc_ids) == 15937,
          {'sv': len(sv_ids), 'pt': len(pt_ids), 'rz': len(rz_ids), 'vb': len(vb_ids), 'gw': len(gw_ids), 'tb': len(tb_ids), 'voc': len(voc_ids)})
    # 1호기 anchors unchanged
    h1 = {'Dalawang bagahe po ang ipapa-check in ko.': 'sv-airport-07', 'Sobra po ba ang bigat ng bagahe ko?': 'sv-airport-08',
          'Isang hand-carry lang po ang dala ko.': 'sv-airport-09', 'Salamat po, napakabait ninyo.': 'sv-emergency-20',
          'Nasaan po ang information desk?': 'sv-airport-031', 'Nasaan po ang customs?': 'sv-airport-032',
          'Nasa akin ang susi ng bahay.': 'pt-b-37-ex1', 'Ikinagagalak ko pong maging bahagi ng koponan.': 'pt-p-16-ex2'}
    check('repo: 1호기 500 keys still mapped to the same ids (anchors sv-airport-07…032 · pt-b-37-ex1 · pt-p-16-ex2)',
          all(b2.get(k) == v for k, v in h1.items()), {k: b2.get(k) for k in list(h1)[:3]})
    h2sv = {
        'Nasaan po ang immigration counter?': 'sv-airport-033',
        'Nasaan po ang taxi stand?': 'sv-airport-034',
        'Nasaan po ang shuttle bus stop?': 'sv-airport-035',
        'Puwede po ba paki-lagyan ng cinnamon?': 'sv-cafe-110',
    }
    allids = set(b2.values())
    check('repo: 2호기 Survival anchors still mapped (sv-airport-033 → sv-cafe-110)',
          all(b2.get(k) == v for k, v in h2sv.items())
          and all(v in allids for v in ['sv-immigration-026', 'sv-hotel-031', 'sv-restaurant-031', 'sv-taxi-026', 'sv-cafe-026', 'sv-cafe-110']),
          {k: b2.get(k) for k in list(h2sv)[:2]})
    h3sv = {
        'Magkano po ang t-shirt?': 'sv-shopping-031',
        'Nasaan po ang OPD?': 'sv-hospital-026',
        'Kailangan po ng ambulansya!': 'sv-emergency-021',
        'Narito po ang numero ng contact ko.': 'sv-emergency-100',
        'May reservation po kami sa pangalang Park.': 'sv-nightlife-06',
        'Magkano po ang padala papuntang Korea?': 'sv-post-06',
        'Tapos na po ba ang lahat?': 'sv-post-100',
    }
    check('repo: 3호기 Survival anchors mapped (sv-shopping-031 → sv-post-100 · shopping 84 + hospital 85 + emergency 80 + nightlife 95 + post 94 = 438)',
          all(b2.get(k) == v for k, v in h3sv.items())
          and all(v in allids for v in ['sv-shopping-031', 'sv-shopping-115', 'sv-hospital-026', 'sv-hospital-110', 'sv-emergency-021', 'sv-emergency-100', 'sv-nightlife-06', 'sv-nightlife-100', 'sv-post-06', 'sv-post-100']),
          {k: b2.get(k) for k in list(h3sv)[:2]})
    h4sv = {
        'Magkano po ang bayad sa kuryente?': 'sv-rent-06',
        'Paalam po at salamat!': 'sv-wedding-100',
        'May pasok po ba kayo tuwing Linggo?': 'sv-bank-06',
    }
    check('repo: 4호기 Survival anchors mapped (sv-rent-06 → sv-wedding-100 · sv-bank-06 · rent 95 + salon 95 + boat 94 + church 95 + delivery 95 + accident 95 + paperwork 95 + wedding 95 + bank 1 = 760)',
          all(b2.get(k) == v for k, v in h4sv.items())
          and all(v in allids for v in ['sv-rent-06', 'sv-rent-100', 'sv-salon-06', 'sv-salon-100', 'sv-boat-06', 'sv-boat-100', 'sv-church-06', 'sv-church-100',
                                        'sv-delivery-06', 'sv-delivery-100', 'sv-accident-06', 'sv-accident-100', 'sv-paperwork-06', 'sv-paperwork-100',
                                        'sv-wedding-06', 'sv-wedding-100', 'sv-bank-06'])
          and not any(v in allids for v in ['sv-rent-05', 'sv-wedding-05', 'sv-bank-05', 'sv-boat-33']),
          {k: b2.get(k) for k in list(h4sv)[:2]})
    h2pt = {'Pauna na po, aalis na po ako.': 'pt-p-17-ex1', 'Pauna na po, tatawag po ako sa ibang opisina.': 'pt-p-17-ex2',
            'Kayo ay malamig.': 'pt-b-262-ex1', 'Oo, kayo ay malinis nga.': 'pt-b-263-ex2'}
    check('repo: 2호기 Patterns anchors still mapped (pt-p-17-ex1 … pt-b-263-ex2)',
          all(b2.get(k) == v for k, v in h2pt.items())
          and all(v in allids for v in ['pt-p-17-ex1', 'pt-p-89-ex1', 'pt-p-100-ex2', 'pt-b-101-ex1', 'pt-b-263-ex1', 'pt-b-263-ex2']),
          {k: b2.get(k) for k in list(h2pt)[:2]})
    h3pt = {'Kayo ay marumi.': 'pt-b-264-ex1', 'Oo, kayo ay marumi nga.': 'pt-b-264-ex2',
            'May telepono siya ngayong umaga.': 'pt-b-544-ex1', 'May bag siya ngayong umaga.': 'pt-b-544-ex2'}
    check('repo: 3호기 Patterns anchors mapped (pt-b-264-ex1 … pt-b-544-ex2 · 281 patterns × 2 = 562 examples)',
          all(b2.get(k) == v for k, v in h3pt.items())
          and all(v in allids for v in ['pt-b-264-ex1', 'pt-b-300-ex2', 'pt-b-400-ex1', 'pt-b-500-ex2', 'pt-b-543-ex1', 'pt-b-544-ex1', 'pt-b-544-ex2']),
          {k: b2.get(k) for k in list(h3pt)[:2]})
    h4pt = {'May susi siya ngayong hapon.': 'pt-b-545-ex1', 'May pera siya ngayong hapon.': 'pt-b-545-ex2',
            'May telepono ba sila bukas?': 'pt-b-664-ex1', 'May bag ba sila bukas?': 'pt-b-664-ex2'}
    check('repo: 4호기 Patterns anchors mapped (pt-b-545-ex1 … pt-b-664-ex2 · 120 patterns × 2 = 240 examples)',
          all(b2.get(k) == v for k, v in h4pt.items())
          and all(v in allids for v in ['pt-b-545-ex1', 'pt-b-580-ex2', 'pt-b-600-ex1', 'pt-b-630-ex2', 'pt-b-663-ex1', 'pt-b-664-ex1', 'pt-b-664-ex2']),
          {k: b2.get(k) for k in list(h4pt)[:2]})
    # ── 5호기 Rizz 70 · 6호기 Vibe 150 anchors (kept untouched) ──
    check('repo: 5호기 Rizz 70 + 6호기 Vibe 150 still mapped (rz-cute-11 … rz-classy-33 · vb-family-01-cas … vb-online-05-for)',
          all(v in allids for v in ['rz-cute-11', 'rz-classy-33', 'vb-family-01-cas', 'vb-online-05-for'])
          and len(rz_ids) == 94 and len(vb_ids) == 269
          and b2.get('Maraming salamat po sa inyong oras — hanggang sa muli.') == 'vb-online-05-for', '')
    # ── B2 5차 (7호기) Survival 948 + Patterns 52 ──
    h5sv = {
        'Kukuha po ako ng numero.': 'sv-bank-07',
        'Saan po ang pila para sa deposito?': 'sv-bank-08',
        'Ako po ang magulang ni Juan.': 'sv-school-parents-06',
        'May libreng trial po ba?': 'sv-gym-06',
        'Saan po ang emission testing center?': 'sv-car-51',
        'Puwede po ba bang magdala ng aso sa beach?': 'sv-beach-99',
    }
    check('repo: B2 5차 (7호기) Survival anchors mapped (sv-bank-07 → sv-beach-99 · bank 94 + school-parents 95 + gym 95 + car 95 + police 95 + office 95 + vet 95 + online 95 + camping 95 + beach 94 = 948)',
          all(b2.get(k) == v for k, v in h5sv.items())
          and all(v in allids for v in ['sv-bank-07', 'sv-bank-100', 'sv-school-parents-06', 'sv-school-parents-100', 'sv-gym-06', 'sv-gym-100',
                                        'sv-car-06', 'sv-car-100', 'sv-police-06', 'sv-police-100', 'sv-office-06', 'sv-office-100',
                                        'sv-vet-06', 'sv-vet-100', 'sv-online-06', 'sv-online-100', 'sv-camping-06', 'sv-camping-100',
                                        'sv-beach-06', 'sv-beach-99'])
          and not any(v in allids for v in ['sv-bank-05', 'sv-school-parents-05', 'sv-beach-05'])
          and b2.get('Bawal po ba ang aso sa beach?') == 'sv-beach-100',
          {k: b2.get(k) for k in list(h5sv)[:3]})
    h5pt = {'May susi ba sila mamaya?': 'pt-b-665-ex1', 'May pera ba sila mamaya?': 'pt-b-665-ex2',
            'Gusto mo ng lumpia ngayong gabi.': 'pt-b-690-ex1', 'Gusto mo ng sopas ngayong gabi.': 'pt-b-690-ex2'}
    check('repo: B2 5차 (7호기) Patterns anchors mapped (pt-b-665-ex1 … pt-b-690-ex2 · 26 patterns × 2 = 52 examples)',
          all(b2.get(k) == v for k, v in h5pt.items())
          and all(v in allids for v in ['pt-b-665-ex1', 'pt-b-665-ex2', 'pt-b-675-ex1', 'pt-b-680-ex2', 'pt-b-689-ex1', 'pt-b-690-ex1', 'pt-b-690-ex2']),
          {k: b2.get(k) for k in list(h5pt)[:2]})
    # ── B2 6차 (8호기) Survival 1 + Patterns 999 ──
    h6sv = {'Bawal po ba ang aso sa beach?': 'sv-beach-100'}
    check('repo: B2 6차 (8호기) Survival 1 mapped (sv-beach-100 — completes data-survival-ext3 PRO · 2,846/2,846 Survival PRO mapped)',
          all(b2.get(k) == v for k, v in h6sv.items())
          and all(v in allids for v in ['sv-beach-100', 'sv-beach-99', 'sv-bank-07', 'sv-beach-06'])
          and b2.get('Bawal po ba ang aso sa beach?') == 'sv-beach-100',
          {k: b2.get(k) for k in list(h6sv)[:2]})
    h6pt = {'Gusto mo ng adobo bukas ng umaga.': 'pt-b-691-ex1', 'Gusto mo ng sinigang bukas ng umaga.': 'pt-b-691-ex2',
            'Kailangan nilang tumawag bukas ng umaga.': 'pt-b-1189-ex1', 'Kailangan nilang tumawag ngayong hapon.': 'pt-b-1189-ex2',
            'Kailangan nilang magbasa ngayon.': 'pt-b-1190-ex1'}
    check('repo: B2 6차 (8호기) Patterns anchors mapped (pt-b-691-ex1 … pt-b-1189-ex2 × 499 pairs + pt-b-1190-ex1 = 999 examples · beginner)',
          all(b2.get(k) == v for k, v in h6pt.items())
          and all(v in allids for v in ['pt-b-691-ex1', 'pt-b-691-ex2', 'pt-b-800-ex2', 'pt-b-900-ex1', 'pt-b-1000-ex2',
                                        'pt-b-1100-ex1', 'pt-b-1189-ex1', 'pt-b-1189-ex2', 'pt-b-1190-ex1'])
          and b2.get('Kailangan nilang magbasa ngayon.') == 'pt-b-1190-ex1',
          {k: b2.get(k) for k in list(h6pt)[:2]})
    # ── B2 7차 (9호기) Patterns 1,000 ──
    h7pt = {'Kailangan nilang magbasa bukas.': 'pt-b-1190-ex2', 'Kailangan nilang magsulat mamaya.': 'pt-b-1191-ex1',
            'Kailangan nilang magsulat ngayong gabi.': 'pt-b-1191-ex2',
            'Puwede ba silang tumulong ngayon?': 'pt-b-1400-ex1', 'Puwede ba silang tumulong bukas?': 'pt-b-1400-ex2',
            'Pupunta ako sa bahay bukas.': 'pt-t-101-ex1', 'Pupunta ako sa paaralan bukas.': 'pt-t-101-ex2',
            'Kumanta ako sa paliparan kahapon.': 'pt-t-389-ex2', 'Kumanta ako sa istasyon kanina.': 'pt-t-390-ex1'}
    check('repo: B2 7차 (9호기) Patterns anchors mapped (pt-b-1190-ex2 + pt-b-1191 … pt-b-1400 × 210 pairs = 420 + pt-t-101 … pt-t-389 × 289 pairs = 578 + pt-t-390-ex1 = 1,000)',
          all(b2.get(k) == v for k, v in h7pt.items())
          and all(v in allids for v in ['pt-b-1190-ex2', 'pt-b-1191-ex1', 'pt-b-1300-ex2', 'pt-b-1400-ex1', 'pt-b-1400-ex2',
                                        'pt-t-101-ex1', 'pt-t-200-ex2', 'pt-t-300-ex1', 'pt-t-389-ex1', 'pt-t-389-ex2', 'pt-t-390-ex1'])
          and b2.get('Kumanta ako sa istasyon kanina.') == 'pt-t-390-ex1',
          {k: b2.get(k) for k in list(h7pt)[:3]})
    check('repo: 7차 level split = beginner 421 (pt-b-1190-ex2 + pt-b-1191 … pt-b-1400) + travel 579 (pt-t-101 … pt-t-389 + pt-t-390-ex1)',
          sum(1 for v in pt_ids if v.startswith('pt-b-1190-ex2') or (v.startswith('pt-b-') and v.endswith(('-ex1', '-ex2'))
              and 1191 <= int(v.split('-')[2]) <= 1400)) == 421
          and sum(1 for v in pt_ids if (v.startswith('pt-t-') and 101 <= int(v.split('-')[2]) <= 389) or v == 'pt-t-390-ex1') == 579,
          {'b': 421, 't': 579})
    # ── B2 8차 (10호기) Patterns 1,000 ──
    h8pt = {'Kumanta ako sa ospital kanina.': 'pt-t-390-ex2', 'Kumanta ako sa simbahan kagabi.': 'pt-t-391-ex1',
            'Kumanta ako sa parke kagabi.': 'pt-t-391-ex2',
            'Puwede ba silang maglaba sa palengke?': 'pt-t-889-ex1', 'Puwede ba silang maglaba sa paliparan?': 'pt-t-889-ex2',
            'Puwede ba silang bumili sa istasyon?': 'pt-t-890-ex1'}
    check('repo: B2 8차 (10호기) Patterns anchors mapped (pt-t-390-ex2 + pt-t-391 … pt-t-889 × 499 pairs = 998 + pt-t-890-ex1 = 1,000)',
          all(b2.get(k) == v for k, v in h8pt.items())
          and all(v in allids for v in ['pt-t-390-ex2', 'pt-t-391-ex1', 'pt-t-500-ex2', 'pt-t-600-ex1', 'pt-t-700-ex2',
                                        'pt-t-800-ex1', 'pt-t-889-ex1', 'pt-t-889-ex2', 'pt-t-890-ex1'])
          and b2.get('Kumanta ako sa ospital kanina.') == 'pt-t-390-ex2'
          and b2.get('Puwede ba silang bumili sa ospital?') == 'pt-t-890-ex2'
          and b2.get('Puwede ba silang magbayad sa simbahan?') == 'pt-t-891-ex1'
          and b2.get('Puwede ba silang magbayad sa parke?') == 'pt-t-891-ex2',
          {k: b2.get(k) for k in list(h8pt)[:3]})
    check('repo: 8차 = travel 1,000 (pt-t-390-ex2 + pt-t-391 … pt-t-889 × both examples + pt-t-890-ex1) · 0 beginner · 0 polite · 0 daily',
          sum(1 for v in pt_ids if v == 'pt-t-390-ex2' or v == 'pt-t-890-ex1' or (v.startswith('pt-t-') and v.endswith(('-ex1', '-ex2'))
              and 391 <= int(v.split('-')[2]) <= 889)) == 1000,
          {'t': 1000})
    # ── B2 9차 (11호기) Patterns 1,000 ──
    h9pt = {'Puwede ba silang bumili sa ospital?': 'pt-t-890-ex2', 'Puwede ba silang magbayad sa simbahan?': 'pt-t-891-ex1',
            'Puwede ba silang magbayad sa parke?': 'pt-t-891-ex2',
            'Huwag kang magbasa sa istasyon.': 'pt-t-1300-ex1', 'Huwag kang magbasa sa ospital.': 'pt-t-1300-ex2',
            'Magandang tanghali po, Ginoong Santos.': 'pt-p-101-ex1', 'Magandang tanghali po, Ginang Cruz.': 'pt-p-101-ex2',
            'Puwede po ba siyang magbasa?': 'pt-p-191-ex1'}
    check('repo: B2 9차 (11호기) Patterns anchors mapped (pt-t-890-ex2 + pt-t-891 … pt-t-1300 × 410 pairs = 820 + pt-p-101 … pt-p-191 × 89 pairs = 178 + pt-p-191-ex1 = 1,000)',
          all(b2.get(k) == v for k, v in h9pt.items())
          and all(v in allids for v in ['pt-t-890-ex2', 'pt-t-891-ex1', 'pt-t-1000-ex2', 'pt-t-1100-ex1', 'pt-t-1200-ex2',
                                        'pt-t-1300-ex1', 'pt-t-1300-ex2', 'pt-p-101-ex1', 'pt-p-101-ex2', 'pt-p-189-ex2',
                                        'pt-p-190-ex1', 'pt-p-190-ex2', 'pt-p-191-ex1'])
          and b2.get('Puwede ba silang bumili sa ospital?') == 'pt-t-890-ex2'
          and b2.get('Puwede po ba siyang magbasa?') == 'pt-p-191-ex1',
          {k: b2.get(k) for k in list(h9pt)[:3]})
    # ── B2 10차 (12호기) Patterns 1,000 ──
    h10pt = {'Pasensya na, puwede po ba siyang magbasa?': 'pt-p-191-ex2',
             'Puwede po ba siyang magsulat?': 'pt-p-192-ex1', 'Pasensya na, puwede po ba siyang magsulat?': 'pt-p-192-ex2',
             'Nasaan po ang numero?': 'pt-p-689-ex1', 'Pasensya na, nasaan po ang numero?': 'pt-p-689-ex2',
             'Nasaan po ang address?': 'pt-p-690-ex1', 'Pasensya na, nasaan po ang address?': 'pt-p-690-ex2',
             'Nasaan po ang pangalan?': 'pt-p-691-ex1'}
    check('repo: B2 10차 (12호기) Patterns anchors mapped (pt-p-191-ex2 + pt-p-192 … pt-p-690 × 499 pairs = 998 + pt-p-691-ex1 = 1,000)',
          all(b2.get(k) == v for k, v in h10pt.items())
          and all(v in allids for v in ['pt-p-191-ex2', 'pt-p-192-ex1', 'pt-p-192-ex2', 'pt-p-300-ex1', 'pt-p-300-ex2',
                                        'pt-p-400-ex1', 'pt-p-500-ex2', 'pt-p-600-ex1', 'pt-p-689-ex1', 'pt-p-689-ex2',
                                        'pt-p-690-ex1', 'pt-p-690-ex2', 'pt-p-691-ex1']),
          {k: b2.get(k) for k in list(h10pt)[:3]})
    # ── B2 11차 (13호기) Patterns 1,000 ──
    h11pt = {'Pasensya na, nasaan po ang pangalan?': 'pt-p-691-ex2',
             'Nasaan po ang account?': 'pt-p-692-ex1', 'Pasensya na, nasaan po ang account?': 'pt-p-692-ex2',
             'Gaano katagal po ang password?': 'pt-p-1197-ex1', 'Pasensya na, gaano katagal po ang password?': 'pt-p-1197-ex2',
             'Gaano katagal po ang tiket?': 'pt-p-1198-ex1'}
    check('repo: B2 11차 (13호기) Patterns anchors mapped (pt-p-691-ex2 + pt-p-692 … pt-p-1197 × 499 pairs = 998 + pt-p-1198-ex1 = 1,000)',
          all(b2.get(k) == v for k, v in h11pt.items())
          and all(v in allids for v in ['pt-p-691-ex2', 'pt-p-692-ex1', 'pt-p-692-ex2', 'pt-p-750-ex1', 'pt-p-750-ex2',
                                        'pt-p-800-ex1', 'pt-p-800-ex2', 'pt-p-900-ex2', 'pt-p-1000-ex1', 'pt-p-1100-ex2',
                                        'pt-p-1196-ex1', 'pt-p-1196-ex2', 'pt-p-1197-ex1', 'pt-p-1197-ex2', 'pt-p-1198-ex1']),
          {k: b2.get(k) for k in list(h11pt)[:3]})
    # ── B2 12차 (14호기) Patterns 1,000 ──
    h12pt = {'Pasensya na, gaano katagal po ang tiket?': 'pt-p-1198-ex2',
             'Gaano katagal po ang kuwenta?': 'pt-p-1199-ex1', 'Pasensya na, gaano katagal po ang kuwenta?': 'pt-p-1199-ex2',
             'Tuwing umaga, ako ay nagluluto sa bahay.': 'pt-d-1-ex1', 'Tuwing umaga, ako ay nagluluto sa bahay. Salamat po.': 'pt-d-1-ex2',
             'Tuwing umaga, ako ay naglalaba sa kwarto. Salamat po.': 'pt-d-397-ex2',
             'Kailangan kong walisin ang sahig mamaya.': 'pt-d-398-ex1'}
    check('repo: B2 12차 (14호기) Patterns anchors mapped (pt-p-1198-ex2 + pt-p-1199 … pt-p-1300 × 102 pairs = 204 + pt-d-1 … pt-d-397 × 397 pairs = 794 + pt-d-398-ex1 = 1,000)',
          all(b2.get(k) == v for k, v in h12pt.items())
          and all(v in allids for v in ['pt-p-1198-ex2', 'pt-p-1199-ex1', 'pt-p-1199-ex2', 'pt-p-1250-ex1', 'pt-p-1250-ex2',
                                        'pt-p-1300-ex1', 'pt-p-1300-ex2', 'pt-d-1-ex1', 'pt-d-1-ex2', 'pt-d-200-ex2',
                                        'pt-d-397-ex1', 'pt-d-397-ex2', 'pt-d-398-ex1']),
          {k: b2.get(k) for k in list(h12pt)[:3]})
    check('repo: 12차 = polite 205 (pt-p-1198-ex2 + pt-p-1199 … pt-p-1300 × both examples) + daily 795 (pt-d-1 … pt-d-397 × both examples + pt-d-398-ex1) = 1,000',
          sum(1 for v in pt_ids if v == 'pt-p-1198-ex2' or (v.startswith('pt-p-') and v.endswith(('-ex1', '-ex2'))
              and 1199 <= int(v.split('-')[2]) <= 1300)) == 205
          and sum(1 for v in pt_ids if v == 'pt-d-398-ex1' or (v.startswith('pt-d-') and v.endswith(('-ex1', '-ex2'))
              and 1 <= int(v.split('-')[2]) <= 397)) == 795,
          {'polite': 205, 'daily': 795})
    # ── B2 13차 (15호기) Patterns 1,000 — daily 1,000 (🏠 Daily life) ──
    h13pt = {'Kailangan kong walisin ang sahig mamaya. Salamat po.': 'pt-d-398-ex2',
             'Puwede ba kang hugasan ang sasakyan bukas?': 'pt-d-399-ex1', 'Pasensya na, puwede ba kang hugasan ang sasakyan bukas?': 'pt-d-399-ex2',
             'Kailan natin papakainin ang aso?': 'pt-d-648-ex1', 'Pasensya na, kailan natin papakainin ang aso?': 'pt-d-648-ex2',
             'Huwag kalimutang ihanda ang almusal bago maglaba. Salamat po.': 'pt-d-897-ex2',
             'Pagkatapos magtrabaho, ako ay nag-iisip.': 'pt-d-898-ex1'}
    check('repo: B2 13차 (15호기) Patterns anchors mapped (pt-d-398-ex2 + pt-d-399 … pt-d-897 × 499 pairs = 998 + pt-d-898-ex1 = 1,000)',
          all(b2.get(k) == v for k, v in h13pt.items())
          and all(v in allids for v in ['pt-d-398-ex2', 'pt-d-399-ex1', 'pt-d-399-ex2', 'pt-d-648-ex1', 'pt-d-648-ex2',
                                        'pt-d-897-ex1', 'pt-d-897-ex2', 'pt-d-898-ex1']),
          {k: b2.get(k) for k in list(h13pt)[:3]})
    check('repo: 13차 = daily 1,000 (pt-d-398-ex2 + pt-d-399 … pt-d-897 × both examples + pt-d-898-ex1) · 0 polite · 0 beginner · 0 travel',
          sum(1 for v in pt_ids if v in ('pt-d-398-ex2', 'pt-d-898-ex1') or (v.startswith('pt-d-') and v.endswith(('-ex1', '-ex2'))
              and 399 <= int(v.split('-')[2]) <= 897)) == 1000,
          {'d': 1000})
    # ── B2 14차 피날레 (16호기) Patterns 217 — daily 205 + polite 9 + travel 3 ──
    h14pt = {'Pagkatapos magtrabaho, ako ay nag-iisip. Salamat po.': 'pt-d-898-ex2',
             'May baterya ba sa garahe?': 'pt-d-899-ex1', 'Pasensya na, may baterya ba sa garahe?': 'pt-d-899-ex2',
             'Magkano ang asukal sa grocery?': 'pt-d-900-ex1',
             'Kailan niya lulutuin ang hapunan?': 'pt-d-1000-ex1', 'Pasensya na, kailan niya lulutuin ang hapunan?': 'pt-d-1000-ex2',
             'Pwede po bang magbayad gamit ang GCash?': 'pt-p-88-ex2',
             'Pasensya na, magkano po ang refund?': 'pt-p-701-ex2',
             'Pwede po bang magpa-late check out?': 'pt-t-51-ex2',
             'Hindi po gumagana ang ilaw sa banyo.': 'pt-t-56-ex2',
             'Pwede po bang palitan ang kuwarto?': 'pt-t-57-ex2'}
    check('repo: B2 14차 피날레 (16호기) Patterns anchors mapped (daily 205: pt-d-898-ex2 + pt-d-899 … pt-d-1000 × both examples · polite 9 · travel 3 = 217)',
          all(b2.get(k) == v for k, v in h14pt.items())
          and all(v in allids for v in ['pt-d-898-ex2', 'pt-d-899-ex1', 'pt-d-899-ex2', 'pt-d-950-ex1', 'pt-d-950-ex2',
                                        'pt-d-999-ex2', 'pt-d-1000-ex1', 'pt-d-1000-ex2', 'pt-p-88-ex2', 'pt-p-148-ex2',
                                        'pt-p-701-ex2', 'pt-p-704-ex2', 'pt-p-741-ex2', 'pt-p-792-ex2', 'pt-p-864-ex2',
                                        'pt-p-877-ex2', 'pt-p-971-ex2', 'pt-t-51-ex2', 'pt-t-56-ex2', 'pt-t-57-ex2']),
          {k: b2.get(k) for k in list(h14pt)[:3]})
    check('repo: 14차 = daily 205 (pt-d-898-ex2 + pt-d-899 … pt-d-1000 × both examples) + polite 9 + travel 3 = 217',
          sum(1 for v in pt_ids if v == 'pt-d-898-ex2' or (v.startswith('pt-d-') and v.endswith(('-ex1', '-ex2'))
              and 899 <= int(v.split('-')[2]) <= 1000)) == 205
          and sum(1 for i in (88, 148, 701, 704, 741, 792, 864, 877, 971) if ('pt-p-%d-ex2' % i) in allids) == 9
          and sum(1 for i in (51, 56, 57) if ('pt-t-%d-ex2' % i) in allids) == 3,
          {'daily': 205, 'polite': 9, 'travel': 3})
    # ── B2 15차 (17호기) — Vibe 119 + Rizz 24 + Textbook 489 + Glue Words 368 ──
    h15 = {
        'Hi, ako si Ana. Kumusta?': 'vb-greeting-02-lv0',
        'Magandang umaga po, ako po si Ana. Ikinagagalak kong makilala kayo.': 'vb-greeting-02-lv1',
        'Humihingi po ako ng paumanhin sa ating pagtatalo kanina.': 'vb-conflict-05-lv2',
        'Gusto ko ang paraan ng pagtawa mo.': 'rz-cute-03',
        "Nawa'y magandang gabi ka, hanggang sa muli.": 'rz-classy-10',
        'Gusto ko po sanang mag-order ng adobo.': 'tb-14-tb',
        'Adobo, isa.': 'tb-14-real',
        'Para po bang uulan ngayong araw?': 'tb-260-tb',
        'Uulan ba ngayon?': 'tb-260-real',
        'kaya': 'gw-004',
        'Umuulan, kaya hindi tayo aalis.': 'gw-004-ex',
        'Ikaw ba si Ana? / Kayo po ba si Ana?': 'gw-064',
        'Ikaw ba si Ana? · Kayo po ba si Ana?': 'gw-064-ex',
        'sa tingin ko': 'gw-200',
        'Sa tingin ko, darating siya.': 'gw-200-ex',
        'Ay, sorry!': 'vb-apology-02-lv0',
        'Napakataas po ng temperatura ngayon.': 'tb-57-tb',
    }
    check('repo: B2 15차 (17호기) anchors mapped — Vibe vb-greeting-02-lv0 … vb-conflict-05-lv2 · Rizz rz-cute-03 / rz-classy-10 · Textbook tb-14-tb … tb-260-real · Glue gw-004 … gw-200-ex',
          all(b2.get(k) == v for k, v in h15.items())
          and all(v in allids for v in ['vb-greeting-02-lv0', 'vb-greeting-02-lv1', 'vb-greeting-02-lv2', 'vb-thanks-02-lv0', 'vb-conflict-05-lv2',
                                        'rz-cute-03', 'rz-smooth-03', 'rz-classy-03', 'rz-classy-10',
                                        'tb-14-tb', 'tb-14-real', 'tb-100-tb', 'tb-200-real', 'tb-260-tb', 'tb-260-real',
                                        'gw-004', 'gw-004-ex', 'gw-064', 'gw-064-ex', 'gw-100', 'gw-200', 'gw-200-ex']),
          {k: b2.get(k) for k in list(h15)[:3]})
    check('repo: 15차 = Vibe 119 (vb-greeting-02-lv0 … vb-conflict-05-lv2) + Rizz 24 (rz-cute-03 … rz-classy-10) + Textbook 489 (tb-14-tb … tb-260-real) + Glue 368 (gw-004 … gw-200-ex) = 1,000',
          sum(1 for v in vb_ids if re.match(r'vb-[a-z]+-\d+-lv[012]$', v)) == 119
          and sum(1 for v in rz_ids if int(v.split('-')[-1]) <= 10) == 24
          and sum(1 for v in tb_ids if 14 <= int(v.split('-')[1]) <= 260) == 489
          and len(gw_ids) == 368,
          {'vb_lv': sum(1 for v in vb_ids if re.match(r'vb-[a-z]+-\d+-lv[012]$', v)), 'tb': sum(1 for v in tb_ids if 14 <= int(v.split('-')[1]) <= 260)})
    check('repo: 15차 skips consistent — 「Salamat po sa magandang serbisyo.」 stays sv-hotel-30 (vb-thanks-02-lv1 not created) · tb-38-real 「Ay, sorry!」 → vb-apology-02-lv0 · tb-261-tb 「Napakataas po ng temperatura ngayon.」 → tb-57-tb · 「sobra」 → voc-money-001 · 「lamang」 → voc-adv-001',
          'vb-thanks-02-lv1' not in allids and b2.get('Salamat po sa magandang serbisyo.') == 'sv-hotel-30'
          and 'tb-38-real' not in allids and b2.get('Ay, sorry!') == 'vb-apology-02-lv0'
          and 'tb-261-tb' not in allids and b2.get('Napakataas po ng temperatura ngayon.') == 'tb-57-tb'
          and (b2.get('sobra') or mp.get('sobra')) == 'voc-money-001' and (b2.get('lamang') or mp.get('lamang')) == 'voc-adv-001', '')
    check('repo: 15차 TTS-normalised keys stay exact — pair word 「Ikaw ba si Ana? / Kayo po ba si Ana?」 → gw-064 · pair example 「Ikaw ba si Ana? · Kayo po ba si Ana?」 → gw-064-ex (distinct keys, distinct ids)',
          b2.get('Ikaw ba si Ana? / Kayo po ba si Ana?') == 'gw-064'
          and b2.get('Ikaw ba si Ana? · Kayo po ba si Ana?') == 'gw-064-ex'
          and b2.get('Napakataas po ng temperatura ngayon.') == 'tb-57-tb', '')
    # ── B2 16차 (18호기) — Textbook leftover 29 (PRO 100%) + Vocab PRO 971 ──
    h16 = {
        "Ang init-init!": "tb-261-real",
        "Napakalakas po ng ulan ngayon.": "tb-262-tb",
        "Bumubuhos ang ulan.": "tb-262-real",
        "Mayroon po bang baha sa daan?": "tb-263-tb",
        "Baha ba dyan?": "tb-263-real",
        "May bagyo po ba bukas?": "tb-264-tb",
        "May bagyo ba?": "tb-264-real",
        "Sarado po ba ang kalsada ngayon?": "tb-265-tb",
        "Closed ba yung daan?": "tb-265-real",
        "Mangyaring maghintay sa akin nang ilang saglit.": "tb-266-tb",
        "Wait lang, ha.": "tb-266-real",
        "Nais ko po sanang humingi ng pabor sa inyo.": "tb-267-tb",
        "Favor naman, please.": "tb-267-real",
        "Pakiusap po, tulungan ninyo ako.": "tb-268-tb",
        "Tulong naman po.": "tb-268-real",
        "Nasa inyo po ang pagpapasya.": "tb-269-tb",
        "Bahala na kayo.": "tb-269-real",
        "Huwag po kayong mag-alala.": "tb-270-tb",
        "No worries, okay lang.": "tb-270-real",
        "Susubukan ko po ang aking makakaya.": "tb-271-tb",
        "Try ko, ha.": "tb-271-real",
        "Maaari po ba ninyong linawin ang inyong sinabi?": "tb-272-tb",
        "Ano po yun, ulitin nga?": "tb-272-real",
        "Nauunawaan ko po nang lubos.": "tb-273-tb",
        "Gets ko na.": "tb-273-real",
        "Hindi po ako lubos na nakatitiyak.": "tb-274-tb",
        "Not sure, ewan ko.": "tb-274-real",
        "Maaari po ba akong mag-isip nang sandali?": "tb-275-tb",
        "Wait lang, iniisip ko pa.": "tb-275-real",
        "salamat po": "voc-greet-06",
        "Salamat po sa lahat ng inyong ginawa.": "voc-greet-06-ex",
        "enerhiya": "voc-noun-060",
        "Wala silang alternatibong pagkukunan ng enerhiya.": "voc-noun-060-ex",
        "may-ari": "voc-noun-061"
    }
    check('repo: B2 16차 (18호기) anchors mapped — Textbook tb-261-real … tb-275-real (29) · Vocab voc-greet-06 … voc-noun-061 (971)',
          all(b2.get(k) == v for k, v in h16.items())
          and all(v in allids for v in ['tb-261-real', 'tb-262-tb', 'tb-262-real', 'tb-270-tb', 'tb-275-tb', 'tb-275-real',
                                        'voc-greet-06', 'voc-greet-06-ex', 'voc-time-06', 'voc-noun-060', 'voc-noun-060-ex', 'voc-noun-061']),
          {k: b2.get(k) for k in list(h16)[:3]})
    check('repo: 16차 base still mapped — Textbook 29 (tb-261-real + tb-262 … tb-275 × both lines) + Vocab 971 (486 words + 485 examples · voc-greet-06 … voc-noun-061) — now 986 words + 985 examples = 1,971 with 17차',
          sum(1 for v in tb_ids if 261 <= int(v.split('-')[1]) <= 275) == 29
          and sum(1 for v in voc_ids if not v.endswith('-ex')) == 986
          and sum(1 for v in voc_ids if v.endswith('-ex')) == 985
          and len(tb_ids) + len(voc_ids) == 518 + 1971,
          {'tb_261_275': sum(1 for v in tb_ids if 261 <= int(v.split('-')[1]) <= 275), 'voc': len(voc_ids)})
    h17 = {
        "Hindi po ba kayo ang may-ari ng bahay na ito?": "voc-noun-061-ex",
        "kuha": "voc-noun-062",
        "Kuha ba sa labas ang mga larawang ito?": "voc-noun-062-ex",
        "palagay": "voc-noun-063",
        "Sa palagay ko masama sa kalusugan ang pagpupuyat.": "voc-noun-063-ex",
        "posisyon": "voc-noun-300",
        "Nakatanggap siya ng posisyon sa kumpanya.": "voc-noun-300-ex",
        "saglit": "voc-noun-560",
        "Maghintay po kayo nang saglit. Wala po siya rito.": "voc-noun-560-ex",
        "katungkulan": "voc-noun-561"
    }
    check('repo: B2 17차 (19호기) anchors mapped — Vocab PRO part 2 voc-noun-061-ex 「Hindi po ba kayo ang may-ari ng bahay na ito?」 … voc-noun-561 「katungkulan」 (1,000)',
          all(b2.get(k) == v for k, v in h17.items())
          and all(v in allids for v in ['voc-noun-061-ex', 'voc-noun-062', 'voc-noun-062-ex', 'voc-noun-300', 'voc-noun-300-ex',
                                        'voc-noun-560', 'voc-noun-560-ex', 'voc-noun-561']),
          {k: b2.get(k) for k in list(h17)[:3]})
    check('repo: 17차 = Vocab 1,000 (500 words + 500 examples · voc-noun-061-ex … voc-noun-561 · 499 full pairs + voc-noun-061-ex + voc-noun-561) · all 1,000 new ids mapped · 0 overlap with the 15,304 previous keys',
          len([v for v in voc_ids if v.startswith('voc-noun-') and not v.endswith('-ex')
               and 62 <= int(v.split('-')[2]) <= 561]) == 500
          and len([v for v in voc_ids if v.startswith('voc-noun-') and v.endswith('-ex')
                   and 61 <= int(v.split('-')[2]) <= 560]) == 500
          and sum(1 for v in voc_ids if not v.endswith('-ex')) == 986
          and sum(1 for v in voc_ids if v.endswith('-ex')) == 985
          and len(voc_ids) == 1971
          and b2.get('bili') == 'voc-noun-350' and 'voc-noun-350' in allids,
          {'voc': len(voc_ids), 'w17_words': 500, 'w17_ex': 500})
    check('repo: 17차 cursor — next unmapped PRO clip voc-noun-561-ex 「Ito ang katungkulan na hinahanap ko.」 not mapped yet · voc-noun-061-ex now mapped (voc-noun-061 word spoken in 18호기)',
          'voc-noun-561-ex' not in allids and b2.get('Ito ang katungkulan na hinahanap ko.') is None
          and b2.get('Hindi po ba kayo ang may-ari ng bahay na ito?') == 'voc-noun-061-ex'
          and b2.get('may-ari') == 'voc-noun-061' and 'voc-noun-062' in allids and 'voc-noun-561' in allids, '')
    check('repo: 16차 skips consistent — tb-261-tb 「Napakataas po ng temperatura ngayon.」 stays tb-57-tb · 20 PRO vocab items skipped whole because word or example was already spoken (voc-greet-11 sorry → rg-taglish-02-other · voc-greet-15 hindi po → pt-b-99-ex1 · voc-greet-16 sige → gw-048 · voc-noun-032 bilang → gw-116)',
          'tb-261-tb' not in allids and b2.get('Napakataas po ng temperatura ngayon.') == 'tb-57-tb'
          and 'voc-greet-11' not in allids and 'voc-greet-11-ex' not in allids and (b2.get('Sorry, hindi ko sinasadya.') or mp.get('Sorry, hindi ko sinasadya.')) == 'rg-taglish-02-other'
          and 'voc-greet-15' not in allids and 'voc-greet-15-ex' not in allids and b2.get('Hindi po, salamat po sa alok.') == 'pt-b-99-ex1'
          and 'voc-greet-16' not in allids and 'voc-greet-16-ex' not in allids and b2.get('sige') == 'gw-048'
          and 'voc-noun-032' not in allids and b2.get('bilang') == 'gw-116'
          and b2.get('Hindi po ba kayo ang may-ari ng bahay na ito?') == 'voc-noun-061-ex', '')
    check('repo: 11차 = polite 1,000 (pt-p-691-ex2 + pt-p-692 … pt-p-1197 × both examples excl. pt-p-701·704·741·792·864·877·971 + pt-p-1198-ex1) · 0 beginner · 0 travel · 0 daily',
          sum(1 for v in pt_ids if v == 'pt-p-691-ex2' or v == 'pt-p-1198-ex1' or (v.startswith('pt-p-') and v.endswith(('-ex1', '-ex2'))
              and 692 <= int(v.split('-')[2]) <= 1197 and int(v.split('-')[2]) not in (701, 704, 741, 792, 864, 877, 971))) == 1000,
          {'p': 1000})
    _skip11 = {701: ('sv-online-36', 'Magkano po ang refund?', 'Pasensya na, magkano po ang refund?'),
               704: ('sv-taxi-11', 'Magkano po ang bayad?', 'Pasensya na, magkano po ang bayad?'),
               741: ('sv-office-78', 'Ano po ang password?', 'Pasensya na, ano po ang password?'),
               792: ('sv-rent-44', 'May kontrata po ba?', 'Pasensya na, may kontrata po ba?'),
               864: ('sv-office-61', 'Narito po ang kontrata.', 'Narito po ang kontrata. Salamat po.'),
               877: ('sv-police-80', 'Narito po ang dokumento.', 'Narito po ang dokumento. Salamat po.'),
               971: ('sv-salon-03', 'Kailangan po ba ng appointment?', 'Pasensya na, kailangan po ba ng appointment?')}
    check('repo: 11차 collision pairs — ex1 text already mapped to a Survival id (pt-p-701·704·741·792·864·877·971 → sv-online-36 · sv-taxi-11 · sv-office-78 · sv-rent-44 · sv-office-61 · sv-police-80 · sv-salon-03) · ex2 mapped in 14차 (pt-p-NNN-ex2) · 0 duplicate keys',
          all(('%s-ex1' % i) not in allids for i in _skip11)
          and all((b2.get(ex1) or mp.get(ex1)) == sid for sid, ex1, _ in _skip11.values())
          and all(b2.get(ex2) == ('pt-p-%d-ex2' % i) and mp.get(ex2) is None for i, (_, _, ex2) in _skip11.items()),
          '')
    check('repo: 10차 = polite 1,000 (pt-p-191-ex2 + pt-p-192 … pt-p-690 × both examples + pt-p-691-ex1) · 0 beginner · 0 travel · 0 daily',
          sum(1 for v in pt_ids if v == 'pt-p-191-ex2' or v == 'pt-p-691-ex1' or (v.startswith('pt-p-') and v.endswith(('-ex1', '-ex2'))
              and 192 <= int(v.split('-')[2]) <= 690)) == 1000,
          {'p': 1000})
    check('repo: 9차 = travel 821 + polite 179 (pt-t-890-ex2 + pt-t-891 … pt-t-1300 × both examples + pt-p-101 … pt-p-191 × both excl. pt-p-148 + pt-p-191-ex1)',
          sum(1 for v in pt_ids if v == 'pt-t-890-ex2' or (v.startswith('pt-t-') and v.endswith(('-ex1', '-ex2'))
              and 891 <= int(v.split('-')[2]) <= 1300)) == 821
          and sum(1 for v in pt_ids if v == 'pt-p-191-ex1' or (v.startswith('pt-p-') and v.endswith(('-ex1', '-ex2'))
              and 101 <= int(v.split('-')[2]) <= 190 and not v.startswith('pt-p-148-'))) == 179,
          {'t': 821, 'p': 179})
    check('repo: pt-p-148 pair — ex1 text 「Puwede po ba akong magpahinga?」 → sv-gym-49 · ex2 mapped in 14차 (pt-p-148-ex2) · 0 duplicate keys',
          b2.get('Puwede po ba akong magpahinga?') == 'sv-gym-49'
          and b2.get('Pasensya na, puwede po ba akong magpahinga?') == 'pt-p-148-ex2' and 'Pasensya na, puwede po ba akong magpahinga?' not in mp, '')
    check('repo: sv-boat-33 skipped consistently (text 「Saan po ang labasan?」 already mapped elsewhere · 0 duplicate keys)',
          'sv-boat-33' not in allids and b2.get('Saan po ang labasan?') is not None and b2.get('Saan po ang labasan?') != 'sv-boat-33', b2.get('Saan po ang labasan?'))
    check('repo: pt-p-88 pair — ex1 text already → sv-hotel-23 · ex2 mapped in 14차 (pt-p-88-ex2) · 0 duplicate keys',
          b2.get('Pwede po bang magbayad gamit ang credit card?') == 'sv-hotel-23'
          and b2.get('Pwede po bang magbayad gamit ang GCash?') == 'pt-p-88-ex2' and 'Pwede po bang magbayad gamit ang GCash?' not in mp,
          '')
    b2json = json.load(open(os.path.join(ROOT, 'audio/b2_map.json'), encoding='utf-8'))
    check('repo: audio/b2_map.json mirrors B2_AUDIO_MAP (15,937 keys) + wave17 block (pools vocab 1,000 · 1 TTS-normalised retake voc-noun-350) · wave16 block kept (pools 29/971 · 0 TTS-normalised · 0 retakes) · wave15 block kept',
          b2json.get('count') == 15937 and b2json.get('map') == b2 and b2json.get('wave17', {}).get('count') == 1000
          and b2json.get('wave17', {}).get('pools') == {'vocab': 1000}
          and b2json.get('wave17', {}).get('tts_normalized') == 1
          and b2json.get('wave17', {}).get('retakes') == ['voc-noun-350']
          and b2json.get('wave16', {}).get('count') == 1000
          and b2json.get('wave16', {}).get('pools') == {'textbook': 29, 'vocab': 971}
          and b2json.get('wave16', {}).get('tts_normalized') == 0
          and b2json.get('wave16', {}).get('retakes') == []
          and b2json.get('wave15', {}).get('pools') == {'vibe': 119, 'rizz': 24, 'textbook': 489, 'glue': 368},
          {'count': b2json.get('count'), 'wave17': b2json.get('wave17', {}).get('pools')})
    # ── Patterns 탭 예문 10,000개 전량 네이티브 MP3 매핑 (14차 피날레) ──
    def _load_js(fn, name):
        _s = open(os.path.join(ROOT, fn), encoding='utf-8').read()
        _m = re.search(r'window\.' + name + r'\s*=\s*', _s)
        _b = _s[_m.end():].strip()
        if _b.endswith(';'):
            _b = _b[:-1]
        return json.loads(_b)
    _allp = (_load_js('data-patterns.js', 'MALPOP_TL_PATTERNS')['items']
             + _load_js('data-patterns-ext.js', 'MALPOP_TL_PATTERNS_EXT')['items']
             + _load_js('data-patterns-ext2.js', 'MALPOP_TL_PATTERNS_EXT2')['items'])
    _own = _txt = _un = _pro_un = 0
    _ids = allids | set(mp.values()); _keys = set(b2) | set(mp)
    for _it in _allp:
        for _i, _e in enumerate(_it.get('ex', []), 1):
            _h = _e['h'].strip(); _f = '%s-ex%d' % (_it['id'], _i)
            if _f in _ids:
                _own += 1
            elif _h in _keys:
                _txt += 1
            else:
                _un += 1
                if _it.get('tier') == 'pro':
                    _pro_un += 1
    check('repo: Patterns 탭 5,000패턴 × 예문 10,000개 전량 네이티브 MP3 매핑 — own id %d + 기존 텍스트 충돌 %d = %d · 미매핑 %d (PRO 미매핑 %d) → Patterns PRO 100%%'
          % (_own, _txt, _own + _txt, _un, _pro_un),
          len(_allp) == 5000 and _own == 9986 and _txt == 14 and _un == 0 and _pro_un == 0, {'own': _own, 'txt': _txt, 'unmapped': _un})
    _alltb = (_load_js('data-textbook.js', 'MALPOP_TL_TEXTBOOK')['items']
              + _load_js('data-textbook-2.js', 'MALPOP_TL_TEXTBOOK_2')['items'])
    _tbo = _tbt = _tbu = _tbpro_un = 0
    for _it in _alltb:
        for _f, _h in ((_it['id'] + '-tb', _it['textbook']), (_it['id'] + '-real', _it['real'])):
            _h = _h.strip()
            if _f in _ids:
                _tbo += 1
            elif _h in _keys:
                _tbt += 1
            else:
                _tbu += 1
                if _it.get('tier') == 'pro':
                    _tbpro_un += 1
    check('repo: Textbook 탭 275카드 × 2줄 = 550줄 전량 확인 — own id %d + 기존 텍스트 충돌 %d = %d 매핑 · 미매핑 %d (전부 SAMPLE 12카드) · PRO 미매핑 %d → Textbook PRO 100%%'
          % (_tbo, _tbt, _tbo + _tbt, _tbu, _tbpro_un),
          len(_alltb) == 275 and _tbo == 526 and _tbt == 8 and _tbu == 16 and _tbpro_un == 0,
          {'own': _tbo, 'txt': _tbt, 'unmapped': _tbu, 'pro_unmapped': _tbpro_un})
    priv = os.path.exists(os.path.join(ROOT, 'privacy.html'))
    check('repo: index.html loads ' + VER + ' · hermes.css/hermes.js · scroll-tabs.js · styles.css?v=20261231ux2 · tab-polish.js?v=20261231ux · stamp.js/stamp.css · id="vipPass" · privacy.html intact',
          ('<script src="%s"></script>' % VER) in idx and 'styles.css?v=20261231ux2' in idx and 'tab-polish.js?v=20261231ux' in idx and 'id="vipPass"' in idx and priv
          and 'stamp.css?v=20261231c' in idx and 'stamp.js?v=20270101onvia1' in idx and 'hermes.css?v=20261231hermes1' in idx and 'hermes.js?v=20261231hermes1' in idx
          and 'scroll-tabs.js?v=20261231a' in idx and 'tab-polish.js?v=20261231ux' in idx
          and all(os.path.exists(os.path.join(ROOT, f)) for f in ('stamp.js', 'stamp.css', 'hermes.js', 'hermes.css', 'scroll-tabs.js', 'tab-polish.js')), '')
    snap = '/workspace/work-tl-b2-wave17/legacy_sha256_after.txt'
    if os.path.exists(snap):
        import hashlib
        bad = []
        for line in open(snap, encoding='utf-8'):
            parts = line.strip().split(None, 1)
            if len(parts) != 2:
                continue
            h, rel = parts
            p = os.path.join(ROOT, rel[2:] if rel.startswith('./') else rel)
            if not os.path.exists(p) or hashlib.sha256(open(p, 'rb').read()).hexdigest() != h:
                bad.append(rel)
        check('repo: all 502 legacy MP3 + styles.css + privacy.html + data-*.js + app-ads.txt + tab-polish.js + stamp.js/stamp.css + hermes.js/hermes.css + scroll-tabs.js + wave17 post-patch sha256 snapshot unchanged (680 files)', not bad and len(open(snap).readlines()) == 680, {'bad': bad[:5], 'lines': len(open(snap).readlines())})
    out_w17 = [f for f in os.listdir(OUT_W17) if f.endswith('.mp3')] if os.path.isdir(OUT_W17) else []
    out_w16 = [f for f in os.listdir(OUT_W16) if f.endswith('.mp3')] if os.path.isdir(OUT_W16) else []
    out_w15 = [f for f in os.listdir(OUT_W15) if f.endswith('.mp3')] if os.path.isdir(OUT_W15) else []
    out_w14 = [f for f in os.listdir(OUT_W14) if f.endswith('.mp3')] if os.path.isdir(OUT_W14) else []
    out_w13 = [f for f in os.listdir(OUT_W13) if f.endswith('.mp3')] if os.path.isdir(OUT_W13) else []
    out_w12 = [f for f in os.listdir(OUT_W12) if f.endswith('.mp3')] if os.path.isdir(OUT_W12) else []
    out_w11 = [f for f in os.listdir(OUT_W11) if f.endswith('.mp3')] if os.path.isdir(OUT_W11) else []
    out_w10 = [f for f in os.listdir(OUT_W10) if f.endswith('.mp3')] if os.path.isdir(OUT_W10) else []
    out_w9 = [f for f in os.listdir(OUT_W9) if f.endswith('.mp3')] if os.path.isdir(OUT_W9) else []
    out_w8 = [f for f in os.listdir(OUT_W8) if f.endswith('.mp3')] if os.path.isdir(OUT_W8) else []
    out_w7 = [f for f in os.listdir(OUT_W7) if f.endswith('.mp3')] if os.path.isdir(OUT_W7) else []
    out_w6 = [f for f in os.listdir(OUT_W6) if f.endswith('.mp3')] if os.path.isdir(OUT_W6) else []
    check('work: B2 17차 out/ has 1,000 post-processed MP3 (work-tl-b2-wave17/out) · 16차 out/ still 1,000 · 15차 out/ still 1,000 · 14차 out/ still 217 · 13차 out/ still 1,000', len(out_w17) == 1000 and len(out_w16) == 1000 and len(out_w15) == 1000 and len(out_w14) == 217 and len(out_w13) == 1000 and len(out_w12) == 1000 and len(out_w11) == 1000 and len(out_w10) == 1000,
          {'w17': len(out_w17), 'w16': len(out_w16), 'w15': len(out_w15), 'w14': len(out_w14), 'w13': len(out_w13), 'w12': len(out_w12), 'w11': len(out_w11), 'w10': len(out_w10)})

    # ── B. B2 via S3 list (Class C only) ─────────────────────────
    if not a.skip_b2:
        if not os.environ.get('B2_APPLICATION_KEY'):
            check('B2: B2_APPLICATION_KEY secret available for list check', False, 'env missing')
        else:
            try:
                listing = b2_list_prefix('tagalog/audio/b2/')
                keyset = set(listing)
                want = {('tagalog/audio/b2/' + v + '.mp3') for v in b2.values()}
                missing = sorted(want - keyset)
                extra = sorted(keyset - want)
                sizemismatch = []
                for k in want & keyset:
                    fid = k.rsplit('/', 1)[1][:-4]
                    sz = local_size(fid)
                    if sz is not None and listing[k] != sz:
                        sizemismatch.append((fid, listing[k], sz))
                nw17 = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_W17, v + '.mp3')))
                nw16 = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_W16, v + '.mp3')))
                nw15 = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_W15, v + '.mp3')))
                nw14 = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_W14, v + '.mp3')))
                nw13 = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_W13, v + '.mp3')))
                nw12 = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_W12, v + '.mp3')))
                nw11 = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_W11, v + '.mp3')))
                nw10 = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_W10, v + '.mp3')))
                nw9 = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_W9, v + '.mp3')))
                nw8 = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_W8, v + '.mp3')))
                nw7 = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_W7, v + '.mp3')))
                nw6 = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_W6, v + '.mp3')))
                nw5 = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_W5, v + '.mp3')))
                nw4 = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_W4, v + '.mp3')))
                nw3 = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_W3, v + '.mp3')))
                nw2 = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_NEW, v + '.mp3')))
                nold = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_OLD, v + '.mp3')))
                nrz = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_RIZZ, v + '.mp3')))
                nvb = sum(1 for v in b2.values() if os.path.exists(os.path.join(OUT_VIBE, v + '.mp3')))
                check('B2 (S3 list · Class C): tagalog/audio/b2/ = exactly 15,937 objects · every B2_AUDIO_MAP id present · 0 missing · 0 extra',
                      len(listing) == 15937 and not missing and not extra,
                      {'objects': len(listing), 'missing': len(missing), 'extra': len(extra), 'total_bytes': sum(listing.values())})
                check('B2 (S3 list): object size == local post-processed MP3 for all 15,937 (17차 1,000 + 16차 1,000 + 15차 1,000 + 14차 217 + 13차 1,000 + 12차 1,000 + 11차 1,000 + 10차 1,000 + 9차 1,000 + 8차 1,000 + 7차 1,000 + 6차 1,000 + 5차 1,000 + 4호기 1,000 + 3호기 1,000 + 2호기 1,000 + 1호기 500 + Rizz 70 + Vibe 150)',
                      not sizemismatch and nw17 == 1000 and nw16 == 1000 and nw15 == 1000 and nw14 == 217 and nw13 == 1000 and nw12 == 1000 and nw11 == 1000 and nw10 == 1000 and nw9 == 1000 and nw8 == 1000 and nw7 == 1000 and nw6 == 1000 and nw5 == 1000 and nw4 == 1000 and nw3 == 1000 and nw2 == 1000 and nold == 500 and nrz == 70 and nvb == 150,
                      {'sizemismatch': sizemismatch[:4], 'w17': nw17, 'w16': nw16, 'w15': nw15, 'w14': nw14, 'w13': nw13, 'w12': nw12, 'w11': nw11, 'w10': nw10, 'w9': nw9, 'w8': nw8, 'w7': nw7, 'w6': nw6, 'w5': nw5, 'w4': nw4, 'w3': nw3, 'w2': nw2, 'w1': nold, 'rz': nrz, 'vb': nvb})
            except Exception as e:  # noqa
                check('B2 (S3 list): ListObjectsV2 check ran', False, repr(e)[:200])
        if a.http:
            anchors = [('voc-noun-061-ex', 'voc-noun-061-ex.mp3'), ('voc-noun-300', 'voc-noun-300.mp3'),
                       ('voc-noun-561', 'voc-noun-561.mp3')]
            hok = 0
            hbad = []
            for fid, fn in anchors:
                st, ct, cl = b2_head(B2_BASE + B2_DIR + fn)
                sz = local_size(fid)
                if st == 200 and ct.startswith('audio/mpeg') and cl == sz:
                    hok += 1
                else:
                    hbad.append((fid, st, ct[:40], cl, sz))
            check('B2 HTTP (--http · Class B): 3 anchor URLs HEAD → 200 audio/mpeg · Content-Length == local', hok == 3 and not hbad, {'ok': hok, 'bad': hbad[:2]})
            s1, ao1, ah1 = b2_cors('https://tl.malpop.com')
            s2, ao2, _ = b2_cors('https://malpop.com')
            s3, ao3, _ = b2_cors('https://evil.example')
            check('B2 CORS preflight tl.malpop.com / malpop.com → 200 allow-origin+range · evil.example refused',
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

    def hook(pg, bucket):
        pg.on('console', lambda m: bucket.append('console: ' + m.text[:200]) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: bucket.append('pageerror: ' + str(e)[:300]))

    def wait_mp3(pg, suffix, ms=8000):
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
        pg.goto(base_url + ('?qa=' + tag.lower() + str(int(time.time())) if live else ''), wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        script_src = pg.evaluate("() => Array.from(document.scripts).map(s => s.getAttribute('src') || '').filter(s => s.indexOf('app.js') === 0)[0]")
        check(tag + ': page loads ' + VER, script_src == VER, script_src)
        api = pg.evaluate("""() => ({
          b2keys: Object.keys(MalPopTL.b2AudioMap || {}).length,
          base: MalPopTL.b2AudioBase, dir: MalPopTL.b2AudioDir,
          sampleKeys: Object.keys(MalPopTL.sampleAudioMap || {}).length,
          local: MalPopTL.sampleAudioFor('Nasaan po ang check-in counter?'),
          oldb2: MalPopTL.sampleAudioFor('Sobra po ba ang bigat ng bagahe ko?'),
          w2sv: MalPopTL.sampleAudioFor('Nasaan po ang immigration counter?'),
          w2pt: MalPopTL.sampleAudioFor('Pauna na po, aalis na po ako.'),
          w3sv: MalPopTL.sampleAudioFor('Magkano po ang t-shirt?'),
          w3pt: MalPopTL.sampleAudioFor('Kayo ay marumi.'),
          w4sv: MalPopTL.sampleAudioFor('Magkano po ang bayad sa kuryente?'),
          w4pt: MalPopTL.sampleAudioFor('May susi siya ngayong hapon.'),
          w5sv: MalPopTL.sampleAudioFor('Kukuha po ako ng numero.'),
          w5sv2: MalPopTL.sampleAudioFor('Puwede po ba bang magdala ng aso sa beach?'),
          w5pt: MalPopTL.sampleAudioFor('May susi ba sila mamaya?'),
          w5pt2: MalPopTL.sampleAudioFor('Gusto mo ng sopas ngayong gabi.'),
          w6sv: MalPopTL.sampleAudioFor('Bawal po ba ang aso sa beach?'),
          w6pt: MalPopTL.sampleAudioFor('Gusto mo ng adobo bukas ng umaga.'),
          w6pt2: MalPopTL.sampleAudioFor('Kailangan nilang magbasa ngayon.'),
          w6ex2: MalPopTL.sampleAudioFor('Kailangan nilang magbasa bukas.'),
          w7a: MalPopTL.sampleAudioFor('Kailangan nilang magsulat mamaya.'),
          w7b: MalPopTL.sampleAudioFor('Puwede ba silang tumulong bukas?'),
          w7c: MalPopTL.sampleAudioFor('Pupunta ako sa bahay bukas.'),
          w7d: MalPopTL.sampleAudioFor('Kumanta ako sa paliparan kahapon.'),
          w7e: MalPopTL.sampleAudioFor('Kumanta ako sa istasyon kanina.'),
          w8a: MalPopTL.sampleAudioFor('Kumanta ako sa ospital kanina.'),
          w8b: MalPopTL.sampleAudioFor('Kumanta ako sa simbahan kagabi.'),
          w8c: MalPopTL.sampleAudioFor('Puwede ba silang maglaba sa paliparan?'),
          w8d: MalPopTL.sampleAudioFor('Puwede ba silang bumili sa istasyon?'),
          w9a: MalPopTL.sampleAudioFor('Puwede ba silang bumili sa ospital?'),
          w9b: MalPopTL.sampleAudioFor('Puwede ba silang magbayad sa simbahan?'),
          w9c: MalPopTL.sampleAudioFor('Huwag kang magbasa sa ospital.'),
          w9d: MalPopTL.sampleAudioFor('Magandang tanghali po, Ginoong Santos.'),
          w9e: MalPopTL.sampleAudioFor('Puwede po ba siyang magbasa?'),
          w9held: MalPopTL.sampleAudioFor('Pasensya na, puwede po ba siyang magbasa?'),
          w9next: MalPopTL.sampleAudioFor('Puwede po ba siyang maglaro?'),
          w10a: MalPopTL.sampleAudioFor('Pasensya na, puwede po ba siyang magbasa?'),
          w10b: MalPopTL.sampleAudioFor('Puwede po ba siyang magsulat?'),
          w10c: MalPopTL.sampleAudioFor('Pasensya na, puwede po ba siyang magsulat?'),
          w10d: MalPopTL.sampleAudioFor('Nasaan po ang address?'),
          w10e: MalPopTL.sampleAudioFor('Nasaan po ang pangalan?'),
          w10held: MalPopTL.sampleAudioFor('Pasensya na, nasaan po ang pangalan?'),
          w10next: MalPopTL.sampleAudioFor('Nasaan po ang account?'),
          w11a: MalPopTL.sampleAudioFor('Pasensya na, nasaan po ang pangalan?'),
          w11b: MalPopTL.sampleAudioFor('Nasaan po ang account?'),
          w11c: MalPopTL.sampleAudioFor('Pasensya na, nasaan po ang account?'),
          w11d: MalPopTL.sampleAudioFor('Gaano katagal po ang password?'),
          w11e: MalPopTL.sampleAudioFor('Pasensya na, gaano katagal po ang password?'),
          w11f: MalPopTL.sampleAudioFor('Gaano katagal po ang tiket?'),
          w11held: MalPopTL.sampleAudioFor('Pasensya na, gaano katagal po ang tiket?'),
          w11next: MalPopTL.sampleAudioFor('Gaano katagal po ang kuwenta?'),
          w12a: MalPopTL.sampleAudioFor('Gaano katagal po ang kuwenta?'),
          w12b: MalPopTL.sampleAudioFor('Pasensya na, gaano katagal po ang kuwenta?'),
          w12c: MalPopTL.sampleAudioFor('Puwede po ba ninyong ulitin ang susi ngayon?'),
          w12d: MalPopTL.sampleAudioFor('Tuwing umaga, ako ay nagluluto sa bahay.'),
          w12e: MalPopTL.sampleAudioFor('Tuwing umaga, ako ay nagluluto sa bahay. Salamat po.'),
          w12f: MalPopTL.sampleAudioFor('Tuwing umaga, ako ay naglalaba sa kwarto. Salamat po.'),
          w12g: MalPopTL.sampleAudioFor('Kailangan kong walisin ang sahig mamaya.'),
          w12held: MalPopTL.sampleAudioFor('Kailangan kong walisin ang sahig mamaya. Salamat po.'),
          w12next: MalPopTL.sampleAudioFor('Puwede ba kang hugasan ang sasakyan bukas?'),
          w13a: MalPopTL.sampleAudioFor('Kailangan kong walisin ang sahig mamaya. Salamat po.'),
          w13b: MalPopTL.sampleAudioFor('Puwede ba kang hugasan ang sasakyan bukas?'),
          w13c: MalPopTL.sampleAudioFor('Pasensya na, puwede ba kang hugasan ang sasakyan bukas?'),
          w13d: MalPopTL.sampleAudioFor('Kailan natin papakainin ang aso?'),
          w13e: MalPopTL.sampleAudioFor('Huwag kalimutang ihanda ang almusal bago maglaba. Salamat po.'),
          w13f: MalPopTL.sampleAudioFor('Pagkatapos magtrabaho, ako ay nag-iisip.'),
          w13held: MalPopTL.sampleAudioFor('Pagkatapos magtrabaho, ako ay nag-iisip. Salamat po.'),
          w13next: MalPopTL.sampleAudioFor('May baterya ba sa garahe?'),
          w14a: MalPopTL.sampleAudioFor('Pagkatapos magtrabaho, ako ay nag-iisip. Salamat po.'),
          w14b: MalPopTL.sampleAudioFor('May baterya ba sa garahe?'),
          w14c: MalPopTL.sampleAudioFor('Pasensya na, may baterya ba sa garahe?'),
          w14d: MalPopTL.sampleAudioFor('Kailan niya lulutuin ang hapunan?'),
          w14e: MalPopTL.sampleAudioFor('Pasensya na, kailan niya lulutuin ang hapunan?'),
          w14f: MalPopTL.sampleAudioFor('Pwede po bang magbayad gamit ang GCash?'),
          w14g: MalPopTL.sampleAudioFor('Pasensya na, magkano po ang refund?'),
          w14h: MalPopTL.sampleAudioFor('Pwede po bang magpa-late check out?'),
          w14i: MalPopTL.sampleAudioFor('Hindi po gumagana ang ilaw sa banyo.'),
          w14j: MalPopTL.sampleAudioFor('Pwede po bang palitan ang kuwarto?'),
          rz: MalPopTL.sampleAudioFor('Tuwing nagti-text ka, parang gumigising ang buong phone ko.'),
          vbo: MalPopTL.sampleAudioFor('Oo, game ako!'),
          w15vb: MalPopTL.sampleAudioFor('Hi, ako si Ana. Kumusta?'),
          w15vb2: MalPopTL.sampleAudioFor('Magandang umaga po, ako po si Ana. Ikinagagalak kong makilala kayo.'),
          w15vb3: MalPopTL.sampleAudioFor('Humihingi po ako ng paumanhin sa ating pagtatalo kanina.'),
          w15rz: MalPopTL.sampleAudioFor('Gusto ko ang paraan ng pagtawa mo.'),
          w15rz2: MalPopTL.sampleAudioFor("Nawa'y magandang gabi ka, hanggang sa muli."),
          w15tb: MalPopTL.sampleAudioFor('Gusto ko po sanang mag-order ng adobo.'),
          w15tb2: MalPopTL.sampleAudioFor('Uulan ba ngayon?'),
          w15tbnext: MalPopTL.sampleAudioFor('Ang init-init!'),
          w15gw: MalPopTL.sampleAudioFor('kaya'),
          w15gwx: MalPopTL.sampleAudioFor('Umuulan, kaya hindi tayo aalis.'),
          w15gwp: MalPopTL.sampleAudioFor('Ikaw ba si Ana? / Kayo po ba si Ana?'),
          w15gwp2: MalPopTL.sampleAudioFor('Sa tingin ko, darating siya.'),
          w15thanks: MalPopTL.sampleAudioFor('Salamat po sa magandang serbisyo.'),
          w16tb: MalPopTL.sampleAudioFor('Ang init-init!'),
          w16tb2: MalPopTL.sampleAudioFor('Napakalakas po ng ulan ngayon.'),
          w16tb3: MalPopTL.sampleAudioFor('Wait lang, iniisip ko pa.'),
          w16tb4: MalPopTL.sampleAudioFor('Maaari po ba akong mag-isip nang sandali?'),
          w16voc: MalPopTL.sampleAudioFor('salamat po'),
          w16vocx: MalPopTL.sampleAudioFor('Salamat po sa lahat ng inyong ginawa.'),
          w16voc2: MalPopTL.sampleAudioFor('may-ari'),
          w16voc3: MalPopTL.sampleAudioFor('Wala silang alternatibong pagkukunan ng enerhiya.'),
          w16next: MalPopTL.sampleAudioFor('Hindi po ba kayo ang may-ari ng bahay na ito?'),
          w17a: MalPopTL.sampleAudioFor('Hindi po ba kayo ang may-ari ng bahay na ito?'),
          w17b: MalPopTL.sampleAudioFor('kuha'),
          w17c: MalPopTL.sampleAudioFor('Kuha ba sa labas ang mga larawang ito?'),
          w17d: MalPopTL.sampleAudioFor('palagay'),
          w17e: MalPopTL.sampleAudioFor('Sa palagay ko masama sa kalusugan ang pagpupuyat.'),
          w17f: MalPopTL.sampleAudioFor('katungkulan'),
          w17g: MalPopTL.sampleAudioFor('Maghintay po kayo nang saglit. Wala po siya rito.'),
          w17next: MalPopTL.sampleAudioFor('Ito ang katungkulan na hinahanap ko.'),
          vb: MalPopTL.sampleAudioFor('Maraming salamat po sa inyong oras — hanggang sa muli.'),
          none: MalPopTL.sampleAudioFor('hindi ito nasa mapa')
        })""")
        check(tag + ': MalPopTL.b2AudioMap 15,937 keys · sample 367 · local-first → 1호기 → 2호기 → 3호기 → 4호기 → 5차 → B2 6차 → 7차 → 8차 → 9차 → 10차 → 11차 → B2 12차 → Rizz/Vibe → null',
              api['b2keys'] == 15937 and api['sampleKeys'] == 367 and api['base'] == B2_BASE and api['dir'] == B2_DIR
              and api['local'] == 'audio/sample/sv-airport-01.mp3'
              and api['oldb2'] == B2_BASE + B2_DIR + 'sv-airport-08.mp3'
              and api['w2sv'] == B2_BASE + B2_DIR + 'sv-airport-033.mp3'
              and api['w2pt'] == B2_BASE + B2_DIR + 'pt-p-17-ex1.mp3'
              and api['w3sv'] == B2_BASE + B2_DIR + 'sv-shopping-031.mp3'
              and api['w3pt'] == B2_BASE + B2_DIR + 'pt-b-264-ex1.mp3'
              and api['w4sv'] == B2_BASE + B2_DIR + 'sv-rent-06.mp3'
              and api['w4pt'] == B2_BASE + B2_DIR + 'pt-b-545-ex1.mp3'
              and api['w5sv'] == B2_BASE + B2_DIR + 'sv-bank-07.mp3'
              and api['w5sv2'] == B2_BASE + B2_DIR + 'sv-beach-99.mp3'
              and api['w5pt'] == B2_BASE + B2_DIR + 'pt-b-665-ex1.mp3'
              and api['w5pt2'] == B2_BASE + B2_DIR + 'pt-b-690-ex2.mp3'
              and api['w6sv'] == B2_BASE + B2_DIR + 'sv-beach-100.mp3'
              and api['w6pt'] == B2_BASE + B2_DIR + 'pt-b-691-ex1.mp3'
              and api['w6pt2'] == B2_BASE + B2_DIR + 'pt-b-1190-ex1.mp3'
              and api['rz'] == B2_BASE + B2_DIR + 'rz-cute-11.mp3'
              and api['vbo'] == B2_BASE + B2_DIR + 'vb-online-01-cas.mp3'
              and api['vb'] == B2_BASE + B2_DIR + 'vb-online-05-for.mp3'
              and api['w6ex2'] == B2_BASE + B2_DIR + 'pt-b-1190-ex2.mp3'
              and api['w7a'] == B2_BASE + B2_DIR + 'pt-b-1191-ex1.mp3'
              and api['w7b'] == B2_BASE + B2_DIR + 'pt-b-1400-ex2.mp3'
              and api['w7c'] == B2_BASE + B2_DIR + 'pt-t-101-ex1.mp3'
              and api['w7d'] == B2_BASE + B2_DIR + 'pt-t-389-ex2.mp3'
              and api['w7e'] == B2_BASE + B2_DIR + 'pt-t-390-ex1.mp3'
              and api['w8a'] == B2_BASE + B2_DIR + 'pt-t-390-ex2.mp3'
              and api['w8b'] == B2_BASE + B2_DIR + 'pt-t-391-ex1.mp3'
              and api['w8c'] == B2_BASE + B2_DIR + 'pt-t-889-ex2.mp3'
              and api['w8d'] == B2_BASE + B2_DIR + 'pt-t-890-ex1.mp3'
              and api['w9a'] == B2_BASE + B2_DIR + 'pt-t-890-ex2.mp3'
              and api['w9b'] == B2_BASE + B2_DIR + 'pt-t-891-ex1.mp3'
              and api['w9c'] == B2_BASE + B2_DIR + 'pt-t-1300-ex2.mp3'
              and api['w9d'] == B2_BASE + B2_DIR + 'pt-p-101-ex1.mp3'
              and api['w9e'] == B2_BASE + B2_DIR + 'pt-p-191-ex1.mp3'
              and api['w9held'] == B2_BASE + B2_DIR + 'pt-p-191-ex2.mp3'
              and api['w9next'] == B2_BASE + B2_DIR + 'pt-p-195-ex1.mp3'
              and api['w10a'] == B2_BASE + B2_DIR + 'pt-p-191-ex2.mp3'
              and api['w10b'] == B2_BASE + B2_DIR + 'pt-p-192-ex1.mp3'
              and api['w10c'] == B2_BASE + B2_DIR + 'pt-p-192-ex2.mp3'
              and api['w10d'] == B2_BASE + B2_DIR + 'pt-p-690-ex1.mp3'
              and api['w10e'] == B2_BASE + B2_DIR + 'pt-p-691-ex1.mp3'
              and api['w10held'] == B2_BASE + B2_DIR + 'pt-p-691-ex2.mp3'
              and api['w10next'] == B2_BASE + B2_DIR + 'pt-p-692-ex1.mp3'
              and api['w11a'] == B2_BASE + B2_DIR + 'pt-p-691-ex2.mp3'
              and api['w11b'] == B2_BASE + B2_DIR + 'pt-p-692-ex1.mp3'
              and api['w11c'] == B2_BASE + B2_DIR + 'pt-p-692-ex2.mp3'
              and api['w11d'] == B2_BASE + B2_DIR + 'pt-p-1197-ex1.mp3'
              and api['w11e'] == B2_BASE + B2_DIR + 'pt-p-1197-ex2.mp3'
              and api['w11f'] == B2_BASE + B2_DIR + 'pt-p-1198-ex1.mp3'
              and api['w11held'] == B2_BASE + B2_DIR + 'pt-p-1198-ex2.mp3'
              and api['w11next'] == B2_BASE + B2_DIR + 'pt-p-1199-ex1.mp3'
              and api['w12a'] == B2_BASE + B2_DIR + 'pt-p-1199-ex1.mp3'
              and api['w12b'] == B2_BASE + B2_DIR + 'pt-p-1199-ex2.mp3'
              and api['w12c'] == B2_BASE + B2_DIR + 'pt-p-1300-ex2.mp3'
              and api['w12d'] == B2_BASE + B2_DIR + 'pt-d-1-ex1.mp3'
              and api['w12e'] == B2_BASE + B2_DIR + 'pt-d-1-ex2.mp3'
              and api['w12f'] == B2_BASE + B2_DIR + 'pt-d-397-ex2.mp3'
              and api['w12g'] == B2_BASE + B2_DIR + 'pt-d-398-ex1.mp3'
              and api['w12held'] == B2_BASE + B2_DIR + 'pt-d-398-ex2.mp3'
              and api['w12next'] == B2_BASE + B2_DIR + 'pt-d-399-ex1.mp3'
              and api['w13a'] == B2_BASE + B2_DIR + 'pt-d-398-ex2.mp3'
              and api['w13b'] == B2_BASE + B2_DIR + 'pt-d-399-ex1.mp3'
              and api['w13c'] == B2_BASE + B2_DIR + 'pt-d-399-ex2.mp3'
              and api['w13d'] == B2_BASE + B2_DIR + 'pt-d-648-ex1.mp3'
              and api['w13e'] == B2_BASE + B2_DIR + 'pt-d-897-ex2.mp3'
              and api['w13f'] == B2_BASE + B2_DIR + 'pt-d-898-ex1.mp3'
              and api['w13held'] == B2_BASE + B2_DIR + 'pt-d-898-ex2.mp3'
              and api['w13next'] == B2_BASE + B2_DIR + 'pt-d-899-ex1.mp3'
              and api['w14a'] == B2_BASE + B2_DIR + 'pt-d-898-ex2.mp3'
              and api['w14b'] == B2_BASE + B2_DIR + 'pt-d-899-ex1.mp3'
              and api['w14c'] == B2_BASE + B2_DIR + 'pt-d-899-ex2.mp3'
              and api['w14d'] == B2_BASE + B2_DIR + 'pt-d-1000-ex1.mp3'
              and api['w14e'] == B2_BASE + B2_DIR + 'pt-d-1000-ex2.mp3'
              and api['w14f'] == B2_BASE + B2_DIR + 'pt-p-88-ex2.mp3'
              and api['w14g'] == B2_BASE + B2_DIR + 'pt-p-701-ex2.mp3'
              and api['w14h'] == B2_BASE + B2_DIR + 'pt-t-51-ex2.mp3'
              and api['w14i'] == B2_BASE + B2_DIR + 'pt-t-56-ex2.mp3'
              and api['w14j'] == B2_BASE + B2_DIR + 'pt-t-57-ex2.mp3'
              and api['w15vb'] == B2_BASE + B2_DIR + 'vb-greeting-02-lv0.mp3'
              and api['w15vb2'] == B2_BASE + B2_DIR + 'vb-greeting-02-lv1.mp3'
              and api['w15vb3'] == B2_BASE + B2_DIR + 'vb-conflict-05-lv2.mp3'
              and api['w15rz'] == B2_BASE + B2_DIR + 'rz-cute-03.mp3'
              and api['w15rz2'] == B2_BASE + B2_DIR + 'rz-classy-10.mp3'
              and api['w15tb'] == B2_BASE + B2_DIR + 'tb-14-tb.mp3'
              and api['w15tb2'] == B2_BASE + B2_DIR + 'tb-260-real.mp3'
              and api['w15tbnext'] == B2_BASE + B2_DIR + 'tb-261-real.mp3'
              and api['w15gw'] == B2_BASE + B2_DIR + 'gw-004.mp3'
              and api['w15gwx'] == B2_BASE + B2_DIR + 'gw-004-ex.mp3'
              and api['w15gwp'] == B2_BASE + B2_DIR + 'gw-064.mp3'
              and api['w15gwp2'] == B2_BASE + B2_DIR + 'gw-200-ex.mp3'
              and api['w15thanks'] == B2_BASE + B2_DIR + 'sv-hotel-30.mp3'
              and api['w16tb'] == B2_BASE + B2_DIR + 'tb-261-real.mp3'
              and api['w16tb2'] == B2_BASE + B2_DIR + 'tb-262-tb.mp3'
              and api['w16tb3'] == B2_BASE + B2_DIR + 'tb-275-real.mp3'
              and api['w16tb4'] == B2_BASE + B2_DIR + 'tb-275-tb.mp3'
              and api['w16voc'] == B2_BASE + B2_DIR + 'voc-greet-06.mp3'
              and api['w16vocx'] == B2_BASE + B2_DIR + 'voc-greet-06-ex.mp3'
              and api['w16voc2'] == B2_BASE + B2_DIR + 'voc-noun-061.mp3'
              and api['w16voc3'] == B2_BASE + B2_DIR + 'voc-noun-060-ex.mp3'
              and api['w16next'] == B2_BASE + B2_DIR + 'voc-noun-061-ex.mp3'
              and api['w17a'] == B2_BASE + B2_DIR + 'voc-noun-061-ex.mp3'
              and api['w17b'] == B2_BASE + B2_DIR + 'voc-noun-062.mp3'
              and api['w17c'] == B2_BASE + B2_DIR + 'voc-noun-062-ex.mp3'
              and api['w17d'] == B2_BASE + B2_DIR + 'voc-noun-063.mp3'
              and api['w17e'] == B2_BASE + B2_DIR + 'voc-noun-063-ex.mp3'
              and api['w17f'] == B2_BASE + B2_DIR + 'voc-noun-561.mp3'
              and api['w17g'] == B2_BASE + B2_DIR + 'voc-noun-560-ex.mp3'
              and api['w17next'] is None
              and api['none'] is None, api)

        # Guest: B2 5차 PRO Survival card locked (search → sv-bank-07 from data-survival-ext3)
        pg.evaluate("() => MalPopTL.selectTab('survival')")
        pg.wait_for_selector('#survSearch', timeout=20000)
        pg.fill('#survSearch', 'Kukuha po ako ng numero')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-bank-07"]', timeout=25000)
        locked_guest = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\\\"sv-bank-07\\\"].is-locked')")
        check(tag + ': guest — B2 5차 sv-bank-07 PRO card is locked (rendered from ext3 data)', locked_guest, '')
        # Guest: B2 6차 PRO Survival card sv-beach-100 locked
        pg.fill('#survSearch', 'Bawal po ba ang aso')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-beach-100"]', timeout=25000)
        locked_guest6 = pg.evaluate("() => !!document.querySelector('#survList .surv-card[data-id=\\\"sv-beach-100\\\"].is-locked')")
        check(tag + ': guest — B2 6차 sv-beach-100 PRO card is locked (rendered from ext3 data)', locked_guest6, '')
        pg.evaluate("() => MalPopTL.selectTab('vibe')")
        pg.wait_for_selector('#vibeList .vb-card[data-id="vb-greeting-02"]', timeout=25000)
        locked_vg = pg.evaluate("() => !!document.querySelector('#vibeList .vb-card[data-id=\\\"vb-greeting-02\\\"].is-locked')")
        check(tag + ': guest — wave15 Vibe PRO vb-greeting-02 card is locked (data-vibe.js PRO)', locked_vg, '')
        pg.evaluate("() => MalPopTL.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card[data-id="tb-14"]', timeout=25000)
        locked_tb14 = pg.evaluate("() => !!document.querySelector('#textbookList .tb-card[data-id=\\\"tb-14\\\"].is-locked')")
        check(tag + ': guest — wave15 Textbook PRO tb-14 card is locked', locked_tb14, '')
        pg.wait_for_selector('#textbookList .tb-card[data-id="tb-261"]', timeout=25000)
        locked_tb261 = pg.evaluate('() => !!document.querySelector(\'#textbookList .tb-card[data-id="tb-261"].is-locked\')')
        check(tag + ': guest — wave16 Textbook PRO tb-261 card is locked (Textbook leftover)', locked_tb261, '')
        pg.evaluate("() => MalPopTL.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-greet-06"]', timeout=25000)
        locked_vg6 = pg.evaluate('() => !!document.querySelector(\'#vocList .voc-card[data-id="voc-greet-06"].is-locked\')')
        check(tag + ': guest — wave16 Vocab PRO voc-greet-06 「salamat po」 card is locked (Vocab PRO begins)', locked_vg6, '')
        pg.fill('#vocSearch', 'katungkulan')
        pg.wait_for_timeout(500)
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-noun-561"]', timeout=25000)
        locked_vn561 = pg.evaluate('() => !!document.querySelector(\'#vocList .voc-card[data-id="voc-noun-561"].is-locked\')')
        check(tag + ': guest — wave17 Vocab PRO voc-noun-561 「katungkulan」 card is locked (Vocab PRO part 2 · last clip)', locked_vn561, '')
        pg.fill('#vocSearch', '')
        pg.wait_for_timeout(300)

        # Pro unlock
        pg.evaluate("(v) => { try { localStorage.setItem('malpop_tl_pro_v1', v); } catch (e) {} }", PRO_VAL)
        pg.reload(wait_until='networkidle')
        pg.wait_for_selector('.mode-tab', timeout=25000)
        # ── hermes v1.0 regression (2026-12-31): 9 tabs → 5 core + More 4 · #hxBar ──
        HX_STATE = """() => {
            const nav = document.querySelector('.tabs-wrap .mode-tabs');
            const btn = document.querySelector('#hxMoreBtn');
            const tabs = Array.from(document.querySelectorAll('.mode-tabs .mode-tab'));
            const shown = tabs.filter(t => getComputedStyle(t).display !== 'none');
            const act = tabs.filter(t => t.classList.contains('is-active')).map(t => t.getAttribute('data-tab'));
            const bar = document.querySelector('#hxBar');
            return {btn: !!btn, expanded: btn && btn.getAttribute('aria-expanded'),
                    collapsed: !!nav && nav.classList.contains('is-collapsed'), open: !!nav && nav.classList.contains('is-open'),
                    tabs: tabs.length, extra: tabs.filter(t => t.classList.contains('hx-x')).length,
                    shown: shown.map(t => t.getAttribute('data-tab')), active: act,
                    bar: !!bar, barH: bar ? Math.round(bar.getBoundingClientRect().height) : 0,
                    over: document.documentElement.scrollWidth > window.innerWidth + 1};
        }"""
        hx0 = pg.evaluate(HX_STATE)
        check('hermes: collapsed on load — 9 tabs → 5 core visible (pron · vocab · patterns · survival · textbook) · 4 .hx-x hidden · #hxMoreBtn aria-expanded=false · #hxBar present',
              hx0['btn'] and hx0['expanded'] == 'false' and hx0['collapsed'] and not hx0['open']
              and hx0['tabs'] == 9 and hx0['extra'] == 4
              and hx0['shown'] == ['pron', 'vocab', 'patterns', 'survival', 'textbook']
              and hx0['bar'] and hx0['barH'] > 0 and not hx0['over'], hx0)
        pg.click('#hxMoreBtn')
        pg.wait_for_timeout(450)
        hx1 = pg.evaluate(HX_STATE)
        check('hermes: More → aria-expanded=true · .is-open · all 9 tabs visible · no horizontal overflow',
              hx1['expanded'] == 'true' and hx1['open'] and len(hx1['shown']) == 9 and not hx1['over'],
              {k: hx1[k] for k in ('expanded', 'open', 'tabs', 'shown', 'over')})
        pg.click('#tab-vibe')
        pg.wait_for_timeout(600)
        hx2 = pg.evaluate(HX_STATE)
        vibe_cards = pg.evaluate("() => document.querySelectorAll('#vibeList .card').length")
        check('hermes: real click on the previously hidden Vibe tab → tab active · #vibeList renders cards',
              hx2['active'] == ['vibe'] and vibe_cards > 0, {'active': hx2['active'], 'cards': vibe_cards})
        pg.click('#hxMoreBtn')
        pg.wait_for_timeout(450)
        hx3 = pg.evaluate(HX_STATE)
        check('hermes: collapse with an extra tab active → falls back to a core tab (hermes safe switch) · 5 visible · no overflow',
              hx3['collapsed'] and hx3['expanded'] == 'false' and len(hx3['shown']) == 5
              and len(hx3['active']) == 1 and hx3['active'][0] in ('pron', 'vocab', 'patterns', 'survival', 'textbook')
              and not hx3['over'], {k: hx3[k] for k in ('collapsed', 'expanded', 'shown', 'active', 'over')})
        pg.evaluate("() => MalPopTL.selectTab('survival')")
        pg.wait_for_selector('#survSearch', timeout=20000)
        pg.fill('#survSearch', 'Kukuha po ako ng numero')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-bank-07"]', timeout=25000)
        stb07 = pg.evaluate("""() => { const c = document.querySelector('#survList .surv-card[data-id="sv-bank-07"]');
          return {locked: c.classList.contains('is-locked'), text: (c.querySelector('.jp-big') || {}).textContent || '', pro: MalPopTL.isPro()}; }""")
        check(tag + ': Pro unlock — sv-bank-07 「Kukuha po ako ng numero.」 card unlocked', stb07['pro'] and not stb07['locked'] and stb07['text'].strip() == 'Kukuha po ako ng numero.', stb07)
        pg.fill('#survSearch', 'magdala ng aso sa beach')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-beach-99"]', timeout=25000)
        stb99 = pg.evaluate("""() => { const c = document.querySelector('#survList .surv-card[data-id="sv-beach-99"]');
          return {locked: c.classList.contains('is-locked'), text: (c.querySelector('.jp-big') || {}).textContent || ''}; }""")
        check(tag + ': Pro unlock — sv-beach-99 「Puwede po ba bang magdala ng aso sa beach?」 card unlocked (ext3 beach end)', (not stb99['locked']) and stb99['text'].strip() == 'Puwede po ba bang magdala ng aso sa beach?', stb99)
        pg.fill('#survSearch', 'tuwing Linggo')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-bank-06"]', timeout=25000)
        stb06 = pg.evaluate("""() => { const c = document.querySelector('#survList .surv-card[data-id="sv-bank-06"]');
          return {locked: c.classList.contains('is-locked'), text: (c.querySelector('.jp-big') || {}).textContent || ''}; }""")
        check(tag + ': Pro unlock — 4호기 sv-bank-06 「May pasok po ba kayo tuwing Linggo?」 still rendered unlocked', (not stb06['locked']) and stb06['text'].strip() == 'May pasok po ba kayo tuwing Linggo?', stb06)
        pg.fill('#survSearch', 'Bawal po ba ang aso')
        pg.wait_for_selector('#survList .surv-card[data-id="sv-beach-100"]', timeout=25000)
        stb100 = pg.evaluate("""() => { const c = document.querySelector('#survList .surv-card[data-id="sv-beach-100"]');
          return {locked: c.classList.contains('is-locked'), text: (c.querySelector('.jp-big') || {}).textContent || ''}; }""")
        check(tag + ': Pro unlock — B2 6차 sv-beach-100 「Bawal po ba ang aso sa beach?」 card unlocked', (not stb100['locked']) and stb100['text'].strip() == 'Bawal po ba ang aso sa beach?', stb100)

        if play:
            # sv-beach-100 Listen → B2 · Slow 0.8x (B2 6차 Survival clip)
            pg.fill('#survSearch', 'Bawal po ba ang aso')
            pg.wait_for_selector('#survList .surv-card[data-id="sv-beach-100"]', timeout=25000)
            pg.wait_for_timeout(200)
            pg.click('#survList .surv-card[data-id="sv-beach-100"] .actions .act-primary')
            stp100 = wait_mp3(pg, '/audio/b2/sv-beach-100.mp3')
            check(tag + ': Survival sv-beach-100 Listen → B2 sv-beach-100.mp3 playing (1.0x · B2 6차 Survival clip)',
                  stp100['src'] == B2_BASE + B2_DIR + 'sv-beach-100.mp3' and stp100['paused'] is False and stp100['err'] == 0 and abs(stp100['rate'] - 1) < 0.01, stp100)
            pg.wait_for_timeout(250)
            pg.click('#survList .surv-card[data-id="sv-beach-100"] .actions .act-soft')
            stp100s = wait_mp3(pg, '/audio/b2/sv-beach-100.mp3')
            check(tag + ': sv-beach-100 Slow → same B2 MP3 at 0.8x playbackRate',
                  stp100s['src'].endswith('/audio/b2/sv-beach-100.mp3') and abs(stp100s['rate'] - 0.8) < 0.01 and stp100s['paused'] is False, stp100s)
            # sv-bank-07 Listen → B2 (5차 regression)
            pg.fill('#survSearch', 'Kukuha po ako ng numero')
            pg.wait_for_selector('#survList .surv-card[data-id="sv-bank-07"]', timeout=25000)
            pg.wait_for_timeout(200)
            pg.click('#survList .surv-card[data-id="sv-bank-07"] .actions .act-primary')
            stp07 = wait_mp3(pg, '/audio/b2/sv-bank-07.mp3')
            check(tag + ': 5차 sv-bank-07 Listen → B2 sv-bank-07.mp3 still playing (1.0x · regression)',
                  stp07['src'] == B2_BASE + B2_DIR + 'sv-bank-07.mp3' and stp07['paused'] is False and stp07['err'] == 0 and abs(stp07['rate'] - 1) < 0.01, stp07)
            # sv-beach-99 → B2 (B2 5차 last Survival clip)
            pg.fill('#survSearch', 'magdala ng aso sa beach')
            pg.wait_for_selector('#survList .surv-card[data-id="sv-beach-99"]', timeout=25000)
            pg.wait_for_timeout(200)
            pg.click('#survList .surv-card[data-id="sv-beach-99"] .actions .act-primary')
            stb99p = wait_mp3(pg, '/audio/b2/sv-beach-99.mp3')
            check(tag + ': Survival sv-beach-99 Listen → B2 sv-beach-99.mp3 playing (B2 5차 last Survival clip)',
                  stb99p['src'] == B2_BASE + B2_DIR + 'sv-beach-99.mp3' and stb99p['paused'] is False and stb99p['err'] == 0, stb99p)
            # sv-bank-06 → B2 (4호기 regression)
            pg.fill('#survSearch', 'tuwing Linggo')
            pg.wait_for_selector('#survList .surv-card[data-id="sv-bank-06"]', timeout=25000)
            pg.wait_for_timeout(200)
            pg.click('#survList .surv-card[data-id="sv-bank-06"] .actions .act-primary')
            stb = wait_mp3(pg, '/audio/b2/sv-bank-06.mp3')
            check(tag + ': 4호기 sv-bank-06 Listen → B2 sv-bank-06.mp3 still playing',
                  stb['src'] == B2_BASE + B2_DIR + 'sv-bank-06.mp3' and stb['paused'] is False and stb['err'] == 0, stb)
            # 3호기 B2 clip still works (regression)
            pg.fill('#survSearch', 'lahat')
            pg.wait_for_selector('#survList .surv-card[data-id="sv-post-100"]', timeout=25000)
            pg.wait_for_timeout(200)
            pg.click('#survList .surv-card[data-id="sv-post-100"] .actions .act-primary')
            st110 = wait_mp3(pg, '/audio/b2/sv-post-100.mp3')
            check(tag + ': 3호기 sv-post-100 「Tapos na po ba ang lahat?」 still → B2 playing',
                  st110['src'] == B2_BASE + B2_DIR + 'sv-post-100.mp3' and st110['paused'] is False and st110['err'] == 0, st110)
            # 1호기 B2 clip still works
            pg.fill('#survSearch', 'bigat ng bagahe')
            pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-08"]', timeout=25000)
            pg.wait_for_timeout(200)
            pg.click('#survList .surv-card[data-id="sv-airport-08"] .actions .act-primary')
            st08 = wait_mp3(pg, '/audio/b2/sv-airport-08.mp3')
            check(tag + ': 1호기 sv-airport-08 「Sobra po ba ang bigat ng bagahe ko?」 still → B2 playing',
                  st08['src'] == B2_BASE + B2_DIR + 'sv-airport-08.mp3' and st08['paused'] is False and st08['err'] == 0, st08)
            # 2호기 B2 clip still works (regression)
            pg.fill('#survSearch', 'immigration counter')
            pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-033"]', timeout=25000)
            pg.wait_for_timeout(200)
            pg.click('#survList .surv-card[data-id="sv-airport-033"] .actions .act-primary')
            stw2 = wait_mp3(pg, '/audio/b2/sv-airport-033.mp3')
            check(tag + ': 2호기 sv-airport-033 「Nasaan po ang immigration counter?」 still → B2 playing',
                  stw2['src'] == B2_BASE + B2_DIR + 'sv-airport-033.mp3' and stw2['paused'] is False and stw2['err'] == 0, stw2)
            # local-first
            pg.fill('#survSearch', 'check-in counter')
            pg.wait_for_selector('#survList .surv-card[data-id="sv-airport-01"]', timeout=25000)
            pg.wait_for_timeout(200)
            pg.click('#survList .surv-card[data-id="sv-airport-01"] .actions .act-primary')
            st01 = wait_mp3(pg, '/audio/sample/sv-airport-01.mp3')
            check(tag + ': local-first — sv-airport-01 still plays repo-local audio/sample/sv-airport-01.mp3',
                  st01['src'].endswith('/audio/sample/sv-airport-01.mp3') and 'f004.backblazeb2.com' not in st01['src'] and st01['paused'] is False, st01)

        # ── C2. Patterns (B2 6차) ──────────────────────────────────
        pg.evaluate("() => MalPopTL.selectTab('patterns')")
        pg.wait_for_selector('#patSearch', timeout=20000)
        pg.fill('#patSearch', 'Gusto mo ng adobo bukas ng umaga.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-691"]', timeout=25000)
        pt691 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-b-691"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 6차 pt-b-691 「Gusto mo ng adobo bukas ng umaga.」 card rendered & unlocked', (not pt691['locked']) and len(pt691['exs']) == 2, pt691)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-b-691"] .pat-ex:nth-child(1) .act-primary')
            stp1 = wait_mp3(pg, '/audio/b2/pt-b-691-ex1.mp3')
            check(tag + ': Patterns pt-b-691 ex1 Listen → B2 pt-b-691-ex1.mp3 playing',
                  stp1['src'] == B2_BASE + B2_DIR + 'pt-b-691-ex1.mp3' and stp1['paused'] is False and stp1['err'] == 0, stp1)
        pg.fill('#patSearch', 'Kailangan nilang magbasa ngayon.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-1190"]', timeout=25000)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-b-1190"] .pat-ex:nth-child(1) .act-primary')
            stp2 = wait_mp3(pg, '/audio/b2/pt-b-1190-ex1.mp3')
            check(tag + ': Patterns pt-b-1190 ex1 Listen → B2 pt-b-1190-ex1.mp3 playing (B2 6차 last clip)',
                  stp2['src'] == B2_BASE + B2_DIR + 'pt-b-1190-ex1.mp3' and stp2['paused'] is False and stp2['err'] == 0, stp2)
        else:
            check(tag + ': Patterns PRO pt-b-1190 「Kailangan nilang magbasa ngayon.」 card rendered', pg.evaluate("() => !!document.querySelector('#patList .pat-card[data-id=\\\"pt-b-1190\\\"]')"), '')
        pg.fill('#patSearch', 'Kailangan nilang tumawag bukas ng umaga.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-1189"]', timeout=25000)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-b-1189"] .pat-ex:nth-child(2) .act-primary')
            stp3 = wait_mp3(pg, '/audio/b2/pt-b-1189-ex2.mp3')
            check(tag + ': Patterns pt-b-1189 ex2 Listen → B2 pt-b-1189-ex2.mp3 playing (last complete pair)',
                  stp3['src'] == B2_BASE + B2_DIR + 'pt-b-1189-ex2.mp3' and stp3['paused'] is False and stp3['err'] == 0, stp3)

        # ── C3. Patterns (B2 7차 · 9호기) ──────────────────────────
        pg.fill('#patSearch', 'Kailangan nilang magsulat mamaya.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-1191"]', timeout=25000)
        pt1191 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-b-1191"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 7차 pt-b-1191 「Kailangan nilang magsulat mamaya.」 card rendered & unlocked', (not pt1191['locked']) and len(pt1191['exs']) == 2, pt1191)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-b-1191"] .pat-ex:nth-child(1) .act-primary')
            st71 = wait_mp3(pg, '/audio/b2/pt-b-1191-ex1.mp3')
            check(tag + ': Patterns pt-b-1191 ex1 Listen → B2 pt-b-1191-ex1.mp3 playing (B2 7차 first full pair)',
                  st71['src'] == B2_BASE + B2_DIR + 'pt-b-1191-ex1.mp3' and st71['paused'] is False and st71['err'] == 0, st71)
        pg.fill('#patSearch', 'Kailangan nilang magbasa bukas.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-1190"]', timeout=25000)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-b-1190"] .pat-ex:nth-child(2) .act-primary')
            st70 = wait_mp3(pg, '/audio/b2/pt-b-1190-ex2.mp3')
            check(tag + ': Patterns pt-b-1190 ex2 Listen → B2 pt-b-1190-ex2.mp3 playing (B2 7차 cursor clip · completes the split pair)',
                  st70['src'] == B2_BASE + B2_DIR + 'pt-b-1190-ex2.mp3' and st70['paused'] is False and st70['err'] == 0, st70)
        pg.fill('#patSearch', 'Pupunta ako sa bahay bukas.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-101"]', timeout=25000)
        pt_t101 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-t-101"]');
          return {locked: c.classList.contains('is-locked'), exs: c.querySelectorAll('.pat-ex').length, cat: (c.querySelector('.pat-level, .pat-cat, .chip') || {}).textContent || ''}; }""")
        check(tag + ': Patterns PRO B2 7차 pt-t-101 「Pupunta ako sa bahay bukas.」 travel card rendered & unlocked', (not pt_t101['locked']) and pt_t101['exs'] == 2, pt_t101)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-t-101"] .pat-ex:nth-child(1) .act-primary')
            stt101 = wait_mp3(pg, '/audio/b2/pt-t-101-ex1.mp3')
            check(tag + ': Patterns pt-t-101 ex1 Listen → B2 pt-t-101-ex1.mp3 playing (first travel pattern of 7차)',
                  stt101['src'] == B2_BASE + B2_DIR + 'pt-t-101-ex1.mp3' and stt101['paused'] is False and stt101['err'] == 0, stt101)
        pg.fill('#patSearch', 'Puwede ba silang tumulong bukas.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-b-1400"]', timeout=25000)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-b-1400"] .pat-ex:nth-child(2) .act-primary')
            st1400 = wait_mp3(pg, '/audio/b2/pt-b-1400-ex2.mp3')
            check(tag + ': Patterns pt-b-1400 ex2 Listen → B2 pt-b-1400-ex2.mp3 playing (last beginner pattern of 7차)',
                  st1400['src'] == B2_BASE + B2_DIR + 'pt-b-1400-ex2.mp3' and st1400['paused'] is False and st1400['err'] == 0, st1400)
        pg.fill('#patSearch', 'Kumanta ako sa paliparan kahapon.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-389"]', timeout=25000)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-t-389"] .pat-ex:nth-child(2) .act-primary')
            st389 = wait_mp3(pg, '/audio/b2/pt-t-389-ex2.mp3')
            check(tag + ': Patterns pt-t-389 ex2 Listen → B2 pt-t-389-ex2.mp3 playing (last complete pair of 7차)',
                  st389['src'] == B2_BASE + B2_DIR + 'pt-t-389-ex2.mp3' and st389['paused'] is False and st389['err'] == 0, st389)
        pg.fill('#patSearch', 'Kumanta ako sa istasyon kanina.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-390"]', timeout=25000)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-t-390"] .pat-ex:nth-child(1) .act-primary')
            st390 = wait_mp3(pg, '/audio/b2/pt-t-390-ex1.mp3')
            check(tag + ': Patterns pt-t-390 ex1 Listen → B2 pt-t-390-ex1.mp3 playing (B2 7차 last clip)',
                  st390['src'] == B2_BASE + B2_DIR + 'pt-t-390-ex1.mp3' and st390['paused'] is False and st390['err'] == 0, st390)

        # ── C4. Patterns (B2 8차 · 10호기) ──────────────────────────
        pg.fill('#patSearch', 'Kumanta ako sa ospital kanina.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-390"]', timeout=25000)
        pt390 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-t-390"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 8차 pt-t-390 「Kumanta ako sa ospital kanina.」 card rendered & unlocked (completes the split pair)', (not pt390['locked']) and len(pt390['exs']) == 2, pt390)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-t-390"] .pat-ex:nth-child(2) .act-primary')
            st80 = wait_mp3(pg, '/audio/b2/pt-t-390-ex2.mp3')
            check(tag + ': Patterns pt-t-390 ex2 Listen → B2 pt-t-390-ex2.mp3 playing (B2 8차 cursor clip)',
                  st80['src'] == B2_BASE + B2_DIR + 'pt-t-390-ex2.mp3' and st80['paused'] is False and st80['err'] == 0, st80)
        pg.fill('#patSearch', 'Kumanta ako sa simbahan kagabi.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-391"]', timeout=25000)
        pt391 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-t-391"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 8차 pt-t-391 「Kumanta ako sa simbahan kagabi.」 travel card rendered & unlocked', (not pt391['locked']) and len(pt391['exs']) == 2, pt391)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-t-391"] .pat-ex:nth-child(1) .act-primary')
            st81 = wait_mp3(pg, '/audio/b2/pt-t-391-ex1.mp3')
            check(tag + ': Patterns pt-t-391 ex1 Listen → B2 pt-t-391-ex1.mp3 playing (B2 8차 first full pair)',
                  st81['src'] == B2_BASE + B2_DIR + 'pt-t-391-ex1.mp3' and st81['paused'] is False and st81['err'] == 0, st81)
        pg.fill('#patSearch', 'Puwede ba silang maglaba sa paliparan.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-889"]', timeout=25000)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-t-889"] .pat-ex:nth-child(2) .act-primary')
            st889 = wait_mp3(pg, '/audio/b2/pt-t-889-ex2.mp3')
            check(tag + ': Patterns pt-t-889 ex2 Listen → B2 pt-t-889-ex2.mp3 playing (B2 8차 last complete pair)',
                  st889['src'] == B2_BASE + B2_DIR + 'pt-t-889-ex2.mp3' and st889['paused'] is False and st889['err'] == 0, st889)
        pg.fill('#patSearch', 'Puwede ba silang bumili sa istasyon.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-890"]', timeout=25000)
        pt890 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-t-890"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 8차 pt-t-890 「Puwede ba silang bumili sa istasyon.」 card rendered & unlocked', (not pt890['locked']) and len(pt890['exs']) == 2, pt890)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-t-890"] .pat-ex:nth-child(1) .act-primary')
            st890 = wait_mp3(pg, '/audio/b2/pt-t-890-ex1.mp3')
            check(tag + ': Patterns pt-t-890 ex1 Listen → B2 pt-t-890-ex1.mp3 playing (B2 8차 last clip)',
                  st890['src'] == B2_BASE + B2_DIR + 'pt-t-890-ex1.mp3' and st890['paused'] is False and st890['err'] == 0, st890)

        # ── C5. Patterns (B2 9차 · 11호기) ──────────────────────────
        pg.fill('#patSearch', 'Puwede ba silang bumili sa ospital.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-890"]', timeout=25000)
        pt890b = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-t-890"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 9차 pt-t-890 「Puwede ba silang bumili sa ospital.」 card rendered & unlocked (completes the split pair)', (not pt890b['locked']) and len(pt890b['exs']) == 2, pt890b)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-t-890"] .pat-ex:nth-child(2) .act-primary')
            st90 = wait_mp3(pg, '/audio/b2/pt-t-890-ex2.mp3')
            check(tag + ': Patterns pt-t-890 ex2 Listen → B2 pt-t-890-ex2.mp3 playing (B2 9차 cursor clip)',
                  st90['src'] == B2_BASE + B2_DIR + 'pt-t-890-ex2.mp3' and st90['paused'] is False and st90['err'] == 0, st90)
        pg.fill('#patSearch', 'Puwede ba silang magbayad sa simbahan.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-891"]', timeout=25000)
        pt891 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-t-891"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 9차 pt-t-891 「Puwede ba silang magbayad sa simbahan.」 travel card rendered & unlocked', (not pt891['locked']) and len(pt891['exs']) == 2, pt891)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-t-891"] .pat-ex:nth-child(1) .act-primary')
            st91 = wait_mp3(pg, '/audio/b2/pt-t-891-ex1.mp3')
            check(tag + ': Patterns pt-t-891 ex1 Listen → B2 pt-t-891-ex1.mp3 playing (B2 9차 first full pair)',
                  st91['src'] == B2_BASE + B2_DIR + 'pt-t-891-ex1.mp3' and st91['paused'] is False and st91['err'] == 0, st91)
        pg.fill('#patSearch', 'Huwag kang magbasa sa ospital.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-1300"]', timeout=25000)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-t-1300"] .pat-ex:nth-child(2) .act-primary')
            st1300 = wait_mp3(pg, '/audio/b2/pt-t-1300-ex2.mp3')
            check(tag + ': Patterns pt-t-1300 ex2 Listen → B2 pt-t-1300-ex2.mp3 playing (B2 9차 last travel pair)',
                  st1300['src'] == B2_BASE + B2_DIR + 'pt-t-1300-ex2.mp3' and st1300['paused'] is False and st1300['err'] == 0, st1300)
        pg.fill('#patSearch', 'Magandang tanghali po, Ginoong Santos.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-p-101"]', timeout=25000)
        ptp101 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-p-101"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 9차 pt-p-101 「Magandang tanghali po, Ginoong Santos.」 polite card rendered & unlocked', (not ptp101['locked']) and len(ptp101['exs']) == 2, ptp101)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-p-101"] .pat-ex:nth-child(1) .act-primary')
            stp101 = wait_mp3(pg, '/audio/b2/pt-p-101-ex1.mp3')
            check(tag + ': Patterns pt-p-101 ex1 Listen → B2 pt-p-101-ex1.mp3 playing (B2 9차 first polite pair)',
                  stp101['src'] == B2_BASE + B2_DIR + 'pt-p-101-ex1.mp3' and stp101['paused'] is False and stp101['err'] == 0, stp101)
        pg.fill('#patSearch', 'Puwede po ba siyang magbasa?')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-p-191"]', timeout=25000)
        ptp191 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-p-191"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 9차 pt-p-191 「Puwede po ba siyang magbasa?」 polite card rendered & unlocked', (not ptp191['locked']) and len(ptp191['exs']) == 2, ptp191)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-p-191"] .pat-ex:nth-child(1) .act-primary')
            stp191 = wait_mp3(pg, '/audio/b2/pt-p-191-ex1.mp3')
            check(tag + ': Patterns pt-p-191 ex1 Listen → B2 pt-p-191-ex1.mp3 playing (B2 9차 last clip)',
                  stp191['src'] == B2_BASE + B2_DIR + 'pt-p-191-ex1.mp3' and stp191['paused'] is False and stp191['err'] == 0, stp191)


        # ── C6. Patterns (B2 10차 · 12호기) ──────────────────────────
        pg.fill('#patSearch', 'Puwede po ba siyang magbasa?')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-p-191"]', timeout=25000)
        ptp191b = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-p-191"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 10차 pt-p-191 「Puwede po ba siyang magbasa?」 card rendered & unlocked (completes the split pair)', (not ptp191b['locked']) and len(ptp191b['exs']) == 2, ptp191b)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-p-191"] .pat-ex:nth-child(2) .act-primary')
            stp191b = wait_mp3(pg, '/audio/b2/pt-p-191-ex2.mp3')
            check(tag + ': Patterns pt-p-191 ex2 Listen → B2 pt-p-191-ex2.mp3 playing (B2 10차 cursor clip)',
                  stp191b['src'] == B2_BASE + B2_DIR + 'pt-p-191-ex2.mp3' and stp191b['paused'] is False and stp191b['err'] == 0, stp191b)
        pg.fill('#patSearch', 'Puwede po ba siyang magsulat?')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-p-192"]', timeout=25000)
        ptp192 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-p-192"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 10차 pt-p-192 「Puwede po ba siyang magsulat?」 polite card rendered & unlocked', (not ptp192['locked']) and len(ptp192['exs']) == 2, ptp192)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-p-192"] .pat-ex:nth-child(1) .act-primary')
            stp192 = wait_mp3(pg, '/audio/b2/pt-p-192-ex1.mp3')
            check(tag + ': Patterns pt-p-192 ex1 Listen → B2 pt-p-192-ex1.mp3 playing (B2 10차 first full pair)',
                  stp192['src'] == B2_BASE + B2_DIR + 'pt-p-192-ex1.mp3' and stp192['paused'] is False and stp192['err'] == 0, stp192)
        pg.fill('#patSearch', 'Nasaan po ang address?')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-p-690"]', timeout=25000)
        ptp690 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-p-690"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 10차 pt-p-690 「Nasaan po ang address?」 polite card rendered & unlocked', (not ptp690['locked']) and len(ptp690['exs']) == 2, ptp690)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-p-690"] .pat-ex:nth-child(2) .act-primary')
            stp690 = wait_mp3(pg, '/audio/b2/pt-p-690-ex2.mp3')
            check(tag + ': Patterns pt-p-690 ex2 Listen → B2 pt-p-690-ex2.mp3 playing (B2 10차 last complete pair)',
                  stp690['src'] == B2_BASE + B2_DIR + 'pt-p-690-ex2.mp3' and stp690['paused'] is False and stp690['err'] == 0, stp690)
        pg.fill('#patSearch', 'Nasaan po ang pangalan?')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-p-691"]', timeout=25000)
        ptp691 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-p-691"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 10차 pt-p-691 「Nasaan po ang pangalan?」 polite card rendered & unlocked (split pair · ex2 held)', (not ptp691['locked']) and len(ptp691['exs']) == 2, ptp691)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-p-691"] .pat-ex:nth-child(1) .act-primary')
            stp691 = wait_mp3(pg, '/audio/b2/pt-p-691-ex1.mp3')
            check(tag + ': Patterns pt-p-691 ex1 Listen → B2 pt-p-691-ex1.mp3 playing (B2 10차 last clip)',
                  stp691['src'] == B2_BASE + B2_DIR + 'pt-p-691-ex1.mp3' and stp691['paused'] is False and stp691['err'] == 0, stp691)


        # ── C7. Patterns (B2 11차 · 13호기) ──────────────────────────
        pg.fill('#patSearch', 'Nasaan po ang pangalan?')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-p-691"]', timeout=25000)
        ptp691b = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-p-691"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 11차 pt-p-691 「Nasaan po ang pangalan?」 card rendered & unlocked (ex2 cursor completes the split pair)', (not ptp691b['locked']) and len(ptp691b['exs']) == 2, ptp691b)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-p-691"] .pat-ex:nth-child(2) .act-primary')
            stp691b = wait_mp3(pg, '/audio/b2/pt-p-691-ex2.mp3')
            check(tag + ': Patterns pt-p-691 ex2 Listen → B2 pt-p-691-ex2.mp3 playing (B2 11차 cursor clip)',
                  stp691b['src'] == B2_BASE + B2_DIR + 'pt-p-691-ex2.mp3' and stp691b['paused'] is False and stp691b['err'] == 0, stp691b)
        pg.fill('#patSearch', 'Nasaan po ang account?')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-p-692"]', timeout=25000)
        ptp692 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-p-692"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 11차 pt-p-692 「Nasaan po ang account?」 polite card rendered & unlocked', (not ptp692['locked']) and len(ptp692['exs']) == 2, ptp692)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-p-692"] .pat-ex:nth-child(1) .act-primary')
            stp692 = wait_mp3(pg, '/audio/b2/pt-p-692-ex1.mp3')
            check(tag + ': Patterns pt-p-692 ex1 Listen → B2 pt-p-692-ex1.mp3 playing (B2 11차 first full pair)',
                  stp692['src'] == B2_BASE + B2_DIR + 'pt-p-692-ex1.mp3' and stp692['paused'] is False and stp692['err'] == 0, stp692)
        pg.fill('#patSearch', 'Gaano katagal po ang password?')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-p-1197"]', timeout=25000)
        ptp1197 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-p-1197"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 11차 pt-p-1197 「Gaano katagal po ang password?」 polite card rendered & unlocked', (not ptp1197['locked']) and len(ptp1197['exs']) == 2, ptp1197)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-p-1197"] .pat-ex:nth-child(2) .act-primary')
            stp1197 = wait_mp3(pg, '/audio/b2/pt-p-1197-ex2.mp3')
            check(tag + ': Patterns pt-p-1197 ex2 Listen → B2 pt-p-1197-ex2.mp3 playing (B2 11차 last complete pair)',
                  stp1197['src'] == B2_BASE + B2_DIR + 'pt-p-1197-ex2.mp3' and stp1197['paused'] is False and stp1197['err'] == 0, stp1197)
        pg.fill('#patSearch', 'Gaano katagal po ang tiket?')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-p-1198"]', timeout=25000)
        ptp1198 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-p-1198"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 11차 pt-p-1198 「Gaano katagal po ang tiket?」 polite card rendered & unlocked (split pair · ex2 completed in 12차)', (not ptp1198['locked']) and len(ptp1198['exs']) == 2, ptp1198)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-p-1198"] .pat-ex:nth-child(1) .act-primary')
            stp1198 = wait_mp3(pg, '/audio/b2/pt-p-1198-ex1.mp3')
            check(tag + ': Patterns pt-p-1198 ex1 Listen → B2 pt-p-1198-ex1.mp3 playing (B2 11차 last clip)',
                  stp1198['src'] == B2_BASE + B2_DIR + 'pt-p-1198-ex1.mp3' and stp1198['paused'] is False and stp1198['err'] == 0, stp1198)


        # ── C8. Patterns (B2 14차 피날레 · 16호기 — daily 205 + polite 9 + travel 3) ──
        pg.fill('#patSearch', 'May baterya ba sa garahe?')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-d-899"]', timeout=25000)
        ptd899 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-d-899"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60)), lv: (c.querySelector('.pat-lv') || {}).textContent || ''}; }""")
        check(tag + ': Patterns PRO B2 14차 daily pt-d-899 「May baterya ba sa garahe?」 card rendered & unlocked (first full daily pair of finale · Daily)', (not ptd899['locked']) and len(ptd899['exs']) == 2 and 'Daily' in ptd899['lv'], ptd899)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-d-899"] .pat-ex:nth-child(1) .act-primary')
            stp899 = wait_mp3(pg, '/audio/b2/pt-d-899-ex1.mp3')
            check(tag + ': Patterns pt-d-899 ex1 Listen → B2 pt-d-899-ex1.mp3 playing (B2 14차 first full daily pair · retaken prosody)',
                  stp899['src'] == B2_BASE + B2_DIR + 'pt-d-899-ex1.mp3' and stp899['paused'] is False and stp899['err'] == 0, stp899)
        pg.fill('#patSearch', 'Kailan niya lulutuin ang hapunan?')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-d-1000"]', timeout=25000)
        ptd1000 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-d-1000"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60)), lv: (c.querySelector('.pat-lv') || {}).textContent || ''}; }""")
        check(tag + ': Patterns PRO B2 14차 daily pt-d-1000 「Kailan niya lulutuin ang hapunan?」 card rendered & unlocked (very last Daily life pattern)', (not ptd1000['locked']) and len(ptd1000['exs']) == 2 and 'Daily' in ptd1000['lv'], ptd1000)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-d-1000"] .pat-ex:nth-child(2) .act-primary')
            stp1000 = wait_mp3(pg, '/audio/b2/pt-d-1000-ex2.mp3')
            check(tag + ': Patterns pt-d-1000 ex2 Listen → B2 pt-d-1000-ex2.mp3 playing (B2 14차 very last clip)',
                  stp1000['src'] == B2_BASE + B2_DIR + 'pt-d-1000-ex2.mp3' and stp1000['paused'] is False and stp1000['err'] == 0, stp1000)
        pg.fill('#patSearch', 'GCash')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-p-88"]', timeout=25000)
        ptp88 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-p-88"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60)), lv: (c.querySelector('.pat-lv') || {}).textContent || ''}; }""")
        check(tag + ': Patterns PRO B2 14차 polite pt-p-88 「…magbayad gamit ang GCash?」 card rendered & unlocked (polite leftover · ex1 text plays sv-hotel-23 local/B2, ex2 maps pt-p-88-ex2)', (not ptp88['locked']) and len(ptp88['exs']) == 2 and 'Polite' in ptp88['lv'], ptp88)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-p-88"] .pat-ex:nth-child(2) .act-primary')
            stp88 = wait_mp3(pg, '/audio/b2/pt-p-88-ex2.mp3')
            check(tag + ': Patterns pt-p-88 ex2 Listen → B2 pt-p-88-ex2.mp3 playing (B2 14차 polite leftover clip)',
                  stp88['src'] == B2_BASE + B2_DIR + 'pt-p-88-ex2.mp3' and stp88['paused'] is False and stp88['err'] == 0, stp88)
        pg.fill('#patSearch', 'late check out')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-t-51"]', timeout=25000)
        ptt51 = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-t-51"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60)), lv: (c.querySelector('.pat-lv') || {}).textContent || ''}; }""")
        check(tag + ': Patterns PRO B2 14차 travel pt-t-51 「Pwede po bang magpa-late check out?」 card rendered & unlocked (travel leftover)', (not ptt51['locked']) and len(ptt51['exs']) == 2 and 'Travel' in ptt51['lv'], ptt51)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-t-51"] .pat-ex:nth-child(2) .act-primary')
            stt51 = wait_mp3(pg, '/audio/b2/pt-t-51-ex2.mp3')
            check(tag + ': Patterns pt-t-51 ex2 Listen → B2 pt-t-51-ex2.mp3 playing (B2 14차 travel leftover clip)',
                  stt51['src'] == B2_BASE + B2_DIR + 'pt-t-51-ex2.mp3' and stt51['paused'] is False and stt51['err'] == 0, stt51)
        pg.fill('#patSearch', 'Pagkatapos magtrabaho, ako ay nag-iisip.')
        pg.wait_for_selector('#patList .pat-card[data-id="pt-d-898"]', timeout=25000)
        ptd898b = pg.evaluate("""() => { const c = document.querySelector('#patList .pat-card[data-id="pt-d-898"]');
          return {locked: c.classList.contains('is-locked'), exs: Array.from(c.querySelectorAll('.pat-ex')).map(e => e.textContent.trim().slice(0, 60))}; }""")
        check(tag + ': Patterns PRO B2 14차 daily pt-d-898 「Pagkatapos magtrabaho, ako ay nag-iisip.」 card rendered & unlocked (split pair now complete · ex2 is the cursor clip of 14차)', (not ptd898b['locked']) and len(ptd898b['exs']) == 2, ptd898b)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#patList .pat-card[data-id="pt-d-898"] .pat-ex:nth-child(2) .act-primary')
            stp898b = wait_mp3(pg, '/audio/b2/pt-d-898-ex2.mp3')
            check(tag + ': Patterns pt-d-898 ex2 Listen → B2 pt-d-898-ex2.mp3 playing (B2 14차 cursor clip · completes 13차 split pair)',
                  stp898b['src'] == B2_BASE + B2_DIR + 'pt-d-898-ex2.mp3' and stp898b['paused'] is False and stp898b['err'] == 0, stp898b)
        # ── C9. wave 15 (17호기) — Vibe PRO · Textbook · Glue Words (new pools) ──
        pg.evaluate("() => MalPopTL.selectTab('vibe')")
        pg.wait_for_selector('#vibeList .vb-card[data-id="vb-greeting-02"]', timeout=25000)
        vgreet = pg.evaluate("""() => { const c = document.querySelector('#vibeList .vb-card[data-id="vb-greeting-02"]');
          const st = c.querySelector('.vb-stage .vb-jp');
          return {locked: c.classList.contains('is-locked'), txt: st ? st.textContent.trim() : ''}; }""")
        check(tag + ': wave15 Vibe PRO vb-greeting-02 「Hi, ako si Ana. Kumusta?」 card rendered & unlocked (data-vibe.js PRO first set)',
              (not vgreet['locked']) and vgreet['txt'] == 'Magandang umaga po, ako po si Ana. Ikinagagalak kong makilala kayo.', vgreet)
        if play:
            pg.click('#vibeList .vb-card[data-id="vb-greeting-02"] .vb-stop[data-vb-lv="0"]')
            pg.wait_for_timeout(300)
            pg.click('#vibeList .vb-card[data-id="vb-greeting-02"] .vb-stage .actions .act-primary')
            stw15a = wait_mp3(pg, '/audio/b2/vb-greeting-02-lv0.mp3')
            check(tag + ': Vibe vb-greeting-02 casual (lv0) Listen → B2 vb-greeting-02-lv0.mp3 playing (B2 15차 Vibe clip)',
                  stw15a['src'] == B2_BASE + B2_DIR + 'vb-greeting-02-lv0.mp3' and stw15a['paused'] is False and stw15a['err'] == 0 and abs(stw15a['rate'] - 1) < 0.01, stw15a)
            pg.click('#vibeList .vb-card[data-id="vb-greeting-02"] .vb-stop[data-vb-lv="2"]')
            pg.wait_for_timeout(300)
            pg.click('#vibeList .vb-card[data-id="vb-greeting-02"] .vb-stage .actions .act-soft')
            stw15b = wait_mp3(pg, '/audio/b2/vb-greeting-02-lv2.mp3')
            check(tag + ': Vibe vb-greeting-02 formal (lv2) Slow → B2 vb-greeting-02-lv2.mp3 at 0.8x (B2 15차 Vibe clip)',
                  stw15b['src'] == B2_BASE + B2_DIR + 'vb-greeting-02-lv2.mp3' and abs(stw15b['rate'] - 0.8) < 0.01 and stw15b['paused'] is False, stw15b)
        pg.evaluate("() => MalPopTL.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card[data-id="tb-14"]', timeout=25000)
        tb14 = pg.evaluate("""() => { const c = document.querySelector('#textbookList .tb-card[data-id="tb-14"]');
          return {locked: c.classList.contains('is-locked'), tb: ((c.querySelector('.tb-row.tb-textbook .tb-jp') || {}).textContent || '').trim(),
                  real: ((c.querySelector('.tb-row.tb-real .tb-jp') || {}).textContent || '').trim()}; }""")
        check(tag + ': wave15 Textbook PRO tb-14 「Gusto ko po sanang mag-order ng adobo.」 card rendered & unlocked (textbook + real)',
              (not tb14['locked']) and tb14['tb'] == 'Gusto ko po sanang mag-order ng adobo.' and tb14['real'] == 'Adobo, isa.', tb14)
        if play:
            pg.click('#textbookList .tb-card[data-id="tb-14"] .tb-row.tb-textbook .cmp-listen')
            stw15c = wait_mp3(pg, '/audio/b2/tb-14-tb.mp3')
            check(tag + ': Textbook tb-14 textbook Listen → B2 tb-14-tb.mp3 playing (B2 15차 Textbook clip)',
                  stw15c['src'] == B2_BASE + B2_DIR + 'tb-14-tb.mp3' and stw15c['paused'] is False and stw15c['err'] == 0, stw15c)
            pg.wait_for_timeout(250)
            pg.click('#textbookList .tb-card[data-id="tb-14"] .tb-row.tb-real .cmp-listen')
            stw15d = wait_mp3(pg, '/audio/b2/tb-14-real.mp3')
            check(tag + ': Textbook tb-14 real Listen → B2 tb-14-real.mp3 playing (B2 15차 Textbook clip)',
                  stw15d['src'] == B2_BASE + B2_DIR + 'tb-14-real.mp3' and stw15d['paused'] is False and stw15d['err'] == 0, stw15d)
        pg.evaluate("() => MalPopTL.selectTab('connectors')")
        pg.wait_for_selector('#connList .gw-card[data-id="gw-004"]', timeout=25000)
        gw4 = pg.evaluate("""() => { const c = document.querySelector('#connList .gw-card[data-id="gw-004"]');
          const w = c.querySelector('.gw-word'); const p = c.querySelector('.gw-ex p');
          return {locked: c.classList.contains('is-locked'), word: w ? w.textContent.trim() : '', ex: p ? p.textContent.trim() : ''}; }""")
        check(tag + ': wave15 Glue Words PRO gw-004 「kaya」 card rendered & unlocked (word + example)',
              (not gw4['locked']) and gw4['word'] == 'kaya' and gw4['ex'] == 'Umuulan, kaya hindi tayo aalis.', gw4)
        if play:
            pg.click('#connList .gw-card[data-id="gw-004"] .cmp-listen')
            stw15e = wait_mp3(pg, '/audio/b2/gw-004.mp3')
            check(tag + ': Glue gw-004 word Listen → B2 gw-004.mp3 playing (B2 15차 Glue clip)',
                  stw15e['src'] == B2_BASE + B2_DIR + 'gw-004.mp3' and stw15e['paused'] is False and stw15e['err'] == 0, stw15e)
            pg.wait_for_timeout(250)
            pg.click('#connList .gw-card[data-id="gw-004"] .actions .act-primary')
            stw15f = wait_mp3(pg, '/audio/b2/gw-004-ex.mp3')
            check(tag + ': Glue gw-004 example Listen → B2 gw-004-ex.mp3 playing (B2 15차 Glue clip)',
                  stw15f['src'] == B2_BASE + B2_DIR + 'gw-004-ex.mp3' and stw15f['paused'] is False and stw15f['err'] == 0, stw15f)
            # po↔ka pair (TTS-normalised · display key keeps 「/」 and 「·」) → playSample(text) must hit gw-064-ex.mp3
            ps = pg.evaluate("() => MalPopTL.playSample('Ikaw ba si Ana? · Kayo po ba si Ana?', 1)")
            stw15g = wait_mp3(pg, '/audio/b2/gw-064-ex.mp3')
            check(tag + ': Glue pair gw-064-ex (display key 「…? · …?」) playSample → B2 gw-064-ex.mp3 playing (TTS-normalised clip)',
                  ps is True and stw15g['src'] == B2_BASE + B2_DIR + 'gw-064-ex.mp3' and stw15g['err'] == 0, {'ps': ps, 'src': stw15g['src'][-40:], 'dur': stw15g['dur']})
        pg.evaluate("() => MalPopTL.selectTab('patterns')")
        pg.wait_for_selector('#patSearch', timeout=20000)
        # ── C10. wave 16 (18호기) — Textbook leftover 29 (PRO 100%) + Vocab PRO 971 ──
        pg.evaluate("() => MalPopTL.selectTab('textbook')")
        pg.wait_for_selector('#textbookList .tb-card[data-id="tb-261"]', timeout=25000)
        tb261 = pg.evaluate("""() => { const c = document.querySelector('#textbookList .tb-card[data-id="tb-261"]');
          return {locked: c.classList.contains('is-locked'), tb: ((c.querySelector('.tb-row.tb-textbook .tb-jp') || {}).textContent || '').trim(),
                  real: ((c.querySelector('.tb-row.tb-real .tb-jp') || {}).textContent || '').trim()}; }""")
        check(tag + ': wave16 Textbook PRO tb-261 real 「Ang init-init!」 card rendered & unlocked (Textbook leftover · cursor tb-261-real)',
              (not tb261['locked']) and tb261['real'] == 'Ang init-init!' and tb261['tb'] == 'Napakataas po ng temperatura ngayon.', tb261)
        if play:
            pg.click('#textbookList .tb-card[data-id="tb-261"] .tb-row.tb-real .cmp-listen')
            stw16a = wait_mp3(pg, '/audio/b2/tb-261-real.mp3')
            check(tag + ': Textbook tb-261 real Listen → B2 tb-261-real.mp3 playing (B2 16차 Textbook cursor clip)',
                  stw16a['src'] == B2_BASE + B2_DIR + 'tb-261-real.mp3' and stw16a['paused'] is False and stw16a['err'] == 0, stw16a)
            pg.wait_for_timeout(250)
            pg.click('#textbookList .tb-card[data-id="tb-275"] .tb-row.tb-textbook .cmp-listen')
            stw16b = wait_mp3(pg, '/audio/b2/tb-275-tb.mp3')
            check(tag + ': Textbook tb-275 textbook Listen → B2 tb-275-tb.mp3 playing (B2 16차 Textbook last pair)',
                  stw16b['src'] == B2_BASE + B2_DIR + 'tb-275-tb.mp3' and stw16b['paused'] is False and stw16b['err'] == 0, stw16b)
        pg.evaluate("() => MalPopTL.selectTab('vocab')")
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-greet-06"]', timeout=25000)
        vg6 = pg.evaluate("""() => { const c = document.querySelector('#vocList .voc-card[data-id="voc-greet-06"]');
          const w = c.querySelector('.jp-big'); const ex = c.querySelector('.voc-ex .pat-ex-h');
          return {locked: c.classList.contains('is-locked'), word: w ? w.textContent.trim() : '', ex: ex ? ex.textContent.trim() : ''}; }""")
        check(tag + ': wave16 Vocab PRO voc-greet-06 「salamat po」 card rendered & unlocked (word + example)',
              (not vg6['locked']) and vg6['word'].startswith('salamat po') and vg6['ex'] == 'Salamat po sa lahat ng inyong ginawa.', vg6)
        if play:
            pg.click('#vocList .voc-card[data-id="voc-greet-06"] .speak-big')
            stw16c = wait_mp3(pg, '/audio/b2/voc-greet-06.mp3')
            check(tag + ': Vocab voc-greet-06 word 🔊 → B2 voc-greet-06.mp3 playing (B2 16차 Vocab first clip)',
                  stw16c['src'] == B2_BASE + B2_DIR + 'voc-greet-06.mp3' and stw16c['paused'] is False and stw16c['err'] == 0, stw16c)
            pg.wait_for_timeout(250)
            pg.click('#vocList .voc-card[data-id="voc-greet-06"] .actions .act-primary')
            stw16d = wait_mp3(pg, '/audio/b2/voc-greet-06-ex.mp3')
            check(tag + ': Vocab voc-greet-06 example Listen → B2 voc-greet-06-ex.mp3 playing (B2 16차 Vocab example clip)',
                  stw16d['src'] == B2_BASE + B2_DIR + 'voc-greet-06-ex.mp3' and stw16d['paused'] is False and stw16d['err'] == 0, stw16d)
        pg.fill('#vocSearch', 'may-ari')
        pg.wait_for_timeout(500)
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-noun-061"]', timeout=25000)
        vn61 = pg.evaluate("""() => { const c = document.querySelector('#vocList .voc-card[data-id="voc-noun-061"]');
          const w = c.querySelector('.jp-big'); const ex = c.querySelector('.voc-ex .pat-ex-h');
          return {word: w ? w.textContent.trim() : '', ex: ex ? ex.textContent.trim() : '', cards: document.querySelectorAll('#vocList .voc-card').length}; }""")
        check(tag + ': wave16 Vocab PRO voc-noun-061 「may-ari」 found via #vocSearch (last clip · word only · example held for next wave)',
              vn61['word'].startswith('may-ari') and vn61['ex'] == 'Hindi po ba kayo ang may-ari ng bahay na ito?', vn61)
        if play:
            pg.click('#vocList .voc-card[data-id="voc-noun-061"] .speak-big')
            stw16e = wait_mp3(pg, '/audio/b2/voc-noun-061.mp3')
            check(tag + ': Vocab voc-noun-061 word 🔊 → B2 voc-noun-061.mp3 playing (B2 16차 last clip)',
                  stw16e['src'] == B2_BASE + B2_DIR + 'voc-noun-061.mp3' and stw16e['paused'] is False and stw16e['err'] == 0, stw16e)
        # ── C11. wave 17 (19호기) — Vocab PRO part 2 (1,000 clips · 500 words + 500 examples) ──
        pg.fill('#vocSearch', 'may-ari')
        pg.wait_for_timeout(500)
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-noun-061"]', timeout=25000)
        vn61x = pg.evaluate("""() => { const c = document.querySelector('#vocList .voc-card[data-id="voc-noun-061"]');
          const w = c.querySelector('.jp-big'); const ex = c.querySelector('.voc-ex .pat-ex-h');
          return {locked: c.classList.contains('is-locked'), word: w ? w.textContent.trim() : '', ex: ex ? ex.textContent.trim() : ''}; }""")
        check(tag + ': wave17 Vocab PRO voc-noun-061 「may-ari」 card — example 「Hindi po ba kayo ang may-ari ng bahay na ito?」 now mapped (example spoken in 19호기)',
              (not vn61x['locked']) and vn61x['word'].startswith('may-ari') and vn61x['ex'] == 'Hindi po ba kayo ang may-ari ng bahay na ito?', vn61x)
        if play:
            pg.wait_for_timeout(200)
            pg.click('#vocList .voc-card[data-id="voc-noun-061"] .actions .act-primary')
            stw17a = wait_mp3(pg, '/audio/b2/voc-noun-061-ex.mp3')
            check(tag + ': Vocab voc-noun-061 example Listen → B2 voc-noun-061-ex.mp3 playing (B2 17차 Vocab cursor clip)',
                  stw17a['src'] == B2_BASE + B2_DIR + 'voc-noun-061-ex.mp3' and stw17a['paused'] is False and stw17a['err'] == 0, stw17a)
        pg.fill('#vocSearch', 'palagay')
        pg.wait_for_timeout(500)
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-noun-063"]', timeout=25000)
        vn63 = pg.evaluate("""() => { const c = document.querySelector('#vocList .voc-card[data-id="voc-noun-063"]');
          const w = c.querySelector('.jp-big'); const ex = c.querySelector('.voc-ex .pat-ex-h');
          return {locked: c.classList.contains('is-locked'), word: w ? w.textContent.trim() : '', ex: ex ? ex.textContent.trim() : ''}; }""")
        check(tag + ': wave17 Vocab PRO voc-noun-063 「palagay」 card rendered & unlocked (word + example)',
              (not vn63['locked']) and vn63['word'].startswith('palagay') and vn63['ex'] == 'Sa palagay ko masama sa kalusugan ang pagpupuyat.', vn63)
        if play:
            pg.click('#vocList .voc-card[data-id="voc-noun-063"] .speak-big')
            stw17b = wait_mp3(pg, '/audio/b2/voc-noun-063.mp3')
            check(tag + ': Vocab voc-noun-063 word 🔊 → B2 voc-noun-063.mp3 playing (B2 17차 Vocab word clip)',
                  stw17b['src'] == B2_BASE + B2_DIR + 'voc-noun-063.mp3' and stw17b['paused'] is False and stw17b['err'] == 0, stw17b)
            pg.wait_for_timeout(250)
            pg.click('#vocList .voc-card[data-id="voc-noun-063"] .actions .act-primary')
            stw17c = wait_mp3(pg, '/audio/b2/voc-noun-063-ex.mp3')
            check(tag + ': Vocab voc-noun-063 example Listen → B2 voc-noun-063-ex.mp3 playing (B2 17차 Vocab example clip)',
                  stw17c['src'] == B2_BASE + B2_DIR + 'voc-noun-063-ex.mp3' and stw17c['paused'] is False and stw17c['err'] == 0, stw17c)
        pg.fill('#vocSearch', 'katungkulan')
        pg.wait_for_timeout(500)
        pg.wait_for_selector('#vocList .voc-card[data-id="voc-noun-561"]', timeout=25000)
        vn561 = pg.evaluate("""() => { const c = document.querySelector('#vocList .voc-card[data-id="voc-noun-561"]');
          const w = c.querySelector('.jp-big'); const ex = c.querySelector('.voc-ex .pat-ex-h');
          return {locked: c.classList.contains('is-locked'), word: w ? w.textContent.trim() : '', ex: ex ? ex.textContent.trim() : ''}; }""")
        check(tag + ': wave17 Vocab PRO voc-noun-561 「katungkulan」 found via #vocSearch (last clip · word only · example held for next wave)',
              (not vn561['locked']) and vn561['word'].startswith('katungkulan') and vn561['ex'] == 'Ito ang katungkulan na hinahanap ko.', vn561)
        if play:
            pg.click('#vocList .voc-card[data-id="voc-noun-561"] .speak-big')
            stw17d = wait_mp3(pg, '/audio/b2/voc-noun-561.mp3')
            check(tag + ': Vocab voc-noun-561 word 🔊 → B2 voc-noun-561.mp3 playing (B2 17차 last clip)',
                  stw17d['src'] == B2_BASE + B2_DIR + 'voc-noun-561.mp3' and stw17d['paused'] is False and stw17d['err'] == 0, stw17d)
        pg.fill('#vocSearch', '')
        pg.wait_for_timeout(300)
        pg.evaluate("() => MalPopTL.selectTab('patterns')")
        pg.wait_for_selector('#patSearch', timeout=20000)
        # Daily-life level pill — 1,000 daily patterns render as one level
        pg.fill('#patSearch', '')
        pg.wait_for_timeout(250)
        dpill = pg.evaluate("""() => { const b = document.querySelector('#patPills [data-pat-level="daily"]');
          if (!b) return {ok: false};
          const txt = b.textContent.trim(); b.click();
          const cnt = (document.querySelector('#patCount') || {}).textContent || '';
          const cards = document.querySelectorAll('#patList .pat-card').length;
          const daily = Array.from(document.querySelectorAll('#patList .pat-card')).every(c => c.getAttribute('data-id').indexOf('pt-d-') === 0);
          const allBtn = document.querySelector('#patPills [data-pat-level="all"]'); if (allBtn) allBtn.click();
          return {ok: true, txt, cnt, cards, daily}; }""")
        check(tag + ': Patterns level pill 🏠 Daily life · 1,000 → filter shows daily pt-d cards · count 1,000 patterns · back to All',
              dpill.get('ok') and '1000' in dpill.get('txt', '').replace(',', '') and '1,000' in dpill.get('cnt', '') and dpill.get('cards', 0) >= 1 and dpill.get('daily') is True, dpill)
        if live and a.http:
            fr = pg.evaluate("""async () => {
              const u = MalPopTL.b2AudioBase + MalPopTL.b2AudioDir + 'tb-14-tb.mp3';
              const r = await fetch(u, {method: 'HEAD'});
              return {u, status: r.status, ct: r.headers.get('content-type'), len: r.headers.get('content-length'), ar: r.headers.get('accept-ranges')};
            }""")
            check('LIVE: browser fetch (tl.malpop.com origin) new B2 URL → 200 audio/mpeg + CORS',
                  fr['status'] == 200 and (fr['ct'] or '').startswith('audio/mpeg') and fr['ar'] == 'bytes', fr)

        dm = overflow_metrics(pg, '#patList')
        check(tag + ' desktop 1280: Patterns — no horizontal overflow · 0 console/page errors',
              dm['w'] <= dm['vw'] + 1 and dm['cardOver'] == 0 and dm['btnOver'] == 0 and not e0, {'m': dm, 'errs': e0[:3]})
        c0.close()

        # ── D. mobile 390 ─────────────────────────────────────────
        c1 = b.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, device_scale_factor=2)
        e1 = []
        pm = c1.new_page(); hook(pm, e1)
        pm.goto(base_url + ('?qa=' + tag.lower() + 'm' + str(int(time.time())) if live else ''), wait_until='networkidle')
        pm.wait_for_selector('.mode-tab', timeout=25000)
        pm.evaluate("(v) => { try { localStorage.setItem('malpop_tl_pro_v1', v); } catch (e) {} }", PRO_VAL)
        pm.reload(wait_until='networkidle')
        pm.wait_for_selector('.mode-tab', timeout=25000)
        hm0 = pm.evaluate("""() => { const nav = document.querySelector('.tabs-wrap .mode-tabs'); const b = document.querySelector('#hxMoreBtn');
            if (!nav || !b) return {ok:false};
            const vis = () => Array.from(nav.querySelectorAll('.mode-tab')).filter(t => getComputedStyle(t).display !== 'none').length;
            const before = vis(); b.click();
            return {ok:true, before, expanded: b.getAttribute('aria-expanded')}; }""")
        pm.wait_for_timeout(450)
        hm1 = pm.evaluate("""() => { const nav = document.querySelector('.tabs-wrap .mode-tabs'); const b = document.querySelector('#hxMoreBtn');
            const vis = Array.from(nav.querySelectorAll('.mode-tab')).filter(t => getComputedStyle(t).display !== 'none').length;
            const over = document.documentElement.scrollWidth > window.innerWidth + 1; b.click();
            return {vis, over, expanded: b.getAttribute('aria-expanded')}; }""")
        pm.wait_for_timeout(450)
        hm2 = pm.evaluate("""() => { const nav = document.querySelector('.tabs-wrap .mode-tabs'); const b = document.querySelector('#hxMoreBtn');
            const vis = Array.from(nav.querySelectorAll('.mode-tab')).filter(t => getComputedStyle(t).display !== 'none').length;
            return {vis, expanded: b.getAttribute('aria-expanded')}; }""")
        check(tag + ' mobile 390: hermes MORE tab — 5 visible when collapsed → More → 9 visible · no horizontal overflow · collapse → 5',
              bool(hm0.get('ok')) and hm0.get('before') == 5 and hm0.get('expanded') == 'true'
              and hm1.get('vis') == 9 and not hm1.get('over') and hm1.get('expanded') == 'false' and hm2.get('vis') == 5,
              {'before': hm0.get('before'), 'open': hm1, 'after': hm2, 'errs': e1[:2]})
        pm.evaluate("() => MalPopTL.selectTab('patterns')")
        pm.wait_for_selector('#patSearch', timeout=20000)
        pm.fill('#patSearch', 'nagluluto sa bahay')
        pm.wait_for_selector('#patList .pat-card[data-id="pt-d-1"]', timeout=25000)
        mm = overflow_metrics(pm, '#patList')
        if play:
            pm.wait_for_timeout(200)
            pm.click('#patList .pat-card[data-id="pt-d-1"] .pat-ex:nth-child(1) .act-primary')
            stm = wait_mp3(pm, '/audio/b2/pt-d-1-ex1.mp3')
            check(tag + ' mobile 390: pt-d-1 ex1 Listen → B2 playing · no overflow · 0 console errors',
                  stm['src'] == B2_BASE + B2_DIR + 'pt-d-1-ex1.mp3' and stm['paused'] is False and stm['err'] == 0
                  and mm['w'] <= mm['vw'] + 1 and mm['cardOver'] == 0 and mm['btnOver'] == 0 and not e1,
                  {'src': stm['src'][-46:], 'dur': stm['dur'], 'm': mm, 'errs': e1[:2]})
        else:
            check(tag + ' mobile 390: pt-d-1 daily Patterns card rendered · no overflow · 0 console errors',
                  mm['w'] <= mm['vw'] + 1 and mm['cardOver'] == 0 and mm['btnOver'] == 0 and mm['cards'] >= 1 and not e1,
                  {'m': mm, 'errs': e1[:2]})
        pm.evaluate("() => MalPopTL.selectTab('textbook')")
        pm.wait_for_selector('#textbookList .tb-card[data-id="tb-261"]', timeout=25000)
        mm2 = overflow_metrics(pm, '#textbookList')
        if play:
            pm.wait_for_timeout(200)
            pm.click('#textbookList .tb-card[data-id="tb-261"] .tb-row.tb-real .cmp-listen')
            stm2 = wait_mp3(pm, '/audio/b2/tb-261-real.mp3')
            check(tag + ' mobile 390: wave16 Textbook tb-261 real Listen → B2 tb-261-real.mp3 playing · no overflow · 0 console errors',
                  stm2['src'] == B2_BASE + B2_DIR + 'tb-261-real.mp3' and stm2['paused'] is False and stm2['err'] == 0
                  and mm2['w'] <= mm2['vw'] + 1 and mm2['cardOver'] == 0 and mm2['btnOver'] == 0 and not e1,
                  {'src': stm2['src'][-46:], 'dur': stm2['dur'], 'm': mm2, 'errs': e1[:2]})
        else:
            check(tag + ' mobile 390: wave16 Textbook tb-261 card rendered · no overflow · 0 console errors',
                  mm2['w'] <= mm2['vw'] + 1 and mm2['cardOver'] == 0 and mm2['btnOver'] == 0 and mm2['cards'] >= 1 and not e1,
                  {'m': mm2, 'errs': e1[:2]})
        pm.evaluate("() => MalPopTL.selectTab('vocab')")
        pm.wait_for_selector('#vocList .voc-card[data-id="voc-greet-06"]', timeout=25000)
        mm3 = overflow_metrics(pm, '#vocList')
        if play:
            pm.wait_for_timeout(200)
            pm.click('#vocList .voc-card[data-id="voc-greet-06"] .speak-big')
            stm3 = wait_mp3(pm, '/audio/b2/voc-greet-06.mp3')
            check(tag + ' mobile 390: wave16 Vocab voc-greet-06 word 🔊 → B2 voc-greet-06.mp3 playing · no overflow · 0 console errors',
                  stm3['src'] == B2_BASE + B2_DIR + 'voc-greet-06.mp3' and stm3['paused'] is False and stm3['err'] == 0
                  and mm3['w'] <= mm3['vw'] + 1 and mm3['cardOver'] == 0 and mm3['btnOver'] == 0 and not e1,
                  {'src': stm3['src'][-46:], 'dur': stm3['dur'], 'm': mm3, 'errs': e1[:2]})
        else:
            check(tag + ' mobile 390: wave16 Vocab voc-greet-06 card rendered · no overflow · 0 console errors',
                  mm3['w'] <= mm3['vw'] + 1 and mm3['cardOver'] == 0 and mm3['btnOver'] == 0 and mm3['cards'] >= 1 and not e1,
                  {'m': mm3, 'errs': e1[:2]})
        pm.fill('#vocSearch', 'palagay')
        pm.wait_for_timeout(500)
        pm.wait_for_selector('#vocList .voc-card[data-id="voc-noun-063"]', timeout=25000)
        mm4 = overflow_metrics(pm, '#vocList')
        if play:
            pm.wait_for_timeout(200)
            pm.click('#vocList .voc-card[data-id="voc-noun-063"] .speak-big')
            stm4 = wait_mp3(pm, '/audio/b2/voc-noun-063.mp3')
            check(tag + ' mobile 390: wave17 Vocab voc-noun-063 word 🔊 → B2 voc-noun-063.mp3 playing · no overflow · 0 console errors',
                  stm4['src'] == B2_BASE + B2_DIR + 'voc-noun-063.mp3' and stm4['paused'] is False and stm4['err'] == 0
                  and mm4['w'] <= mm4['vw'] + 1 and mm4['cardOver'] == 0 and mm4['btnOver'] == 0 and not e1,
                  {'src': stm4['src'][-46:], 'dur': stm4['dur'], 'm': mm4, 'errs': e1[:2]})
        else:
            check(tag + ' mobile 390: wave17 Vocab voc-noun-063 card rendered · no overflow · 0 console errors',
                  mm4['w'] <= mm4['vw'] + 1 and mm4['cardOver'] == 0 and mm4['btnOver'] == 0 and mm4['cards'] >= 1 and not e1,
                  {'m': mm4, 'errs': e1[:2]})
        pm.fill('#vocSearch', '')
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
    tagfile = tag.lower() + ('_play' if play else '') + ('_http' if a.http else '')
    json.dump({'tag': tagfile, 'passed': passed, 'total': len(results),
               'results': [{'name': n, 'ok': bool(o), 'detail': str(d)[:400]} for n, o, d in results]},
              open(os.path.join(HERE, 'out', 'b2pro15937_%s.json' % tagfile), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    sys.exit(0 if passed == len(results) else 1)


if __name__ == '__main__':
    main()
