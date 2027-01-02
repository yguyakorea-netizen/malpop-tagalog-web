# MalPop Tagalog — tl.malpop.com (v2.1 · 16,320-item club)

Real Tagalog one pop at a time — a mobile-first, zero-build static web app for **10 learner UI languages**
(`en · ko · ja · zh · es · vi · th · fr · de · pt`).


## 🧳 Travel Survival v3.0 — top search box + 1-line category accordion (2027-01-02 · en · pt · tl 공통)

- **① Top search first** — `#sitSearchInput` (placeholder follows the UI language via `data-i18n-ph="survSearch"`) → instant matching sub-situation chips + phrase cards (`#sitSearchPanel`) · `×` clears and returns to the categories · empty state in the UI language.
- **② 1-line category accordion `#sitAccordion`** — 8 groups (Departure & arrival · Hotel, rent & camping · Restaurant, café & delivery · Taxi, car & boats · Shopping, bank & post · Hospital, emergency & police · Social, leisure & beach · Daily life & services) + ⭐ Saved row · **collapsed by default** · 29 situations covered once (sum 3,000 · 0 dup · 0 missing) → tap = sub-situation chips (localized category names) → phrase cards 12 at a time → `Show more`.
- **③ Nothing lost** — cards still come from `app.js` `survCard` via `MalPopTL._survCard` (🔊 1.0x · 🐢 0.8x · 🔁 3x · ⭐ · 🔁 Review · PRO lock sheet) · 🎧 Hands-free listens to the open category or search (`state.survCat` / `survQuery` kept in sync) · 🎟️ Klook · 🚨 emergency numbers · 🖼️ wallpaper kept below the accordion · `audio/` · `B2_AUDIO_MAP` untouched · 11 UI languages for group names, 1-line subtitles, result/empty copy (`sit-accordion.js` + `sit-accordion.css`, `app.js` renderSurv delegate).
- **④ Numbers (390×844)** — collapsed document height 6,241 → 2,598 px (-58.4%) · 9 rows + search box all visible on the first screen · `qa/verify_sit_accordion_20270102.py` 68/68 LOCAL PASS (same script with `--live` after deploy).


## 🚇 Commute 10 — 10-minute audio · offline pack · story card (2027-01-02 · 서버비 ₩0)

- **① 10-minute commute audio** — slim navy home row `#cmEntryMount` (right under the hero) → `#cmSheet`: 4 themes × 20 lines, all existing native MP3s (0 new clips): ✈️ Airport & Survival (survival: airport · immigration · hotel · transport · hospital · emergency), ☕ Food & Café (cafe · restaurant · shopping), 🏠 Home & Errands (lazy ensureData('surv2' → 'surv3'): post · rent · delivery · bank · paperwork), 🔖 Favorites (your ⭐ `malpop_tl_saved_v1` bookmarks, up to 20). Each line: 1.0x → 2.6 s follow-along pause → 0.8x → next, looped until the 10:00 timer ends · Media Session API (lock-screen play / pause / prev / next) · cream `#FAF7F2` / deep-navy `#15243F` mini player `#cmBar` · daily 600 s allowance (`malpop_tl_commute_daily_v1`) → Pro modal, Pro unlimited.
- **② Offline pack** — Cache API `malpop-tl-offline-v1` stores audio files only (no Service Worker) · progress `n / 20` · size · Remove · cached clips play as blob URLs with an `OFFLINE` badge.
- **③ Story card** — share icon `[data-cm-share]` on every unlocked card (`.card-top` / `.pat-top` / `.tb-top` / `.cmp-row`) → 1080 × 1920 canvas (MalPop Tagalog · line · phonetic · meaning · `tl.malpop.com · by ONVIA`) → Save image / Web Share · 11-language UI (en · ko · ja · zh · es · vi · th · fr · de · pt) · `commute.js` + `commute.css` · app.js hooks `_toast` / `_phon` / `_clip` / `_stopMedia` + `onOtherAudio` on every audio start (playing any other card pauses Commute 10).


> Status: **v2.1 — 🏆 16,320-item global search** (Vocab 7,000 · Patterns 5,000 · Survival 3,000 · **💘 Rizz 100** · 2026-12-30) · 🔊 native MP3 **16,639 clips** (135 pronunciation + 367 repo-local free-sample + **15,937 PRO on Backblaze B2** incl. **Rizz +70** · **Vibe +150** · **B2 5차 +1,000** · **B2 6차 +1,000** · **B2 7차 +1,000** · **B2 8차 +1,000** · **B2 9차 +1,000** · **B2 10차 +1,000** · **B2 11차 +1,000** · **B2 12차 +1,000** · **B2 13차 +1,000** · **B2 14차 +217 피날레 · Patterns PRO 100%** · **B2 15차 +1,000 · Vibe·Rizz·Glue PRO 100% + Textbook 489** · **B2 16차 +1,000 · Textbook PRO 100% + Vocab 971 · 15K 돌파** · **B2 17차 +1,000 · Vocab 1,000 · 타갈로그어 16K 완주**) · home 「💘 Rizz · 100」 quick-open CTA · https://tl.malpop.com/ · GitHub Pages (`main`, `/` root)

## Tabs (10) — 16,320 search-index items

| # | Tab | Items | Notes |
|---|-----|-------|-------|
| 1 | 🔤 Sounds — pronunciation · stress · ng/po | 45 | 5 groups × 9: five pure vowels · glottal stop (impit) · ng · stress & four accents (malumay · malumi · mabilis · maragsa) · po & opo · native MP3 `audio/pron/*.mp3` (135 clips = 45 sounds × head + ex1 + ex2) with 1.0x / 0.8x / 🔁 3x · `fil-PH` voice-first TTS fallback |
| 2 | 📚 Vocab | 7,000 | 33 categories: 10 classic topics × 50 + 🏃 Action verbs 500 + 📦 Nouns 3,173 · 🎨 Adjectives 800 · ✨ Adverbs 77 + **10 themed packs × 100** (🩺 health · ⚖️ law · 🌾 farm · 🛠️ tools · 🧸 kids · 📰 media · 💍 wedding · 🌿 nature · 💰 money · ⚽ sports) + **10 everyday packs × 100** (👗 clothes · 🍳 kitchen · 🎓 school · 🐾 animals · ⛅ weather · 🎵 music · 🎉 party · 💕 romance · 🧠 character · ⛪ faith) · **165 SAMPLE / 6,835 PRO** · 10-language meanings (`m_*`) + 10-language example translations (`ex_*`) · lazy chunks `data-vocab-2…6.js` (2,500) + `data-vocab-pack2.js` (1,000) + `data-vocab-ext1k.js` (1,000) + `data-vocab-ext2.js` (1,000) + `data-vocab-ext3.js` (1,000) |
| 3 | 🌡️ Vibe + 💘 Rizz + Vibe Lab Quiz | 100 + 100 | 20 categories × 5 temperature trios (50 base + **+50 new** 2026-12-30 `data-vibe-2.js` · 20 SAMPLE / 80 PRO · **+150 B2 MP3**) · 💘 Rizz 100 (cute 34 · smooth 33 · classy 33: base 30 + **+70 new** 2026-12-30 `rz-cute-11` … `rz-classy-33` · 6 SAMPLE / 94 PRO · +70 B2 MP3) · home 「💘 Rizz · 100」 quick-open CTA |
| 4 | 🧩 Core Patterns | 5,000 | Beginner 1,400 · Travel 1,300 · Polite 1,300 · **🏠 Daily life 1,000** · 2 examples each (10,000 examples) · 30 SAMPLE / 4,970 PRO · lazy `data-patterns-ext.js` (+3,700) + `data-patterns-ext2.js` (+1,000 daily) |
| 5 | 🧳 Travel Survival | 3,000 | 29 situations: airport 115 · immigration 110 · hotel 115 · restaurant 115 · taxi 110 · café 110 · shopping 115 · hospital 110 · emergency 100 + **10 situations × 100** (🍸 nightlife · 📦 post · 🏠 rent · 💇 salon · 🚤 boat · ⛪ church · 🛵 delivery · 🚨 accident · 🧾 paperwork · 💒 wedding) + **10 situations × 100** (🏦 bank · 🎒 school & parents · 🏋️ gym · 🚗 car & fuel · 👮 police & barangay · 🏢 office & work · 🐕 vet & pets · 📱 online & apps · ⛺ camping · 🏖️ beach & island) · **154 SAMPLE / 2,846 PRO** · top 🚨 `tel:` bar 911 · 143 · 8888 · 9:16 emergency wallpaper · Klook card · lazy `data-survival-pack2.js` (+760) + `data-survival-ext2.js` (+1,000) + `data-survival-ext3.js` (+1,000) |
| 6 | 🌍 Tagalog vs Taglish · Cebuano/Bisaya · Ilocano · Hiligaynon | 400 | Taglish 100 · Bisaya 100 · Ilocano 100 · Ilonggo 100 · eager `data-regional-2.js` (+300) |
| 7 | 📚 Textbook vs Real | 275 | 12 SAMPLE / 263 PRO · eager `data-textbook-2.js` (+215) |
| 8 | 🔗 Glue Words | 200 | 5 categories × 40 — connectors · adverbs & particles · fillers · po↔ka pairs · linking phrases · easy meaning in 10 UI languages · lazy `data-connectors-100.js` + `data-connectors-pack2.js` |
| 9 | 💼 Business Tagalog | 200 | lazy `data-business-200.js` · 5 categories × 40 (email · meeting · schedule · negotiation · titles) · 20 SAMPLE / 180 PRO · **2027-01-02 new pack `bz-001`–`bz-200` · 200 Backblaze B2 native MP3 `tagalog/audio/b2/bz-001..bz-200.mp3`** · category pills · 🎧 handsfree · Global Search + Review Notebook |
| 10 | 🎮 Survival Quiz | 5 levels × 8 Q | vocabulary → café & shopping → travel & hotel → regional Tagalog → textbook vs real |

Plus: 🔥 Daily 3-Min Quest + flame calendar (weekly freeze) · 🔁 Review Notebook (SRS 1·3·7·14 days) ·
🎧 Handsfree listening · 🔍 Global search (**16,320** items = 16,120 + 200 business) · 🎙️ Pro mic voice search · cream `#FBF5EA` light-only theme.

## Files

- `index.html`, `styles.css`, `app.js` — UI + logic (vanilla JS, no CDN, Web Speech API only, TTS `fil-PH` voice priority + native MP3 on the Sounds tab + free-sample MP3 map `SAMPLE_AUDIO_MAP` for the first SAMPLE card of every tab)
- `data-pron.js` (45) · `data-vibe.js` (50) · `data-vibe-2.js` (+50 → 100 · 10 new categories · 2026-12-30) · `data-rizz.js` (100 = base 30 + +70 new 2026-12-30)
- `data-vocab.js` (500 core + 13 categories) + `data-vocab-2.js … data-vocab-6.js` (2,500) + `data-vocab-pack2.js` (1,000) + `data-vocab-ext1k.js` (1,000) + `data-vocab-ext2.js` (1,000 · 10 themed packs × 100) + `data-vocab-ext3.js` (1,000 · 10 everyday packs × 100) = **7,000**
- `data-patterns.js` (300) + `data-patterns-ext.js` (3,700) + `data-patterns-ext2.js` (1,000 · 🏠 Daily life) = **5,000**
- `data-survival.js` (240) + `data-survival-pack2.js` (760) + `data-survival-ext2.js` (1,000 · 10 situations × 100) + `data-survival-ext3.js` (1,000 · 10 situations × 100) = **3,000**
- `data-regional.js` (100) + `data-regional-2.js` (300) = **400**
- `data-textbook.js` (60) + `data-textbook-2.js` (215) = **275**
- `data-connectors-100.js` (100) + `data-connectors-pack2.js` (100) = **200**
- `audio/pron/*.mp3` — 135 native pronunciation clips (45 sounds × head + ex1 + ex2)
- `audio/sample/*.mp3` — **367 native free-sample MP3s** (Sulafat · 24 kHz mono 48 kbps · loudnorm −16 LUFS · 20/60 ms trim · 3.5 MB): Survival 29 situations (base 9 × 6 · ext2 10 × 5 · ext3 10 × 3–5 = 100 clips · sv-airport-03 … sv-beach-03) · Vocab 23 categories × (word + example) · Patterns 30 SAMPLE patterns × 2 examples + first 26 PRO beginner patterns (pt-b-11 … 36 × 2 = 52 clips) · Vibe first 4 sets × 3 temperatures · Rizz all 6 · Regional 4 regions × 2 × (Tagalog + regional) · Textbook first 4 × (textbook + real) · Glue Words all 15 × (word + example) — mapped by exact Tagalog text in `app.js` `SAMPLE_AUDIO_MAP` (367 keys → 367 clips). Mapped text always plays `<audio>` first at 1.0x / 0.8x (playbackRate, also 0.75x) and 🔁 3x loop; unmapped text falls back to the existing `fil-PH` voice-first TTS.
- ☁️ **Backblaze B2 PRO MP3s (16,298 clips, 2027-01-02 · 1호기 500 + 2호기 1,000 + 3호기 1,000 + 4호기 1,000 + 5호기 70 Rizz + 6호기 150 Vibe + 7호기 1,000 + 8호기 1,000 + 9호기 1,000 + 10호기 1,000 + 11호기 1,000 + 12호기 1,000 + 13호기 1,000 + 14호기 1,000 + 15호기 1,000 + 16호기 217 + 17호기 1,000 + 18호기 1,000 + 19호기 1,000 + P0 맛보기(SAMPLE) 누락 Wave 1 161 [app.js?v=20270102p0sample1])** — bucket `malpop-audio` (Public · us-west-004 · CORS + Range) → `https://f004.backblazeb2.com/file/malpop-audio/tagalog/audio/b2/<id>.mp3` · **NOT stored in this repo** (GitHub Pages stays light) · voice `fil-PH-BlessicaNeural` (edge-tts · 24 kHz mono 48 kbps · loudnorm −16 LUFS · 20/60 ms trim)
  - **1호기 500**: Survival 188 (all PRO of the 9 base situations `sv-airport-07` … `sv-emergency-20` + `sv-airport-031`·`032`) + Patterns 312 (156 patterns × 2 examples: `pt-b-37…100` · `pt-t-11…100` · `pt-p-11…16`)
  - **2호기 1,000**: Survival 508 (`data-survival-pack2.js` PRO continuation `sv-airport-033` … `sv-cafe-110` — airport 83 · immigration 85 · hotel 85 · restaurant 85 · taxi 85 · cafe 85) + Patterns 492 (246 patterns × both examples: `pt-p-17…100` excl. `pt-p-88` = 83 polite + `pt-b-101…263` = 163 beginner) · ASR sample 150/150 ≥ 0.75 (median 0.979 · min 0.784)
  - **3호기 1,000**: Survival 438 (`data-survival-pack2.js` remainder `sv-shopping-031` … `sv-emergency-100` = 249 — shopping 84 · hospital 85 · emergency 80, completes pack2 — + `data-survival-ext2.js` PRO `sv-nightlife-06` … `sv-post-100` = 189 — nightlife 95 · post 94) + Patterns 562 (281 patterns × both examples: `pt-b-264` … `pt-b-544` — beginner) · ASR sample 150/150 ≥ 0.75 (median 1.000 · min 0.750)
  - **4호기 1,000**: Survival 760 (`data-survival-ext2.js` remainder `sv-rent-06` … `sv-wedding-100` = 759 — rent 95 · salon 95 · boats 94 (`sv-boat-33` skipped, text already mapped) · church 95 · delivery 95 · accident 95 · paperwork 95 · wedding 95, completes ext2 PRO — + `data-survival-ext3.js` PRO `sv-bank-06` = 1, bank begins) + Patterns 240 (120 patterns × both examples: `pt-b-545` … `pt-b-664` — beginner) · ASR sample 150/150 ≥ 0.75 (median 0.981 · min 0.789 · `sv-rent-33` retake spelled `si-si-ti-vi`)
  - **5호기 70**: 💘 Rizz +70 (`rz-cute-11` … `rz-classy-33` — 100-line Rizz expansion · 34 cute · 33 smooth · 33 classy · all PRO) · ASR sample 90/90 ≥ 0.75 (median 1.000 · min 0.902)
  - **6호기 150**: 🌡️ Vibe +150 (`vb-family-01-cas` … `vb-online-05-for` — `data-vibe-2.js` 10 new categories × 5 sets × casual/polite/formal · 10 SAMPLE / 40 PRO sets · fil-PH-BlessicaNeural · 24 kHz mono 48 kbps · loudnorm −16 LUFS) · ASR 150/150 ≥ 0.75 (median 0.974 · min 0.758)
  - **7호기 1,000 (B2 5차)**: Survival 948 (`data-survival-ext3.js` PRO continuation `sv-bank-07` … `sv-beach-99` — bank 94 · school-parents 95 · gym 95 · car 95 · police 95 · office 95 · vet 95 · online 95 · camping 95 · beach 94 · `sv-beach-100` held for the next wave) + Patterns 52 (26 patterns × both examples: `pt-b-665` … `pt-b-690` — beginner) · ASR sample 150/150 ≥ 0.75 (median 0.978 · min 0.769 · retakes `sv-office-55` 「Walumpu porsiyento…」 · `sv-car-97` 「…tatlumpu at dalawa.」)
  - **8호기 1,000 (B2 6차)**: Survival 1 (`sv-beach-100` 「Bawal po ba ang aso sa beach?」 — completes `data-survival-ext3.js` PRO · all 2,846 Survival PRO cards mapped) + Patterns 999 (499 patterns × both examples `pt-b-691` … `pt-b-1189` = 998 + `pt-b-1190-ex1` · beginner · `pt-b-1190-ex2` is the next cursor) · ASR sample 150/150 ≥ 0.75 (median 0.985 · min 0.820 · retakes 0)
  - **9호기 1,000 (B2 7차)**: Patterns 1,000 (PRO only · beginner 421 + travel 579) — `pt-b-1190-ex2` 「Kailangan nilang magbasa bukas.」 + `pt-b-1191` … `pt-b-1400` × both examples (210 patterns = 420) + `pt-t-101` … `pt-t-389` × both examples (289 patterns = 578) + `pt-t-390-ex1` 「Kumanta ako sa istasyon kanina.」 (1) · `pt-t-390-ex2` is the next cursor · ASR sample 150/150 ≥ 0.75 · 150/150 ≥ 0.80 (median 0.972 · mean 0.957 · min 0.811 · retake `pt-t-276-ex1` spelled `el-ar-ti`)
  - **10호기 1,000 (B2 8차)**: Patterns 1,000 (PRO only · travel 1,000) — `pt-t-390-ex2` 「Kumanta ako sa ospital kanina.」 + `pt-t-391` … `pt-t-889` × both examples (499 patterns = 998) + `pt-t-890-ex1` 「Puwede ba silang bumili sa istasyon?」 (1) · `pt-t-890-ex2` is the next cursor · ASR sample 150/150 ≥ 0.75 · 150/150 ≥ 0.80 (median 0.985 · mean 0.979 · min 0.921 · retakes 0)
  - **11호기 1,000 (B2 9차)**: Patterns 1,000 (PRO only · travel 821 · polite 179) — `pt-t-890-ex2` 「Puwede ba silang bumili sa ospital?」 + `pt-t-891` … `pt-t-1300` × both examples (410 patterns = 820) + `pt-p-101` … `pt-p-191` × both examples excl. `pt-p-148` (89 patterns = 178; ex1 text already mapped) + `pt-p-191-ex1` 「Puwede po ba siyang magbasa?」 (1) · `pt-p-191-ex2` is the next cursor · ASR sample 150/150 ≥ 0.75 · 150/150 ≥ 0.80 (median 0.986 · mean 0.982 · min 0.892 · retakes 0)
  - **12호기 1,000 (B2 10차)**: Patterns 1,000 (PRO only · polite 1,000) — `pt-p-191-ex2` 「Pasensya na, puwede po ba siyang magbasa?」 + `pt-p-192` … `pt-p-690` × both examples (499 patterns = 998) + `pt-p-691-ex1` 「Nasaan po ang pangalan?」 (1) · `pt-p-691-ex2` is the next cursor · ASR sample 150/150 ≥ 0.75 · 150/150 ≥ 0.80 (median 1.000 · min 0.836 · retakes 0)
  - **13호기 1,000 (B2 11차)**: Patterns 1,000 (PRO only · polite 1,000) — `pt-p-691-ex2` 「Pasensya na, nasaan po ang pangalan?」 + `pt-p-692` … `pt-p-1197` × both examples excl. `pt-p-701`·`704`·`741`·`792`·`864`·`877`·`971` (499 patterns = 998) + `pt-p-1198-ex1` 「Gaano katagal po ang tiket?」 (1) · `pt-p-1198-ex2` is the next cursor · ASR sample 150/150 ≥ 0.75 · 150/150 ≥ 0.80 (median 1.000 · min 0.833 · retakes 0)
  - **14호기 1,000 (B2 12차)**: Patterns 1,000 (PRO only · polite 205 · daily 795) — `pt-p-1198-ex2` 「Pasensya na, gaano katagal po ang tiket?」 + `pt-p-1199` … `pt-p-1300` × both examples (102 patterns = 204) + `pt-d-1` … `pt-d-397` × both examples (397 patterns = 794) + `pt-d-398-ex1` 「Kailangan kong walisin ang sahig mamaya.」 (1) · `pt-d-398-ex2` is the next cursor · ASR sample 150/150 ≥ 0.75 · 150/150 ≥ 0.80 (median 0.988 · min 0.882 · retakes 0)
  - **15호기 1,000 (B2 13차)**: Patterns 1,000 (PRO only · daily 1,000 · 🏠 Daily life) — `pt-d-398-ex2` 「Kailangan kong walisin ang sahig mamaya. Salamat po.」 + `pt-d-399` … `pt-d-897` × both examples (499 patterns = 998) + `pt-d-898-ex1` 「Pagkatapos magtrabaho, ako ay nag-iisip.」 (1) · `pt-d-898-ex2` is the next cursor · ASR sample 150/150 ≥ 0.75 · 150/150 ≥ 0.80 (median 0.982 · min 0.836 · retakes in sample: `pt-d-459-ex1` slower prosody)
  - **16호기 217 (B2 14차 피날레 · Patterns PRO 100%)**: Patterns 217 — every last unmapped PRO example: daily 205 (`pt-d-898-ex2` 「Pagkatapos magtrabaho, ako ay nag-iisip. Salamat po.」 + `pt-d-899` … `pt-d-1000` × both examples = 102 patterns) + polite leftover 9 (`pt-p-88`·`148`·`701`·`704`·`741`·`792`·`864`·`877`·`971` ex2) + travel leftover 3 (`pt-t-51`·`56`·`57` ex2) · **ASR 217/217 ≥ 0.80** (median 0.987 · min 0.840 · retakes `pt-d-899-ex1` · `pt-d-966-ex1` · `pt-d-998-ex1` · `pt-d-944-ex1` slower prosody) · B2 12,937 objects · total **13,439 clips**
  - **17호기 1,000 (B2 15차 · Vibe·Rizz·Glue PRO 100% + Textbook 489)**: next unmapped PRO pools, 0 overlap with the 13,304 existing keys — Vibe **119** (`data-vibe.js` first-50 situations PRO 40 × casual/polite/formal · `vb-greeting-02-lv0` 「Hi, ako si Ana. Kumusta?」 … `vb-conflict-05-lv2` · `vb-thanks-02-lv1` already mapped) + Rizz **24** (`rz-cute-03` … `rz-classy-10`) + Textbook **489** (`tb-14-tb` 「Gusto ko po sanang mag-order ng adobo.」 … `tb-260-real` 「Uulan ba ngayon?」 · 245 textbook + 244 real) + Glue Words **368** (`gw-004` 「kaya」 … `gw-200-ex` 「Sa tingin ko, darating siya.」 · 183 words + 185 examples) · **ASR sample 150/150 ≥ 0.80** (median 0.988 · min 0.857 · raw 144/150 → 5 context-prompt re-transcriptions + 3 pronunciation-spelling retakes `gw-130` no-on · `tb-33-real` Oh-o naman! · `tb-47-real` Shush, tahimik!) · 78 TTS-normalised (74 po↔ka pair lines + 4 em dash) · B2 13,937 objects · total **14,439 clips** · next cursor `tb-261-real` 「Ang init-init!」
  - **18호기 1,000 (B2 16차 · Textbook PRO 100% + Vocab PRO 시작 · 15K 돌파)**: next unmapped PRO pools, 0 overlap with the 14,304 existing keys — Textbook leftover **29** (`tb-261-real` 「Ang init-init!」 … `tb-275-real` 「Wait lang, iniisip ko pa.」 · 15 real + 14 textbook · `tb-261-tb` 「Napakataas po ng temperatura ngayon.」 already speaks as `tb-57-tb`) + Vocab **971** (`voc-greet-06` 「salamat po」 … `voc-noun-061` 「may-ari」 · 486 words + 485 examples = 485 complete word+example pairs + 1 word (`voc-noun-061`) · 20 PRO items skipped whole because their word or example text was already spoken — `voc-greet-11` sorry · `voc-greet-15` hindi po · `voc-greet-16` sige · `voc-greet-18` magandang umaga · `voc-greet-21` magandang gabi · `voc-greet-22` paalam · `voc-greet-46` teka · `voc-greet-50` talaga · `voc-time-14` ngayon · `voc-time-15` mamaya · `voc-time-16` bukas · `voc-time-17` kahapon · `voc-time-18` kanina · `voc-time-50` madalas · `voc-food-23` asin · `voc-travel-13` pamasahe · `voc-feel-06` gutom · `voc-verb-16` magbasa · `voc-verb-21` tumulong · `voc-noun-032` bilang) · **ASR sample 150/150 ≥ 0.80** (median 1.000 · min 0.800 · raw 143/150 → 7 context-prompt re-transcriptions, retakes 0) · 0 TTS-normalised (keys spoken exactly as written) · B2 14,937 objects · total **15,439 clips** · next cursor `voc-noun-061-ex` 「Hindi po ba kayo ang may-ari ng bahay na ito?」
  - **19호기 1,000 (B2 17차 · Vocab PRO part 2 · 타갈로그어 16K 완주)**: Vocab PRO continued from cursor `voc-noun-061-ex` 「Hindi po ba kayo ang may-ari ng bahay na ito?」 — **1,000 clips = 500 words + 500 examples** (`voc-noun-061-ex` … `voc-noun-561` 「katungkulan」 · 499 complete word+example pairs + the example of `voc-noun-061` (word spoken in 18호기) + the word of `voc-noun-561` · all PRO `noun` items, 0 skipped, 0 overlap with the 15,304 existing keys) · **ASR sample 150/150 ≥ 0.80** (median 1.000 · min 0.833 · raw 140/150 → 9 context-prompt re-transcriptions + 1 pronunciation-spelling retake `voc-noun-350` 「bili」 → tts `bihlee`, prompt 1.000 · plain 0.667) · TTS-normalised 1 clip (only the retake) · B2 15,937 objects · total **16,439 clips** · next cursor `voc-noun-561-ex` 「Ito ang katungkulan na hinahanap ko.」
  - mapped by exact Tagalog text in `app.js` `B2_AUDIO_MAP` (15,937 keys) and mirrored in `audio/b2_map.json`. Playback order: **repo-local `audio/sample/<id>.mp3` (`SAMPLE_AUDIO_MAP` · 367) first → B2 stream (`B2_AUDIO_MAP` · 15,937) → smart `fil-PH` TTS**.
- `assets/` — 3D Philippine-flag Malpopi (WebP 256/512/mascot), favicons, PWA icons, `og-card.png` (1200×630 · v2.1 · 16,000)
- `privacy.html` (10 UI languages) · `manifest.json` · `capacitor.config.json` (`com.onvia.malpoptagalog`) · `CNAME` (`tl.malpop.com`) · `robots.txt` · `sitemap.xml`
- `qa/verify_16000.py` — local QA (Playwright 1280×900 + 390×844) · `qa/verify_live_16000.py` — live QA on https://tl.malpop.com/

- **`qa/verify_biz200.py`** — **v2.1b Business 200 QA** (local / live) — 💼 `data-business-200.js` 200 lines (5 × 40 · 20 SAMPLE / 180 PRO) · multiples 0 · ☁️ `B2_AUDIO_MAP` 16,137 keys (+200 = `audio/b2_map.json` mirror) · B2 GET 200 + real `<audio>` playback (bz-001 · bz-041 · bz-200) · 10-language UI (en/ko/ja) 200 · 🔍 Global Search 16,320 · desktop 1280 + mobile 390 overflow 0 · console 0 · tofu 0

## Local run & QA

```bash
python3 -m http.server 8790            # http://127.0.0.1:8790/
python3 qa/verify_sit_accordion_20270102.py # 🧳 Travel Survival v3.0 accordion (68 checks · local) · --live for https://tl.malpop.com/
python3 qa/verify_biz200.py                      # 💼 Business Tagalog 200 + B2 16,137 + Search 16,320 (local)
python3 qa/verify_biz200.py --live --shot        # same against https://tl.malpop.com/ + proof screenshot
python3 qa/verify_16000.py             # 16,000 checks → qa/out/report_16000.txt
python3 qa/verify_live_16000.py        # live QA + evidence downloads/malpop-tl-16k-live-2026-12-30.png
python3 qa/verify_b2pro500.py          # ☁️ 1호기 +500 PRO on Backblaze B2 QA (26 checks · B2 500 URL HEAD + CORS + Playwright local)
python3 qa/verify_b2pro500.py --live   # same against https://tl.malpop.com/ (app.js?v=20261230b2pro500)
python3 qa/verify_b2pro1500.py         # ☁️ 2호기 QA — B2_AUDIO_MAP 1,500 (repo + S3 ListObjectsV2 Class C + UI, no per-file HEAD)
python3 qa/verify_b2pro1500.py --http  # + 4 anchor HEAD + CORS preflight (Class B)
python3 qa/verify_b2pro1500.py --play  # LOCAL + real <audio> B2 playback
python3 qa/verify_b2pro1500.py --live --play --http   # full LIVE QA on https://tl.malpop.com/ (app.js?v=20261230b2pro1500)
python3 qa/verify_b2pro2500.py         # ☁️ 3호기 QA — B2_AUDIO_MAP 2,500 (repo + S3 ListObjectsV2 Class C + UI, no per-file HEAD)
python3 qa/verify_b2pro2500.py --http  # + 3 anchor HEAD + CORS preflight (Class B)
python3 qa/verify_b2pro2500.py --play  # LOCAL + real <audio> B2 playback
python3 qa/verify_b2pro2500.py --live --play --http   # full LIVE QA on https://tl.malpop.com/ (app.js?v=20261230b2pro2500)
python3 qa/verify_b2pro3500.py         # ☁️ 4호기 QA — B2_AUDIO_MAP 3,500 (repo + S3 ListObjectsV2 Class C + UI, no per-file HEAD)
python3 qa/verify_b2pro3500.py --http  # + 3 anchor HEAD + CORS preflight (Class B)
python3 qa/verify_b2pro3500.py --play  # LOCAL + real <audio> B2 playback
python3 qa/verify_b2pro3500.py --live --play --http   # full LIVE QA on https://tl.malpop.com/ (app.js?v=20261230b2pro3500 — archived wave 4)
python3 qa/verify_rizz100.py           # 💘 Rizz 100 + home CTA + B2 +70 Rizz QA (local, B2 URLs aborted → 0 Class B)
python3 qa/verify_rizz100.py --b2      # + S3 ListObjectsV2 (Class C) 3,720 objects
python3 qa/verify_rizz100.py --play    # + real <audio> B2 playback (rz-cute-11 1.0x / 0.8x)
python3 qa/verify_rizz100.py --live --play --b2   # LIVE QA on https://tl.malpop.com/ (app.js?v=20261230rizz100)
python3 qa/verify_vibe100.py           # 🌡️ Vibe 100 sets + 20 categories + B2 +150 Vibe QA (local, B2 URLs aborted)
python3 qa/verify_vibe100.py --play    # + real <audio> B2 playback (vb-family-02 1.0x / 0.8x)
python3 qa/verify_vibe100.py --live --play --b2   # LIVE QA on https://tl.malpop.com/ (app.js?v=20261230vibe100 · 3,720 objects)
python3 qa/verify_b2pro4720.py         # ☁️ B2 5차 (+1,000 · 7호기) QA — B2_AUDIO_MAP 4,720 (repo + S3 ListObjectsV2 Class C + UI, no per-file HEAD)
python3 qa/verify_b2pro4720.py --http  # + 3 anchor HEAD + CORS preflight (Class B)
python3 qa/verify_b2pro4720.py --play  # LOCAL + real <audio> B2 playback
python3 qa/verify_b2pro4720.py --live --play --http   # full LIVE QA on https://tl.malpop.com/ (app.js?v=20261230b2pro4720)
python3 qa/verify_b2pro5720.py         # ☁️ B2 6차 (+1,000 · 8호기) QA — B2_AUDIO_MAP 5,720 (repo + S3 ListObjectsV2 Class C + UI, no per-file HEAD)
python3 qa/verify_b2pro5720.py --http  # + 3 anchor HEAD + CORS preflight (Class B)
python3 qa/verify_b2pro5720.py --play  # LOCAL + real <audio> B2 playback
python3 qa/verify_b2pro5720.py --live --play --http   # full LIVE QA on https://tl.malpop.com/ (app.js?v=20261231b2pro5720)
python3 qa/verify_b2pro6720.py         # ☁️ B2 7차 (+1,000 · 9호기) QA — B2_AUDIO_MAP 6,720 (repo + S3 ListObjectsV2 Class C + UI, no per-file HEAD)
python3 qa/verify_b2pro6720.py --http  # + 3 anchor HEAD + CORS preflight (Class B)
python3 qa/verify_b2pro6720.py --play  # LOCAL + real <audio> B2 playback
python3 qa/verify_b2pro6720.py --live --play --http   # full LIVE QA on https://tl.malpop.com/ (app.js?v=20261231b2pro6720)
python3 qa/verify_b2pro7720.py         # ☁️ B2 8차 (+1,000 · 10호기) QA — B2_AUDIO_MAP 7,720 (repo + S3 ListObjectsV2 Class C + UI, no per-file HEAD)
python3 qa/verify_b2pro7720.py --http  # + 3 anchor HEAD + CORS preflight (Class B)
python3 qa/verify_b2pro7720.py --play  # LOCAL + real <audio> B2 playback
python3 qa/verify_b2pro7720.py --live --play --http   # full LIVE QA on https://tl.malpop.com/ (app.js?v=20261231b2pro7720)
python3 qa/verify_b2pro8720.py         # ☁️ B2 9차 (+1,000 · 11호기) QA — B2_AUDIO_MAP 8,720 (repo + S3 ListObjectsV2 Class C + UI, no per-file HEAD)
python3 qa/verify_b2pro8720.py --http  # + 3 anchor HEAD + CORS preflight (Class B)
python3 qa/verify_b2pro8720.py --play  # LOCAL + real <audio> B2 playback
python3 qa/verify_b2pro8720.py --live --play --http   # full LIVE QA on https://tl.malpop.com/ (app.js?v=20261231b2pro8720 — archived wave 9)
python3 qa/verify_b2pro9720.py         # ☁️ B2 10차 (+1,000 · 12호기) QA — B2_AUDIO_MAP 9,720 (repo + S3 ListObjectsV2 Class C + UI, no per-file HEAD)
python3 qa/verify_b2pro9720.py --http  # + 3 anchor HEAD + CORS preflight (Class B)
python3 qa/verify_b2pro9720.py --play  # LOCAL + real <audio> B2 playback
python3 qa/verify_b2pro9720.py --live --play --http   # full LIVE QA on https://tl.malpop.com/ (app.js?v=20261231b2pro9720 — archived wave 10)
python3 qa/verify_b2pro10720.py         # ☁️ B2 11차 (+1,000 · 13호기) QA — B2_AUDIO_MAP 10,720 (repo + S3 ListObjectsV2 Class C + UI + hermes MORE regression, no per-file HEAD)
python3 qa/verify_b2pro10720.py --http  # + 3 anchor HEAD + CORS preflight (Class B)
python3 qa/verify_b2pro10720.py --play  # LOCAL + real <audio> B2 playback
python3 qa/verify_b2pro10720.py --live --play --http   # full LIVE QA on https://tl.malpop.com/ (app.js?v=20270101b2pro10720 — archived wave 11)
python3 qa/verify_b2pro11720.py         # ☁️ B2 12차 (+1,000 · 14호기) QA — B2_AUDIO_MAP 11,720 (repo + S3 ListObjectsV2 Class C + UI + hermes MORE regression, no per-file HEAD)
python3 qa/verify_b2pro11720.py --http  # + 3 anchor HEAD + CORS preflight (Class B)
python3 qa/verify_b2pro11720.py --play  # LOCAL + real <audio> B2 playback
python3 qa/verify_b2pro11720.py --live --play --http   # full LIVE QA on https://tl.malpop.com/ (app.js?v=20270101b2pro11720 — archived wave 12)
python3 qa/verify_b2pro12720.py         # ☁️ B2 13차 (+1,000 · 15호기) QA — B2_AUDIO_MAP 12,720 (repo + S3 ListObjectsV2 Class C + UI + hermes MORE regression, no per-file HEAD)
python3 qa/verify_b2pro12720.py --http  # + 3 anchor HEAD + CORS preflight (Class B)
python3 qa/verify_b2pro12720.py --play  # LOCAL + real <audio> B2 playback
python3 qa/verify_b2pro12720.py --live --play --http   # full LIVE QA on https://tl.malpop.com/ (app.js?v=20270101b2pro12720 — archived wave 13)
python3 qa/verify_b2pro12937.py         # ☁️ B2 14차 피날레 (+217 · 16호기 · Patterns PRO 100%) QA — B2_AUDIO_MAP 12,937 (repo + S3 ListObjectsV2 Class C + UI + hermes MORE regression, no per-file HEAD)
python3 qa/verify_b2pro12937.py --http  # + 3 anchor HEAD + CORS preflight (Class B)
python3 qa/verify_b2pro12937.py --play  # LOCAL + real <audio> B2 playback
python3 qa/verify_b2pro12937.py --live --play --http   # full LIVE QA on https://tl.malpop.com/ (app.js?v=20270101b2pro12937 — archived wave 14)
python3 qa/verify_b2pro13937.py         # ☁️ B2 15차 (+1,000 · 17호기 · Vibe·Rizz·Glue PRO 100% + Textbook 489) QA — B2_AUDIO_MAP 13,937 (repo + S3 ListObjectsV2 Class C + UI + hermes MORE regression, no per-file HEAD)
python3 qa/verify_b2pro13937.py --http  # + 3 anchor HEAD + CORS preflight (Class B)
python3 qa/verify_b2pro13937.py --play  # LOCAL + real <audio> B2 playback
python3 qa/verify_b2pro13937.py --live --play --http   # full LIVE QA on https://tl.malpop.com/ (app.js?v=20270101b2pro13937 — archived wave 15)
python3 qa/verify_b2pro14937.py         # ☁️ B2 16차 (+1,000 · 18호기 · Textbook PRO 100% + Vocab 971 · 15K 돌파) QA — B2_AUDIO_MAP 14,937 (repo + S3 ListObjectsV2 Class C + UI + hermes MORE regression, no per-file HEAD)
python3 qa/verify_b2pro14937.py --http  # + 3 anchor HEAD + CORS preflight (Class B)
python3 qa/verify_b2pro14937.py --play  # LOCAL + real <audio> B2 playback
python3 qa/verify_b2pro14937.py --live --play --http   # full LIVE QA on https://tl.malpop.com/ (app.js?v=20270101b2pro14937 — archived wave 16)
python3 qa/verify_b2pro15937.py         # ☁️ B2 17차 (+1,000 · 19호기 · Vocab 1,000 · 타갈로그어 16K 완주) QA — B2_AUDIO_MAP 15,937 (repo + S3 ListObjectsV2 Class C + UI + hermes MORE regression, no per-file HEAD)
python3 qa/verify_b2pro15937.py --http  # + 3 anchor HEAD + CORS preflight (Class B)
python3 qa/verify_b2pro15937.py --play  # LOCAL + real <audio> B2 playback
python3 qa/verify_b2pro15937.py --live --play --http   # full LIVE QA on https://tl.malpop.com/ (app.js?v=20270101onvia1)
```

Deploy target: GitHub Pages + custom domain `tl.malpop.com` (CNAME included).

  - **18호기 200 (2027-01-02 · 💼 Business Tagalog 200 — new pack)**: `bz-001` … `bz-200` (email 40 · meeting 40 · schedule 40 · negotiation 40 · titles 40 · 20 SAMPLE / 180 PRO · 100% original · duplicates 0 vs every other tab) · first `bz-001` 「Mahal na kliyente, sumusulat po ako upang kumpirmahin ang ating pulong bukas.」 · last `bz-200` 「Lubos na gumagalang, nawa'y magkaroon po kayo ng masaganang taon sa trabaho.」 · fil-PH-BlessicaNeural 24 kHz mono 48 kbps · loudnorm −16 LUFS · 200/200 mp3 · 3,568,992 B · 0.92–4.81 s (median 2.79 s) · bad 0 · ID3 0 · md5 unique 200 · ASR faster-whisper small (tl) 200/200 ≥ 0.80 (median 0.978 · mean 0.973 · min 0.885 · no retake) · B2 `tagalog/audio/b2/bz-001..bz-200.mp3` PUT 200/200 (ETag == md5) · ListObjectsV2 → 16,157 objects · 191,373,792 B (missing 0 · mismatch 0 · extra 0) · `B2_AUDIO_MAP` 16,137 keys · 🔍 Global Search 16,320 · `app.js?v=20270102biz200b`
