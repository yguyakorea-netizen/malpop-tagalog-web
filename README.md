# MalPop Tagalog — tl.malpop.com (v2.0 · 11,000-item club)

Real Tagalog one pop at a time — a mobile-first, zero-build static web app for **10 learner UI languages**
(`en · ko · ja · zh · es · vi · th · fr · de · pt`).

> Status: **v2.0 — 🏆 11,000-item global search** · https://tl.malpop.com/ · GitHub Pages (`main`, `/` root)

## Tabs (9) — 11,000 search-index items

| # | Tab | Items | Notes |
|---|-----|-------|-------|
| 1 | 🔤 Sounds — pronunciation · stress · ng/po | 45 | 5 groups × 9: five pure vowels · glottal stop (impit) · ng · stress & four accents (malumay · malumi · mabilis · maragsa) · po & opo · 1.0x / 0.8x / 🔁 3x TTS |
| 2 | 📚 Vocab | 5,000 | 13 categories: 9 classic topics × 50 + 🏃 Action verbs 500 + 📦 Nouns 3,173 · 🎨 Adjectives 800 · ✨ Adverbs 77 · **65 SAMPLE / 4,935 PRO** · 10-language meanings (`m_*`) + 10-language example translations (`ex_*`) · lazy chunks `data-vocab-2…6.js` (2,500) + `data-vocab-pack2.js` (1,000) + `data-vocab-ext1k.js` (1,000) |
| 3 | 🌡️ Vibe + 💘 Rizz + Vibe Lab Quiz | 50 + 30 | 10 categories × 5 temperature trios · 3 rizz vibes × 10 |
| 4 | 🧩 Core Patterns | 4,000 | Beginner 1,400 · Travel 1,300 · Polite 1,300 · 2 examples each (8,000 examples) · 30 SAMPLE / 3,970 PRO · lazy `data-patterns-ext.js` (+3,700) |
| 5 | 🧳 Travel Survival | 1,000 | 9 situations — airport 115 · immigration 110 · hotel 115 · restaurant 115 · taxi 110 · café 110 · shopping 115 · hospital 110 · emergency 100 · top 🚨 `tel:` bar 911 · 143 · 8888 · 9:16 emergency wallpaper · Klook card · lazy `data-survival-pack2.js` (+760) |
| 6 | 🌍 Tagalog vs Taglish · Cebuano/Bisaya · Ilocano · Hiligaynon | 400 | Taglish 100 · Bisaya 100 · Ilocano 100 · Ilonggo 100 · eager `data-regional-2.js` (+300) |
| 7 | 📚 Textbook vs Real | 275 | 12 SAMPLE / 263 PRO · eager `data-textbook-2.js` (+215) |
| 8 | 🔗 Glue Words | 200 | 5 categories × 40 — connectors · adverbs & particles · fillers · po↔ka pairs · linking phrases · easy meaning in 10 UI languages · lazy `data-connectors-100.js` + `data-connectors-pack2.js` |
| 9 | 🎮 Survival Quiz | 5 levels × 8 Q | vocabulary → café & shopping → travel & hotel → regional Tagalog → textbook vs real |

Plus: 🔥 Daily 3-Min Quest + flame calendar (weekly freeze) · 🔁 Review Notebook (SRS 1·3·7·14 days) ·
🎧 Handsfree listening · 🔍 Global search (**11,000** items) · 🎙️ Pro mic voice search · cream `#FBF5EA` light-only theme.

## Files

- `index.html`, `styles.css`, `app.js` — UI + logic (vanilla JS, no CDN, Web Speech API only, TTS `tl-PH` with `fil-PH` voice fallback)
- `data-pron.js` (45) · `data-vibe.js` (50) · `data-rizz.js` (30)
- `data-vocab.js` (500 core + 13 categories) + `data-vocab-2.js … data-vocab-6.js` (2,500) + `data-vocab-pack2.js` (1,000) + `data-vocab-ext1k.js` (1,000) = **5,000**
- `data-patterns.js` (300) + `data-patterns-ext.js` (3,700) = **4,000**
- `data-survival.js` (240) + `data-survival-pack2.js` (760) = **1,000**
- `data-regional.js` (100) + `data-regional-2.js` (300) = **400**
- `data-textbook.js` (60) + `data-textbook-2.js` (215) = **275**
- `data-connectors-100.js` (100) + `data-connectors-pack2.js` (100) = **200**
- `assets/` — 3D Philippine-flag Malpopi (WebP 256/512/mascot), favicons, PWA icons, `og-card.png` (1200×630 · v2.0 · 11,000)
- `privacy.html` (10 UI languages) · `manifest.json` · `capacitor.config.json` (`com.onvia.malpolytagalog`) · `CNAME` (`tl.malpop.com`) · `robots.txt` · `sitemap.xml`
- `qa/verify_v20.py` — local QA (Playwright 1280×900 + 390×844) · `qa/verify_live_v20.py` — live QA on https://tl.malpop.com/ · `qa/verify_site.py` — v1.0 historical QA

## Local run & QA

```bash
python3 -m http.server 8790            # http://127.0.0.1:8790/
python3 qa/verify_v20.py               # 39/39 checks → qa/out/report_v20.txt
python3 qa/verify_live_v20.py          # live QA + evidence downloads/malpop-tl-11k-live-2026-12-29.png
```

Deploy target: GitHub Pages + custom domain `tl.malpop.com` (CNAME included).
