# MalPop Tagalog — tl.malpop.com (v1.0)

Real Tagalog one pop at a time — a mobile-first, zero-build static web app for **10 learner UI languages**
(`en · ko · ja · zh · es · vi · th · fr · de · pt`).

## Tabs (9)

| # | Tab | Items | Notes |
|---|-----|-------|-------|
| 1 | 🔤 Sounds — pronunciation · stress · ng/po | 45 | 5 groups × 9: five pure vowels · glottal stop (impit) · ng · stress & four accents (malumay · malumi · mabilis · maragsa) · po & opo · 1.0x / 0.8x / 🔁 3x TTS |
| 2 | 📚 Vocab | 500 | 10 categories × 50 · 50 SAMPLE / 450 PRO · 10-language meanings |
| 3 | 🌡️ Vibe + 💘 Rizz + Vibe Lab Quiz | 50 + 30 | 10 categories × 5 temperature trios (casual → po/kayo → formal) · 3 rizz vibes × 10 |
| 4 | 🧩 Core Patterns | 300 | Beginner 100 · Travel 100 · Polite 100 · 600 examples (2 per pattern) |
| 5 | 🧳 Travel Survival | 240 | 9 situations · top 🚨 `tel:` bar 911 · 143 · 8888 · 9:16 emergency wallpaper (canvas, Share) · Klook partner card |
| 6 | 🌍 Tagalog vs Taglish · Cebuano/Bisaya · Ilocano · Hiligaynon | 100 | Taglish 25 · Bisaya 25 · Ilocano 25 · Ilonggo 25 |
| 7 | 📚 Textbook vs Real | 60 | 12 SAMPLE / 48 PRO |
| 8 | 🔗 Glue Words | 100 | lazy `data-connectors-100.js` · connectors · adverbs & particles · fillers · po↔ka pairs · linking phrases (5 × 20) · easy meaning in 10 languages |
| 9 | 🎮 Survival Quiz | 5 levels × 8 Q | vocabulary → café & shopping → travel & hotel → regional Tagalog → textbook vs real |

Plus: 🔥 Daily 3-Min Quest + flame calendar (weekly freeze) · 🔁 Review Notebook (SRS 1·3·7·14 days) ·
🎧 Handsfree listening · 🔍 Global search (**1,425** items) · 🎙️ Pro mic voice search · cream `#FBF5EA` light-only theme.

## Files

- `index.html`, `styles.css`, `app.js` — UI + logic (vanilla JS, no CDN, Web Speech API only, TTS `tl-PH` with `fil-PH` voice fallback)
- `data-pron.js` (45) · `data-vocab.js` (500) · `data-vibe.js` (50) · `data-rizz.js` (30) · `data-patterns.js` (300) · `data-survival.js` (240) · `data-regional.js` (100) · `data-textbook.js` (60) · `data-connectors-100.js` (100, lazy)
- `assets/` — 3D Philippine-flag Malpopi (WebP 256/512/mascot), favicons, PWA icons, `og-card.png` (1200×630)
- `privacy.html` (10 UI languages) · `manifest.json` · `capacitor.config.json` (`com.onvia.malpolytagalog`) · `CNAME` (`tl.malpop.com`) · `robots.txt` · `sitemap.xml`
- `qa/verify_site.py` — self-contained Playwright QA (107 checks, 390×844 + 1280×900)

## Local run & QA

```bash
python3 -m http.server 8790            # http://127.0.0.1:8790/
python3 qa/verify_site.py              # 107/107 checks → qa/out/report.txt + downloads/malpop-tl-v1-0-preview-2026-12-28.png
```

Deploy target: GitHub Pages + custom domain `tl.malpop.com` (CNAME included).
