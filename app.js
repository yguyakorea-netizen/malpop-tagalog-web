/* MalPop Tagalog v2.1 — app logic · 16,120-item edition (Vocab 7,000 · Patterns 5,000 · Survival 3,000)
   Pure vanilla JS. No external requests, no CDN (Web Speech API only).
   Data files: data-pron.js (45) · data-vocab.js (500 · 10 categories) · data-vibe.js (50) + data-vibe-2.js (+50 → 100) · data-rizz.js (100) ·
   data-patterns.js (300 = 3 levels × 100 · 600 examples) · data-survival.js (240, 9 situations + Klook affiliate banner) ·
   data-regional.js (100, Tagalog vs Taglish · Cebuano/Bisaya · Ilocano · Hiligaynon) · data-textbook.js (60) · data-connectors-100.js lazy (100) ·
   TTS: Web Speech API (fil-PH + 10 UI-locale voices for hands-free meanings). */
(function () {
  'use strict';

  /* ═══════════════ i18n — 10 learner UI languages: en · ko · ja · zh · es · vi · th · fr · de · pt ═══════════════ */
  var I18N = 
{
    "en": {"wpText": "tl.malpop.com · v2.1", "langAria": "Learner language", "searchBtn": "Search", "searchAria": "Search all tabs", "streakOne": "🔥 Day 1 streak", "streakMany": "🔥 {n}-day streak", "heroTitle": "Speak real Tagalog,<br>one pop at a time.", "heroSub": "{pron} sounds · {voc} vocab · {vb} vibe · {rz} rizz · {pat} patterns · {surv} survival · {rg} Tagalog vs Taglish · {tb} textbook vs real · {gw} glue words", "phonTitle": "Easy Phonetic", "phonSample": "« sa-LA-mat » style", "phonAria": "Easy Phonetic", "tabPron": "🔤 Sounds ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Patterns ({pat})", "tabSurvival": "🧳 Survival ({surv})", "tabRegional": "🌍 Tagalog vs Taglish · Bisaya ({rg})", "tabTextbook": "📚 Textbook vs Real ({tb})", "tabQuiz": "🎮 Quiz · 5 LV", "tabAria": "Modes", "pronTitle": "Pronunciation, stress & ng/po — {pron} sounds", "pronSub": "A · E · I · O · U · glottal stop (impit) · ng · malumay / malumi / mabilis / maragsa · po & opo — with 1.0x / 0.8x / 🔁 3x MP3 · TTS.", "pronAll": "All · {n}", "pronIpa": "IPA", "pronSay": "Say it", "pronTip": "How to make the sound", "pronEx": "Example sentences", "pronPick": "Tap a sound tile to hear it.", "pronFoot": "Tip: don't try to say every word perfectly — link the words together like a native. Tap any tile to hear it at 1.0x or 0.8x, or loop it 3 times.", "pronG": "Sound group", "vocTitle": "Vocab — {voc} essential words", "vocSub": "33 categories · 7,000 high-frequency words ({voc}) — 10 classic topics, 3,173 nouns, 800 adjectives, 77 adverbs, 1,000 words in 10 themed packs (health, law, farm, tools, kids, media, wedding, nature, money, sports) and 1,000 more in 10 everyday packs (clothes, kitchen, school, animals, weather, music, party, romance, character, faith). Tap 🔊 to hear the word, then the example at 1.0x or 0.8x. ⭐ saves for later.", "vocSearch": "Search Tagalog or your language…", "vocAll": "All · {n}", "vocSaved": "⭐ Saved · {n}", "vocCount": "{n} words", "vocCountOne": "1 word", "vocExLabel": "EXAMPLE", "vocEmptySearch": "No words match your search. Try another word.", "vocEmptySaved": "No saved words yet — tap ⭐ on any word to keep it here.", "vocEmptyCat": "No words in this category yet.", "metaHint": "{s} SAMPLE · {p} PRO · tap 🔊 to hear it", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIP", "noteTag": "NOTE", "vibeTag": "VIBE", "listen": "Listen 1.0x", "slow": "Slow 0.8x", "survLock": "🔒 Unlock with MalPop Pro", "survSavedOn": "Saved to your list ⭐", "survSavedOff": "Removed from saved", "survMore": "Show more · {n} left", "starAria": "Save", "starAriaOn": "Remove from saved", "catAllDesc": "Every category in one list — filter by situation or search in your language.", "catSavedDesc": "Your starred items stay on this device (localStorage).", "vibeTitle": "Vibe Slider — {vb} temperature trios", "vibeSub": "One situation at three temperatures: casual → polite → formal. Drag the slider and hear the difference.", "vibeSegAria": "Vibe section", "vibeSegSlider": "🌡️ Slider · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzCtaSub": "Sweet & flirty compliments — tap to open", "rizzCtaAria": "Open Rizz lines", "vibeCount": "{n} situations", "vibeCountOne": "1 situation", "vibeEmpty": "No situations in this category yet.", "vibeLvCasual": "Lv 1 · Casual", "vibeLvPolite": "Lv 2 · Polite", "vibeLvFormal": "Lv 3 · Formal", "vibeLvCasualSub": "friends · relaxed", "vibeLvPoliteSub": "polite · everyday", "vibeLvFormalSub": "formal · business", "vibeSliderAria": "Temperature: casual, polite or formal", "rizzTitle": "💘 Compliments & Openers — {rz} lines", "rizzSub": "Wholesome compliments and openers in 3 vibes: cute · smooth · classy. Each card tells you when to use it.", "rizzAll": "All · {n}", "rizzSaved": "⭐ Saved · {n}", "rizzCount": "{n} lines", "rizzCountOne": "1 line", "rizzTip": "WHEN TO USE", "rizzEmpty": "No lines in this vibe yet.", "vibeLabBtn": "🌡️ Vibe Lab Quiz", "patTitle": "Core Patterns — {pat} formulas", "patSub": "Beginner {patB} · Travel/Daily {patT} · Polite/Business {patE} · Daily life {patD}. Swap the slots and speak — every pattern comes with two plug-and-play examples.", "patPillAll": "All · {n}", "patSearch": "Search patterns or examples…", "patCount": "{n} patterns", "patCountOne": "1 pattern", "patSlotTag": "SLOT", "patNuanceTag": "NUANCE", "patAllDesc": "All four levels in one list — filter by level, or search in Tagalog or your language.", "patEmptySearch": "No patterns match your search. Try another word.", "survTitle": "Travel Survival — {surv} phrases", "survSub": "29 real-life situations — airport, immigration, hotel, restaurant, taxi, café, shopping, hospital, emergency, nightlife, post office, renting, salon, boats, church, delivery, accidents, paperwork, weddings, bank, school & parents, gym, car & fuel, police & barangay, office & work, vet & pets, online & apps, camping, beach & island. Tap 🔊 to listen, 🐢 for slow, ⭐ to save.", "survAll": "All · {n}", "survSaved": "⭐ Saved · {n}", "survSearch": "Search Tagalog or your language…", "survClear": "Clear search", "survCount": "{n} phrases", "survCountOne": "1 phrase", "survEmptySearch": "No phrases match your search. Try another word.", "survEmptySaved": "No saved phrases yet — tap ⭐ on any phrase to keep it here.", "survEmptyCat": "No phrases in this category yet.", "dialTitle": "Tagalog vs Taglish · Cebuano/Bisaya · Ilocano · Hiligaynon — {rg} comparisons", "dialSub": "Pure Tagalog vs everyday Manila Taglish, Cebuano/Bisaya, Ilocano and Hiligaynon (Ilonggo). Same meaning, different words — and sounds.", "dialAll": "All · {n}", "dialMeaning": "What it means", "dialEmpty": "No comparisons in this region yet.", "dialUs": "Tagalog", "textbookTitle": "Textbook vs Real Tagalog — {tb} cards", "textbookSub": "What the textbook teaches… and what native speakers actually say. Original lines only.", "textbookTextbook": "Textbook", "textbookReal": "Real life", "quizTitle": "5-Level Survival Quiz", "quizSub": "Five levels, 8 questions each: vocab → café & shopping → travel & hotel → regional Tagalog → textbook vs real. Instant feedback and a shareable result card.", "quizLvBadge": "LV {n}", "quizLv1Name": "Vocabulary", "quizLv2Name": "Café & Shopping", "quizLv3Name": "Travel & Hotels", "quizLv4Name": "Regional Tagalog", "quizLv5Name": "Textbook vs Real", "quizLv1Desc": "8 questions · what does this word mean?", "quizLv2Desc": "8 questions · order, pay and shop", "quizLv3Desc": "8 questions · airports, hotels and taxis", "quizLv4Desc": "8 questions · what would a local say?", "quizLv5Desc": "8 questions · what would a native really say?", "quizStart": "Start", "quizBest": "Best {s}/{n}", "quizNoBest": "Not played yet", "quizBack": "Back to levels", "quizQof": "{i} / {n}", "quizScore": "Score {s}", "quizPromptMeaning": "What does this mean?", "quizPromptPhrase": "Which phrase do you use here?", "quizPromptWord": "Which word means “{m}”?", "quizPromptRegional": "How would a {r} speaker say this?", "quizPromptTextbook": "What would a native speaker really say?", "quizCorrect": "Correct! 🎉", "quizWrong": "Not quite — the answer is highlighted.", "quizNext": "Next →", "quizSeeResult": "See result →", "quizResultTitle": "Level complete!", "quizResultScore": "{s} / {n} correct", "quizResultPerfect": "Flawless! You speak like a local.", "quizResultGreat": "Great — your Tagalog is really growing.", "quizResultGood": "Nice work — review the SAMPLE cards and try again.", "quizResultTry": "Good start — browse the tab and come back stronger.", "quizShare": "Share result", "quizShareCopied": "Copied to clipboard!", "quizPlayAgain": "Play again", "quizNextLevel": "Next level →", "quizAllLevels": "← All levels", "quizShareTitle": "MalPop Tagalog — Survival Quiz", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Perfect Score", "quizRankGreat": "Almost Perfect", "quizRankGood": "Travel Ready", "quizRankLow": "Rookie Explorer", "proTitle": "MalPop Pro", "proSub": "Unlock every PRO word, phrase, pattern, regional card, textbook-vs-real card, vibe set and rizz line.", "priceMonthly": "Monthly", "priceMonthlySub": "Cancel anytime", "priceYearly": "Yearly", "priceYearlySub": "7-day trial at launch · $4.17/mo", "saveBadge": "SAVE 40%", "priceLifetime": "Launch Lifetime", "priceLifetimeSub": "Launch price · keep forever", "perMo": "/mo", "perYr": "/yr", "once": "once", "proCta": "Pro opens at Google Play launch", "proFine": "This web preview is open to browse. Pro unlocks with Google Play billing when the app launches.", "proNoteGeneric": "PRO items unlock with MalPop Pro at launch. Everything marked SAMPLE is yours to explore now.", "qaUnlock": "QA preview: unlock everything on this device", "qaLock": "QA preview: lock again", "proUnlockedToast": "Pro preview is on — every PRO item is unlocked.", "proLockedToast": "Pro preview off — SAMPLE limits restored.", "soonToast": "Pro opens at launch — enjoy the SAMPLE items for now.", "close": "Close", "footTerms": "Terms: educational preview. SAMPLE items are open to browse; PRO items unlock with MalPop Pro. All phrases are original content, not copied from textbooks, shows or any publisher.", "footPrivacy": "Privacy Policy", "footContact": "Contact", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Tagalog v2.1", "ttsUnsupported": "Speech is not available on this browser — read the phonetic guide aloud instead.", "loop3": "🔁 3x", "loop3Aria": "Play 3 times: 1.0x, 0.8x, 1.0x", "loopStopAria": "Stop repeat", "gsearchTitle": "🔍 Search everything", "gsearchPh": "Search Tagalog or your language…", "gsearchHint": "{n} matches across all tabs", "gsearchEmpty": "No matches — try another word.", "gsearchStart": "Type a word in Tagalog or your language to search every tab at once.", "gsearchGo": "Open tab", "gsPron": "🔤 Sounds", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Patterns", "gsSurvival": "🧳 Survival", "gsRegional": "🌍 Tagalog vs Taglish · Bisaya", "gsTextbook": "📚 Textbook vs Real", "srcPron": "Sounds", "srcVocab": "Vocab", "srcSurvival": "Survival", "srcPatterns": "Patterns", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Tagalog vs Regional", "srcTextbook": "Textbook vs Real", "srcQuiz": "Quiz", "proNoteVocab": "PRO words ({vocP} of {voc}) unlock with MalPop Pro. {vocS} SAMPLE words are open now.", "proNoteVibe": "PRO vibe sets ({vbP} of {vb}) unlock with MalPop Pro. {vbS} SAMPLE sets — the first in every category — are open now.", "proNoteRizz": "PRO rizz lines ({rzP} of {rz}) open with MalPop Pro. The {rzS} SAMPLE lines (2 per group) are open right now.", "proNotePatterns": "PRO patterns ({patP} of {pat}) unlock with MalPop Pro. {patS} SAMPLE patterns are open now.", "proNoteSurvival": "PRO phrases ({survP} of {surv}) unlock with MalPop Pro. {survS} SAMPLE phrases — 5–6 in every category — are open now.", "proNoteRegional": "PRO regional cards ({rgP} of {rg}) unlock with MalPop Pro. {rgS} SAMPLE cards — 6 in every region — are open now.", "proNoteTextbook": "PRO textbook-vs-real cards ({tbP} of {tb}) unlock with MalPop Pro. {tbS} SAMPLE cards are open now.", "proF8t": "Vocabulary · Patterns · Survival · Regional · Textbook vs Real — every PRO card", "proF8s": "SAMPLE items are open now", "emgTitle": "Emergency numbers — tap to call", "emg911": "National Emergency Hotline · Police · Fire · Medical (911)", "emg999": "UK · Emergency (Police · Fire · Ambulance)", "emg112": "Emergency number 112 — Europe & many countries", "emgNote": "Tap to call from your phone. If you are in danger right now, call the local emergency number first.", "ewTitle": "9:16 travel emergency wallpaper", "ewSub": "Lock-screen size (1080×1920) with the emergency numbers, your allergies and your hotel address — saved as a PNG.", "ewPeanut": "No peanuts", "ewPork": "No pork", "ewShellfish": "No shellfish", "ewMild": "Mild · not spicy", "ewVeg": "Vegetarian", "ewPlacePh": "Hotel or address (optional)", "ewGen": "Generate wallpaper · save PNG", "ewPreviewAlt": "Emergency wallpaper preview", "ewSavedToast": "Emergency wallpaper PNG saved.", "ewDownload": "Download PNG", "ewShare": "Share", "ewShareTitle": "Share travel emergency wallpaper", "pronCount": "{n} sounds", "pronCountOne": "1 sound", "questAria": "Daily 3-minute quest", "questTitle": "🔥 Daily 3-Min Quest", "questProgress": "{n} / 3 done", "questListen": "Listen 3 times", "questSave": "Save 1 bookmark", "questQuiz": "Finish 1 quiz", "questDoneMsg": "🎉 Malpopi: today's 3-minute course is done! See you tomorrow.", "questStreak": "🔥 {n}-day streak", "questStreakZero": "🔥 Start today", "questFreezeTitle": "Weekly flame freeze — refills every Monday, used automatically if you miss a day", "questWeekAria": "This week's flame calendar", "questDays": "Mon,Tue,Wed,Thu,Fri,Sat,Sun", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Review", "questSrsDue": "Due today: {n}", "questNoDue": "Nothing due today", "srsKicker": "🔁 REVIEW NOTEBOOK · 1 · 3 · 7 · 14 DAYS", "srsTitle": "Meet it again", "srsSub": "Cards you miss or save come back on the right day — 1, 3, 7 and 14 days later.", "srsEmptyTitle": "No cards to review yet", "srsEmptyBody": "Tap ＋ Review on a card or miss a quiz question and it lands here automatically.", "srsDue": "Due today: {n}", "srsTotal": "{n} in your notebook", "srsProgress": "{i} / {n}", "srsShow": "Show meaning", "srsGood": "I remembered ✓", "srsForgot": "Still fuzzy ✗", "srsNext": "Next review in {n} days", "srsWrongNote": "It's okay — see you again tomorrow.", "srsDoneTitle": "Review complete!", "srsDoneBody": "You reviewed {n} cards today.", "srsClose": "Done", "srsMore": "Review more", "srsLimit": "Today's {n} reviews are done — Pro is unlimited.", "srsAdd": "＋ Review", "srsAdded": "✓ Review", "srsAddAria": "Add to Review Notebook", "srsToast": "Added to your Review Notebook — first review in 1 day.", "srsAlready": "Already in your Review Notebook.", "srsStep": "Step {b}/4 · next in {d} days", "srsFront": "Try to recall the meaning", "proNoteSrs": "Review Notebook: try 10 cards a day — Pro is unlimited.", "proF9t": "Review Notebook (1 · 3 · 7 · 14 days) — unlimited", "proF9s": "10 reviews a day to try · Pro unlimited", "tqLaunch": "🌡️ Vibe Lab Quiz", "tqKicker": "🌡️ VIBE LAB · TEMPERATURE QUIZ", "tqTitle": "Which temperature is right?", "tqSub": "Read the situation, pick the right Tagalog — misses go straight to your Review Notebook.", "tqQTemp": "What temperature is this line?", "tqQPick": "Pick the Tagalog line that fits this temperature", "tqSituation": "Situation", "tqCorrect": "Correct!", "tqWrong": "Not quite — the answer is highlighted.", "tqWhy": "👃 Vibe note", "tqCompare": "Compare the three temperatures", "tqSaveSet": "⭐ Save this set", "tqSavedSet": "✓ Saved to review", "tqNext": "Next →", "tqSeeResult": "See result", "tqDoneTitle": "Vibe Lab complete!", "tqDoneScore": "{s} of {n} correct", "tqDoneBest": "Today's best: {n} / 5", "tqPractice": "5 more questions (Pro)", "tqClose": "Done", "tqDaily": "Today: {n} / 5 answered · Pro unlimited", "tqLimitTitle": "You've finished today's 5 questions", "tqLimitBody": "Pro lets you practise unlimited on all {vb} situations.", "tqWrongAdded": "Added to your Review Notebook.", "tqSayIn": "How would you say it {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Saved to your Review Notebook.", "proNoteToneQuiz": "Vibe Lab: 5 questions a day to try — Pro is unlimited across all {vb} sets.", "proF10t": "Vibe Lab Quiz — unlimited", "proF10s": "5 questions a day · {vb} situations · Pro unlimited", "micAria": "Voice search", "micStopAria": "Stop the mic", "micHint": "🎙️ Tap the mic and say a word", "micListening": "Listening…", "micUnsupported": "Voice search is not supported on this browser — type your search instead.", "micDenied": "Microphone access was blocked — allow the mic or type your search.", "micError": "Couldn’t hear that — please try again or type your search.", "micNoSpeech": "Didn't catch that — try again.", "micResultToast": "Voice search: “{q}”", "handsfreeBtn": "🎧 Handsfree listening", "handsfreeStop": "Stop handsfree", "handsfreeNow": "Now playing · {i}/{n}", "handsfreeNextAria": "Next line", "handsfreeCloseAria": "Close player", "handsfreeDone": "Handsfree done! Nice work.", "handsfreeEmpty": "No lines to listen to in this list.", "handsfreeTrialToast": "You've heard the 3-line handsfree taste — Pro is unlimited.", "proNoteMic": "🎙️ Voice search is a MalPop Pro feature. Unlock it with MalPop Pro at launch.", "proNoteHandsfree": "🎧 Handsfree listening is unlimited with Pro — without Pro, a 3-line taste opens the Pro note.", "klookTitle": "🎟️ Travel tickets & tours · Klook", "klookSub": "Airport trains, ferries, attraction tickets, island tours and eSIM — book ahead on Klook.", "klookBtn": "🎟️ Book on Klook ↗", "klookNote": "Affiliate link: we may earn a small commission at no extra cost to you.", "vocLoading": "Loading words…", "tabBusiness": "💼 Business ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Literal→Natural ({lt})", "tabConnectors": "🔗 Glue Words ({gw})", "bizTitle": "Business Tagalog — {bz} lines", "bizSub": "Email & messages, meetings & presentations, scheduling & requests, negotiation & titles — 5 categories × 28. Listen, save and review.", "bizTipTag": "How to use it", "proNoteBusiness": "PRO business lines ({bzP} of {bz}) open with MalPop Pro. The {bzS} SAMPLE lines (4 per category) are open right now.", "humTitle": "Humor & Hidden Meaning — {hm}", "humSub": "What they say vs what they really mean — soft no, understatement, irony, banter, idioms and social subtext, with a nunchi tip.", "humSaid": "What they say", "humLiteral": "Literal", "humReal": "Real meaning", "humNunchi": "Nunchi tip", "proNoteHumor": "PRO humor cards ({hmP} of {hm}) open with MalPop Pro. The {hmS} SAMPLE cards (5 per category) are open right now.", "litTitle": "Literal → Natural — {lt} pairs", "litSub": "❌ literal or textbook Tagalog → ✅ the natural Tagalog natives actually use, with a one-line reason.", "litWrong": "Literal (awkward)", "litRight": "Natural Tagalog", "litWhy": "Why", "litCount": "{n} pairs", "litCountOne": "1 pair", "proNoteLiteral": "PRO natural pairs ({ltP} of {lt}) open with MalPop Pro. The {ltS} SAMPLE pairs (4 per category) are open right now.", "connTitle": "Glue Words — {gw} pack", "connSub": "naman · lang · pala · ba · kasi · talaga · po / opo… 200 sentence glue words with a beginner one-line meaning and one example.", "connGuideTitle": "🔗 What are glue words?", "connGuideBody": "They're the « glue » words that join sentences together. Learn just one and your speech sounds far more natural.", "connEasy": "Easy meaning", "connExample": "Example", "gwCount": "{n} words", "gwCountOne": "1 word", "proNoteConnectors": "PRO glue words ({gwP} of {gw}) open with MalPop Pro. The {gwS} SAMPLE words (3 per category) are open right now.", "gsBusiness": "💼 Business", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Natural", "gsConnectors": "🔗 Glue Words", "srcBusiness": "Business", "srcHumor": "Humor", "srcLiteral": "Natural", "srcConnectors": "Glue words", "emg113": "Police hotline 113 — Italy & some countries", "emg118": "Ambulance hotline 118 — Italy & some countries", "emg143": "Philippine Red Cross · Ambulance & blood (143)", "emg8888": "Citizens' Complaint Center — government hotline (8888)", "gsearchTotal": "🔍 {n} items searchable — all tabs at once.", "ttsNoVoice": "No Filipino voice is available on this device — read the phonetic guide aloud instead."},
    "ko": {"wpText": "tl.malpop.com · v2.1", "langAria": "학습자 언어", "searchBtn": "검색", "searchAria": "전체 탭 검색", "streakOne": "🔥 1일 연속", "streakMany": "🔥 {n}일 연속", "heroTitle": "진짜 타갈로그어로,<br>한 입씩 팝처럼.", "heroSub": "발음 {pron} · 단어 {voc} · 바이브 {vb} · 리즈 {rz} · 패턴 {pat} · 생존 {surv} · 타갈로그 vs 타글리시·비사야 {rg} · 교과서 vs 현실 {tb} · 연결어 {gw}", "phonTitle": "이지 포네틱", "phonSample": "« sa-LA-mat » 스타일", "phonAria": "이지 포네틱", "tabPron": "🔤 발음 ({pron})", "tabVocab": "📚 단어 ({voc})", "tabVibe": "🌡️ 바이브 ({vb})", "tabPatterns": "🧩 패턴 ({pat})", "tabSurvival": "🧳 생존 ({surv})", "tabRegional": "🌍 타갈로그 vs 타글리시·비사야 ({rg})", "tabTextbook": "📚 교과서 vs 현실 ({tb})", "tabQuiz": "🎮 퀴즈 · 5단계", "tabAria": "모드", "pronTitle": "발음·강세·ng/po 치트시트 — {pron}개 소리", "pronSub": "A·E·I·O·U 모음 · 성문파열음(impit) · ng · 말루마이/말루미/마빌리스/마라그사 강세 · po·opo — 1.0x / 0.8x / 🔁 3회 MP3 · TTS.", "pronAll": "전체 · {n}", "pronIpa": "IPA", "pronSay": "이렇게 발음", "pronTip": "소리 내는 법", "pronEx": "예문", "pronPick": "소리 타일을 눌러 들어 보세요.", "pronFoot": "팁: 모든 단어를 완벽하게 발음하려 하지 말고 원어민처럼 이어서 말해 보세요. 타일을 누르면 1.0x/0.8x로 듣고, 3회 반복도 할 수 있어요.", "pronG": "소리 그룹", "vocTitle": "단어 — 필수 {voc}개", "vocSub": "33개 카테고리 · 자주 쓰는 단어 7,000개({voc}) — 10개의 고전 주제, 3,173개의 명사, 800개의 형용사, 77개의 부사, 10개의 주제 팩 1,000단어(건강·법·농사·공구·아이·미디어·결혼·자연·돈·스포츠), 그리고 10개의 생활 팩 1,000단어(옷·주방·학교·동물·날씨·음악·파티·연애·성격·신앙). 🔊을 탭하여 단어를 듣고 예문을 1.0x 또는 0.8x로 들어보세요. ⭐ 나중을 위해 저장합니다.", "vocSearch": "타갈로그어 또는 내 언어로 검색…", "vocAll": "전체 · {n}", "vocSaved": "⭐ 저장됨 · {n}", "vocCount": "{n}개 단어", "vocCountOne": "1개 단어", "vocExLabel": "예문", "vocEmptySearch": "검색과 맞는 단어가 없어요. 다른 단어로 해 보세요.", "vocEmptySaved": "저장한 단어가 아직 없어요 — 단어의 ⭐를 누르면 여기 모여요.", "vocEmptyCat": "이 카테고리에는 아직 단어가 없어요.", "metaHint": "{s} SAMPLE · {p} PRO · 🔊 눌러 듣기", "sample": "SAMPLE", "pro": "PRO", "tipTag": "팁", "noteTag": "노트", "vibeTag": "바이브", "listen": "듣기 1.0x", "slow": "천천히 0.8x", "survLock": "🔒 MalPop Pro로 열기", "survSavedOn": "내 목록에 저장 ⭐", "survSavedOff": "저장을 취소했어요", "survMore": "더 보기 · {n}개 남음", "starAria": "저장", "starAriaOn": "저장 취소", "catAllDesc": "모든 카테고리를 한 목록에 — 상황으로 걸러 보거나 내 언어로 검색하세요.", "catSavedDesc": "⭐ 저장한 항목은 이 기기에 남습니다(localStorage).", "vibeTitle": "Vibe 슬라이더 — {vb}개 온도 세트", "vibeSub": "같은 상황을 세 가지 온도로: 캐주얼 → 공손 → 포멀. 슬라이더를 밀고 차이를 들어 보세요.", "vibeSegAria": "바이브 구역", "vibeSegSlider": "🌡️ 슬라이더 · {vb}", "vibeSegRizz": "💘 리즈 · {rz}", "rizzCtaSub": "달콤하고 설레는 칭찬 한마디 — 눌러서 바로 열기", "rizzCtaAria": "리즈 문장 바로 열기", "vibeCount": "{n}개 상황", "vibeCountOne": "1개 상황", "vibeEmpty": "이 카테고리에는 아직 상황이 없어요.", "vibeLvCasual": "1단계 · 캐주얼", "vibeLvPolite": "2단계 · 공손", "vibeLvFormal": "3단계 · 포멀", "vibeLvCasualSub": "친구 · 편하게", "vibeLvPoliteSub": "공손 · 일상", "vibeLvFormalSub": "격식 · 비즈니스", "vibeSliderAria": "온도: 캐주얼, 공손 또는 포멀", "rizzTitle": "💘 칭찬 & 오프너 — {rz}문장", "rizzSub": "건전한 칭찬과 3가지 느낌의 오프닝: 귀엽고 부드러우며 고급스럽습니다. 각 카드는 언제 사용해야 하는지 알려줍니다.", "rizzAll": "전체 · {n}", "rizzSaved": "⭐ 저장됨 · {n}", "rizzCount": "{n}문장", "rizzCountOne": "1문장", "rizzTip": "이럴 때 사용", "rizzEmpty": "이 바이브에는 아직 문장이 없어요.", "vibeLabBtn": "🌡️ Vibe Lab 퀴즈", "patTitle": "핵심 패턴 — {pat}개 공식", "patSub": "입문 {patB} · 여행/일상 {patT} · 공손/비즈니스 {patE} · 일상·생활 {patD}. 빈칸에 단어를 끼워 바로 말해 보세요 — 패턴마다 활용 예문이 2개씩 있어요.", "patPillAll": "전체 · {n}", "patSearch": "패턴이나 예문 검색…", "patCount": "{n}개 패턴", "patCountOne": "1개 패턴", "patSlotTag": "빈칸", "patNuanceTag": "뉘앙스", "patAllDesc": "네 단계를 한 목록에 — 단계로 걸러 보거나 타갈로그어·내 언어로 검색하세요.", "patEmptySearch": "검색과 맞는 패턴이 없어요. 다른 단어로 해 보세요.", "survTitle": "여행 생존 회화 — {surv}문장", "survSub": "29가지 실제 상황 — 공항, 입국심사, 호텔, 식당, 택시, 카페, 쇼핑, 병원, 긴급, 나이트라이프, 우체국, 임대, 미용실, 배, 성당, 배달, 사고, 행정, 결혼식, 은행, 학교·학부모, 헬스장, 자동차·주유, 경찰·바랑가이, 사무실·직장, 동물병원·반려동물, 온라인·앱, 캠핑, 해변·섬. 🔊 듣기, 🐢 천천히, ⭐ 저장.", "survAll": "전체 · {n}", "survSaved": "⭐ 저장됨 · {n}", "survSearch": "타갈로그어 또는 내 언어로 검색…", "survClear": "검색 지우기", "survCount": "{n}문장", "survCountOne": "1문장", "survEmptySearch": "검색과 맞는 문장이 없어요. 다른 단어로 해 보세요.", "survEmptySaved": "저장한 문장이 아직 없어요 — 문장의 ⭐를 누르면 여기 모여요.", "survEmptyCat": "이 카테고리에는 아직 문장이 없어요.", "dialTitle": "타갈로그 vs 타글리시·세부아노/비사야·일로카노·힐리가이논 — {rg}개 비교", "dialSub": "순수 타갈로그어 vs 마닐라 일상 타글리시 · 세부아노/비사야 · 일로카노 · 힐리가이논(일롱고). 같은 뜻인데 단어도 소리도 달라요.", "dialAll": "전체 · {n}", "dialMeaning": "뜻", "dialEmpty": "이 지역에는 아직 비교가 없어요.", "dialUs": "타갈로그", "textbookTitle": "교과서 vs 현실 타갈로그어 — {tb}장", "textbookSub": "교과서가 가르치는 말… 그리고 원어민이 실제로 쓰는 말. 전부 오리지널 문장.", "textbookTextbook": "교과서", "textbookReal": "현실", "quizTitle": "5단계 생존 퀴즈", "quizSub": "다섯 단계, 각 8문제: 단어 → 카페·쇼핑 → 여행·호텔 → 지역 타갈로그 → 교과서 vs 현실. 즉시 피드백과 공유 결과 카드.", "quizLvBadge": "LV {n}", "quizLv1Name": "단어", "quizLv2Name": "카페 & 쇼핑", "quizLv3Name": "여행 & 호텔", "quizLv4Name": "지역 타갈로그", "quizLv5Name": "교과서 vs 현실", "quizLv1Desc": "8문제 · 이 단어 무슨 뜻?", "quizLv2Desc": "8문제 · 주문하고 결제하고 쇼핑", "quizLv3Desc": "8문제 · 공항, 호텔, 택시", "quizLv4Desc": "8문제 · 현지인이라면 뭐라고 할까?", "quizLv5Desc": "8문제 · 원어민은 정말 뭐라고 할까?", "quizStart": "시작", "quizBest": "최고 {s}/{n}", "quizNoBest": "아직 안 풀었어요", "quizBack": "단계로 돌아가기", "quizQof": "{i} / {n}", "quizScore": "점수 {s}", "quizPromptMeaning": "무슨 뜻일까요?", "quizPromptPhrase": "이 상황에서 쓰는 문장은?", "quizPromptWord": "“{m}”에 해당하는 단어는?", "quizPromptRegional": "{r} 사람은 이걸 어떻게 말할까요?", "quizPromptTextbook": "원어민은 정말 뭐라고 말할까요?", "quizCorrect": "정답! 🎉", "quizWrong": "아쉬워요 — 정답을 표시했어요.", "quizNext": "다음 →", "quizSeeResult": "결과 보기 →", "quizResultTitle": "단계 완료!", "quizResultScore": "{s} / {n} 정답", "quizResultPerfect": "완벽해요! 원어민 같아요.", "quizResultGreat": "훌륭해요 — 타갈로그어가 정말 늘고 있어요.", "quizResultGood": "잘했어요 — SAMPLE 카드를 훑고 다시 도전해요.", "quizResultTry": "좋은 시작이에요 — 탭을 둘러보고 더 강해져서 돌아와요.", "quizShare": "결과 공유", "quizShareCopied": "클립보드에 복사했어요!", "quizPlayAgain": "다시 풀기", "quizNextLevel": "다음 단계 →", "quizAllLevels": "← 전체 단계", "quizShareTitle": "MalPop Tagalog — 생존 퀴즈", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "퍼펙트 스코어", "quizRankGreat": "거의 완벽", "quizRankGood": "여행 준비 완료", "quizRankLow": "루키 탐험가", "proTitle": "MalPop Pro", "proSub": "모든 PRO 단어·문장·패턴·지역 카드·교과서 vs 현실 카드·바이브 세트·리즈 문장을 열어요.", "priceMonthly": "월간", "priceMonthlySub": "언제든 해지", "priceYearly": "연간", "priceYearlySub": "출시 시 7일 체험 · 월 $4.17", "saveBadge": "40% 할인", "priceLifetime": "출시 평생권", "priceLifetimeSub": "출시 가격 · 영구 보관", "perMo": "/월", "perYr": "/년", "once": "1회", "proCta": "Pro는 Google Play 출시 때 열려요", "proFine": "이 웹 미리보기는 탐색용으로 열려 있어요. 앱 출시 때 Google Play 결제로 Pro가 열립니다.", "proNoteGeneric": "PRO 항목은 출시 때 MalPop Pro로 열립니다. SAMPLE 표시 항목은 지금 바로 볼 수 있어요.", "qaUnlock": "QA 미리보기: 이 기기에서 전부 열기", "qaLock": "QA 미리보기: 다시 잠그기", "proUnlockedToast": "Pro 미리보기 켜짐 — 모든 PRO 항목이 열렸어요.", "proLockedToast": "Pro 미리보기 꺼짐 — SAMPLE 제한이 돌아왔어요.", "soonToast": "Pro는 출시 때 열려요 — 지금은 SAMPLE 항목을 즐겨요.", "close": "닫기", "footTerms": "약관: 교육용 미리보기. SAMPLE 항목은 자유롭게 보고, PRO 항목은 MalPop Pro로 열립니다. 모든 문장은 교과서·방송·출판사의 내용을 옮기지 않은 오리지널 콘텐츠입니다.", "footPrivacy": "개인정보처리방침", "footContact": "문의", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Tagalog v2.1", "ttsUnsupported": "이 브라우저에서는 음성이 지원되지 않아요 — 발음 가이드를 소리 내어 읽어 보세요.", "loop3": "🔁 3회", "loop3Aria": "3번 듣기: 1.0x, 0.8x, 1.0x", "loopStopAria": "반복 멈추기", "gsearchTitle": "🔍 전부 검색", "gsearchPh": "타갈로그어 또는 내 언어로 검색…", "gsearchHint": "전체 탭에서 {n}개 일치", "gsearchEmpty": "일치하는 항목이 없어요 — 다른 단어로 해 보세요.", "gsearchStart": "타갈로그어 또는 내 언어로 단어를 입력하면 모든 탭을 한 번에 검색해요.", "gsearchGo": "탭 열기", "gsPron": "🔤 발음", "gsVocab": "📚 단어", "gsVibe": "🌡️ 바이브", "gsRizz": "💘 리즈", "gsPatterns": "🧩 패턴", "gsSurvival": "🧳 생존", "gsRegional": "🌍 타갈로그 vs 타글리시·비사야", "gsTextbook": "📚 교과서 vs 현실", "srcPron": "발음", "srcVocab": "단어", "srcSurvival": "생존", "srcPatterns": "패턴", "srcVibe": "바이브", "srcRizz": "리즈", "srcRegional": "타갈로그 vs 지역", "srcTextbook": "교과서 vs 현실", "srcQuiz": "퀴즈", "proNoteVocab": "PRO 단어({voc}개 중 {vocP}개)는 MalPop Pro로 열립니다. SAMPLE 단어 {vocS}개는 지금 바로 볼 수 있어요.", "proNoteVibe": "PRO 바이브 세트({vb}개 중 {vbP}개)는 MalPop Pro로 열립니다. SAMPLE 세트 {vbS}개(카테고리별 첫 세트)는 지금 바로 볼 수 있어요.", "proNoteRizz": "PRO 리즈 문장({rz}개 중 {rzP}개)은 MalPop Pro로 열립니다. SAMPLE 문장 {rzS}개(그룹별 2개)는 지금 바로 볼 수 있어요.", "proNotePatterns": "PRO 패턴({pat}개 중 {patP}개)은 MalPop Pro로 열립니다. SAMPLE 패턴 {patS}개는 지금 바로 볼 수 있어요.", "proNoteSurvival": "PRO 문장({surv}개 중 {survP}개)은 MalPop Pro로 열립니다. SAMPLE 문장 {survS}개(카테고리별 5~6개)는 지금 바로 볼 수 있어요.", "proNoteRegional": "PRO 지역 카드({rg}개 중 {rgP}개)는 MalPop Pro로 열립니다. SAMPLE 카드 {rgS}개(지역별 6개)는 지금 바로 볼 수 있어요.", "proNoteTextbook": "PRO 교과서 vs 현실 카드({tb}개 중 {tbP}개)는 MalPop Pro로 열립니다. SAMPLE 카드 {tbS}개는 지금 바로 볼 수 있어요.", "proF8t": "단어 · 패턴 · 생존 · 지역 · 교과서 vs 현실 — 모든 PRO 카드", "proF8s": "SAMPLE 항목은 지금 바로 볼 수 있어요", "emgTitle": "긴급 전화번호 — 누르면 바로 연결", "emg911": "필리핀 통합 긴급 · 경찰·소방·의료 (911)", "emg999": "영국 · 긴급 (경찰 · 소방 · 구급차)", "emg112": "긴급 번호 112 — 유럽 및 다수 국가", "emgNote": "휴대폰에서 누르면 바로 전화가 연결됩니다. 지금 위험한 상황이라면 현지 긴급 번호로 먼저 전화하세요.", "ewTitle": "9:16 여행 비상 배경화면", "ewSub": "잠금화면 크기(1080×1920)에 긴급 번호, 알레르기, 호텔 주소를 담아 PNG로 저장해요.", "ewPeanut": "땅콩 없음", "ewPork": "돼지고기 없음", "ewShellfish": "갑각류 없음", "ewMild": "덜 맵게", "ewVeg": "채식", "ewPlacePh": "호텔·주소 (선택)", "ewGen": "배경화면 만들기 · PNG 저장", "ewPreviewAlt": "긴급 배경화면 미리보기", "ewSavedToast": "비상 배경화면 PNG를 저장했어요.", "ewDownload": "PNG 저장", "ewShare": "공유", "ewShareTitle": "여행 비상 배경화면 공유", "pronCount": "{n}개 소리", "pronCountOne": "1개 소리", "questAria": "매일 3분 코스", "questTitle": "🔥 오늘의 3분 코스", "questProgress": "{n} / 3 완료", "questListen": "3번 듣기", "questSave": "북마크 또는 복습 1회", "questQuiz": "퀴즈 1회", "questDoneMsg": "🎉 말팝이: 오늘의 3분 코스 완료! 내일 또 만나요.", "questStreak": "🔥 {n}일 연속", "questStreakZero": "🔥 오늘 시작", "questFreezeTitle": "주 1회 불꽃 냉동권 — 매주 월요일 충전, 하루 빠지면 자동 사용", "questWeekAria": "이번 주 불꽃 달력", "questDays": "월,화,수,목,금,토,일", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 복습", "questSrsDue": "오늘 복습: {n}개", "questNoDue": "오늘 복습 없음", "srsKicker": "🔁 다시 만날 날 · 1 · 3 · 7 · 14일", "srsTitle": "또 만나요", "srsSub": "틀리거나 저장한 카드가 1·3·7·14일 뒤 가장 좋은 날에 돌아옵니다.", "srsEmptyTitle": "아직 복습할 카드가 없어요", "srsEmptyBody": "카드의 ＋복습을 누르거나 퀴즈에서 틀리면 여기에 자동으로 모입니다.", "srsDue": "오늘 복습: {n}개", "srsTotal": "노트에 {n}개", "srsProgress": "{i} / {n}", "srsShow": "뜻 보기", "srsGood": "기억했어요 ✓", "srsForgot": "아직 헷갈려요 ✗", "srsNext": "다음 복습: {n}일 뒤", "srsWrongNote": "괜찮아요 — 내일 다시 만나요.", "srsDoneTitle": "복습 완료!", "srsDoneBody": "오늘 {n}장 복습했어요.", "srsClose": "완료", "srsMore": "더 복습하기", "srsLimit": "오늘 복습 {n}장을 마쳤어요 — Pro는 무제한.", "srsAdd": "＋ 복습", "srsAdded": "✓ 복습", "srsAddAria": "복습 노트에 담기", "srsToast": "복습 노트에 담았어요 — 첫 복습은 1일 뒤.", "srsAlready": "이미 복습 노트에 있어요.", "srsStep": "단계 {b}/4 · 다음은 {d}일 뒤", "srsFront": "뜻을 떠올려 보세요", "proNoteSrs": "복습 노트: 하루 10장까지 체험 — Pro는 무제한.", "proF9t": "복습 노트 (1 · 3 · 7 · 14일) — 무제한", "proF9s": "하루 10장 복습 체험 · Pro는 무제한", "tqLaunch": "🌡️ Vibe Lab 퀴즈", "tqKicker": "🌡️ VIBE LAB · 온도 퀴즈", "tqTitle": "이 표현, 몇 도일까요?", "tqSub": "상황을 읽고 맞는 타갈로그어를 고르세요 — 틀린 문장은 복습 노트로 자동 저장.", "tqQTemp": "이 문장은 어떤 온도일까요?", "tqQPick": "이 온도에 맞는 타갈로그어를 고르세요", "tqSituation": "상황", "tqCorrect": "정답!", "tqWrong": "아쉬워요 — 정답을 표시했어요.", "tqWhy": "👃 뉘앙스 포인트", "tqCompare": "세 가지 온도 비교", "tqSaveSet": "⭐ 이 세트 담기", "tqSavedSet": "✓ 복습에 담김", "tqNext": "다음 →", "tqSeeResult": "결과 보기", "tqDoneTitle": "Vibe Lab 완료!", "tqDoneScore": "{n}문제 중 {s}문제 정답", "tqDoneBest": "오늘 최고: {n} / 5", "tqPractice": "5문제 더 풀기 (Pro)", "tqClose": "완료", "tqDaily": "오늘: {n} / 5 답함 · Pro 무제한", "tqLimitTitle": "오늘의 5문제를 다 풀었어요", "tqLimitBody": "Pro는 {vb}개 상황 전체에서 무제한으로 연습할 수 있어요.", "tqWrongAdded": "복습 노트에 담았어요.", "tqSayIn": "{level}로 말하면?", "tqProgress": "{i} / {n}", "tqSaveToast": "복습 노트에 저장했어요.", "proNoteToneQuiz": "Vibe Lab: 하루 5문제 체험 — Pro는 {vb}개 세트 전체 무제한.", "proF10t": "Vibe Lab 퀴즈 — 무제한", "proF10s": "하루 5문제 · {vb}개 상황 · Pro는 무제한", "micAria": "마이크로 찾기", "micStopAria": "마이크 끄기", "micHint": "🎙️ 마이크로 말해 보세요", "micListening": "듣는 중… 말해 보세요", "micUnsupported": "이 브라우저는 음성 검색을 지원하지 않아요.", "micDenied": "마이크 권한이 거부됐어요.", "micError": "마이크 오류 — 다시 해 보세요.", "micNoSpeech": "잘 안 들렸어요 — 다시 말해 보세요.", "micResultToast": "음성 검색: “{q}”", "handsfreeBtn": "🎧 핸즈프리 연속 듣기", "handsfreeStop": "핸즈프리 멈추기", "handsfreeNow": "지금 듣는 중 · {i}/{n}", "handsfreeNextAria": "다음 문장", "handsfreeCloseAria": "플레이어 닫기", "handsfreeDone": "연속 듣기 끝! 수고했어요.", "handsfreeEmpty": "이 목록에는 들을 문장이 없어요.", "handsfreeTrialToast": "핸즈프리 맛보기 3문장을 다 들었어요 — Pro는 무제한이에요.", "proNoteMic": "🎙️ 마이크 음성 검색은 MalPop Pro 전용이에요 — 말한 단어를 10개 언어 음성 인식으로 찾아 검색창에 바로 넣어요.", "proNoteHandsfree": "🎧 핸즈프리 연속 듣기는 Pro 무제한이에요 — 비Pro는 3문장 맛보기 후 Pro 안내가 열려요.", "klookTitle": "🎟️ 여행 티켓 & 투어 · 클룩(Klook)", "klookSub": "공항 열차·페리, 명소 입장권, 섬 투어, eSIM까지 — 클룩에서 미리 예약하세요.", "klookBtn": "🎟️ 클룩에서 예약 ↗", "klookNote": "제휴 링크: 추가 비용 없이 소액의 수수료를 받을 수 있어요.", "vocLoading": "단어를 불러오는 중…", "tabBusiness": "💼 비즈니스 ({bz})", "tabHumor": "😂 유머·속뜻 ({hm})", "tabLiteral": "🔄 직역→자연 ({lt})", "tabConnectors": "🔗 연결어·추임새 ({gw})", "bizTitle": "비즈니스 타갈로그어 — {bz}문장", "bizSub": "이메일·메시지, 회의·발표, 일정·거절, 협상·요청, 호칭·매너 5가지 × 28. 🔊 듣기, ⭐ 저장, 🔁 복습.", "bizTipTag": "이렇게 쓰세요", "proNoteBusiness": "PRO 비즈니스 문장({bz}개 중 {bzP}개)은 MalPop Pro로 열립니다. SAMPLE {bzS}개(카테고리별 4개)는 지금 바로 볼 수 있어요.", "humTitle": "유머 & 속뜻 — {hm}개", "humSub": "겉뜻과 진짜 뜻이 다른 표현 — 완곡한 거절, 절제된 표현, 반어, 농담, 관용구, 상황별 속뜻. 눈치 팁까지.", "humSaid": "이렇게 말해요", "humLiteral": "겉뜻", "humReal": "진짜 뜻", "humNunchi": "눈치 팁", "proNoteHumor": "PRO 유머·속뜻({hm}개 중 {hmP}개)은 MalPop Pro로 열립니다. SAMPLE {hmS}개(카테고리별 5개)는 지금 바로 볼 수 있어요.", "litTitle": "직역 → 자연스러운 타갈로그어 — {lt}쌍", "litSub": "❌ 직역·어색한 표현·교과서식 타갈로그어를 ✅ 원어민이 실제로 쓰는 자연스러운 타갈로그어로. 한 줄 이유까지.", "litWrong": "직역 (어색해요)", "litRight": "자연스러운 타갈로그어", "litWhy": "이유", "litCount": "{n}쌍", "litCountOne": "1쌍", "proNoteLiteral": "PRO 자연 타갈로그어({lt}쌍 중 {ltP}쌍)는 MalPop Pro로 열립니다. SAMPLE {ltS}쌍(카테고리별 4쌍)은 지금 바로 볼 수 있어요.", "connTitle": "연결어·추임새 — {gw}팩", "connSub": "naman · lang · pala · ba · kasi · talaga · po / opo… 초보자 한 줄 의미와 한 가지 예가 포함된 200개의 문장 접착 단어입니다.", "connGuideTitle": "🔗 연결어가 뭐예요?", "connGuideBody": "문장과 문장을 이어 주는 ‘풀’ 같은 말이에요. 하나만 알아도 말이 훨씬 자연스러워져요.", "connEasy": "쉬운 뜻", "connExample": "예문", "gwCount": "{n}개", "gwCountOne": "1개", "proNoteConnectors": "PRO 연결어({gw}개 중 {gwP}개)는 MalPop Pro로 열립니다. SAMPLE {gwS}개(카테고리별 3개)는 지금 바로 볼 수 있어요.", "gsBusiness": "💼 비즈니스", "gsHumor": "😂 유머·속뜻", "gsLiteral": "🔄 자연 타갈로그어", "gsConnectors": "🔗 연결어", "srcBusiness": "비즈니스", "srcHumor": "유머·속뜻", "srcLiteral": "자연 타갈로그어", "srcConnectors": "연결어", "emg113": "경찰 핫라인 113 — 이탈리아 등 일부 국가", "emg118": "구급 핫라인 118 — 이탈리아 등 일부 국가", "emg143": "필리핀 적십자 · 구급차·헌혈 (143)", "emg8888": "시민 신고 센터 — 정부 핫라인 (8888)", "gsearchTotal": "🔍 {n}개 항목 검색 가능 — 모든 탭을 동시에.", "ttsNoVoice": "이 기기에 필리핀어 음성이 없어요 — 발음 가이드를 소리 내어 읽어 보세요."},
    "ja": {"wpText": "tl.malpop.com · v2.1", "langAria": "学習者の言語", "searchBtn": "検索", "searchAria": "全タブを検索", "streakOne": "🔥 1日連続", "streakMany": "🔥 {n}日連続", "heroTitle": "本物のタガログ語を、<br>ひとつずつポップに。", "heroSub": "発音 {pron} · 単語 {voc} · バイブ {vb} · リズ {rz} · パターン {pat} · サバイバル {surv} · タガログ vs タグリッシュ・ビサヤ {rg} · 教科書 vs リアル {tb} · つなぎ言葉 {gw}", "phonTitle": "イージー・フォネティック", "phonSample": "« sa-LA-mat » 風", "phonAria": "イージー・フォネティック", "tabPron": "🔤 発音 ({pron})", "tabVocab": "📚 単語 ({voc})", "tabVibe": "🌡️ バイブ ({vb})", "tabPatterns": "🧩 パターン ({pat})", "tabSurvival": "🧳 サバイバル ({surv})", "tabRegional": "🌍 タガログ vs タグリッシュ・ビサヤ ({rg})", "tabTextbook": "📚 教科書 vs リアル ({tb})", "tabQuiz": "🎮 クイズ · 5段", "tabAria": "モード", "pronTitle": "発音・アクセント・ng/po チートシート — {pron} 音", "pronSub": "A・E・I・O・U の母音 · 声門閉鎖音（インピット） · ng · マルメイ／マルミ／マビリス／マラグサのアクセント · po & opo — 1.0x / 0.8x / 🔁 3回 MP3 · TTS。", "pronAll": "すべて · {n}", "pronIpa": "IPA", "pronSay": "こう言う", "pronTip": "音の出し方", "pronEx": "例文", "pronPick": "音のタイルをタップして聞いてみましょう。", "pronFoot": "ヒント: すべての単語を完璧に言おうとせず、ネイティブのように音をつなげてみましょう。タイルを押すと1.0x/0.8xで聞け、3回ループもできます。", "pronG": "音のグループ", "vocTitle": "単語 — 必須 {voc} 語", "vocSub": "33 のカテゴリ · 7,000 の高頻度単語 ({voc}) — 10 の古典的なトピック、3,173 の名詞、800 の形容詞、77 の副詞、10 のテーマパック 1,000 語（健康・法律・農業・道具・子ども・メディア・結婚・自然・お金・スポーツ）、さらに 10 の暮らしのパック 1,000 語（服・キッチン・学校・動物・天気・音楽・パーティー・恋愛・性格・信仰）。🔊 をタップして単語を聞き、例文を 1.0x または 0.8x で聞きます。⭐ 後で使うために保存します。", "vocSearch": "タガログ語または自分の言語で検索…", "vocAll": "すべて · {n}", "vocSaved": "⭐ 保存済み · {n}", "vocCount": "{n}語", "vocCountOne": "1語", "vocExLabel": "例文", "vocEmptySearch": "検索に合う単語がありません。別の単語で試してください。", "vocEmptySaved": "保存した単語はまだありません — 単語の⭐を押すとここに集まります。", "vocEmptyCat": "このカテゴリーにはまだ単語がありません。", "metaHint": "{s} SAMPLE · {p} PRO · 🔊で聞く", "sample": "SAMPLE", "pro": "PRO", "tipTag": "ヒント", "noteTag": "メモ", "vibeTag": "バイブ", "listen": "1.0xで聞く", "slow": "ゆっくり 0.8x", "survLock": "🔒 MalPop Proで解放", "survSavedOn": "リストに保存 ⭐", "survSavedOff": "保存を解除しました", "survMore": "もっと見る · 残り{n}", "starAria": "保存", "starAriaOn": "保存を解除", "catAllDesc": "全カテゴリーを1つのリストに — 状況で絞るか、自分の言語で検索。", "catSavedDesc": "⭐を付けた項目はこの端末に残ります(localStorage)。", "vibeTitle": "Vibeスライダー — {vb}セット", "vibeSub": "同じ場面を3つの温度で: カジュアル → 丁寧 → フォーマル。スライダーを動かして違いを聞きましょう。", "vibeSegAria": "バイブのセクション", "vibeSegSlider": "🌡️ スライダー · {vb}", "vibeSegRizz": "💘 リズ · {rz}", "rizzCtaSub": "甘くときめく褒め言葉 — タップで開く", "rizzCtaAria": "リズを開く", "vibeCount": "{n}場面", "vibeCountOne": "1場面", "vibeEmpty": "このカテゴリーにはまだ場面がありません。", "vibeLvCasual": "Lv 1 · カジュアル", "vibeLvPolite": "Lv 2 · 丁寧", "vibeLvFormal": "Lv 3 · フォーマル", "vibeLvCasualSub": "友達 · くだけた", "vibeLvPoliteSub": "丁寧 · 日常", "vibeLvFormalSub": "フォーマル · ビジネス", "vibeSliderAria": "温度: カジュアル、丁寧、フォーマル", "rizzTitle": "💘 褒め言葉＆オープナー — {rz}フレーズ", "rizzSub": "キュート、スムーズ、上品の 3 つの雰囲気で、健全な褒め言葉とオープナーを与えます。各カードには、それをいつ使用するかを示します。", "rizzAll": "すべて · {n}", "rizzSaved": "⭐ 保存済み · {n}", "rizzCount": "{n}フレーズ", "rizzCountOne": "1フレーズ", "rizzTip": "使う場面", "rizzEmpty": "このバイブにはまだフレーズがありません。", "vibeLabBtn": "🌡️ Vibe Lab クイズ", "patTitle": "コアパターン — {pat}公式", "patSub": "入門 {patB} · 旅行/日常 {patT} · 丁寧/ビジネス {patE} · 日常生活 {patD}。空欄に単語を入れてすぐ話そう — パターンごとに例文2つ付き。", "patPillAll": "すべて · {n}", "patSearch": "パターンや例文を検索…", "patCount": "{n}パターン", "patCountOne": "1パターン", "patSlotTag": "空欄", "patNuanceTag": "ニュアンス", "patAllDesc": "4レベルを1つのリストに — レベルで絞るか、タガログ語・自分の言語で検索。", "patEmptySearch": "検索に合うパターンがありません。別の単語で試してください。", "survTitle": "旅のサバイバル — {surv}フレーズ", "survSub": "29 のリアルな場面 — 空港、入国審査、ホテル、レストラン、タクシー、カフェ、買い物、病院、緊急、ナイトライフ、郵便局、賃貸、美容室、船、教会、デリバリー、事故、役所、結婚式、銀行、学校・保護者、ジム、車・給油、警察・バランガイ、オフィス・仕事、動物病院・ペット、オンライン・アプリ、キャンプ、ビーチ・島。🔊 聞く、🐢 ゆっくり、⭐ 保存。", "survAll": "すべて · {n}", "survSaved": "⭐ 保存済み · {n}", "survSearch": "タガログ語または自分の言語で検索…", "survClear": "検索を消す", "survCount": "{n}フレーズ", "survCountOne": "1フレーズ", "survEmptySearch": "検索に合うフレーズがありません。別の単語で試してください。", "survEmptySaved": "保存したフレーズはまだありません — フレーズの⭐を押すとここに集まります。", "survEmptyCat": "このカテゴリーにはまだフレーズがありません。", "dialTitle": "タガログ語 vs タグリッシュ・セブアノ/ビサヤ・イロカノ・ヒリガイノン — {rg} 比較", "dialSub": "純粋なタガログ語 vs マニラの日常タグリッシュ、セブアノ/ビサヤ語、イロカノ語、ヒリガイノン語（イロンゴ）。同じ意味でも言葉も音も違います。", "dialAll": "すべて · {n}", "dialMeaning": "意味", "dialEmpty": "この地域にはまだ比較がありません。", "dialUs": "タガログ語", "textbookTitle": "教科書 vs リアルなタガログ語 — {tb} カード", "textbookSub": "教科書が教える言い方… そしてネイティブが実際に使う言い方。すべてオリジナル。", "textbookTextbook": "教科書", "textbookReal": "リアル", "quizTitle": "5段階サバイバルクイズ", "quizSub": "5レベル・各8問：単語 → カフェ・ショッピング → 旅行・ホテル → 地域のタガログ語 → 教科書 vs リアル。即時フィードバックと共有できる結果カード。", "quizLvBadge": "LV {n}", "quizLv1Name": "単語", "quizLv2Name": "カフェ＆買い物", "quizLv3Name": "旅行＆ホテル", "quizLv4Name": "地域のタガログ語", "quizLv5Name": "教科書 vs リアル", "quizLv1Desc": "8問 · この単語の意味は？", "quizLv2Desc": "8問 · 注文・支払い・買い物", "quizLv3Desc": "8問 · 空港・ホテル・タクシー", "quizLv4Desc": "8問 · 地元の人は何と言う？", "quizLv5Desc": "8問 · ネイティブは本当に何と言う？", "quizStart": "スタート", "quizBest": "ベスト {s}/{n}", "quizNoBest": "まだ未挑戦", "quizBack": "レベルへ戻る", "quizQof": "{i} / {n}", "quizScore": "スコア {s}", "quizPromptMeaning": "どういう意味？", "quizPromptPhrase": "この場面で使うフレーズは？", "quizPromptWord": "“{m}”を表す単語は？", "quizPromptRegional": "{r}の人はこれを何と言う？", "quizPromptTextbook": "ネイティブは本当に何と言う？", "quizCorrect": "正解！🎉", "quizWrong": "おしい — 正解をハイライトしました。", "quizNext": "次へ →", "quizSeeResult": "結果を見る →", "quizResultTitle": "レベルクリア！", "quizResultScore": "{s} / {n} 正解", "quizResultPerfect": "完璧！ネイティブみたいです。", "quizResultGreat": "素晴らしい — タガログ語が本当に伸びています。", "quizResultGood": "よくできました — SAMPLEカードを見直してもう一度。", "quizResultTry": "いいスタート — タブを見て、もっと強くなって戻ってきましょう。", "quizShare": "結果をシェア", "quizShareCopied": "クリップボードにコピーしました！", "quizPlayAgain": "もう一度", "quizNextLevel": "次のレベル →", "quizAllLevels": "← 全レベル", "quizShareTitle": "MalPop Tagalog — サバイバルクイズ", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "パーフェクト", "quizRankGreat": "ほぼ完璧", "quizRankGood": "旅の準備OK", "quizRankLow": "ルーキー探検家", "proTitle": "MalPop Pro", "proSub": "すべてのPRO単語・フレーズ・パターン・地域カード・教科書vsリアルカード・バイブセット・リズフレーズを解放。", "priceMonthly": "月額", "priceMonthlySub": "いつでも解約", "priceYearly": "年額", "priceYearlySub": "リリース時7日間トライアル · 月$4.17", "saveBadge": "40% OFF", "priceLifetime": "リリース限定 生涯版", "priceLifetimeSub": "リリース価格 · ずっと使える", "perMo": "/月", "perYr": "/年", "once": "一回", "proCta": "ProはGoogle Play公開時に解放", "proFine": "このウェブプレビューは閲覧用に開放されています。アプリ公開時にGoogle Playの課金でProが解放されます。", "proNoteGeneric": "PRO項目は公開時にMalPop Proで解放されます。SAMPLE表示の項目は今すぐ見られます。", "qaUnlock": "QAプレビュー: この端末ですべて解放", "qaLock": "QAプレビュー: もう一度ロック", "proUnlockedToast": "ProプレビューON — すべてのPRO項目が解放されました。", "proLockedToast": "ProプレビューOFF — SAMPLEの制限に戻りました。", "soonToast": "Proは公開時に解放 — 今はSAMPLE項目をお楽しみください。", "close": "閉じる", "footTerms": "規約: 教育用プレビュー。SAMPLE項目は自由に閲覧でき、PRO項目はMalPop Proで解放されます。すべてのフレーズは教科書・番組・出版社の内容を写さないオリジナルです。", "footPrivacy": "プライバシーポリシー", "footContact": "お問い合わせ", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Tagalog v2.1", "ttsUnsupported": "このブラウザでは音声が使えません — 発音ガイドを声に出して読んでみてください。", "loop3": "🔁 3回", "loop3Aria": "3回再生: 1.0x, 0.8x, 1.0x", "loopStopAria": "リピート停止", "gsearchTitle": "🔍 ぜんぶ検索", "gsearchPh": "タガログ語または自分の言語で検索…", "gsearchHint": "全タブで{n}件一致", "gsearchEmpty": "一致なし — 別の単語で試してください。", "gsearchStart": "タガログ語または自分の言語で単語を入力すると、すべてのタブを一度に検索できます。", "gsearchGo": "タブを開く", "gsPron": "🔤 発音", "gsVocab": "📚 単語", "gsVibe": "🌡️ バイブ", "gsRizz": "💘 リズ", "gsPatterns": "🧩 パターン", "gsSurvival": "🧳 サバイバル", "gsRegional": "🌍 タガログ vs タグリッシュ・ビサヤ", "gsTextbook": "📚 教科書 vs リアル", "srcPron": "発音", "srcVocab": "単語", "srcSurvival": "サバイバル", "srcPatterns": "パターン", "srcVibe": "バイブ", "srcRizz": "リズ", "srcRegional": "タガログ vs 地域", "srcTextbook": "教科書 vs リアル", "srcQuiz": "クイズ", "proNoteVocab": "PRO単語（{voc}語中{vocP}語）はMalPop Proで解放。SAMPLE単語{vocS}語は今すぐ見られます。", "proNoteVibe": "PROバイブセット（{vb}中{vbP}）はMalPop Proで解放。SAMPLEセット{vbS}（各カテゴリーの最初の1つ）は今すぐ見られます。", "proNoteRizz": "PROリズフレーズ（{rz}中{rzP}）はMalPop Proで解放。SAMPLEフレーズ{rzS}（各グループ2つ）は今すぐ見られます。", "proNotePatterns": "PROパターン（{pat}中{patP}）はMalPop Proで解放。SAMPLEパターン{patS}は今すぐ見られます。", "proNoteSurvival": "PROフレーズ（{surv}中{survP}）はMalPop Proで解放。SAMPLEフレーズ{survS}（各カテゴリー5〜6つ）は今すぐ見られます。", "proNoteRegional": "PRO地域カード（{rg}中{rgP}）はMalPop Proで解放。SAMPLEカード{rgS}（各地域6つ）は今すぐ見られます。", "proNoteTextbook": "PRO教科書vsリアルカード（{tb}中{tbP}）はMalPop Proで解放。SAMPLEカード{tbS}は今すぐ見られます。", "proF8t": "単語・パターン・サバイバル・地域・教科書 vs リアル — すべてのPROカード", "proF8s": "SAMPLE項目は今すぐ見られます", "emgTitle": "緊急電話番号 — タップで発信", "emg911": "フィリピン統合緊急 · 警察・消防・医療 (911)", "emg999": "イギリス・緊急事態（警察・消防・救急車）", "emg112": "緊急番号 112 — ヨーロッパなど多くの国", "emgNote": "スマホでタップするとすぐ発信できます。今まさに危険なときは、現地の緊急番号に先に電話してください。", "ewTitle": "9:16 旅行緊急壁紙", "ewSub": "ロック画面サイズ（1080×1920）に緊急番号・アレルギー・ホテル住所を入れてPNGで保存。", "ewPeanut": "ピーナッツなし", "ewPork": "豚肉なし", "ewShellfish": "甲殻類なし", "ewMild": "辛くしないで", "ewVeg": "ベジタリアン", "ewPlacePh": "ホテル・住所（任意）", "ewGen": "壁紙を作成・PNG保存", "ewPreviewAlt": "緊急壁紙のプレビュー", "ewSavedToast": "緊急壁紙のPNGを保存しました。", "ewDownload": "PNG保存", "ewShare": "シェア", "ewShareTitle": "旅行緊急壁紙をシェア", "pronCount": "{n}音", "pronCountOne": "1音", "questAria": "毎日3分コース", "questTitle": "🔥 今日の3分コース", "questProgress": "{n} / 3 完了", "questListen": "3回聞く", "questSave": "ブックマーク・復習 1回", "questQuiz": "クイズ1回", "questDoneMsg": "🎉 マルポピ：今日の3分コース完了！また明日。", "questStreak": "🔥 {n}日連続", "questStreakZero": "🔥 今日からスタート", "questFreezeTitle": "週1回の連続フリーズ — 毎週月曜に補充、1日空くと自動で使われます", "questWeekAria": "今週のフレームカレンダー", "questDays": "月,火,水,木,金,土,日", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 復習", "questSrsDue": "今日の復習：{n}枚", "questNoDue": "今日の復習なし", "srsKicker": "🔁 復習ノート · 1 · 3 · 7 · 14日", "srsTitle": "また会いましょう", "srsSub": "間違えたカードや保存したカードが、1・3・7・14日後のベストな日に戻ってきます。", "srsEmptyTitle": "復習するカードはまだありません", "srsEmptyBody": "カードの「＋復習」を押すか、クイズで間違えると、ここに自動でたまります。", "srsDue": "今日の復習：{n}枚", "srsTotal": "ノートに{n}枚", "srsProgress": "{i} / {n}", "srsShow": "意味を見る", "srsGood": "覚えてた ✓", "srsForgot": "あいまい ✗", "srsNext": "次の復習：{n}日後", "srsWrongNote": "大丈夫 — 明日また会いましょう。", "srsDoneTitle": "復習完了！", "srsDoneBody": "今日は{n}枚復習しました。", "srsClose": "完了", "srsMore": "もっと復習する", "srsLimit": "今日の復習は{n}枚完了 — Proなら無制限です。", "srsAdd": "＋復習", "srsAdded": "✓復習", "srsAddAria": "復習ノートに追加", "srsToast": "復習ノートに追加 — 初回の復習は1日後です。", "srsAlready": "すでに復習ノートに入っています。", "srsStep": "ステップ {b}/4 · 次は{d}日後", "srsFront": "意味を思い出してみましょう", "proNoteSrs": "復習ノート：1日10枚まで復習できます — Proは無制限。", "proF9t": "復習ノート（1・3・7・14日）— 無制限", "proF9s": "1日10枚の復習がお試し · Proで無制限", "tqLaunch": "🌡️ Vibe Lab クイズ", "tqKicker": "🌡️ Vibe Lab · 温度クイズ", "tqTitle": "この温度、どれ？", "tqSub": "状況を読んで適切なタガログ語を選びましょう — 間違えた文は復習ノートに自動保存されます。", "tqQTemp": "この文はどの温度？", "tqQPick": "この温度に合うタガログ語のセリフを選んでください", "tqSituation": "場面", "tqCorrect": "正解！", "tqWrong": "おしい — 正解をハイライトしました。", "tqWhy": "👃 バイブのポイント", "tqCompare": "3つの温度をくらべる", "tqSaveSet": "⭐ このセットを保存", "tqSavedSet": "✓ 復習に保存済み", "tqNext": "次へ →", "tqSeeResult": "結果を見る", "tqDoneTitle": "Vibe Lab完了！", "tqDoneScore": "{n}問中 {s}問正解", "tqDoneBest": "今日のベスト：{n} / 5", "tqPractice": "もう5問（Pro）", "tqClose": "完了", "tqDaily": "今日：{n} / 5 回答済み · Proは無制限", "tqLimitTitle": "今日の5問が終わりました", "tqLimitBody": "Proなら{vb}すべての場面で無制限に練習できます。", "tqWrongAdded": "復習ノートに追加しました。", "tqSayIn": "{level}で言うと？", "tqProgress": "{i} / {n}", "tqSaveToast": "復習ノートに保存しました。", "proNoteToneQuiz": "Vibe Lab：1日5問お試し — Proは{vb}セットすべてで無制限。", "proF10t": "Vibe Lab クイズ — 無制限", "proF10s": "1日5問・{vb}場面 · Proで無制限", "micAria": "マイクで検索", "micStopAria": "マイクを止める", "micHint": "🎙️ マイクに向かって話してね", "micListening": "聞いています…話してください", "micUnsupported": "このブラウザは音声検索に対応していません。", "micDenied": "マイクの許可が拒否されました。", "micError": "マイクのエラー — もう一度お試しください。", "micNoSpeech": "聞き取れませんでした — もう一度話してください。", "micResultToast": "音声検索: “{q}”", "handsfreeBtn": "🎧 ハンズフリー連続再生", "handsfreeStop": "ハンズフリー停止", "handsfreeNow": "再生中 · {i}/{n}", "handsfreeNextAria": "次のフレーズ", "handsfreeCloseAria": "プレーヤーを閉じる", "handsfreeDone": "連続再生おわり！お疲れさま。", "handsfreeEmpty": "このリストに再生できるフレーズがありません。", "handsfreeTrialToast": "ハンズフリーお試し3フレーズが終わりました — Proは無制限です。", "proNoteMic": "🎙️ マイク音声検索はMalPop Pro専用 — 話した単語を10言語の音声認識で検索欄にすぐ入れます。", "proNoteHandsfree": "🎧 ハンズフリー連続再生はProで無制限 — 非Proは3フレーズのお試し後にProのご案内が開きます。", "klookTitle": "🎟️ 旅行チケット＆ツアー · Klook", "klookSub": "空港列車・フェリー、観光スポットのチケット、島めぐりツアー、eSIM — Klookで事前予約。", "klookBtn": "🎟️ Klookで予約 ↗", "klookNote": "アフィリエイトリンク：追加費用なしで少額の手数料を受け取る場合があります。", "vocLoading": "単語を読み込み中…", "tabBusiness": "💼 ビジネス ({bz})", "tabHumor": "😂 ユーモア・本音 ({hm})", "tabLiteral": "🔄 直訳→自然 ({lt})", "tabConnectors": "🔗 つなぎ言葉 ({gw})", "bizTitle": "ビジネスタガログ語 — {bz}フレーズ", "bizSub": "メール・メッセージ、会議・発表、日程・断り、交渉・依頼、敬称・マナーの5カテゴリー × 28。🔊 聞く、⭐ 保存、🔁 復習。", "bizTipTag": "使い方", "proNoteBusiness": "PROビジネスフレーズ（{bz}中{bzP}）はMalPop Proで解放。SAMPLE {bzS}つ（各カテゴリー4つ）は今すぐ見られます。", "humTitle": "ユーモア＆本音 — {hm}本", "humSub": "建前と本音が違う表現——やわらかい断り・控えめな表現・皮肉・冗談・慣用句・場面の本音。空気の読み方つき。", "humSaid": "こう言う", "humLiteral": "建前・表面の意味", "humReal": "本音・本当の意味", "humNunchi": "空気を読むヒント", "proNoteHumor": "PROユーモア・本音（{hm}中{hmP}）はMalPop Proで解放。SAMPLE {hmS}つ（各カテゴリー5つ）は今すぐ見られます。", "litTitle": "直訳→自然なタガログ語 — {lt}組", "litSub": "❌ 直訳・不自然な表現・教科書式を ✅ ネイティブが本当に使う自然なタガログ語へ。理由もひとこと。", "litWrong": "直訳（不自然）", "litRight": "自然なタガログ語", "litWhy": "理由", "litCount": "{n}組", "litCountOne": "1組", "proNoteLiteral": "PRO自然タガログ語（{lt}組中{ltP}組）はMalPop Proで解放。SAMPLE {ltS}組（各カテゴリー4組）は今すぐ見られます。", "connTitle": "つなぎ言葉・口癖 — {gw}パック", "connSub": "ナマン・ラング・パラ・バ・カシ・タラガ・ポ/オポ…初心者向けの一行意味と一例付きの文のり単語200語。", "connGuideTitle": "🔗 つなぎ言葉って？", "connGuideBody": "文と文をつなぐ「のり」のような言葉です。1つだけ覚えても、話し方がぐっと自然になります。", "connEasy": "やさしい意味", "connExample": "例文", "gwCount": "{n}個", "gwCountOne": "1個", "proNoteConnectors": "PROつなぎ言葉（{gw}中{gwP}）はMalPop Proで解放。SAMPLE {gwS}個（各カテゴリー3個）は今すぐ見られます。", "gsBusiness": "💼 ビジネス", "gsHumor": "😂 ユーモア・本音", "gsLiteral": "🔄 自然なタガログ語", "gsConnectors": "🔗 つなぎ言葉", "srcBusiness": "ビジネス", "srcHumor": "ユーモア・本音", "srcLiteral": "自然なタガログ語", "srcConnectors": "つなぎ言葉", "emg113": "警察ホットライン 113 — イタリアなど一部の国", "emg118": "救急ホットライン 118 — イタリアなど一部の国", "emg143": "フィリピン赤十字 · 救急・献血 (143)", "emg8888": "市民苦情センター — 政府ホットライン (8888)", "gsearchTotal": "🔍 {n} 個のアイテムが検索可能 — すべてのタブを一度に検索できます。", "ttsNoVoice": "この端末にはフィリピン語の音声がありません — 発音ガイドを声に出して読んでみてください。"},
    "zh": {"wpText": "tl.malpop.com · v2.1", "langAria": "学习者语言", "searchBtn": "搜索", "searchAria": "搜索所有标签页", "streakOne": "🔥 连续 1 天", "streakMany": "🔥 连续 {n} 天", "heroTitle": "说一口地道的他加禄语，<br>一次一个 pop。", "heroSub": "发音 {pron} · 词汇 {voc} · 氛围 {vb} · 撩人金句 {rz} · 句型 {pat} · 生存 {surv} · 他加禄 vs 塔格利什·比萨亚 {rg} · 教科书 vs 真实 {tb} · 连接词 {gw}", "phonTitle": "简易音标", "phonSample": "« sa-LA-mat » 风格", "phonAria": "简易音标", "tabPron": "🔤 发音 ({pron})", "tabVocab": "📚 单词 ({voc})", "tabVibe": "🌡️ 语气 ({vb})", "tabPatterns": "🧩 句型 ({pat})", "tabSurvival": "🧳 生存 ({surv})", "tabRegional": "🌍 他加禄 vs 塔格利什·比萨亚 ({rg})", "tabTextbook": "📚 课本 vs 现实 ({tb})", "tabQuiz": "🎮 测验 · 5 级", "tabAria": "模式", "pronTitle": "发音、重音与 ng/po — {pron} 个音", "pronSub": "A·E·I·O·U 元音 · 声门塞音（impit） · ng · malumay / malumi / mabilis / maragsa 重音 · po 与 opo — 1.0x / 0.8x / 🔁 3x MP3 · TTS。", "pronAll": "全部 · {n}", "pronIpa": "IPA", "pronSay": "这样读", "pronTip": "怎么发音", "pronEx": "例句", "pronPick": "点一下音块就能听。", "pronFoot": "提示：不要每个词都追求完美，像母语者一样把词连起来说。点任意音块可以用 1.0x / 0.8x 听，也可以循环 3 次。", "pronG": "发音组", "vocTitle": "词汇 — {voc} 基本词汇", "vocSub": "33 个类别 · 7,000 个高频词 ({voc}) — 10 个经典主题、3,173 个名词、800 个形容词、77 个副词、10 个主题词包共 1,000 词（健康·法律·农业·工具·孩子·媒体·婚礼·自然·金钱·运动），以及 10 个生活词包共 1,000 词（服装·厨房·学校·动物·天气·音乐·派对·恋爱·性格·信仰）。点按 🔊 收听单词，然后以 1.0x 或 0.8x 收听例句。⭐ 保存以供日后使用。", "vocSearch": "搜索他加禄语或你的语言…", "vocAll": "全部 · {n}", "vocSaved": "⭐ 已收藏 · {n}", "vocCount": "{n} 个词", "vocCountOne": "1 个词", "vocExLabel": "例句", "vocEmptySearch": "没有匹配的单词，换一个词试试。", "vocEmptySaved": "还没有收藏的单词 — 点任意单词的 ⭐ 就会留在这里。", "vocEmptyCat": "这个类别还没有单词。", "metaHint": "{s} SAMPLE · {p} PRO · 点 🔊 听", "sample": "SAMPLE", "pro": "PRO", "tipTag": "提示", "noteTag": "注释", "vibeTag": "语气", "listen": "听 1.0x", "slow": "慢速 0.8x", "survLock": "🔒 用 MalPop Pro 解锁", "survSavedOn": "已加入收藏 ⭐", "survSavedOff": "已取消收藏", "survMore": "再看 · 还剩 {n} 个", "starAria": "收藏", "starAriaOn": "取消收藏", "catAllDesc": "所有类别在一个列表里 — 按情境筛选，或用你的语言搜索。", "catSavedDesc": "⭐ 收藏的项目保存在这台设备上(localStorage)。", "vibeTitle": "Vibe 滑杆 — {vb} 组温度", "vibeSub": "同一个情境，三种温度：随意 → 礼貌 → 正式。拖动滑杆听听区别。", "vibeSegAria": "语气分区", "vibeSegSlider": "🌡️ 滑杆 · {vb}", "vibeSegRizz": "💘 撩人句 · {rz}", "rizzCtaSub": "甜美撩人的夸赞 — 点击即开", "rizzCtaAria": "打开撩人金句", "vibeCount": "{n} 个情境", "vibeCountOne": "1 个情境", "vibeEmpty": "这个类别还没有情境。", "vibeLvCasual": "Lv 1 · 随意", "vibeLvPolite": "Lv 2 · 礼貌", "vibeLvFormal": "Lv 3 · 正式", "vibeLvCasualSub": "朋友 · 放松", "vibeLvPoliteSub": "礼貌 · 日常", "vibeLvFormalSub": "正式 · 商务", "vibeSliderAria": "温度：随意、礼貌或正式", "rizzTitle": "💘 夸人与开场 — {rz} 句", "rizzSub": "有益健康的赞美和开场白有 3 种氛围：可爱·流畅·优雅。 Each card tells you when to use it..", "rizzAll": "全部 · {n}", "rizzSaved": "⭐ 已收藏 · {n}", "rizzCount": "{n} 句", "rizzCountOne": "1 句", "rizzTip": "什么时候用", "rizzEmpty": "这种气质还没有句子。", "vibeLabBtn": "🌡️ Vibe Lab 测验", "patTitle": "核心句型 — {pat} 个公式", "patSub": "入门 {patB} · 旅行/日常 {patT} · 礼貌/商务 {patE} · 日常生活 {patD}。把词填进空格就能说 — 每个句型配两个现成例句。", "patPillAll": "全部 · {n}", "patSearch": "搜句型或例句…", "patCount": "{n} 个句型", "patCountOne": "1 个句型", "patSlotTag": "空格", "patNuanceTag": "语气", "patAllDesc": "四个级别同在一页 — 按级别筛选，或用他加禄语·你的语言搜索。", "patEmptySearch": "没有匹配的句型，换一个词试试。", "survTitle": "旅行生存 — {surv} 句", "survSub": "29 个真实情境 — 机场、入境、酒店、餐厅、出租车、咖啡店、购物、医院、紧急、夜生活、邮局、租房、美发、乘船、教堂、外卖、事故、办事、婚礼、银行、学校与家长、健身房、汽车与加油、警察与社区、办公室与工作、宠物医院与宠物、网购与应用、露营、海滩与海岛。点 🔊 听，🐢 慢速，⭐ 收藏。", "survAll": "全部 · {n}", "survSaved": "⭐ 已收藏 · {n}", "survSearch": "搜索他加禄语或你的语言…", "survClear": "清除搜索", "survCount": "{n} 句", "survCountOne": "1 句", "survEmptySearch": "没有匹配的句子，换一个词试试。", "survEmptySaved": "还没有收藏的句子 — 点任意句子的 ⭐ 就会留在这里。", "survEmptyCat": "这个类别还没有句子。", "dialTitle": "他加禄语 vs 塔格利什语 · 宿务语/比萨亚语 · 伊洛卡诺语 · 希利盖农语 — {rg} 组对比", "dialSub": "纯他加禄语 vs 马尼拉日常塔格利什语、宿务语/比萨亚语、伊洛卡诺语和希利盖农语（伊隆戈）。同样意思，不同词语 — 不同发音。", "dialAll": "全部 · {n}", "dialMeaning": "意思", "dialEmpty": "这个地区还没有对比。", "dialUs": "他加禄语", "textbookTitle": "教科书 vs 真实他加禄语 — {tb} 张卡", "textbookSub": "课本教你怎么说… 母语者实际上怎么说。全部原创句子。", "textbookTextbook": "课本", "textbookReal": "现实", "quizTitle": "5 级生存测验", "quizSub": "五个级别，每级 8 题：词汇 → 咖啡馆与购物 → 旅行与酒店 → 地区他加禄语 → 教科书 vs 现实。即时反馈与可分享的结果卡。", "quizLvBadge": "LV {n}", "quizLv1Name": "单词", "quizLv2Name": "咖啡与购物", "quizLv3Name": "旅行与酒店", "quizLv4Name": "地区他加禄语", "quizLv5Name": "课本 vs 现实", "quizLv1Desc": "8 题 · 这个词什么意思？", "quizLv2Desc": "8 题 · 点单、付款、购物", "quizLv3Desc": "8 题 · 机场、酒店、出租车", "quizLv4Desc": "8 题 · 当地人怎么说？", "quizLv5Desc": "8 题 · 母语者真的怎么说？", "quizStart": "开始", "quizBest": "最好 {s}/{n}", "quizNoBest": "还没玩过", "quizBack": "回到级别", "quizQof": "{i} / {n}", "quizScore": "得分 {s}", "quizPromptMeaning": "这是什么意思？", "quizPromptPhrase": "这个情境用哪一句？", "quizPromptWord": "“{m}”对应哪个单词？", "quizPromptRegional": "{r} 人这句话怎么说？", "quizPromptTextbook": "母语者真的会怎么说？", "quizCorrect": "答对了！🎉", "quizWrong": "差一点 — 已高亮正确答案。", "quizNext": "下一题 →", "quizSeeResult": "看结果 →", "quizResultTitle": "过关！", "quizResultScore": "{s} / {n} 正确", "quizResultPerfect": "完美！你说得像本地人。", "quizResultGreat": "太棒了——你的他加禄语真的在进步。", "quizResultGood": "做得不错 — 复习一下 SAMPLE 卡片再来一次。", "quizResultTry": "好的开始 — 逛逛标签页，变强了再回来。", "quizShare": "分享结果", "quizShareCopied": "已复制到剪贴板！", "quizPlayAgain": "再玩一次", "quizNextLevel": "下一级 →", "quizAllLevels": "← 全部级别", "quizShareTitle": "MalPop Tagalog — 生存测验", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "满分", "quizRankGreat": "近乎完美", "quizRankGood": "旅行就绪", "quizRankLow": "新手探险家", "proTitle": "MalPop Pro", "proSub": "解锁所有 PRO 单词、句子、句型、地区卡、课本vs现实卡、语气组和撩人句。", "priceMonthly": "月付", "priceMonthlySub": "随时取消", "priceYearly": "年付", "priceYearlySub": "发布时 7 天试用 · 每月 $4.17", "saveBadge": "省 40%", "priceLifetime": "发布期终身版", "priceLifetimeSub": "发布价 · 永久使用", "perMo": "/月", "perYr": "/年", "once": "一次", "proCta": "Pro 将在 Google Play 发布时开放", "proFine": "这个网页预览开放浏览。应用发布时通过 Google Play 付费解锁 Pro。", "proNoteGeneric": "PRO 项目将在发布时用 MalPop Pro 解锁。标有 SAMPLE 的内容现在就能看。", "qaUnlock": "QA 预览：在这台设备上全部解锁", "qaLock": "QA 预览：重新锁定", "proUnlockedToast": "Pro 预览已开启 — 所有 PRO 项目已解锁。", "proLockedToast": "Pro 预览已关闭 — SAMPLE 限制恢复。", "soonToast": "Pro 发布时开放 — 先享受 SAMPLE 内容吧。", "close": "关闭", "footTerms": "条款：教育预览。SAMPLE 内容可自由浏览，PRO 内容用 MalPop Pro 解锁。所有句子均为原创，不摘自任何课本、节目或出版社。", "footPrivacy": "隐私政策", "footContact": "联系", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Tagalog v2.1", "ttsUnsupported": "这个浏览器不支持语音 — 请把发音指南大声读出来。", "loop3": "🔁 3 次", "loop3Aria": "播放 3 次：1.0x、0.8x、1.0x", "loopStopAria": "停止重复", "gsearchTitle": "🔍 搜索全部", "gsearchPh": "搜索他加禄语或你的语言…", "gsearchHint": "所有标签页共 {n} 个匹配", "gsearchEmpty": "没有匹配 — 换一个词试试。", "gsearchStart": "用他加禄语或你的语言输入一个词，即可一次搜索所有标签页。", "gsearchGo": "打开标签页", "gsPron": "🔤 发音", "gsVocab": "📚 单词", "gsVibe": "🌡️ 语气", "gsRizz": "💘 撩人句", "gsPatterns": "🧩 句型", "gsSurvival": "🧳 生存", "gsRegional": "🌍 他加禄 vs 塔格利什·比萨亚", "gsTextbook": "📚 课本 vs 现实", "srcPron": "发音", "srcVocab": "单词", "srcSurvival": "生存", "srcPatterns": "句型", "srcVibe": "语气", "srcRizz": "撩人句", "srcRegional": "他加禄 vs 地区", "srcTextbook": "课本 vs 现实", "srcQuiz": "测验", "proNoteVocab": "PRO 单词（{voc} 个中的 {vocP} 个）用 MalPop Pro 解锁。SAMPLE 单词 {vocS} 个现在可看。", "proNoteVibe": "PRO 语气组（{vb} 组中的 {vbP} 组）用 MalPop Pro 解锁。SAMPLE 组 {vbS}（每类第一组）现在可看。", "proNoteRizz": "PRO 情话（{rz} 句中 {rzP} 句）用 MalPop Pro 解锁。{rzS} 句 SAMPLE（每组 2 句）现在就能看。", "proNotePatterns": "PRO 句型（{pat} 个中的 {patP} 个）用 MalPop Pro 解锁。SAMPLE 句型 {patS} 个现在可看。", "proNoteSurvival": "PRO 句子（{surv} 句中的 {survP} 句）用 MalPop Pro 解锁。SAMPLE 句 {survS}（每类 5–6 句）现在可看。", "proNoteRegional": "PRO 地区卡（{rg} 张中的 {rgP} 张）用 MalPop Pro 解锁。SAMPLE 卡 {rgS}（每区 6 张）现在可看。", "proNoteTextbook": "PRO 课本vs现实卡（{tb} 张中的 {tbP} 张）用 MalPop Pro 解锁。SAMPLE 卡 {tbS} 张现在可看。", "proF8t": "单词 · 句型 · 生存 · 地区 · 课本 vs 现实 — 所有 PRO 卡", "proF8s": "SAMPLE 内容现在可看", "emgTitle": "紧急电话 — 点击直接拨打", "emg911": "菲律宾统一紧急热线 · 警察·消防·医疗 (911)", "emg999": "英国·紧急情况（警察·消防·救护车）", "emg112": "紧急号码 112 — 欧洲及许多国家", "emgNote": "在手机上点击即可直接拨打。如果你现在正处于危险中，请先拨打当地紧急号码。", "ewTitle": "9:16 旅行紧急壁纸", "ewSub": "锁屏尺寸（1080×1920），包含紧急号码、过敏信息和酒店地址，保存为 PNG。", "ewPeanut": "不要花生", "ewPork": "不要猪肉", "ewShellfish": "不要贝类", "ewMild": "不辣", "ewVeg": "素食", "ewPlacePh": "酒店或地址（选填）", "ewGen": "生成壁纸 · 保存 PNG", "ewPreviewAlt": "紧急壁纸预览", "ewSavedToast": "已保存紧急壁纸 PNG。", "ewDownload": "保存 PNG", "ewShare": "分享", "ewShareTitle": "分享旅行紧急壁纸", "pronCount": "{n} 个音", "pronCountOne": "1 个音", "questAria": "每日3分钟课程", "questTitle": "🔥 今日3分钟课程", "questProgress": "{n} / 3 完成", "questListen": "听3次", "questSave": "收藏或复习 1次", "questQuiz": "完成1次测验", "questDoneMsg": "🎉 马尔波比：今天的3分钟课程完成！明天见。", "questStreak": "🔥 连续 {n} 天", "questStreakZero": "🔥 今天开始", "questFreezeTitle": "每周1次连续冻结 — 每周一自动补充，漏掉一天时自动使用", "questWeekAria": "本周火焰日历", "questDays": "一,二,三,四,五,六,日", "questToneBtn": "🌡️ 语气实验室", "questSrsBtn": "🔁 复习", "questSrsDue": "今日复习：{n} 张", "questNoDue": "今日无需复习", "srsKicker": "🔁 复习笔记本 · 1 · 3 · 7 · 14 天", "srsTitle": "再次相见", "srsSub": "答错或收藏的卡片会在 1、3、7、14 天后准时回来。", "srsEmptyTitle": "还没有要复习的卡片", "srsEmptyBody": "点击卡片上的「＋复习」，或者测验答错，就会自动收录在这里。", "srsDue": "今日复习：{n} 张", "srsTotal": "笔记本共 {n} 张", "srsProgress": "{i} / {n}", "srsShow": "显示意思", "srsGood": "记住了 ✓", "srsForgot": "有点模糊 ✗", "srsNext": "下次复习：{n} 天后", "srsWrongNote": "没关系 — 明天再见一次。", "srsDoneTitle": "复习完成！", "srsDoneBody": "今天复习了 {n} 张卡片。", "srsClose": "完成", "srsMore": "继续复习", "srsLimit": "今天已复习 {n} 张 — Pro 可无限复习。", "srsAdd": "＋复习", "srsAdded": "✓复习", "srsAddAria": "加入复习笔记本", "srsToast": "已加入复习笔记本 — 1 天后第一次复习。", "srsAlready": "已经在复习笔记本里了。", "srsStep": "阶段 {b}/4 · 下次 {d} 天后", "srsFront": "回想一下意思", "proNoteSrs": "复习笔记本：每天可复习 10 张 — Pro 无限。", "proF9t": "复习笔记本（1 · 3 · 7 · 14 天）— 无限", "proF9s": "每天可试 10 张 · Pro 无限", "tqLaunch": "🌡️ 语气实验室测验", "tqKicker": "🌡️ 语气实验室 · 温度测验", "tqTitle": "这句话是几度？", "tqSub": "读情境，选出正确的他加禄语 — 答错的句子会自动进入复习笔记本。", "tqQTemp": "这句话是什么温度？", "tqQPick": "选出适合这个温度的他加禄语句子", "tqSituation": "情境", "tqCorrect": "答对了！", "tqWrong": "差一点 — 已高亮正确答案。", "tqWhy": "👃 语感要点", "tqCompare": "三种温度对比", "tqSaveSet": "⭐ 收藏这一组", "tqSavedSet": "✓ 已存到复习", "tqNext": "下一题 →", "tqSeeResult": "查看结果", "tqDoneTitle": "语气实验室完成！", "tqDoneScore": "{n} 题答对 {s} 题", "tqDoneBest": "今日最佳：{n} / 5", "tqPractice": "再练 5 题（Pro）", "tqClose": "完成", "tqDaily": "今天：{n} / 5 已答 · Pro 无限", "tqLimitTitle": "今天的 5 题已完成", "tqLimitBody": "Pro 可在全部 {vb} 个情境中无限练习。", "tqWrongAdded": "已加入复习笔记本。", "tqSayIn": "用「{level}」怎么说？", "tqProgress": "{i} / {n}", "tqSaveToast": "已保存到复习笔记本。", "proNoteToneQuiz": "语气实验室：每天 5 题 — Pro 可在 {vb} 组全部无限练习。", "proF10t": "语气实验室测验 — 无限", "proF10s": "每天 5 题 · {vb} 个情境 · Pro 无限", "micAria": "语音搜索", "micStopAria": "停止语音", "micHint": "🎙️ 对着麦克风说", "micListening": "正在听…请说", "micUnsupported": "此浏览器不支持语音搜索。", "micDenied": "麦克风权限被拒绝。", "micError": "麦克风出错 — 请重试。", "micNoSpeech": "没听清 — 请再说一次。", "micResultToast": "语音搜索：“{q}”", "handsfreeBtn": "🎧 免提连续听", "handsfreeStop": "停止免提播放", "handsfreeNow": "正在播放 · {i}/{n}", "handsfreeNextAria": "下一句", "handsfreeCloseAria": "关闭播放器", "handsfreeDone": "连续听结束！辛苦了。", "handsfreeEmpty": "这个列表里没有可播放的句子。", "handsfreeTrialToast": "免提试用 3 句已听完 — Pro 可无限畅听。", "proNoteMic": "🎙️ 麦克风语音搜索是 MalPop Pro 专属 — 用 10 种语言的语音识别把你说的话填进搜索框。", "proNoteHandsfree": "🎧 免提连续听在 Pro 中无限畅听 — 非 Pro 用户试听 3 句后会弹出 Pro 提示。", "klookTitle": "🎟️ 旅行门票与一日游 · Klook", "klookSub": "机场列车、渡轮、景点门票、海岛游和 eSIM — 在 Klook 提前预订。", "klookBtn": "🎟️ 在 Klook 预订 ↗", "klookNote": "联盟推广链接：我们可能获得少量佣金，您无需额外付费。", "vocLoading": "正在加载单词…", "tabBusiness": "💼 商务 ({bz})", "tabHumor": "😂 幽默·潜台词 ({hm})", "tabLiteral": "🔄 直译→自然 ({lt})", "tabConnectors": "🔗 连接词 ({gw})", "bizTitle": "商务他加禄语 — {bz} 句", "bizSub": "邮件与消息、会议与汇报、日程与婉拒、谈判与请求、称呼与礼仪 5 类 × 28。🔊 听、⭐ 收藏、🔁 复习。", "bizTipTag": "用法", "proNoteBusiness": "PRO 商务句子（{bz} 句中 {bzP} 句）用 MalPop Pro 解锁。SAMPLE {bzS} 句（每类 4 句）现在就能看。", "humTitle": "幽默与潜台词 — {hm} 条", "humSub": "字面意思和真实含义不同的话——委婉拒绝、低调说法、反讽、玩笑、习语、场合潜台词，还有察言观色小贴士。", "humSaid": "他们会说", "humLiteral": "字面意思", "humReal": "真实含义", "humNunchi": "察言观色小贴士", "proNoteHumor": "PRO 幽默与潜台词（{hm} 条中 {hmP} 条）用 MalPop Pro 解锁。SAMPLE {hmS} 条（每类 5 条）现在就能看。", "litTitle": "直译→自然他加禄语 — {lt} 对", "litSub": "❌ 直译、生硬表达、课本式说法 → ✅ 母语者真正在用的自然他加禄语，附一句话理由。", "litWrong": "直译（别扭）", "litRight": "自然他加禄语", "litWhy": "原因", "litCount": "{n} 对", "litCountOne": "1 对", "proNoteLiteral": "PRO 自然他加禄语（{lt} 对中 {ltP} 对）用 MalPop Pro 解锁。SAMPLE {ltS} 对（每类 4 对）现在就能看。", "connTitle": "连接词与语气词 — {gw} 包", "connSub": "naman · lang · pala · ba · kasi · talaga · po / opo… 200 句粘合词，带有初学者的单行含义和一个示例。", "connGuideTitle": "🔗 什么是连接词？", "connGuideBody": "它们是把句子粘在一起的「胶水」词。只学一个，你的口语就会自然得多。", "connEasy": "简单解释", "connExample": "例句", "gwCount": "{n} 个", "gwCountOne": "1 个", "proNoteConnectors": "PRO 粘合词（{gw} 个中 {gwP} 个）用 MalPop Pro 解锁。{gwS} 个 SAMPLE（每类 3 个）现在就能看。", "gsBusiness": "💼 商务", "gsHumor": "😂 幽默·潜台词", "gsLiteral": "🔄 自然他加禄语", "gsConnectors": "🔗 连接词", "srcBusiness": "商务", "srcHumor": "幽默·潜台词", "srcLiteral": "自然他加禄语", "srcConnectors": "连接词", "emg113": "警察热线 113 — 意大利等部分国家", "emg118": "急救热线 118 — 意大利等部分国家", "emg143": "菲律宾红十字会 · 急救与献血 (143)", "emg8888": "公民投诉中心 — 政府热线 (8888)", "gsearchTotal": "🔍 {n} 个项目可搜索 - 一次搜索所有选项卡。", "ttsNoVoice": "此设备没有菲律宾语语音 — 请把发音指南大声读出来。"},
    "es": {"wpText": "tl.malpop.com · v2.1", "langAria": "Idioma del aprendiz", "searchBtn": "Buscar", "searchAria": "Buscar en todas las pestañas", "streakOne": "🔥 Racha de 1 día", "streakMany": "🔥 Racha de {n} días", "heroTitle": "Habla tagalo de verdad,<br>un pop a la vez.", "heroSub": "{pron} sonidos · {voc} vocabulario · {vb} vibe · {rz} rizz · {pat} patrones · {surv} supervivencia · {rg} tagalo vs taglish · bisaya · {tb} libro vs real · {gw} palabras de enlace", "phonTitle": "Fonética fácil", "phonSample": "Estilo «sa-LA-mat»", "phonAria": "Fonética fácil", "tabPron": "🔤 Sonidos ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Patrones ({pat})", "tabSurvival": "🧳 Supervivencia ({surv})", "tabRegional": "🌍 Tagalo vs Taglish · Bisaya ({rg})", "tabTextbook": "📚 Libro vs Real ({tb})", "tabQuiz": "🎮 Quiz · 5 NV", "tabAria": "Modos", "pronTitle": "Pronunciación, acento y ng/po — {pron} sonidos", "pronSub": "A · E · I · O · U · oclusión glotal (impit) · ng · malumay / malumi / mabilis / maragsa · po & opo — con 1.0x / 0.8x / 🔁 3x MP3 · TTS.", "pronAll": "Todos · {n}", "pronIpa": "IPA", "pronSay": "Dilo así", "pronTip": "Cómo hacer el sonido", "pronEx": "Frases de ejemplo", "pronPick": "Toca un azulejo de sonido para oírlo.", "pronFoot": "Consejo: no intentes decir cada palabra perfecta — une las palabras como un nativo. Toca cualquier azulejo para oírlo a 1.0x u 0.8x, o repítelo 3 veces.", "pronG": "Grupo de sonidos", "vocTitle": "Vocab — {voc} palabras esenciales", "vocSub": "33 categorías · 7000 palabras de alta frecuencia ({voc}): 10 temas clásicos, 3173 sustantivos, 800 adjetivos, 77 adverbios, 1000 palabras en 10 paquetes temáticos (salud, ley, campo, herramientas, niños, medios, bodas, naturaleza, dinero, deportes) y 1000 más en 10 paquetes cotidianos (ropa, cocina, escuela, animales, clima, música, fiesta, romance, carácter, fe). Toca 🔊 para escuchar la palabra y luego el ejemplo en 1,0x o 0,8x. ⭐ guarda para más tarde.", "vocSearch": "Busca en tagalo o en tu idioma…", "vocAll": "Todas · {n}", "vocSaved": "⭐ Guardadas · {n}", "vocCount": "{n} palabras", "vocCountOne": "1 palabra", "vocExLabel": "EJEMPLO", "vocEmptySearch": "Ninguna palabra coincide. Prueba otra.", "vocEmptySaved": "Aún no hay palabras guardadas — toca ⭐ en cualquier palabra.", "vocEmptyCat": "Aún no hay palabras en esta categoría.", "metaHint": "{s} SAMPLE · {p} PRO · toca 🔊 para oírlo", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIP", "noteTag": "NOTA", "vibeTag": "VIBE", "listen": "Escuchar 1.0x", "slow": "Lento 0.8x", "survLock": "🔒 Desbloquea con MalPop Pro", "survSavedOn": "Guardado en tu lista ⭐", "survSavedOff": "Quitado de guardados", "survMore": "Ver más · quedan {n}", "starAria": "Guardar", "starAriaOn": "Quitar de guardados", "catAllDesc": "Todas las categorías en una lista — filtra por situación o busca en tu idioma.", "catSavedDesc": "Tus elementos con ⭐ se quedan en este dispositivo (localStorage).", "vibeTitle": "Vibe Slider — {vb} tríos de temperatura", "vibeSub": "Una situación en tres temperaturas: casual → educado → formal. Mueve el deslizador y oye la diferencia.", "vibeSegAria": "Sección Vibe", "vibeSegSlider": "🌡️ Deslizador · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzCtaSub": "Halagos dulces y coquetos — toca para abrir", "rizzCtaAria": "Abrir frases de Rizz", "vibeCount": "{n} situaciones", "vibeCountOne": "1 situación", "vibeEmpty": "Aún no hay situaciones en esta categoría.", "vibeLvCasual": "Nv 1 · Casual", "vibeLvPolite": "Nv 2 · Educado", "vibeLvFormal": "Nv 3 · Formal", "vibeLvCasualSub": "amigos · relajado", "vibeLvPoliteSub": "educado · diario", "vibeLvFormalSub": "formal · negocios", "vibeSliderAria": "Temperatura: casual, educado o formal", "rizzTitle": "💘 Halagos y aperturas — {rz} frases", "rizzSub": "Elogios y abridores saludables en 3 vibraciones: lindo · suave · elegante. Cada tarjeta te indica cuándo usarla.", "rizzAll": "Todas · {n}", "rizzSaved": "⭐ Guardadas · {n}", "rizzCount": "{n} frases", "rizzCountOne": "1 frase", "rizzTip": "CUÁNDO USARLO", "rizzEmpty": "Aún no hay frases en este vibe.", "vibeLabBtn": "🌡️ Quiz de Vibe Lab", "patTitle": "Patrones clave — {pat} fórmulas", "patSub": "Principiante {patB} · Viaje/Día a día {patT} · Educado/Negocios {patE} · Vida diaria {patD}. Cambia los huecos y habla — cada patrón trae dos ejemplos listos.", "patPillAll": "Todos · {n}", "patSearch": "Busca patrones o ejemplos…", "patCount": "{n} patrones", "patCountOne": "1 patrón", "patSlotTag": "HUECO", "patNuanceTag": "MATIZ", "patAllDesc": "Los cuatro niveles en una lista: filtre por nivel o busque en tagalo o en su idioma.", "patEmptySearch": "Ningún patrón coincide. Prueba otra palabra.", "survTitle": "Supervivencia viajera — {surv} frases", "survSub": "29 situaciones reales — aeropuerto, inmigración, hotel, restaurante, taxi, café, compras, hospital, emergencia, vida nocturna, correos, alquiler, peluquería, barcos, iglesia, delivery, accidentes, trámites, bodas, banco, escuela y padres, gimnasio, coche y gasolina, policía y barangay, oficina y trabajo, veterinario y mascotas, online y apps, camping, playa e isla. Toca 🔊 para escuchar, 🐢 lento, ⭐ para guardar.", "survAll": "Todas · {n}", "survSaved": "⭐ Guardadas · {n}", "survSearch": "Busca en tagalo o en tu idioma…", "survClear": "Borrar búsqueda", "survCount": "{n} frases", "survCountOne": "1 frase", "survEmptySearch": "Ninguna frase coincide. Prueba otra palabra.", "survEmptySaved": "Aún no hay frases guardadas — toca ⭐ en cualquier frase.", "survEmptyCat": "Aún no hay frases en esta categoría.", "dialTitle": "Tagalo vs Taglish · Cebuano/Bisaya · Ilocano · Hiligaynon — {rg} comparaciones", "dialSub": "Tagalo puro versus taglish de Manila cotidiano, cebuano/bisaya, ilocano e hiligaynon (ilonggo). Mismo significado, diferentes palabras y sonidos.", "dialAll": "Todas · {n}", "dialMeaning": "Qué significa", "dialEmpty": "Aún no hay comparaciones en esta región.", "dialUs": "tagalo", "textbookTitle": "Libro de texto frente a tagalo real: {tb} tarjetas", "textbookSub": "Lo que enseña el libro… y lo que dicen de verdad los nativos. Solo frases originales.", "textbookTextbook": "Libro", "textbookReal": "Vida real", "quizTitle": "Quiz de supervivencia · 5 niveles", "quizSub": "Cinco niveles, 8 preguntas cada uno: vocabulario → café y compras → viajes y hotel → tagalo regional → libro de texto versus real. Comentarios instantáneos y una tarjeta de resultados que se puede compartir.", "quizLvBadge": "NV {n}", "quizLv1Name": "Vocabulario", "quizLv2Name": "Café y compras", "quizLv3Name": "Viaje y hoteles", "quizLv4Name": "tagalo regional", "quizLv5Name": "Libro vs Real", "quizLv1Desc": "8 preguntas · ¿qué significa esta palabra?", "quizLv2Desc": "8 preguntas · pedir, pagar y comprar", "quizLv3Desc": "8 preguntas · aeropuertos, hoteles y taxis", "quizLv4Desc": "8 preguntas · ¿Qué diría un local?", "quizLv5Desc": "8 preguntas · ¿qué diría de verdad un nativo?", "quizStart": "Empezar", "quizBest": "Mejor {s}/{n}", "quizNoBest": "Sin jugar aún", "quizBack": "Volver a niveles", "quizQof": "{i} / {n}", "quizScore": "Puntos {s}", "quizPromptMeaning": "¿Qué significa?", "quizPromptPhrase": "¿Qué frase usas aquí?", "quizPromptWord": "¿Qué palabra significa “{m}”?", "quizPromptRegional": "¿Cómo diría esto alguien de {r}?", "quizPromptTextbook": "¿Qué diría realmente un nativo?", "quizCorrect": "¡Correcto! 🎉", "quizWrong": "Casi — la respuesta correcta está resaltada.", "quizNext": "Siguiente →", "quizSeeResult": "Ver resultado →", "quizResultTitle": "¡Nivel completado!", "quizResultScore": "{s} / {n} correctas", "quizResultPerfect": "¡Perfecto! Hablas como un local.", "quizResultGreat": "Genial, tu tagalo está realmente creciendo.", "quizResultGood": "Buen trabajo — repasa las tarjetas SAMPLE e inténtalo otra vez.", "quizResultTry": "Buen comienzo — mira la pestaña y vuelve más fuerte.", "quizShare": "Compartir resultado", "quizShareCopied": "¡Copiado al portapapeles!", "quizPlayAgain": "Jugar otra vez", "quizNextLevel": "Siguiente nivel →", "quizAllLevels": "← Todos los niveles", "quizShareTitle": "MalPop Tagalog — Prueba de supervivencia", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Puntuación perfecta", "quizRankGreat": "Casi perfecto", "quizRankGood": "Listo para viajar", "quizRankLow": "Explorador novato", "proTitle": "MalPop Pro", "proSub": "Desbloquea cada palabra, frase, patrón, tarjeta regional, tarjeta libro-vs-real, set de vibe y frase rizz PRO.", "priceMonthly": "Mensual", "priceMonthlySub": "Cancela cuando quieras", "priceYearly": "Anual", "priceYearlySub": "Prueba de 7 días al lanzar · $4.17/mes", "saveBadge": "AHORRA 40%", "priceLifetime": "Lanzamiento vitalicio", "priceLifetimeSub": "Precio de lanzamiento · para siempre", "perMo": "/mes", "perYr": "/año", "once": "una vez", "proCta": "Pro se abre en el lanzamiento en Google Play", "proFine": "Esta vista web está abierta para navegar. Pro se desbloquea con el pago de Google Play cuando se lance la app.", "proNoteGeneric": "Los elementos PRO se desbloquean con MalPop Pro al lanzar. Todo lo marcado SAMPLE es tuyo para explorar ahora.", "qaUnlock": "Vista QA: desbloquear todo en este dispositivo", "qaLock": "Vista QA: bloquear de nuevo", "proUnlockedToast": "Vista Pro activada — todo lo PRO está desbloqueado.", "proLockedToast": "Vista Pro desactivada — límites SAMPLE restaurados.", "soonToast": "Pro se abre al lanzar — disfruta de los SAMPLE por ahora.", "close": "Cerrar", "footTerms": "Términos: vista educativa. Los elementos SAMPLE están abiertos; los PRO se desbloquean con MalPop Pro. Todas las frases son originales, no copiadas de libros, programas ni editoriales.", "footPrivacy": "Política de privacidad", "footContact": "Contacto", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Tagalo v2.0", "ttsUnsupported": "La voz no está disponible en este navegador — lee en voz alta la guía de pronunciación.", "loop3": "🔁 3x", "loop3Aria": "Reproducir 3 veces: 1.0x, 0.8x, 1.0x", "loopStopAria": "Detener repetición", "gsearchTitle": "🔍 Buscar todo", "gsearchPh": "Busca en tagalo o en tu idioma…", "gsearchHint": "{n} coincidencias en todas las pestañas", "gsearchEmpty": "Sin coincidencias — prueba otra palabra.", "gsearchStart": "Escriba una palabra en tagalo o en su idioma para buscar en todas las pestañas a la vez.", "gsearchGo": "Abrir pestaña", "gsPron": "🔤 Sonidos", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Patrones", "gsSurvival": "🧳 Supervivencia", "gsRegional": "🌍 Tagalo vs Taglish · Bisaya", "gsTextbook": "📚 Libro vs Real", "srcPron": "Sonidos", "srcVocab": "Vocab", "srcSurvival": "Supervivencia", "srcPatterns": "Patrones", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Tagalo vs Regional", "srcTextbook": "Libro vs Real", "srcQuiz": "Quiz", "proNoteVocab": "Las palabras PRO ({vocP} de {voc}) se desbloquean con MalPop Pro. {vocS} palabras SAMPLE están abiertas ahora.", "proNoteVibe": "Los sets de vibe PRO ({vbP} de {vb}) se desbloquean con MalPop Pro. {vbS} sets SAMPLE — el primero de cada categoría — están abiertos ahora.", "proNoteRizz": "Las líneas PRO rizz ({rzP} de {rz}) se abren con MalPop Pro. Las líneas {rzS} SAMPLE (2 por grupo) están abiertas ahora mismo.", "proNotePatterns": "Los patrones PRO ({patP} de {pat}) se desbloquean con MalPop Pro. {patS} patrones SAMPLE están abiertos ahora.", "proNoteSurvival": "Las frases PRO ({survP} de {surv}) se desbloquean con MalPop Pro. {survS} frases SAMPLE — 5–6 por categoría — están abiertas ahora.", "proNoteRegional": "Las tarjetas regionales PRO ({rgP} de {rg}) se desbloquean con MalPop Pro. {rgS} tarjetas SAMPLE — 6 por región — están abiertas ahora.", "proNoteTextbook": "Las tarjetas libro-vs-real PRO ({tbP} de {tb}) se desbloquean con MalPop Pro. {tbS} tarjetas SAMPLE están abiertas ahora.", "proF8t": "Vocab · Patrones · Supervivencia · Regional · Libro vs Real — cada tarjeta PRO", "proF8s": "Los elementos SAMPLE están abiertos ahora", "emgTitle": "Números de emergencia — toca para llamar", "emg911": "Línea nacional de emergencia de Filipinas · Policía · Bomberos · Médico (911)", "emg999": "Reino Unido · Emergencia (Policía · Bomberos · Ambulancia)", "emg112": "Número de emergencia 112: Europa y muchos países", "emgNote": "Toca para llamar desde tu teléfono. Si estás en peligro ahora mismo, llama primero al número local de emergencias.", "ewTitle": "Fondo de pantalla de emergencia de viaje 9:16", "ewSub": "Tamaño de pantalla de bloqueo (1080×1920) con los números de emergencia, tus alergias y la dirección del hotel, guardado como PNG.", "ewPeanut": "Sin cacahuetes", "ewPork": "Sin cerdo", "ewShellfish": "Sin mariscos", "ewMild": "Poco picante", "ewVeg": "Vegetariano", "ewPlacePh": "Hotel o dirección (opcional)", "ewGen": "Crear fondo · guardar PNG", "ewPreviewAlt": "Vista previa del fondo de emergencia", "ewSavedToast": "Fondo de emergencia PNG guardado.", "ewDownload": "Guardar PNG", "ewShare": "Compartir", "ewShareTitle": "Compartir fondo de emergencia de viaje", "pronCount": "{n} sonidos", "pronCountOne": "1 sonido", "questAria": "Curso diario de 3 minutos", "questTitle": "🔥 Curso de 3 minutos de hoy", "questProgress": "{n} / 3 hechas", "questListen": "Escuchar 3 veces", "questSave": "Guardar o repasar 1", "questQuiz": "Completar 1 quiz", "questDoneMsg": "🎉 Malpopi: ¡curso de 3 minutos completado! Nos vemos mañana.", "questStreak": "🔥 Racha de {n} días", "questStreakZero": "🔥 Empieza hoy", "questFreezeTitle": "Congelación semanal de racha — se recarga cada lunes y se usa sola si te saltas un día", "questWeekAria": "Calendario de llamas de esta semana", "questDays": "L,M,X,J,V,S,D", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Repaso", "questSrsDue": "Repaso de hoy: {n}", "questNoDue": "Sin repasos pendientes", "srsKicker": "🔁 CUADERNO DE REPASO · 1 · 3 · 7 · 14 DÍAS", "srsTitle": "Nos vemos otra vez", "srsSub": "Las tarjetas que falles o guardes vuelven en el día justo: 1, 3, 7 y 14 días después.", "srsEmptyTitle": "Aún no hay nada para repasar", "srsEmptyBody": "Pulsa ＋ Repaso en cualquier tarjeta o falla una pregunta del quiz — aparecerá aquí sola.", "srsDue": "Repaso de hoy: {n}", "srsTotal": "{n} en tu cuaderno", "srsProgress": "{i} / {n}", "srsShow": "Ver significado", "srsGood": "Lo recordé ✓", "srsForgot": "Aún no ✗", "srsNext": "Próximo repaso: en {n} día(s)", "srsWrongNote": "Sin problema — la veremos otra vez mañana.", "srsDoneTitle": "¡Repaso completo!", "srsDoneBody": "{n} tarjetas repasadas hoy.", "srsClose": "Listo", "srsMore": "Repasar más", "srsLimit": "Hoy ya repasaste {n} tarjetas — con Pro es ilimitado.", "srsAdd": "＋ Repaso", "srsAdded": "✓ Repaso", "srsAddAria": "Añadir al cuaderno de repaso", "srsToast": "Añadida al cuaderno de repaso — primer repaso en 1 día.", "srsAlready": "Ya está en tu cuaderno de repaso.", "srsStep": "Etapa {b}/4 · próximo en {d} días", "srsFront": "Recuerda el significado", "proNoteSrs": "Cuaderno de repaso: hasta 10 repasos al día — con Pro son ilimitados.", "proF9t": "Cuaderno de repaso (1 · 3 · 7 · 14 días) — ilimitado", "proF9s": "10 repasos al día de prueba · ilimitado con Pro", "tqLaunch": "🌡️ Quiz de Vibe Lab", "tqKicker": "🌡️ LAB DE TONO · QUIZ DE TEMPERATURA", "tqTitle": "¿A qué temperatura va?", "tqSub": "Lea la situación, elija el tagalo correcto; los errores van directamente a su Cuaderno de revisión.", "tqQTemp": "¿Qué temperatura tiene esta frase?", "tqQPick": "Elija la línea tagalo que se ajuste a esta temperatura", "tqSituation": "Situación", "tqCorrect": "¡Correcto!", "tqWrong": "Casi — la respuesta correcta está resaltada.", "tqWhy": "👃 Punto de matiz", "tqCompare": "Las 3 temperaturas", "tqSaveSet": "⭐ Guardar este set", "tqSavedSet": "✓ Guardado en Repaso", "tqNext": "Siguiente →", "tqSeeResult": "Ver resultado", "tqDoneTitle": "¡Vibe Lab completo!", "tqDoneScore": "{s} de {n} correctas", "tqDoneBest": "Mejor de hoy: {n} / 5", "tqPractice": "Practicar 5 más (Pro)", "tqClose": "Listo", "tqDaily": "Hoy: {n} / 5 respondidas · Pro ilimitado", "tqLimitTitle": "Has terminado las 5 preguntas de hoy", "tqLimitBody": "Pro desbloquea rondas ilimitadas en las {vb} situaciones.", "tqWrongAdded": "Añadida a tu cuaderno de repaso.", "tqSayIn": "¿Cómo se dice en {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Guardada en tu cuaderno de repaso.", "proNoteToneQuiz": "Tone Lab: 5 preguntas al día — Pro añade práctica ilimitada en los {vb} sets.", "proF10t": "Tone Lab Quiz — práctica ilimitada", "proF10s": "5 preguntas al día · {vb} situaciones · ilimitado con Pro", "micAria": "Buscar con micrófono", "micStopAria": "Detener micrófono", "micHint": "🎙️ Habla al micrófono", "micListening": "Escuchando… habla ahora", "micUnsupported": "Este navegador no admite búsqueda por voz.", "micDenied": "Se denegó el permiso del micrófono.", "micError": "Error de micrófono: inténtalo de nuevo.", "micNoSpeech": "No te escuché — intenta otra vez.", "micResultToast": "Búsqueda por voz: «{q}»", "handsfreeBtn": "🎧 Escucha sin manos", "handsfreeStop": "Detener la escucha sin manos", "handsfreeNow": "Reproduciendo · {i}/{n}", "handsfreeNextAria": "Siguiente", "handsfreeCloseAria": "Cerrar reproductor", "handsfreeDone": "¡Fin de la escucha! Buen trabajo.", "handsfreeEmpty": "No hay frases para reproducir en esta lista.", "handsfreeTrialToast": "Terminaste las 3 frases de prueba — con Pro es ilimitado.", "proNoteMic": "🎙️ La búsqueda por voz es exclusiva de MalPop Pro: reconoce lo que dices en 10 idiomas y lo escribe en el buscador.", "proNoteHandsfree": "🎧 La escucha sin manos es ilimitada con Pro — sin Pro se escuchan 3 frases de prueba y se abre el aviso de Pro.", "klookTitle": "🎟️ Boletos de viaje y tours · Klook", "klookSub": "Trenes del aeropuerto, ferries, entradas para atracciones, recorridos por islas y eSIM: reserve con antelación en Klook.", "klookBtn": "🎟️ Reserva en Klook ↗", "klookNote": "Enlace de afiliado: podemos ganar una pequeña comisión sin coste adicional para ti.", "vocLoading": "Cargando palabras…", "tabBusiness": "💼 Negocios ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Literal→Natural ({lt})", "tabConnectors": "🔗 Pegar palabras ({gw})", "bizTitle": "Tagalo de negocios — {bz} frases", "bizSub": "Correo, reuniones, agenda, negociación y tratamiento: 5 categorías × 28. 🔊 escuchar, ⭐ guardar, 🔁 repasar.", "bizTipTag": "Cómo usarlo", "proNoteBusiness": "Las frases PRO de negocios ({bzP} de {bz}) se abren con MalPop Pro. Las {bzS} SAMPLE (4 por categoría) ya se ven.", "humTitle": "Humor y doble sentido — {hm}", "humSub": "Lo que se dice y lo que se quiere decir: negativas suaves, subestimación, ironía, bromas, modismos y subtexto, con su clave de lectura.", "humSaid": "Así lo dicen", "humLiteral": "Literal", "humReal": "Lo que de verdad significa", "humNunchi": "Clave para leerlo", "proNoteHumor": "Las entradas PRO ({hmP} de {hm}) se abren con MalPop Pro. Las {hmS} SAMPLE (5 por categoría) ya se ven.", "litTitle": "Literal → natural — {lt} pares", "litSub": "❌ Traducción literal o de libro → ✅ tagalo natural, con el motivo en una línea.", "litWrong": "Literal (suena raro)", "litRight": "Tagalo natural", "litWhy": "Por qué", "litCount": "{n} pares", "litCountOne": "1 par", "proNoteLiteral": "Los pares PRO ({ltP} de {lt}) se abren con MalPop Pro. Los {ltS} SAMPLE (4 por categoría) ya se ven.", "connTitle": "Palabras adhesivas — paquete {gw}", "connSub": "naman · lang · pala · ba · kasi · talaga · po / opo… Palabras de pegamento de 200 oraciones con un significado de una línea para principiantes y un ejemplo.", "connGuideTitle": "🔗 ¿Qué son las palabras adhesivas?", "connGuideBody": "Son las palabras que «pegan» las frases. Aprenda solo uno y su discurso sonará mucho más natural.", "connEasy": "En simple", "connExample": "Ejemplo", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "Las palabras adhesivas PRO ({gwP} de {gw}) se abren con MalPop Pro. Las palabras de MUESTRA {gwS} (3 por categoría) están abiertas ahora mismo.", "gsBusiness": "💼 Negocios", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Tagalo natural", "gsConnectors": "🔗 Pegar palabras", "srcBusiness": "Negocios", "srcHumor": "Humor", "srcLiteral": "Tagalo natural", "srcConnectors": "Pegar palabras", "emg113": "Línea directa de policía 113: Italia y algunos países", "emg118": "Línea directa de ambulancia 118: Italia y algunos países", "emg143": "Cruz Roja Filipina · Ambulancia y sangre (143)", "emg8888": "Centro de Quejas del Ciudadano — línea directa del gobierno (8888)", "gsearchTotal": "🔍 {n} elementos que se pueden buscar: todas las pestañas a la vez.", "ttsNoVoice": "Este dispositivo no tiene voz en filipino — lee en voz alta la guía de pronunciación."},
    "vi": {"wpText": "tl.malpop.com · v2.1", "langAria": "Ngôn ngữ người học", "searchBtn": "Tìm", "searchAria": "Tìm trong mọi tab", "streakOne": "🔥 Chuỗi 1 ngày", "streakMany": "🔥 Chuỗi {n} ngày", "heroTitle": "Nói tiếng Tagalog thật,<br>từng nhịp một.", "heroSub": "âm {pron} · từ vựng {voc} · vibe {vb} · rizz {rz} · mẫu câu {pat} · sinh tồn {surv} · Tagalog vs Taglish·Bisaya {rg} · sách vs thực tế {tb} · từ nối {gw}", "phonTitle": "Phiên âm dễ", "phonSample": "phong cách « sa-la-mat »", "phonAria": "Phiên âm dễ", "tabPron": "🔤 Âm ({pron})", "tabVocab": "📚 Từ vựng ({voc})", "tabVibe": "🌡️ Sắc thái ({vb})", "tabPatterns": "🧩 Mẫu câu ({pat})", "tabSurvival": "🧳 Sinh tồn ({surv})", "tabRegional": "🌍 Tagalog vs Taglish · Bisaya ({rg})", "tabTextbook": "📚 Sách vs Thực tế ({tb})", "tabQuiz": "🎮 Quiz · 5 cấp", "tabAria": "Chế độ", "pronTitle": "Phát âm, trọng âm & ng/po — {pron} âm", "pronSub": "A · E · I · O · U · âm tắc thanh môn (impit) · ng · malumay / malumi / mabilis / maragsa · po & opo — với 1.0x / 0.8x / 🔁 3x MP3 · TTS.", "pronAll": "Tất cả · {n}", "pronIpa": "IPA", "pronSay": "Đọc thế này", "pronTip": "Cách tạo âm", "pronEx": "Câu ví dụ", "pronPick": "Chạm vào ô âm thanh để nghe.", "pronFoot": "Mẹo: đừng cố nói hoàn hảo từng từ — hãy nối các từ lại như người bản xứ. Chạm ô bất kỳ để nghe 1.0x hoặc 0.8x, hoặc lặp 3 lần.", "pronG": "Nhóm âm", "vocTitle": "Từ vựng — {voc} từ cần thiết", "vocSub": "33 danh mục · 7.000 từ tần suất cao ({voc}) — 10 chủ đề cổ điển, 3.173 danh từ, 800 tính từ, 77 trạng từ, 1.000 từ trong 10 gói chủ đề (sức khỏe, pháp luật, nông nghiệp, dụng cụ, trẻ em, truyền thông, đám cưới, thiên nhiên, tiền bạc, thể thao) và 1.000 từ nữa trong 10 gói đời sống (quần áo, nhà bếp, trường học, động vật, thời tiết, âm nhạc, tiệc, tình yêu, tính cách, đức tin). Nhấn 🔊 để nghe từ, sau đó nghe ví dụ ở mức 1,0x hoặc 0,8x. ⭐ lưu lại sau.", "vocSearch": "Tìm kiếm tiếng Tagalog hoặc ngôn ngữ của bạn…", "vocAll": "Tất cả · {n}", "vocSaved": "⭐ Đã lưu · {n}", "vocCount": "{n} từ", "vocCountOne": "1 từ", "vocExLabel": "VÍ DỤ", "vocEmptySearch": "Không có từ nào khớp. Thử từ khác nhé.", "vocEmptySaved": "Chưa lưu từ nào — chạm ⭐ ở bất kỳ từ nào để giữ ở đây.", "vocEmptyCat": "Chủ đề này chưa có từ nào.", "metaHint": "{s} SAMPLE · {p} PRO · chạm 🔊 để nghe", "sample": "SAMPLE", "pro": "PRO", "tipTag": "MẸO", "noteTag": "GHI CHÚ", "vibeTag": "SẮC THÁI", "listen": "Nghe 1.0x", "slow": "Chậm 0.8x", "survLock": "🔒 Mở bằng MalPop Pro", "survSavedOn": "Đã lưu vào danh sách ⭐", "survSavedOff": "Đã bỏ lưu", "survMore": "Xem thêm · còn {n}", "starAria": "Lưu", "starAriaOn": "Bỏ lưu", "catAllDesc": "Mọi chủ đề trong một danh sách — lọc theo tình huống hoặc tìm bằng ngôn ngữ của bạn.", "catSavedDesc": "Mục ⭐ của bạn ở lại thiết bị này (localStorage).", "vibeTitle": "Vibe Slider — {vb} bộ ba sắc thái", "vibeSub": "Một tình huống ở ba nhiệt độ: thân mật → lịch sự → trang trọng. Kéo thanh trượt và nghe khác biệt.", "vibeSegAria": "Mục sắc thái", "vibeSegSlider": "🌡️ Thanh trượt · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzCtaSub": "Lời khen ngọt ngào, thả thính — chạm để mở", "rizzCtaAria": "Mở câu thả thính", "vibeCount": "{n} tình huống", "vibeCountOne": "1 tình huống", "vibeEmpty": "Chủ đề này chưa có tình huống nào.", "vibeLvCasual": "Cấp 1 · Thân mật", "vibeLvPolite": "Cấp 2 · Lịch sự", "vibeLvFormal": "Cấp 3 · Trang trọng", "vibeLvCasualSub": "bạn bè · thoải mái", "vibeLvPoliteSub": "lịch sự · hằng ngày", "vibeLvFormalSub": "trang trọng · công việc", "vibeSliderAria": "Nhiệt độ: thân mật, lịch sự hoặc trang trọng", "rizzTitle": "💘 Lời khen & câu mở chuyện — {rz} câu", "rizzSub": "Những lời khen và mở đầu lành mạnh với 3 cảm xúc: dễ thương · mượt mà · sang trọng. Mỗi thẻ sẽ cho bạn biết khi nào nên sử dụng nó.", "rizzAll": "Tất cả · {n}", "rizzSaved": "⭐ Đã lưu · {n}", "rizzCount": "{n} câu", "rizzCountOne": "1 câu", "rizzTip": "KHI NÀO DÙNG", "rizzEmpty": "Sắc thái này chưa có câu nào.", "vibeLabBtn": "🌡️ Quiz Vibe Lab", "patTitle": "Mẫu câu cốt lõi — {pat} công thức", "patSub": "Sơ cấp {patB} · Du lịch/Hằng ngày {patT} · Lịch sự/Công việc {patE} · Đời sống hằng ngày {patD}. Thay chỗ trống và nói — mỗi mẫu câu có 2 ví dụ dùng ngay.", "patPillAll": "Tất cả · {n}", "patSearch": "Tìm mẫu câu hoặc ví dụ…", "patCount": "{n} mẫu câu", "patCountOne": "1 mẫu câu", "patSlotTag": "CHỖ TRỐNG", "patNuanceTag": "SẮC THÁI", "patAllDesc": "Tất cả bốn cấp độ trong một danh sách — lọc theo cấp độ hoặc tìm kiếm bằng tiếng Tagalog hoặc ngôn ngữ của bạn.", "patEmptySearch": "Không có mẫu câu nào khớp. Thử từ khác nhé.", "survTitle": "Sinh tồn du lịch — {surv} câu", "survSub": "29 tình huống thật — sân bay, nhập cảnh, khách sạn, nhà hàng, taxi, quán cà phê, mua sắm, bệnh viện, khẩn cấp, quán bar, bưu điện, thuê nhà, tiệm tóc, thuyền, nhà thờ, giao đồ ăn, tai nạn, giấy tờ, đám cưới, ngân hàng, trường học & phụ huynh, phòng gym, xe hơi & nhiên liệu, cảnh sát & barangay, văn phòng & công việc, thú y & thú cưng, trực tuyến & ứng dụng, cắm trại, biển & đảo. Chạm 🔊 để nghe, 🐢 chậm, ⭐ để lưu.", "survAll": "Tất cả · {n}", "survSaved": "⭐ Đã lưu · {n}", "survSearch": "Tìm kiếm tiếng Tagalog hoặc ngôn ngữ của bạn…", "survClear": "Xóa tìm kiếm", "survCount": "{n} câu", "survCountOne": "1 câu", "survEmptySearch": "Không có câu nào khớp. Thử từ khác nhé.", "survEmptySaved": "Chưa lưu câu nào — chạm ⭐ ở bất kỳ câu nào để giữ ở đây.", "survEmptyCat": "Chủ đề này chưa có câu nào.", "dialTitle": "Tagalog vs Taglish · Cebuano/Bisaya · Ilocano · Hiligaynon — so sánh {rg}", "dialSub": "Tagalog thuần túy so với Manila Taglish, Cebuano/Bisaya, Ilocano và Hiligaynon (Ilonggo) hàng ngày. Cùng một ý nghĩa, các từ khác nhau - và âm thanh.", "dialAll": "Tất cả · {n}", "dialMeaning": "Nghĩa là gì", "dialEmpty": "Vùng này chưa có so sánh nào.", "dialUs": "tiếng Tagalog", "textbookTitle": "Sách giáo khoa và tiếng Tagalog thực sự — thẻ {tb}", "textbookSub": "Sách dạy thế nào… và người bản xứ thật sự nói gì. Toàn bộ câu đều nguyên bản.", "textbookTextbook": "Sách", "textbookReal": "Thực tế", "quizTitle": "Quiz sinh tồn 5 cấp", "quizSub": "Năm cấp độ, mỗi cấp độ 8 câu hỏi: từ vựng → quán cà phê & mua sắm → du lịch & khách sạn → tiếng Tagalog khu vực → sách giáo khoa và thực tế. Phản hồi tức thì và thẻ kết quả có thể chia sẻ.", "quizLvBadge": "CẤP {n}", "quizLv1Name": "Từ vựng", "quizLv2Name": "Cà phê & mua sắm", "quizLv3Name": "Du lịch & khách sạn", "quizLv4Name": "Tiếng Tagalog khu vực", "quizLv5Name": "Sách vs Thực tế", "quizLv1Desc": "8 câu · từ này nghĩa là gì?", "quizLv2Desc": "8 câu · gọi món, thanh toán, mua sắm", "quizLv3Desc": "8 câu · sân bay, khách sạn, taxi", "quizLv4Desc": "8 câu hỏi · người dân địa phương sẽ nói gì?", "quizLv5Desc": "8 câu · người bản xứ thật sự nói gì?", "quizStart": "Bắt đầu", "quizBest": "Tốt nhất {s}/{n}", "quizNoBest": "Chưa chơi", "quizBack": "Về các cấp", "quizQof": "{i} / {n}", "quizScore": "Điểm {s}", "quizPromptMeaning": "Nghĩa là gì?", "quizPromptPhrase": "Tình huống này dùng câu nào?", "quizPromptWord": "Từ nào có nghĩa “{m}”?", "quizPromptRegional": "Người {r} sẽ nói câu này thế nào?", "quizPromptTextbook": "Người bản xứ thật sự sẽ nói gì?", "quizCorrect": "Chính xác! 🎉", "quizWrong": "Chưa đúng — đáp án đúng đã được tô sáng.", "quizNext": "Tiếp →", "quizSeeResult": "Xem kết quả →", "quizResultTitle": "Hoàn thành cấp!", "quizResultScore": "Đúng {s} / {n}", "quizResultPerfect": "Hoàn hảo! Bạn nói như người bản xứ.", "quizResultGreat": "Tuyệt vời — tiếng Tagalog của bạn đang thực sự phát triển.", "quizResultGood": "Làm tốt — xem lại thẻ SAMPLE và thử lại.", "quizResultTry": "Khởi đầu tốt — xem qua tab rồi quay lại mạnh hơn.", "quizShare": "Chia sẻ kết quả", "quizShareCopied": "Đã sao chép!", "quizPlayAgain": "Chơi lại", "quizNextLevel": "Cấp tiếp theo →", "quizAllLevels": "← Tất cả cấp", "quizShareTitle": "MalPop Tagalog — Câu đố sinh tồn", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Điểm tuyệt đối", "quizRankGreat": "Gần hoàn hảo", "quizRankGood": "Sẵn sàng du lịch", "quizRankLow": "Nhà thám hiểm tập sự", "proTitle": "MalPop Pro", "proSub": "Mở khóa mọi từ, câu, mẫu câu, thẻ vùng miền, thẻ sách-vs-thực tế, bộ sắc thái và câu rizz PRO.", "priceMonthly": "Hàng tháng", "priceMonthlySub": "Hủy bất cứ lúc nào", "priceYearly": "Hàng năm", "priceYearlySub": "Dùng thử 7 ngày khi ra mắt · $4.17/tháng", "saveBadge": "TIẾT KIỆM 40%", "priceLifetime": "Trọn đời ra mắt", "priceLifetimeSub": "Giá ra mắt · giữ mãi mãi", "perMo": "/tháng", "perYr": "/năm", "once": "một lần", "proCta": "Pro mở khi ra mắt trên Google Play", "proFine": "Bản xem trước web này mở để xem. Pro mở khóa bằng thanh toán Google Play khi ứng dụng ra mắt.", "proNoteGeneric": "Mục PRO mở khóa với MalPop Pro khi ra mắt. Mọi thứ ghi SAMPLE bạn xem được ngay.", "qaUnlock": "Xem QA: mở khóa tất cả trên thiết bị này", "qaLock": "Xem QA: khóa lại", "proUnlockedToast": "Đã bật xem Pro — mọi mục PRO đã mở.", "proLockedToast": "Đã tắt xem Pro — khôi phục giới hạn SAMPLE.", "soonToast": "Pro mở khi ra mắt — hãy tận hưởng các mục SAMPLE trước nhé.", "close": "Đóng", "footTerms": "Điều khoản: bản xem trước giáo dục. Mục SAMPLE xem tự do; mục PRO mở bằng MalPop Pro. Mọi câu đều là nội dung nguyên bản, không sao chép từ sách giáo khoa, chương trình hay nhà xuất bản.", "footPrivacy": "Chính sách quyền riêng tư", "footContact": "Liên hệ", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Tagalog v2.1", "ttsUnsupported": "Trình duyệt này không có giọng đọc — hãy đọc to hướng dẫn phát âm nhé.", "loop3": "🔁 3 lần", "loop3Aria": "Phát 3 lần: 1.0x, 0.8x, 1.0x", "loopStopAria": "Dừng lặp", "gsearchTitle": "🔍 Tìm tất cả", "gsearchPh": "Tìm kiếm tiếng Tagalog hoặc ngôn ngữ của bạn…", "gsearchHint": "{n} kết quả trong mọi tab", "gsearchEmpty": "Không có kết quả — thử từ khác nhé.", "gsearchStart": "Nhập một từ bằng tiếng Tagalog hoặc ngôn ngữ của bạn để tìm kiếm mọi tab cùng một lúc.", "gsearchGo": "Mở tab", "gsPron": "🔤 Âm", "gsVocab": "📚 Từ vựng", "gsVibe": "🌡️ Sắc thái", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Mẫu câu", "gsSurvival": "🧳 Sinh tồn", "gsRegional": "🌍 Tagalog vs Taglish · Bisaya", "gsTextbook": "📚 Sách vs Thực tế", "srcPron": "Âm", "srcVocab": "Từ vựng", "srcSurvival": "Sinh tồn", "srcPatterns": "Mẫu câu", "srcVibe": "Sắc thái", "srcRizz": "Rizz", "srcRegional": "Tagalog vs khu vực", "srcTextbook": "Sách vs Thực tế", "srcQuiz": "Quiz", "proNoteVocab": "Từ PRO ({vocP} / {voc}) mở bằng MalPop Pro. {vocS} từ SAMPLE đang mở.", "proNoteVibe": "Bộ sắc thái PRO ({vbP} / {vb}) mở bằng MalPop Pro. {vbS} bộ SAMPLE — bộ đầu mỗi chủ đề — đang mở.", "proNoteRizz": "Dòng rizz PRO ({rzP} của {rz}) mở bằng MalPop Pro. Các dòng MẪU {rzS} (2 mỗi nhóm) hiện đang mở.", "proNotePatterns": "Mẫu câu PRO ({patP} / {pat}) mở bằng MalPop Pro. {patS} mẫu câu SAMPLE đang mở.", "proNoteSurvival": "Câu PRO ({survP} / {surv}) mở bằng MalPop Pro. {survS} câu SAMPLE — 5–6 mỗi chủ đề — đang mở.", "proNoteRegional": "Thẻ vùng miền PRO ({rgP} / {rg}) mở bằng MalPop Pro. {rgS} thẻ SAMPLE — 6 mỗi vùng — đang mở.", "proNoteTextbook": "Thẻ sách-vs-thực tế PRO ({tbP} / {tb}) mở bằng MalPop Pro. {tbS} thẻ SAMPLE đang mở.", "proF8t": "Từ vựng · Mẫu câu · Sinh tồn · Vùng miền · Sách vs Thực tế — mọi thẻ PRO", "proF8s": "Mục SAMPLE đang mở", "emgTitle": "Số khẩn cấp — chạm để gọi", "emg911": "Đường dây khẩn cấp quốc gia Philippines · Cảnh sát·Cứu hỏa·Y tế (911)", "emg999": "Vương quốc Anh · Trường hợp khẩn cấp (Cảnh sát · Cứu hỏa · Xe cứu thương)", "emg112": "Số khẩn cấp 112 - Châu Âu & nhiều quốc gia", "emgNote": "Chạm để gọi ngay trên điện thoại. Nếu bạn đang gặp nguy hiểm ngay lúc này, hãy gọi số khẩn cấp địa phương trước.", "ewTitle": "Hình nền khẩn cấp du lịch 9:16", "ewSub": "Kích thước màn hình khóa (1080×1920) với số khẩn cấp, dị ứng của bạn và địa chỉ khách sạn — lưu thành PNG.", "ewPeanut": "Không đậu phộng", "ewPork": "Không thịt lợn", "ewShellfish": "Không hải sản có vỏ", "ewMild": "Ít cay", "ewVeg": "Ăn chay", "ewPlacePh": "Khách sạn hoặc địa chỉ (tùy chọn)", "ewGen": "Tạo hình nền · lưu PNG", "ewPreviewAlt": "Xem trước hình nền khẩn cấp", "ewSavedToast": "Đã lưu PNG hình nền khẩn cấp.", "ewDownload": "Lưu PNG", "ewShare": "Chia sẻ", "ewShareTitle": "Chia sẻ hình nền khẩn cấp du lịch", "pronCount": "{n} âm", "pronCountOne": "1 âm", "questAria": "Khóa học 3 phút hằng ngày", "questTitle": "🔥 Khóa 3 phút hôm nay", "questProgress": "{n} / 3 xong", "questListen": "Nghe 3 lần", "questSave": "Lưu hoặc ôn 1 lần", "questQuiz": "Xong 1 bài quiz", "questDoneMsg": "🎉 Malpopi: khóa 3 phút hôm nay hoàn thành! Hẹn gặp lại ngày mai.", "questStreak": "🔥 Chuỗi {n} ngày", "questStreakZero": "🔥 Bắt đầu hôm nay", "questFreezeTitle": "Đóng băng chuỗi hằng tuần — nạp lại mỗi thứ Hai, tự dùng khi bạn nghỉ một ngày", "questWeekAria": "Lịch ngọn lửa tuần này", "questDays": "T2,T3,T4,T5,T6,T7,CN", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Ôn tập", "questSrsDue": "Ôn hôm nay: {n}", "questNoDue": "Không có bài ôn", "srsKicker": "🔁 SỔ ÔN TẬP · 1 · 3 · 7 · 14 NGÀY", "srsTitle": "Gặp lại nhau nhé", "srsSub": "Thẻ bạn làm sai hoặc lưu sẽ quay lại đúng ngày — 1, 3, 7 và 14 ngày sau.", "srsEmptyTitle": "Chưa có gì để ôn", "srsEmptyBody": "Nhấn ＋ Ôn tập trên bất kỳ thẻ nào, hoặc sai một câu quiz — thẻ sẽ tự vào đây.", "srsDue": "Ôn hôm nay: {n}", "srsTotal": "{n} thẻ trong sổ", "srsProgress": "{i} / {n}", "srsShow": "Xem nghĩa", "srsGood": "Nhớ rồi ✓", "srsForgot": "Chưa nhớ ✗", "srsNext": "Lần ôn tới: sau {n} ngày", "srsWrongNote": "Không sao — mai gặp lại nhé.", "srsDoneTitle": "Ôn tập xong!", "srsDoneBody": "Hôm nay ôn {n} thẻ.", "srsClose": "Xong", "srsMore": "Ôn thêm", "srsLimit": "Hôm nay bạn đã ôn {n} thẻ — Pro thì không giới hạn.", "srsAdd": "＋ Ôn tập", "srsAdded": "✓ Ôn tập", "srsAddAria": "Thêm vào Sổ ôn tập", "srsToast": "Đã vào Sổ ôn tập — lần ôn đầu sau 1 ngày.", "srsAlready": "Thẻ này đã có trong Sổ ôn tập.", "srsStep": "Bậc {b}/4 · lần tới sau {d} ngày", "srsFront": "Nhớ lại nghĩa", "proNoteSrs": "Sổ ôn tập: tối đa 10 thẻ mỗi ngày — Pro không giới hạn.", "proF9t": "Sổ ôn tập (1 · 3 · 7 · 14 ngày) — không giới hạn", "proF9s": "10 thẻ ôn mỗi ngày để thử · không giới hạn với Pro", "tqLaunch": "🌡️ Quiz Vibe Lab", "tqKicker": "🌡️ LAB GIỌNG · QUIZ NHIỆT ĐỘ", "tqTitle": "Câu này ở mức nào?", "tqSub": "Đọc tình huống, chọn tiếng Tagalog phù hợp — nếu sai hãy chuyển thẳng đến Sổ ôn tập của bạn.", "tqQTemp": "Câu này có nhiệt độ nào?", "tqQPick": "Chọn dòng Tagalog phù hợp với nhiệt độ này", "tqSituation": "Tình huống", "tqCorrect": "Chính xác!", "tqWrong": "Chưa đúng — đáp án đúng đã được tô sáng.", "tqWhy": "👃 Điểm sắc thái", "tqCompare": "Cả 3 nhiệt độ", "tqSaveSet": "⭐ Lưu bộ này", "tqSavedSet": "✓ Đã lưu vào Ôn tập", "tqNext": "Tiếp →", "tqSeeResult": "Xem kết quả", "tqDoneTitle": "Hoàn thành Vibe Lab!", "tqDoneScore": "Đúng {s} / {n}", "tqDoneBest": "Tốt nhất hôm nay: {n} / 5", "tqPractice": "Luyện thêm 5 câu (Pro)", "tqClose": "Xong", "tqDaily": "Hôm nay: {n} / 5 câu · Pro không giới hạn", "tqLimitTitle": "Bạn đã làm xong 5 câu hôm nay", "tqLimitBody": "Pro mở khóa luyện tập không giới hạn ở cả {vb} tình huống.", "tqWrongAdded": "Đã thêm vào Sổ ôn tập.", "tqSayIn": "Nói bằng {level} thì sao?", "tqProgress": "{i} / {n}", "tqSaveToast": "Đã lưu vào Sổ ôn tập.", "proNoteToneQuiz": "Tone Lab: 5 câu mỗi ngày — Pro thêm luyện tập không giới hạn ở {vb} bộ.", "proF10t": "Quiz Vibe Lab — không giới hạn", "proF10s": "5 câu mỗi ngày · {vb} tình huống · không giới hạn với Pro", "micAria": "Tìm bằng micrô", "micStopAria": "Tắt micrô", "micHint": "🎙️ Nói vào micrô", "micListening": "Đang nghe… hãy nói", "micUnsupported": "Trình duyệt này không hỗ trợ tìm kiếm bằng giọng nói.", "micDenied": "Quyền micrô đã bị từ chối.", "micError": "Lỗi micrô — hãy thử lại.", "micNoSpeech": "Không nghe rõ — thử nói lại nhé.", "micResultToast": "Tìm bằng giọng nói: “{q}”", "handsfreeBtn": "🎧 Nghe rảnh tay", "handsfreeStop": "Dừng nghe rảnh tay", "handsfreeNow": "Đang phát · {i}/{n}", "handsfreeNextAria": "Câu tiếp theo", "handsfreeCloseAria": "Đóng trình phát", "handsfreeDone": "Hết chuỗi nghe rồi! Giỏi lắm.", "handsfreeEmpty": "Danh sách này không có câu nào để nghe.", "handsfreeTrialToast": "Đã hết 3 câu dùng thử — Pro nghe không giới hạn.", "proNoteMic": "🎙️ Tìm kiếm bằng giọng nói chỉ có ở MalPop Pro — nhận dạng giọng nói 10 ngôn ngữ và điền ngay vào ô tìm kiếm.", "proNoteHandsfree": "🎧 Nghe rảnh tay không giới hạn với Pro — bản thường nghe thử 3 câu rồi mở thông báo Pro.", "klookTitle": "🎟️ Vé du lịch & tour · Klook", "klookSub": "Tàu sân bay, phà, vé tham quan, tour tham quan đảo và eSIM — hãy đặt trước trên Klook.", "klookBtn": "🎟️ Đặt trên Klook ↗", "klookNote": "Liên kết tiếp thị: chúng tôi có thể nhận hoa hồng nhỏ mà bạn không phải trả thêm.", "vocLoading": "Đang tải từ…", "tabBusiness": "💼 Công sở ({bz})", "tabHumor": "😂 Hài hước ({hm})", "tabLiteral": "🔄 Dịch thô→Tự nhiên ({lt})", "tabConnectors": "🔗 Từ kết dính ({gw})", "bizTitle": "Tiếng Tagalog công sở — {bz} câu", "bizSub": "Email, họp, lịch, đàm phán, xưng hô: 5 nhóm × 28. 🔊 nghe, ⭐ lưu, 🔁 ôn tập.", "bizTipTag": "Cách dùng", "proNoteBusiness": "Câu PRO ({bzP}/{bz}) mở khóa với MalPop Pro. {bzS} câu SAMPLE (4 mỗi nhóm) xem ngay.", "humTitle": "Hài hước & ý ngầm — {hm}", "humSub": "Nói một đằng, nghĩa một nẻo: từ chối khéo, nói giảm, mỉa mai, đùa, thành ngữ và ý ngầm, kèm mẹo đọc tình huống.", "humSaid": "Họ nói thế này", "humLiteral": "Nghĩa đen", "humReal": "Ý thật", "humNunchi": "Mẹo đọc tình huống", "proNoteHumor": "Mục PRO ({hmP}/{hm}) mở khóa với MalPop Pro. {hmS} mục SAMPLE (5 mỗi nhóm) xem ngay.", "litTitle": "Dịch thô → tự nhiên — {lt} cặp", "litSub": "❌ Dịch thô, kiểu sách giáo khoa → ✅ tiếng Tagalog tự nhiên, kèm lý do ngắn.", "litWrong": "Dịch thô (nghe gượng)", "litRight": "Tiếng Tagalog tự nhiên", "litWhy": "Vì sao", "litCount": "{n} cặp", "litCountOne": "1 cặp", "proNoteLiteral": "Cặp PRO ({ltP}/{lt}) mở khóa với MalPop Pro. {ltS} cặp SAMPLE (4 mỗi nhóm) xem ngay.", "connTitle": "Từ keo - gói {gw}", "connSub": "naman · lang · pala · ba · kasi · talaga · po / opo… 200 câu kết nối các từ với ý nghĩa một dòng dành cho người mới bắt đầu và một ví dụ.", "connGuideTitle": "🔗 Lời nói keo dính là gì?", "connGuideBody": "Chúng là những từ “keo” nối các câu lại với nhau. Chỉ cần học một và bài phát biểu của bạn nghe tự nhiên hơn nhiều.", "connEasy": "Nghĩa dễ hiểu", "connExample": "Ví dụ", "gwCount": "{n} mục", "gwCountOne": "1 mục", "proNoteConnectors": "Các từ keo PRO ({gwP} của {gw}) mở bằng MalPop Pro. Các từ MẪU {gwS} (3 từ mỗi danh mục) hiện đang mở.", "gsBusiness": "💼 Công sở", "gsHumor": "😂 Hài hước", "gsLiteral": "🔄 Tiếng Tagalog tự nhiên", "gsConnectors": "🔗 Keo dán từ", "srcBusiness": "Công sở", "srcHumor": "Hài hước", "srcLiteral": "Tiếng Tagalog tự nhiên", "srcConnectors": "Keo dán chữ", "emg113": "Đường dây nóng cảnh sát 113 - Ý và một số quốc gia", "emg118": "Đường dây nóng xe cứu thương 118 - Ý và một số quốc gia", "emg143": "Hội Chữ thập đỏ Philippines · Xe cứu thương & hiến máu (143)", "emg8888": "Trung tâm Khiếu nại Công dân — đường dây nóng chính phủ (8888)", "gsearchTotal": "🔍 {n} mục có thể tìm kiếm được — tất cả các tab cùng một lúc.", "ttsNoVoice": "Thiết bị này không có giọng tiếng Philippines — hãy đọc to hướng dẫn phát âm nhé."},
    "th": {"wpText": "tl.malpop.com · v2.1", "langAria": "ภาษาของผู้เรียน", "searchBtn": "ค้นหา", "searchAria": "ค้นหาทุกแท็บ", "streakOne": "🔥 ต่อเนื่อง 1 วัน", "streakMany": "🔥 ต่อเนื่อง {n} วัน", "heroTitle": "พูดภาษาตากาล็อกจริง ๆ<br>ทีละหนึ่งป็อป", "heroSub": "เสียง {pron} · คำศัพท์ {voc} · ไวบ์ {vb} · ริซ {rz} · รูปแบบ {pat} · เอาตัวรอด {surv} · ตากาล็อก vs ทากลิช·บิซายา {rg} · หนังสือเรียน vs ของจริง {tb} · คำเชื่อม {gw}", "phonTitle": "ออกเสียงแบบง่าย", "phonSample": "« สะ-ละ-มาศ » สไตล์", "phonAria": "ออกเสียงแบบง่าย", "tabPron": "🔤 เสียง ({pron})", "tabVocab": "📚 คำศัพท์ ({voc})", "tabVibe": "🌡️ โทน ({vb})", "tabPatterns": "🧩 แพตเทิร์น ({pat})", "tabSurvival": "🧳 เอาตัวรอด ({surv})", "tabRegional": "🌍 ตากาล็อก vs ทากลิช · บิซายา ({rg})", "tabTextbook": "📚 ตำรา vs จริง ({tb})", "tabQuiz": "🎮 ควิซ · 5 ระดับ", "tabAria": "โหมด", "pronTitle": "การออกเสียง การเน้นเสียง & ng/po — {pron} เสียง", "pronSub": "A · E · I · O · U · เสียงหยุดในลำคอ (impit) · ng · malumay / malumi / mabilis / maragsa · po & opo — 1.0x / 0.8x / 🔁 3x MP3 · TTS", "pronAll": "ทั้งหมด · {n}", "pronIpa": "IPA", "pronSay": "ออกเสียงแบบนี้", "pronTip": "วิธีออกเสียง", "pronEx": "ประโยคตัวอย่าง", "pronPick": "แตะช่องเสียงเพื่อฟัง", "pronFoot": "เคล็ดลับ: ไม่ต้องออกเสียงทุกคำให้สมบูรณ์แบบ — เชื่อมคำเหมือนเจ้าของภาษา แตะช่องใดก็ได้เพื่อฟังที่ 1.0x หรือ 0.8x หรือเล่นซ้ำ 3 รอบ", "pronG": "กลุ่มเสียง", "vocTitle": "คำศัพท์ — {voc} คำสำคัญ", "vocSub": "33 หมวดหมู่ · 7,000 คำความถี่สูง ({voc}) — 10 หัวข้อคลาสสิก, คำนาม 3,173 คำ, คำคุณศัพท์ 800 คำ, คำวิเศษณ์ 77 คำ, 1,000 คำใน 10 แพ็กหัวข้อ (สุขภาพ กฎหมาย เกษตรกรรม เครื่องมือ เด็ก สื่อ งานแต่ง ธรรมชาติ เงิน กีฬา) และอีก 1,000 คำใน 10 แพ็กชีวิตประจำวัน (เสื้อผ้า ครัว โรงเรียน สัตว์ อากาศ ดนตรี ปาร์ตี้ ความรัก นิสัย ความเชื่อ) แตะ 🔊 เพื่อฟังคำนั้น จากนั้นฟังตัวอย่างที่ 1.0x หรือ 0.8x ⭐ บันทึกไว้ใช้ภายหลัง", "vocSearch": "ค้นหาภาษาตากาล็อกหรือภาษาของคุณ...", "vocAll": "ทั้งหมด · {n}", "vocSaved": "⭐ บันทึกแล้ว · {n}", "vocCount": "{n} คำ", "vocCountOne": "1 คำ", "vocExLabel": "ตัวอย่าง", "vocEmptySearch": "ไม่พบคำที่ค้นหา ลองคำอื่นดู", "vocEmptySaved": "ยังไม่มีคำที่บันทึก — แตะ ⭐ ที่คำใดก็ได้", "vocEmptyCat": "หมวดนี้ยังไม่มีคำ", "metaHint": "{s} SAMPLE · {p} PRO · แตะ 🔊 เพื่อฟัง", "sample": "SAMPLE", "pro": "PRO", "tipTag": "เคล็ดลับ", "noteTag": "หมายเหตุ", "vibeTag": "โทน", "listen": "ฟัง 1.0x", "slow": "ช้า 0.8x", "survLock": "🔒 ปลดล็อกด้วย MalPop Pro", "survSavedOn": "บันทึกในรายการแล้ว ⭐", "survSavedOff": "ยกเลิกการบันทึก", "survMore": "ดูเพิ่ม · เหลือ {n}", "starAria": "บันทึก", "starAriaOn": "ยกเลิกบันทึก", "catAllDesc": "ทุกหมวดในรายการเดียว — กรองตามสถานการณ์หรือค้นหาภาษาของคุณ", "catSavedDesc": "รายการ ⭐ ของคุณเก็บอยู่ในอุปกรณ์นี้ (localStorage)", "vibeTitle": "Vibe Slider — {vb} ชุดระดับความสุภาพ", "vibeSub": "สถานการณ์เดียวใน 3 ระดับ: สบายๆ → สุภาพ → เป็นทางการ เลื่อนแถบแล้วฟังความต่าง", "vibeSegAria": "ส่วนโทน", "vibeSegSlider": "🌡️ สไลเดอร์ · {vb}", "vibeSegRizz": "💘 ริซ · {rz}", "rizzCtaSub": "คำชมหวาน ๆ จีบ ๆ — แตะเพื่อเปิด", "rizzCtaAria": "เปิดประโยคจีบ", "vibeCount": "{n} สถานการณ์", "vibeCountOne": "1 สถานการณ์", "vibeEmpty": "หมวดนี้ยังไม่มีสถานการณ์", "vibeLvCasual": "Lv 1 · สบายๆ", "vibeLvPolite": "Lv 2 · สุภาพ", "vibeLvFormal": "Lv 3 · เป็นทางการ", "vibeLvCasualSub": "เพื่อน · ผ่อนคลาย", "vibeLvPoliteSub": "สุภาพ · ทั่วไป", "vibeLvFormalSub": "ทางการ · ธุรกิจ", "vibeSliderAria": "ระดับ: สบายๆ สุภาพ หรือเป็นทางการ", "rizzTitle": "💘 คำชม & ประโยคเปิด — {rz} ประโยค", "rizzSub": "คำชมและคำเปิดที่ดีต่อสุขภาพใน 3 ความรู้สึก: น่ารัก · นุ่มนวล · มีระดับ การ์ดแต่ละใบจะบอกคุณว่าควรใช้เมื่อใด", "rizzAll": "ทั้งหมด · {n}", "rizzSaved": "⭐ บันทึกแล้ว · {n}", "rizzCount": "{n} ประโยค", "rizzCountOne": "1 ประโยค", "rizzTip": "ใช้เมื่อไหร่", "rizzEmpty": "โทนนี้ยังไม่มีประโยค", "vibeLabBtn": "🌡️ ควิซ Vibe Lab", "patTitle": "แพตเทิร์นหลัก — {pat} สูตร", "patSub": "เริ่มต้น {patB} · ท่องเที่ยว/ประจำวัน {patT} · สุภาพ/ธุรกิจ {patE} · ชีวิตประจำวัน {patD} เปลี่ยนช่องว่างแล้วพูดได้เลย — ทุกแพตเทิร์นมีตัวอย่าง 2 ประโยค", "patPillAll": "ทั้งหมด · {n}", "patSearch": "ค้นหาแพตเทิร์นหรือตัวอย่าง…", "patCount": "{n} แพตเทิร์น", "patCountOne": "1 แพตเทิร์น", "patSlotTag": "ช่องว่าง", "patNuanceTag": "ความหมายแฝง", "patAllDesc": "ทั้งสี่ระดับในรายการเดียว — กรองตามระดับ หรือค้นหาในภาษาตากาล็อกหรือภาษาของคุณ", "patEmptySearch": "ไม่พบแพตเทิร์นที่ค้นหา ลองคำอื่นดู", "survTitle": "ท่องเที่ยวเอาตัวรอด — {surv} ประโยค", "survSub": "29 สถานการณ์จริง — สนามบิน ตรวจคนเข้าเมือง โรงแรม ร้านอาหาร แท็กซี่ คาเฟ่ ช้อปปิ้ง โรงพยาบาล เหตุฉุกเฉิน ไนต์ไลฟ์ ไปรษณีย์ เช่าบ้าน ร้านเสริมสวย เรือ โบสถ์ สั่งอาหาร อุบัติเหตุ เอกสาร งานแต่ง ธนาคาร โรงเรียนและผู้ปกครอง ฟิตเนส รถยนต์และน้ำมัน ตำรวจและบารังไก สำนักงานและงาน สัตวแพทย์และสัตว์เลี้ยง ออนไลน์และแอป แคมป์ปิ้ง ชายหาดและเกาะ แตะ 🔊 ฟัง, 🐢 ช้า, ⭐ บันทึก", "survAll": "ทั้งหมด · {n}", "survSaved": "⭐ บันทึกแล้ว · {n}", "survSearch": "ค้นหาภาษาตากาล็อกหรือภาษาของคุณ...", "survClear": "ล้างการค้นหา", "survCount": "{n} ประโยค", "survCountOne": "1 ประโยค", "survEmptySearch": "ไม่พบประโยคที่ค้นหา ลองคำอื่นดู", "survEmptySaved": "ยังไม่มีประโยคที่บันทึก — แตะ ⭐ ที่ประโยคใดก็ได้", "survEmptyCat": "หมวดนี้ยังไม่มีประโยค", "dialTitle": "ตากาล็อกกับทากลิช · เซบู/บิซายา · อิโลคาโน · ฮิลิเกย์นอน — การเปรียบเทียบ {rg}", "dialSub": "ภาษาตากาล็อกบริสุทธิ์เทียบกับมะนิลา Taglish, Cebuano/Bisaya, Ilocano และ Hiligaynon (Ilonggo) ความหมายเดียวกัน คำพูดและเสียงต่างกัน", "dialAll": "ทั้งหมด · {n}", "dialMeaning": "ความหมาย", "dialEmpty": "ภูมิภาคนี้ยังไม่มีการเปรียบเทียบ", "dialUs": "ตากาล็อก", "textbookTitle": "หนังสือเรียนเทียบกับภาษาตากาล็อกจริง — การ์ด {tb}", "textbookSub": "สิ่งที่ตำราสอน… และสิ่งที่เจ้าของภาษาพูดจริง ทุกประโยคเป็นต้นฉบับ", "textbookTextbook": "ตำรา", "textbookReal": "ชีวิตจริง", "quizTitle": "ควิซเอาตัวรอด 5 ระดับ", "quizSub": "ห้าระดับ แต่ละคำถาม 8 ข้อ: คำศัพท์ → คาเฟ่ & ช้อปปิ้ง → การเดินทางและโรงแรม → ภาษาตากาล็อกในภูมิภาค → หนังสือเรียนเทียบกับของจริง ข้อเสนอแนะทันทีและการ์ดผลลัพธ์ที่แชร์ได้", "quizLvBadge": "LV {n}", "quizLv1Name": "คำศัพท์", "quizLv2Name": "คาเฟ่ & ช้อปปิ้ง", "quizLv3Name": "ท่องเที่ยว & โรงแรม", "quizLv4Name": "ภาษาตากาล็อกภูมิภาค", "quizLv5Name": "ตำรา vs จริง", "quizLv1Desc": "8 ข้อ · คำนี้แปลว่าอะไร?", "quizLv2Desc": "8 ข้อ · สั่ง จ่าย ช้อปปิ้ง", "quizLv3Desc": "8 ข้อ · สนามบิน โรงแรม แท็กซี่", "quizLv4Desc": "คำถาม 8 ข้อ · คนในพื้นที่จะว่าอย่างไร?", "quizLv5Desc": "8 ข้อ · เจ้าของภาษาพูดจริงว่าอะไร?", "quizStart": "เริ่ม", "quizBest": "ดีที่สุด {s}/{n}", "quizNoBest": "ยังไม่ได้เล่น", "quizBack": "กลับไปหน้าระดับ", "quizQof": "{i} / {n}", "quizScore": "คะแนน {s}", "quizPromptMeaning": "แปลว่าอะไร?", "quizPromptPhrase": "สถานการณ์นี้ใช้ประโยคใด?", "quizPromptWord": "คำใดหมายถึง “{m}”?", "quizPromptRegional": "คน{r}จะพูดประโยคนี้ว่าอะไร?", "quizPromptTextbook": "เจ้าของภาษาจะพูดจริงว่าอะไร?", "quizCorrect": "ถูกต้อง! 🎉", "quizWrong": "เกือบถูก — ไฮไลต์คำตอบที่ถูกแล้ว", "quizNext": "ถัดไป →", "quizSeeResult": "ดูผลลัพธ์ →", "quizResultTitle": "ผ่านระดับแล้ว!", "quizResultScore": "ถูก {s} / {n}", "quizResultPerfect": "สมบูรณ์แบบ! พูดเหมือนคนท้องถิ่น", "quizResultGreat": "เยี่ยมมาก — ภาษาตากาล็อกของคุณกำลังเติบโตจริงๆ", "quizResultGood": "ทำได้ดี — ทบทวนการ์ด SAMPLE แล้วลองอีกครั้ง", "quizResultTry": "เริ่มต้นได้ดี — ดูแท็บอื่นแล้วกลับมาแข็งแกร่งขึ้น", "quizShare": "แชร์ผลลัพธ์", "quizShareCopied": "คัดลอกแล้ว!", "quizPlayAgain": "เล่นอีกครั้ง", "quizNextLevel": "ระดับถัดไป →", "quizAllLevels": "← ทุกระดับ", "quizShareTitle": "MalPop ตากาล็อก — แบบทดสอบการเอาชีวิตรอด", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "คะแนนเต็ม", "quizRankGreat": "เกือบสมบูรณ์แบบ", "quizRankGood": "พร้อมเที่ยว", "quizRankLow": "นักสำรวจมือใหม่", "proTitle": "MalPop Pro", "proSub": "ปลดล็อกทุกคำ ประโยค แพตเทิร์น การ์ดภูมิภาค การ์ดตำรา-vs-จริง ชุดโทน และประโยคริซแบบ PRO", "priceMonthly": "รายเดือน", "priceMonthlySub": "ยกเลิกได้ทุกเมื่อ", "priceYearly": "รายปี", "priceYearlySub": "ทดลอง 7 วันตอนเปิดตัว · $4.17/เดือน", "saveBadge": "ประหยัด 40%", "priceLifetime": "ตลอดชีพตอนเปิดตัว", "priceLifetimeSub": "ราคาเปิดตัว · เก็บไว้ตลอด", "perMo": "/เดือน", "perYr": "/ปี", "once": "ครั้งเดียว", "proCta": "Pro จะเปิดตอนเปิดตัวบน Google Play", "proFine": "หน้าเว็บตัวอย่างนี้เปิดให้ชม Pro จะปลดล็อกด้วยการชำระเงิน Google Play เมื่อแอปเปิดตัว", "proNoteGeneric": "รายการ PRO จะปลดล็อกด้วย MalPop Pro ตอนเปิดตัว ทุกอย่างที่ติด SAMPLE ดูได้เลยตอนนี้", "qaUnlock": "ดูตัวอย่าง QA: ปลดล็อกทั้งหมดในอุปกรณ์นี้", "qaLock": "ดูตัวอย่าง QA: ล็อกอีกครั้ง", "proUnlockedToast": "เปิดดูตัวอย่าง Pro แล้ว — ทุกอย่าง PRO ปลดล็อก", "proLockedToast": "ปิดดูตัวอย่าง Pro — กลับสู่ขีดจำกัด SAMPLE", "soonToast": "Pro จะเปิดตอนเปิดตัว — สนุกกับรายการ SAMPLE ไปก่อนนะ", "close": "ปิด", "footTerms": "เงื่อนไข: ตัวอย่างเพื่อการศึกษา รายการ SAMPLE เปิดให้ดู; PRO ปลดล็อกด้วย MalPop Pro ทุกประโยคเป็นเนื้อหาต้นฉบับ ไม่คัดลอกจากตำรา รายการ หรือสำนักพิมพ์ใด", "footPrivacy": "นโยบายความเป็นส่วนตัว", "footContact": "ติดต่อ", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Tagalog v2.1", "ttsUnsupported": "เบราว์เซอร์นี้ไม่รองรับเสียง — อ่านคู่มือออกเสียงออกเสียงดูนะ", "loop3": "🔁 3 รอบ", "loop3Aria": "เล่น 3 ครั้ง: 1.0x, 0.8x, 1.0x", "loopStopAria": "หยุดเล่นซ้ำ", "gsearchTitle": "🔍 ค้นหาทั้งหมด", "gsearchPh": "ค้นหาภาษาตากาล็อกหรือภาษาของคุณ...", "gsearchHint": "ตรงกัน {n} รายการในทุกแท็บ", "gsearchEmpty": "ไม่พบรายการ — ลองคำอื่นดู", "gsearchStart": "พิมพ์คำในภาษาตากาล็อกหรือภาษาของคุณเพื่อค้นหาทุกแท็บในคราวเดียว", "gsearchGo": "เปิดแท็บ", "gsPron": "🔤 เสียง", "gsVocab": "📚 คำศัพท์", "gsVibe": "🌡️ โทน", "gsRizz": "💘 ริซ", "gsPatterns": "🧩 แพตเทิร์น", "gsSurvival": "🧳 เอาตัวรอด", "gsRegional": "🌍 ตากาล็อกกับทากลิช · บิซายา", "gsTextbook": "📚 ตำรา vs จริง", "srcPron": "เสียง", "srcVocab": "คำศัพท์", "srcSurvival": "เอาตัวรอด", "srcPatterns": "แพตเทิร์น", "srcVibe": "โทน", "srcRizz": "ริซ", "srcRegional": "ตากาล็อกกับภูมิภาค", "srcTextbook": "ตำรา vs จริง", "srcQuiz": "ควิซ", "proNoteVocab": "คำ PRO ({vocP} จาก {voc}) ปลดล็อกด้วย MalPop Pro คำ SAMPLE {vocS} คำเปิดดูได้เลย", "proNoteVibe": "ชุดโทน PRO ({vbP} จาก {vb}) ปลดล็อกด้วย MalPop Pro ชุด SAMPLE {vbS} ชุด (ชุดแรกของแต่ละหมวด) เปิดดูได้เลย", "proNoteRizz": "เส้น Rizz PRO ({rzP} จาก {rz}) เปิดด้วย MalPop Pro {rzS} SAMPLE บรรทัด (2 ต่อกลุ่ม) เปิดอยู่ในขณะนี้", "proNotePatterns": "แพตเทิร์น PRO ({patP} จาก {pat}) ปลดล็อกด้วย MalPop Pro แพตเทิร์น SAMPLE {patS} เปิดดูได้เลย", "proNoteSurvival": "ประโยค PRO ({survP} จาก {surv}) ปลดล็อกด้วย MalPop Pro ประโยค SAMPLE {survS} (5–6 ต่อหมวด) เปิดดูได้เลย", "proNoteRegional": "การ์ดภูมิภาค PRO ({rgP} จาก {rg}) ปลดล็อกด้วย MalPop Pro การ์ด SAMPLE {rgS} (6 ต่อภูมิภาค) เปิดดูได้เลย", "proNoteTextbook": "การ์ดตำรา-vs-จริง PRO ({tbP} จาก {tb}) ปลดล็อกด้วย MalPop Pro การ์ด SAMPLE {tbS} เปิดดูได้เลย", "proF8t": "คำศัพท์ · แพตเทิร์น · เอาตัวรอด · ภูมิภาค · ตำรา vs จริง — ทุกการ์ด PRO", "proF8s": "รายการ SAMPLE เปิดดูได้เลย", "emgTitle": "หมายเลขฉุกเฉิน — แตะเพื่อโทร", "emg911": "สายด่วนฉุกเฉินแห่งชาติฟิลิปปินส์ · ตำรวจ·ดับเพลิง·การแพทย์ (911)", "emg999": "สหราชอาณาจักร · เหตุฉุกเฉิน (ตำรวจ · ดับเพลิง · รถพยาบาล)", "emg112": "หมายเลขฉุกเฉิน 112 — ยุโรปและหลายประเทศ", "emgNote": "แตะเพื่อโทรออกจากมือถือทันที หากคุณกำลังตกอยู่ในอันตราย ให้โทรหมายเลขฉุกเฉินในพื้นที่ก่อน", "ewTitle": "วอลเปเปอร์ฉุกเฉินสำหรับท่องเที่ยว 9:16", "ewSub": "ขนาดหน้าจอล็อก (1080×1920) มีหมายเลขฉุกเฉิน ข้อมูลแพ้อาหาร และที่อยู่โรงแรม บันทึกเป็น PNG", "ewPeanut": "ไม่ใส่ถั่วลิสง", "ewPork": "ไม่ใส่หมู", "ewShellfish": "ไม่ใส่อาหารทะเลมีเปลือก", "ewMild": "ไม่เผ็ด", "ewVeg": "มังสวิรัติ", "ewPlacePh": "โรงแรมหรือที่อยู่ (ไม่บังคับ)", "ewGen": "สร้างวอลเปเปอร์ · บันทึก PNG", "ewPreviewAlt": "ตัวอย่างวอลเปเปอร์ฉุกเฉิน", "ewSavedToast": "บันทึก PNG วอลเปเปอร์ฉุกเฉินแล้ว", "ewDownload": "บันทึก PNG", "ewShare": "แชร์", "ewShareTitle": "แชร์วอลเปเปอร์ฉุกเฉินสำหรับท่องเที่ยว", "pronCount": "{n} เสียง", "pronCountOne": "1 เสียง", "questAria": "คอร์สวันละ 3 นาที", "questTitle": "🔥 คอร์ส 3 นาทีวันนี้", "questProgress": "{n} / 3 เสร็จแล้ว", "questListen": "ฟัง 3 ครั้ง", "questSave": "บุ๊กมาร์กหรือทบทวน 1", "questQuiz": "ทำควิซ 1 ชุด", "questDoneMsg": "🎉 มาลป็อปปี้: คอร์ส 3 นาทีของวันนี้เสร็จแล้ว! เจอกันพรุ่งนี้", "questStreak": "🔥 ต่อเนื่อง {n} วัน", "questStreakZero": "🔥 เริ่มวันนี้", "questFreezeTitle": "ตั๋วแช่แข็งสตรีคสัปดาห์ละ 1 ครั้ง — เติมทุกวันจันทร์ และใช้ให้เองเมื่อขาด 1 วัน", "questWeekAria": "ปฏิทินเปลวไฟสัปดาห์นี้", "questDays": "จ,อ,พ,พฤ,ศ,ส,อา", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 ทบทวน", "questSrsDue": "ทบทวนวันนี้: {n}", "questNoDue": "ไม่มีทบทวนวันนี้", "srsKicker": "🔁 สมุดทบทวน · 1 · 3 · 7 · 14 วัน", "srsTitle": "เจอกันอีกครั้ง", "srsSub": "การ์ดที่ตอบผิดหรือบันทึกไว้จะกลับมาอีกครั้งในวันที่ مناسب — 1, 3, 7 และ 14 วันถัดไป", "srsEmptyTitle": "ยังไม่มีอะไรต้องทบทวน", "srsEmptyBody": "กด ＋ ทบทวนบนการ์ดใดก็ได้ หรือตอบควิซผิด — จะเข้ามาที่นี่อัตโนมัติ", "srsDue": "ทบทวนวันนี้: {n}", "srsTotal": "ในสมุดมี {n} ใบ", "srsProgress": "{i} / {n}", "srsShow": "ดูความหมาย", "srsGood": "จำได้ ✓", "srsForgot": "ยังไม่แน่ใจ ✗", "srsNext": "ทบทวนครั้งต่อไป: อีก {n} วัน", "srsWrongNote": "ไม่เป็นไร — พรุ่งนี้เจอกันอีก", "srsDoneTitle": "ทบทวนครบแล้ว!", "srsDoneBody": "วันนี้ทบทวน {n} ใบ", "srsClose": "เสร็จ", "srsMore": "ทบทวนต่อ", "srsLimit": "วันนี้ทบทวนไปแล้ว {n} ใบ — Pro ไม่จำกัด", "srsAdd": "＋ ทบทวน", "srsAdded": "✓ ทบทวน", "srsAddAria": "เพิ่มในสมุดทบทวน", "srsToast": "เพิ่มในสมุดทบทวนแล้ว — ทบทวนครั้งแรกใน 1 วัน", "srsAlready": "การ์ดนี้อยู่ในสมุดทบทวนแล้ว", "srsStep": "ขั้น {b}/4 · ครั้งต่อไปอีก {d} วัน", "srsFront": "นึกถึงความหมาย", "proNoteSrs": "สมุดทบทวน: ทบทวนได้สูงสุด 10 ใบ/วัน — Pro ไม่จำกัด", "proF9t": "สมุดทบทวน (1 · 3 · 7 · 14 วัน) — ไม่จำกัด", "proF9s": "ทบทวนได้ 10 ใบ/วัน · ไม่จำกัดด้วย Pro", "tqLaunch": "🌡️ ควิซ Vibe Lab", "tqKicker": "🌡️ Vibe Lab · ควิซระดับความสุภาพ", "tqTitle": "ประโยคนี้อยู่ระดับไหน?", "tqSub": "อ่านสถานการณ์ เลือกภาษาตากาล็อกที่ถูกต้อง — พลาดไปที่สมุดบันทึกทบทวนของคุณโดยตรง", "tqQTemp": "ประโยคนี้เป็นระดับไหน?", "tqQPick": "เลือกเส้นตากาล็อกที่เหมาะกับอุณหภูมินี้", "tqSituation": "สถานการณ์", "tqCorrect": "ถูกต้อง!", "tqWrong": "เกือบถูก — ไฮไลต์คำตอบที่ถูกแล้ว", "tqWhy": "👃 จุดน้ำเสียง", "tqCompare": "ทั้ง 3 ระดับ", "tqSaveSet": "⭐ บันทึกชุดนี้", "tqSavedSet": "✓ บันทึกในทบทวนแล้ว", "tqNext": "ถัดไป →", "tqSeeResult": "ดูผลลัพธ์", "tqDoneTitle": "จบVibe Lab!", "tqDoneScore": "ถูก {s} จาก {n}", "tqDoneBest": "ดีที่สุดวันนี้: {n} / 5", "tqPractice": "ฝึกอีก 5 ข้อ (Pro)", "tqClose": "เสร็จ", "tqDaily": "วันนี้: {n} / 5 ข้อ · Pro ไม่จำกัด", "tqLimitTitle": "ทำครบ 5 ข้อของวันนี้แล้ว", "tqLimitBody": "Pro ปลดล็อกการฝึกไม่จำกัดในทั้ง {vb} สถานการณ์", "tqWrongAdded": "เพิ่มในสมุดทบทวนแล้ว", "tqSayIn": "พูดแบบ{level}ยังไง?", "tqProgress": "{i} / {n}", "tqSaveToast": "บันทึกในสมุดทบทวนแล้ว", "proNoteToneQuiz": "Tone Lab: วันละ 5 ข้อ — Pro ฝึกได้ไม่จำกัดในทั้ง {vb} ชุด", "proF10t": "ควิซ Vibe Lab — ไม่จำกัด", "proF10s": "วันละ 5 ข้อ · {vb} สถานการณ์ · ไม่จำกัดด้วย Pro", "micAria": "ค้นหาด้วยไมโครโฟน", "micStopAria": "หยุดไมโครโฟน", "micHint": "🎙️ พูดใส่ไมโครโฟนได้เลย", "micListening": "กำลังฟัง… พูดได้เลย", "micUnsupported": "เบราว์เซอร์นี้ไม่รองรับการค้นหาด้วยเสียง", "micDenied": "สิทธิ์ไมโครโฟนถูกปฏิเสธ", "micError": "ไมโครโฟนขัดข้อง — ลองอีกครั้ง", "micNoSpeech": "ฟังไม่ชัด — พูดใหม่อีกครั้ง", "micResultToast": "ค้นหาด้วยเสียง: “{q}”", "handsfreeBtn": "🎧 ฟังต่อเนื่องแบบแฮนด์ฟรี", "handsfreeStop": "หยุดโหมดแฮนด์ฟรี", "handsfreeNow": "กำลังเล่น · {i}/{n}", "handsfreeNextAria": "ประโยคถัดไป", "handsfreeCloseAria": "ปิดเครื่องเล่น", "handsfreeDone": "ฟังต่อเนื่องจบแล้ว! เก่งมาก", "handsfreeEmpty": "ไม่มีประโยคให้ฟังในรายการนี้", "handsfreeTrialToast": "ฟังตัวอย่าง 3 ประโยคครบแล้ว — Pro ฟังได้ไม่จำกัด", "proNoteMic": "🎙️ ค้นหาด้วยเสียงไมโครโฟนเป็นของ MalPop Pro — รองรับการรู้จำเสียง 10 ภาษาและเติมคำลงช่องค้นหาให้ทันที", "proNoteHandsfree": "🎧 ฟังต่อเนื่องแบบแฮนด์ฟรีไม่จำกัดใน Pro — รุ่น 일반ฟังตัวอย่าง 3 ประโยคแล้วเปิดแจ้งเตือน Pro", "klookTitle": "🎟️ ตั๋วท่องเที่ยวและทัวร์ · Klook", "klookSub": "รถไฟสนามบิน เรือเฟอร์รี่ ตั๋วสถานที่ท่องเที่ยว ทัวร์เกาะ และ eSIM — จองล่วงหน้ากับ Klook", "klookBtn": "🎟️ จองผ่าน Klook ↗", "klookNote": "ลิงก์พันธมิตร: เราอาจได้รับค่าคอมมิชชั่นเล็กน้อยโดยคุณไม่ต้องจ่ายเพิ่ม", "vocLoading": "กำลังโหลดคำศัพท์…", "tabBusiness": "💼 ธุรกิจ ({bz})", "tabHumor": "😂 อารมณ์ขัน ({hm})", "tabLiteral": "🔄 แปลตรง→เป็นธรรมชาติ ({lt})", "tabConnectors": "🔗 คำกาว ({gw})", "bizTitle": "ภาษาตากาล็อกเพื่อธุรกิจ — {bz} ประโยค", "bizSub": "อีเมล การประชุม กำหนดการ การเจรจา คำเรียก: 5 หมวด × 28 🔊 ฟัง ⭐ บันทึก 🔁 ทบทวน", "bizTipTag": "วิธีใช้", "proNoteBusiness": "ประโยค PRO ({bzP} จาก {bz}) ปลดล็อกด้วย MalPop Pro · SAMPLE {bzS} ประโยค (หมวดละ 4) ดูได้เลย", "humTitle": "อารมณ์ขันและความหมายแฝง — {hm}", "humSub": "พูดอย่าง หมายอีกอย่าง: ปฏิเสธนุ่มนวล พูดถ่อมตัว ประชด หยอกล้อ สำนวน และความหมายแฝง พร้อมทิปอ่านใจ", "humSaid": "เขาพูดแบบนี้", "humLiteral": "ความหมายตรงตัว", "humReal": "ความหมายจริง", "humNunchi": "ทิปอ่านใจ", "proNoteHumor": "รายการ PRO ({hmP} จาก {hm}) ปลดล็อกด้วย MalPop Pro · SAMPLE {hmS} รายการ (หมวดละ 5) ดูได้เลย", "litTitle": "แปลตรง→ภาษาตากาล็อกธรรมชาติ — {lt} คู่", "litSub": "❌ แปลตรงตัว แบบตำรา → ✅ ภาษาตากาล็อกธรรมชาติที่เจ้าของภาษาพูดจริง พร้อมเหตุผลสั้น ๆ", "litWrong": "แปลตรงตัว (ฟังดูแปลก)", "litRight": "ภาษาตากาล็อกธรรมชาติ", "litWhy": "เหตุผล", "litCount": "{n} คู่", "litCountOne": "1 คู่", "proNoteLiteral": "คู่ PRO ({ltP} จาก {lt}) ปลดล็อกด้วย MalPop Pro · SAMPLE {ltS} คู่ (หมวดละ 4) ดูได้เลย", "connTitle": "คำกาว — {gw} แพ็ค", "connSub": "naman · lang · pala · ba · kasi · talaga · po / opo… ประโยคกาว 200 ประโยคที่มีความหมายบรรทัดเดียวเริ่มต้นและหนึ่งตัวอย่าง", "connGuideTitle": "🔗 คำกาวคืออะไร?", "connGuideBody": "เป็นคำ \"กาว\" ที่เชื่อมประโยคเข้าด้วยกัน เรียนรู้เพียงอย่างเดียวและคำพูดของคุณฟังดูเป็นธรรมชาติมากขึ้น", "connEasy": "ความหมายง่าย ๆ", "connExample": "ตัวอย่าง", "gwCount": "{n} คำ", "gwCountOne": "1 คำ", "proNoteConnectors": "คำกาว PRO ({gwP} จาก {gw}) เปิดด้วย MalPop Pro {gwS} คำตัวอย่าง (3 คำต่อหมวดหมู่) เปิดอยู่ในขณะนี้", "gsBusiness": "💼 ธุรกิจ", "gsHumor": "😂 อารมณ์ขัน", "gsLiteral": "🔄 ภาษาตากาล็อกธรรมชาติ", "gsConnectors": "🔗 คำกาว", "srcBusiness": "ธุรกิจ", "srcHumor": "อารมณ์ขัน", "srcLiteral": "ภาษาตากาล็อกธรรมชาติ", "srcConnectors": "กาวคำ", "emg113": "สายด่วนตำรวจ 113 — อิตาลีและบางประเทศ", "emg118": "สายด่วนรถพยาบาล 118 — อิตาลีและบางประเทศ", "emg143": "สภากาชาดฟิลิปปินส์ · รถพยาบาลและบริจาคเลือด (143)", "emg8888": "ศูนย์รับเรื่องร้องเรียนประชาชน — สายด่วนภาครัฐ (8888)", "gsearchTotal": "🔍 {n} รายการที่สามารถค้นหาได้ — แท็บทั้งหมดพร้อมกัน", "ttsNoVoice": "อุปกรณ์นี้ไม่มีเสียงภาษาฟิลิปปินส์ — อ่านคู่มือออกเสียงออกเสียงดูนะ"},
    "fr": {"wpText": "tl.malpop.com · v2.1", "langAria": "Langue de l'apprenant", "searchBtn": "Rechercher", "searchAria": "Rechercher dans tous les onglets", "streakOne": "🔥 Série de 1 jour", "streakMany": "🔥 Série de {n} jours", "heroTitle": "Parlez un vrai tagalog,<br>un pop à la fois.", "heroSub": "{pron} sons · {voc} vocabulaire · {vb} vibe · {rz} rizz · {pat} modèles · {surv} survie · {rg} Tagalog vs Taglish · Bisaya · {tb} manuel vs réel · {gw} mots collés", "phonTitle": "Phonétique facile", "phonSample": "Style « sa-LA-mat »", "phonAria": "Phonétique facile", "tabPron": "🔤 Sons ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Structures ({pat})", "tabSurvival": "🧳 Survie ({surv})", "tabRegional": "🌍 Tagalog contre Taglish · Bisaya ({rg})", "tabTextbook": "📚 Manuel vs Réel ({tb})", "tabQuiz": "🎮 Quiz · 5 NV", "tabAria": "Modes", "pronTitle": "Prononciation, accent et ng/po — {pron} sons", "pronSub": "A · E · I · O · U · coup de glotte (impit) · ng · malumay / malumi / mabilis / maragsa · po & opo — avec 1,0x / 0,8x / 🔁 3x MP3 · TTS.", "pronAll": "Tous · {n}", "pronIpa": "API", "pronSay": "Dis-le ainsi", "pronTip": "Comment faire le son", "pronEx": "Phrases d'exemple", "pronPick": "Touche une tuile de son pour l'entendre.", "pronFoot": "Astuce : n'essaie pas de dire chaque mot parfaitement — lie les mots comme un natif. Touche une tuile pour l'entendre à 1.0x ou 0.8x, ou en boucle 3 fois.", "pronG": "Groupe de sons", "vocTitle": "Vocabulaire - {voc} mots essentiels", "vocSub": "33 catégories · 7 000 mots à haute fréquence ({voc}) — 10 sujets classiques, 3 173 noms, 800 adjectifs, 77 adverbes, 1 000 mots dans 10 packs thématiques (santé, loi, ferme, outils, enfants, médias, mariage, nature, argent, sport) et 1 000 autres dans 10 packs du quotidien (vêtements, cuisine, école, animaux, météo, musique, fête, amour, caractère, foi). Appuyez sur 🔊 pour entendre le mot, puis l'exemple à 1,0x ou 0,8x. ⭐ enregistre pour plus tard.", "vocSearch": "Recherchez le tagalog ou votre langue…", "vocAll": "Tous · {n}", "vocSaved": "⭐ Enregistrés · {n}", "vocCount": "{n} mots", "vocCountOne": "1 mot", "vocExLabel": "EXEMPLE", "vocEmptySearch": "Aucun mot ne correspond. Essaie un autre mot.", "vocEmptySaved": "Pas encore de mots enregistrés — touche ⭐ sur n'importe quel mot.", "vocEmptyCat": "Pas encore de mots dans cette catégorie.", "metaHint": "{s} SAMPLE · {p} PRO · touche 🔊 pour entendre", "sample": "SAMPLE", "pro": "PRO", "tipTag": "ASTUCE", "noteTag": "NOTE", "vibeTag": "VIBE", "listen": "Écouter 1.0x", "slow": "Lent 0.8x", "survLock": "🔒 Débloque avec MalPop Pro", "survSavedOn": "Enregistré dans ta liste ⭐", "survSavedOff": "Retiré des enregistrés", "survMore": "Voir plus · {n} restants", "starAria": "Enregistrer", "starAriaOn": "Retirer des enregistrés", "catAllDesc": "Toutes les catégories en une liste — filtre par situation ou cherche dans ta langue.", "catSavedDesc": "Tes éléments ⭐ restent sur cet appareil (localStorage).", "vibeTitle": "Vibe Slider — {vb} trios de température", "vibeSub": "Une situation à trois températures : décontracté → poli → formel. Fais glisser le curseur et écoute la différence.", "vibeSegAria": "Section Vibe", "vibeSegSlider": "🌡️ Curseur · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzCtaSub": "Compliments doux et charmants — appuyez pour ouvrir", "rizzCtaAria": "Ouvrir les phrases Rizz", "vibeCount": "{n} situations", "vibeCountOne": "1 situation", "vibeEmpty": "Pas encore de situations dans cette catégorie.", "vibeLvCasual": "Nv 1 · Décontracté", "vibeLvPolite": "Nv 2 · Poli", "vibeLvFormal": "Nv 3 · Formel", "vibeLvCasualSub": "amis · détendu", "vibeLvPoliteSub": "poli · quotidien", "vibeLvFormalSub": "formel · affaires", "vibeSliderAria": "Température : décontracté, poli ou formel", "rizzTitle": "💘 Compliments & ouvertures — {rz} phrases", "rizzSub": "Des compliments sains et des ouvertures en 3 ambiances : mignon · doux · chic. Chaque carte vous indique quand l'utiliser.", "rizzAll": "Toutes · {n}", "rizzSaved": "⭐ Enregistrées · {n}", "rizzCount": "{n} phrases", "rizzCountOne": "1 phrase", "rizzTip": "QUAND L'UTILISER", "rizzEmpty": "Pas encore de phrases dans cette vibe.", "vibeLabBtn": "🌡️ Quiz Vibe Lab", "patTitle": "Structures clés — {pat} formules", "patSub": "Débutant {patB} · Voyage/Quotidien {patT} · Poli/Affaires {patE} · Vie quotidienne {patD}. Change les cases et parle — chaque structure a deux exemples prêts à l'emploi.", "patPillAll": "Toutes · {n}", "patSearch": "Cherche une structure ou un exemple…", "patCount": "{n} structures", "patCountOne": "1 structure", "patSlotTag": "CASE", "patNuanceTag": "NUANCE", "patAllDesc": "Les quatre niveaux dans une seule liste : filtrez par niveau ou recherchez en tagalog ou dans votre langue.", "patEmptySearch": "Aucune structure ne correspond. Essaie un autre mot.", "survTitle": "Survie en voyage — {surv} phrases", "survSub": "29 situations réelles — aéroport, douane, hôtel, restaurant, taxi, café, achats, hôpital, urgence, vie nocturne, poste, location, salon, bateaux, église, livraison, accidents, démarches, mariages, banque, école et parents, gym, voiture et carburant, police et barangay, bureau et travail, vétérinaire et animaux, en ligne et applis, camping, plage et île. Touche 🔊 pour écouter, 🐢 lent, ⭐ pour garder.", "survAll": "Toutes · {n}", "survSaved": "⭐ Enregistrées · {n}", "survSearch": "Recherchez le tagalog ou votre langue…", "survClear": "Effacer la recherche", "survCount": "{n} phrases", "survCountOne": "1 phrase", "survEmptySearch": "Aucune phrase ne correspond. Essaie un autre mot.", "survEmptySaved": "Pas encore de phrases enregistrées — touche ⭐ sur n'importe quelle phrase.", "survEmptyCat": "Pas encore de phrases dans cette catégorie.", "dialTitle": "Tagalog vs Taglish · Cebuano/Bisaya · Ilocano · Hiligaynon — comparaisons {rg}", "dialSub": "Tagalog pur contre Taglish de Manille de tous les jours, Cebuano/Bisaya, Ilocano et Hiligaynon (Ilonggo). Même sens, mots et sons différents.", "dialAll": "Toutes · {n}", "dialMeaning": "Ce que ça veut dire", "dialEmpty": "Pas encore de comparaisons dans cette région.", "dialUs": "Tagalog", "textbookTitle": "Manuel vs vrai tagalog – {tb} cartes", "textbookSub": "Ce que le manuel enseigne… et ce que disent vraiment les natifs. Uniquement des phrases originales.", "textbookTextbook": "Manuel", "textbookReal": "Vie réelle", "quizTitle": "Quiz de survie · 5 niveaux", "quizSub": "Cinq niveaux, 8 questions chacun : vocabulaire → café et shopping → voyage et hôtel → tagalog régional → manuel vs réel. Commentaires instantanés et carte de résultats partageable.", "quizLvBadge": "NV {n}", "quizLv1Name": "Vocabulaire", "quizLv2Name": "Café et achats", "quizLv3Name": "Voyage et hôtels", "quizLv4Name": "Tagalog régional", "quizLv5Name": "Manuel vs Réel", "quizLv1Desc": "8 questions · que veut dire ce mot ?", "quizLv2Desc": "8 questions · commander, payer, acheter", "quizLv3Desc": "8 questions · aéroports, hôtels et taxis", "quizLv4Desc": "8 questions · que dirait un local ?", "quizLv5Desc": "8 questions · que dirait vraiment un natif ?", "quizStart": "Commencer", "quizBest": "Meilleur {s}/{n}", "quizNoBest": "Pas encore joué", "quizBack": "Retour aux niveaux", "quizQof": "{i} / {n}", "quizScore": "Score {s}", "quizPromptMeaning": "Qu'est-ce que ça veut dire ?", "quizPromptPhrase": "Quelle phrase utilises-tu ici ?", "quizPromptWord": "Quel mot veut dire « {m} » ?", "quizPromptRegional": "Comment dirait quelqu'un de {r} ?", "quizPromptTextbook": "Que dirait vraiment un natif ?", "quizCorrect": "Correct ! 🎉", "quizWrong": "Presque — la bonne réponse est surlignée.", "quizNext": "Suivant →", "quizSeeResult": "Voir le résultat →", "quizResultTitle": "Niveau terminé !", "quizResultScore": "{s} / {n} correctes", "quizResultPerfect": "Parfait ! Tu parles comme un local.", "quizResultGreat": "Génial : votre tagalog grandit vraiment.", "quizResultGood": "Bien joué — revois les cartes SAMPLE et réessaie.", "quizResultTry": "Bon début — explore l'onglet et reviens plus fort.", "quizShare": "Partager le résultat", "quizShareCopied": "Copié dans le presse-papiers !", "quizPlayAgain": "Rejouer", "quizNextLevel": "Niveau suivant →", "quizAllLevels": "← Tous les niveaux", "quizShareTitle": "MalPop Tagalog — Quiz de survie", "quizShareLine": "{lv} {name} : {s}/{n}", "quizRankPerfect": "Score parfait", "quizRankGreat": "Presque parfait", "quizRankGood": "Prêt pour le voyage", "quizRankLow": "Explorateur débutant", "proTitle": "MalPop Pro", "proSub": "Débloque chaque mot, phrase, structure, carte régionale, carte manuel-vs-réel, set de vibe et phrase rizz PRO.", "priceMonthly": "Mensuel", "priceMonthlySub": "Résiliable à tout moment", "priceYearly": "Annuel", "priceYearlySub": "Essai 7 jours au lancement · 4,17 $/mois", "saveBadge": "ÉCONOMISE 40 %", "priceLifetime": "À vie au lancement", "priceLifetimeSub": "Prix de lancement · pour toujours", "perMo": "/mois", "perYr": "/an", "once": "une fois", "proCta": "Pro s'ouvre au lancement sur Google Play", "proFine": "Cet aperçu web est ouvert à la navigation. Pro se débloque avec le paiement Google Play au lancement de l'app.", "proNoteGeneric": "Les éléments PRO se débloquent avec MalPop Pro au lancement. Tout ce qui est marqué SAMPLE est à explorer dès maintenant.", "qaUnlock": "Aperçu QA : tout débloquer sur cet appareil", "qaLock": "Aperçu QA : verrouiller à nouveau", "proUnlockedToast": "Aperçu Pro activé — tous les éléments PRO sont débloqués.", "proLockedToast": "Aperçu Pro désactivé — limites SAMPLE rétablies.", "soonToast": "Pro s'ouvre au lancement — profite des SAMPLE pour l'instant.", "close": "Fermer", "footTerms": "Conditions : aperçu éducatif. Les éléments SAMPLE sont ouverts ; les PRO se débloquent avec MalPop Pro. Toutes les phrases sont originales, non copiées de manuels, d'émissions ou d'éditeurs.", "footPrivacy": "Politique de confidentialité", "footContact": "Contact", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Tagalog v2.1", "ttsUnsupported": "La voix n'est pas disponible sur ce navigateur — lis le guide de prononciation à voix haute.", "loop3": "🔁 3x", "loop3Aria": "Lire 3 fois : 1.0x, 0.8x, 1.0x", "loopStopAria": "Arrêter la répétition", "gsearchTitle": "🔍 Chercher partout", "gsearchPh": "Recherchez le tagalog ou votre langue…", "gsearchHint": "{n} résultats dans tous les onglets", "gsearchEmpty": "Aucun résultat — essaie un autre mot.", "gsearchStart": "Tapez un mot en tagalog ou dans votre langue pour rechercher dans tous les onglets à la fois.", "gsearchGo": "Ouvrir l'onglet", "gsPron": "🔤 Sons", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Structures", "gsSurvival": "🧳 Survie", "gsRegional": "🌍 Tagalog contre Taglish · Bisaya", "gsTextbook": "📚 Manuel vs Réel", "srcPron": "Sons", "srcVocab": "Vocab", "srcSurvival": "Survie", "srcPatterns": "Structures", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Tagalog vs régional", "srcTextbook": "Manuel vs Réel", "srcQuiz": "Quiz", "proNoteVocab": "Les mots PRO ({vocP} sur {voc}) se débloquent avec MalPop Pro. {vocS} mots SAMPLE sont ouverts maintenant.", "proNoteVibe": "Les sets de vibe PRO ({vbP} sur {vb}) se débloquent avec MalPop Pro. {vbS} sets SAMPLE — le premier de chaque catégorie — sont ouverts maintenant.", "proNoteRizz": "Les lignes PRO rizz ({rzP} de {rz}) s'ouvrent avec MalPop Pro. Les lignes d'échantillons {rzS} (2 par groupe) sont ouvertes en ce moment.", "proNotePatterns": "Les structures PRO ({patP} sur {pat}) se débloquent avec MalPop Pro. {patS} structures SAMPLE sont ouvertes maintenant.", "proNoteSurvival": "Les phrases PRO ({survP} sur {surv}) se débloquent avec MalPop Pro. {survS} phrases SAMPLE — 5–6 par catégorie — sont ouvertes maintenant.", "proNoteRegional": "Les cartes régionales PRO ({rgP} sur {rg}) se débloquent avec MalPop Pro. {rgS} cartes SAMPLE — 6 par région — sont ouvertes maintenant.", "proNoteTextbook": "Les cartes manuel-vs-réel PRO ({tbP} sur {tb}) se débloquent avec MalPop Pro. {tbS} cartes SAMPLE sont ouvertes maintenant.", "proF8t": "Vocab · Structures · Survie · Régions · Manuel vs Réel — chaque carte PRO", "proF8s": "Les éléments SAMPLE sont ouverts maintenant", "emgTitle": "Numéros d'urgence — touchez pour appeler", "emg911": "Ligne d’urgence nationale des Philippines · Police · Pompiers · Médical (911)", "emg999": "Royaume-Uni · Urgence (Police · Pompiers · Ambulance)", "emg112": "Numéro d'urgence 112 — Europe et de nombreux pays", "emgNote": "Touchez pour appeler depuis votre téléphone. Si vous êtes en danger maintenant, appelez d'abord le numéro d'urgence local.", "ewTitle": "Fond d'écran d'urgence de voyage 9:16", "ewSub": "Format écran de verrouillage (1080×1920) avec les numéros d'urgence, vos allergies et l'adresse de l'hôtel — enregistré en PNG.", "ewPeanut": "Sans arachides", "ewPork": "Sans porc", "ewShellfish": "Sans crustacés", "ewMild": "Peu épicé", "ewVeg": "Végétarien", "ewPlacePh": "Hôtel ou adresse (facultatif)", "ewGen": "Créer le fond · enregistrer PNG", "ewPreviewAlt": "Aperçu du fond d'urgence", "ewSavedToast": "Fond d'urgence PNG enregistré.", "ewDownload": "Enregistrer PNG", "ewShare": "Partager", "ewShareTitle": "Partager le fond d'urgence de voyage", "pronCount": "{n} sons", "pronCountOne": "1 son", "questAria": "Cours quotidien de 3 minutes", "questTitle": "🔥 Cours de 3 minutes du jour", "questProgress": "{n} / 3 terminés", "questListen": "Écouter 3×", "questSave": "Favori ou révision 1", "questQuiz": "Terminer 1 quiz", "questDoneMsg": "🎉 Malpopi : cours de 3 minutes terminé ! À demain.", "questStreak": "🔥 Série de {n} jours", "questStreakZero": "🔥 Commence aujourd'hui", "questFreezeTitle": "Gel hebdomadaire de série — rechargé chaque lundi, utilisé automatiquement si tu manques un jour", "questWeekAria": "Calendrier des flammes de la semaine", "questDays": "L,M,M,J,V,S,D", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Révision", "questSrsDue": "Révision du jour : {n}", "questNoDue": "Rien à réviser", "srsKicker": "🔁 CARNET DE RÉVISION · 1 · 3 · 7 · 14 JOURS", "srsTitle": "On se revoit", "srsSub": "Les cartes ratées ou enregistrées reviennent le bon jour — 1, 3, 7 et 14 jours après.", "srsEmptyTitle": "Rien à réviser pour l'instant", "srsEmptyBody": "Appuie sur ＋ Révision sur une carte, ou rate une question de quiz — ça arrive ici tout seul.", "srsDue": "Révision du jour : {n}", "srsTotal": "{n} dans ton carnet", "srsProgress": "{i} / {n}", "srsShow": "Voir le sens", "srsGood": "Je m'en souviens ✓", "srsForgot": "Pas encore ✗", "srsNext": "Prochaine révision : dans {n} jour(s)", "srsWrongNote": "Pas grave — on se revoit demain.", "srsDoneTitle": "Révision terminée !", "srsDoneBody": "{n} cartes révisées aujourd'hui.", "srsClose": "Terminé", "srsMore": "Réviser encore", "srsLimit": "Tu as révisé {n} cartes aujourd'hui — avec Pro, c'est illimité.", "srsAdd": "＋ Révision", "srsAdded": "✓ Révision", "srsAddAria": "Ajouter au carnet de révision", "srsToast": "Ajouté au carnet de révision — première révision dans 1 jour.", "srsAlready": "Cette carte est déjà dans ton carnet de révision.", "srsStep": "Étape {b}/4 · prochaine dans {d} jours", "srsFront": "Rappelle-toi le sens", "proNoteSrs": "Carnet de révision : jusqu'à 10 révisions par jour — illimité avec Pro.", "proF9t": "Carnet de révision (1 · 3 · 7 · 14 jours) — illimité", "proF9s": "10 révisions par jour à essayer · illimité avec Pro", "tqLaunch": "🌡️ Quiz du Vibe Lab", "tqKicker": "🌡️ LABO TON · QUIZ DE TEMPÉRATURE", "tqTitle": "À quelle température ?", "tqSub": "Lisez la situation, choisissez le bon tagalog – les échecs vont directement dans votre carnet de révision.", "tqQTemp": "Quelle est la température de cette phrase ?", "tqQPick": "Choisissez la ligne tagalog qui correspond à cette température", "tqSituation": "Situation", "tqCorrect": "Correct !", "tqWrong": "Presque — la bonne réponse est surlignée.", "tqWhy": "👃 Point nuance", "tqCompare": "Les 3 températures", "tqSaveSet": "⭐ Enregistrer ce trio", "tqSavedSet": "✓ Enregistré en révision", "tqNext": "Suivant →", "tqSeeResult": "Voir le résultat", "tqDoneTitle": "Vibe Lab terminé !", "tqDoneScore": "{s} / {n} correctes", "tqDoneBest": "Meilleur du jour : {n} / 5", "tqPractice": "S'entraîner sur 5 de plus (Pro)", "tqClose": "Terminé", "tqDaily": "Aujourd'hui : {n} / 5 répondues · Pro illimité", "tqLimitTitle": "Tu as terminé les 5 questions du jour", "tqLimitBody": "Pro débloque des séries illimitées sur les {vb} situations.", "tqWrongAdded": "Ajouté à ton carnet de révision.", "tqSayIn": "On le dit comment en {level} ?", "tqProgress": "{i} / {n}", "tqSaveToast": "Enregistré dans le carnet de révision.", "proNoteToneQuiz": "Tone Lab : 5 questions par jour — Pro ajoute un entraînement illimité sur les {vb} séries.", "proF10t": "Quiz du Vibe Lab — entraînement illimité", "proF10s": "5 questions par jour · {vb} situations · illimité avec Pro", "micAria": "Rechercher au micro", "micStopAria": "Arrêter le micro", "micHint": "🎙️ Parlez au micro", "micListening": "J'écoute… parlez", "micUnsupported": "Ce navigateur ne prend pas en charge la recherche vocale.", "micDenied": "L'accès au micro a été refusé.", "micError": "Erreur de micro — réessayez.", "micNoSpeech": "Je n'ai rien entendu — réessayez.", "micResultToast": "Recherche vocale : « {q} »", "handsfreeBtn": "🎧 Écoute continue", "handsfreeStop": "Arrêter l’écoute continue", "handsfreeNow": "Lecture en cours · {i}/{n}", "handsfreeNextAria": "Suivant", "handsfreeCloseAria": "Fermer le lecteur", "handsfreeDone": "Écoute terminée ! Bravo.", "handsfreeEmpty": "Aucune phrase à écouter dans cette liste.", "handsfreeTrialToast": "Les 3 phrases d'essai sont finies — Pro, c'est illimité.", "proNoteMic": "🎙️ La recherche vocale est réservée à MalPop Pro — la reconnaissance vocale en 10 langues remplit le champ de recherche.", "proNoteHandsfree": "🎧 L’écoute continue est illimitée avec Pro — sans Pro, 3 phrases d’essai puis l’annonce Pro s’ouvre.", "klookTitle": "🎟️ Billets de voyage et circuits · Klook", "klookSub": "Trains d'aéroport, ferries, billets d'attractions, visites de l'île et eSIM : réservez à l'avance sur Klook.", "klookBtn": "🎟️ Réservez sur Klook ↗", "klookNote": "Lien d'affiliation : nous pouvons percevoir une petite commission sans surcoût pour vous.", "vocLoading": "Chargement des mots…", "tabBusiness": "💼 Affaires ({bz})", "tabHumor": "😂 Humour ({hm})", "tabLiteral": "🔄 Littéral→Naturel ({lt})", "tabConnectors": "🔗 Mots collés ({gw})", "bizTitle": "Tagalog professionnel — {bz} phrases", "bizSub": "E-mail, réunions, agenda, négociation et titres : 5 catégories × 28. 🔊 écouter, ⭐ garder, 🔁 réviser.", "bizTipTag": "Mode d'emploi", "proNoteBusiness": "Les phrases PRO ({bzP} sur {bz}) s'ouvrent avec MalPop Pro. Les {bzS} SAMPLE (4 par catégorie) sont visibles.", "humTitle": "Humour et sous-entendus — {hm}", "humSub": "Ce qui est dit et ce qui est voulu : refus doux, litote, ironie, taquineries, idiomes et sous-entendus, avec la clé de lecture.", "humSaid": "Ils disent", "humLiteral": "Sens littéral", "humReal": "Vrai sens", "humNunchi": "Clé de lecture", "proNoteHumor": "Les fiches PRO ({hmP} sur {hm}) s'ouvrent avec MalPop Pro. Les {hmS} SAMPLE (5 par catégorie) sont visibles.", "litTitle": "Littéral → naturel — {lt} paires", "litSub": "❌ Traduction littérale ou de manuel → ✅ tagalog naturel, avec la raison en une ligne.", "litWrong": "Littéral (bizarre)", "litRight": "Tagalog naturel", "litWhy": "Pourquoi", "litCount": "{n} paires", "litCountOne": "1 paire", "proNoteLiteral": "Les paires PRO ({ltP} sur {lt}) s'ouvrent avec MalPop Pro. Les {ltS} SAMPLE (4 par catégorie) sont visibles.", "connTitle": "Mots à coller — pack {gw}", "connSub": "naman · lang · pala · ba · kasi · talaga · po / opo… 200 phrases collent des mots avec un sens d'une ligne pour débutant et un exemple.", "connGuideTitle": "🔗 Que sont les mots collants ?", "connGuideBody": "Ce sont les mots « colles » qui relient les phrases entre elles. Apprenez-en un seul et votre discours semble beaucoup plus naturel.", "connEasy": "En clair", "connExample": "Exemple", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "Les mots de colle PRO ({gwP} sur {gw}) s'ouvrent avec MalPop Pro. Les exemples de mots {gwS} (3 par catégorie) sont ouverts en ce moment.", "gsBusiness": "💼 Affaires", "gsHumor": "😂 Humour", "gsLiteral": "🔄 Tagalog naturel", "gsConnectors": "🔗 Coller des mots", "srcBusiness": "Affaires", "srcHumor": "Humour", "srcLiteral": "Tagalog naturel", "srcConnectors": "Coller des mots", "emg113": "Hotline de police 113 — Italie et certains pays", "emg118": "Hotline ambulance 118 — Italie et certains pays", "emg143": "Croix-Rouge philippine · Ambulance et sang (143)", "emg8888": "Centre des plaintes des citoyens — ligne du gouvernement (8888)", "gsearchTotal": "🔍 {n} éléments consultables – tous les onglets à la fois.", "ttsNoVoice": "Cet appareil n'a pas de voix en filipino — lis le guide de prononciation à voix haute."},
    "de": {"wpText": "tl.malpop.com · v2.1", "langAria": "Lernsprache", "searchBtn": "Suchen", "searchAria": "Alle Tabs durchsuchen", "streakOne": "🔥 1 Tag in Folge", "streakMany": "🔥 {n} Tage in Folge", "heroTitle": "Sprich echtes Tagalog,<br>ein Pop nach dem anderen.", "heroSub": "{pron} Laute · {voc} Vokabeln · {vb} Vibe · {rz} Rizz · {pat} Muster · {surv} Survival · {rg} Tagalog vs. Taglish · Bisaya · {tb} Lehrbuch vs. real · {gw} Klebewörter", "phonTitle": "Einfache Lautschrift", "phonSample": "„sa-LA-mat“-Stil", "phonAria": "Einfache Lautschrift", "tabPron": "🔤 Laute ({pron})", "tabVocab": "📚 Vokabeln ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Muster ({pat})", "tabSurvival": "🧳 Überleben ({surv})", "tabRegional": "🌍 Tagalog vs. Taglish · Bisaya ({rg})", "tabTextbook": "📚 Lehrbuch vs Realität ({tb})", "tabQuiz": "🎮 Quiz · 5 Stufen", "tabAria": "Modi", "pronTitle": "Aussprache, Betonung & ng/po – {pron} Laute", "pronSub": "A · E · I · O · U · Stimmritzenstopp (impit) · ng · malumay / malumi / mabilis / maragsa · po & opo – mit 1,0x / 0,8x / 🔁 3x MP3 · TTS.", "pronAll": "Alle · {n}", "pronIpa": "IPA", "pronSay": "So sprichst du es", "pronTip": "Wie der Laut entsteht", "pronEx": "Beispielsätze", "pronPick": "Tippe auf eine Lautkachel, um sie zu hören.", "pronFoot": "Tipp: Versuche nicht jedes Wort perfekt zu sagen — verbinde die Wörter wie ein Muttersprachler. Tippe eine Kachel an, um sie bei 1.0x oder 0.8x zu hören, oder 3× in Schleife.", "pronG": "Lautgruppe", "vocTitle": "Vokabeln – {voc} wesentliche Wörter", "vocSub": "33 Kategorien · 7.000 hochfrequente Wörter ({voc}) – 10 klassische Themen, 3.173 Substantive, 800 Adjektive, 77 Adverbien, 1.000 Wörter in 10 Themenpaketen (Gesundheit, Recht, Landwirtschaft, Werkzeug, Kinder, Medien, Hochzeit, Natur, Geld, Sport) und 1.000 weitere in 10 Alltagspaketen (Kleidung, Küche, Schule, Tiere, Wetter, Musik, Party, Liebe, Charakter, Glaube). Tippen Sie auf 🔊, um das Wort zu hören, und dann auf das Beispiel mit 1,0x oder 0,8x. ⭐ speichert für später.", "vocSearch": "Suchen Sie nach Tagalog oder Ihrer Sprache ...", "vocAll": "Alle · {n}", "vocSaved": "⭐ Gespeichert · {n}", "vocCount": "{n} Wörter", "vocCountOne": "1 Wort", "vocExLabel": "BEISPIEL", "vocEmptySearch": "Keine Wörter gefunden. Versuche ein anderes Wort.", "vocEmptySaved": "Noch keine gespeicherten Wörter — tippe bei einem Wort auf ⭐.", "vocEmptyCat": "Noch keine Wörter in dieser Kategorie.", "metaHint": "{s} SAMPLE · {p} PRO · 🔊 antippen zum Hören", "sample": "SAMPLE", "pro": "PRO", "tipTag": "TIPP", "noteTag": "NOTIZ", "vibeTag": "VIBE", "listen": "Hören 1.0x", "slow": "Langsam 0.8x", "survLock": "🔒 Mit MalPop Pro freischalten", "survSavedOn": "In deiner Liste gespeichert ⭐", "survSavedOff": "Aus Gespeichertem entfernt", "survMore": "Mehr zeigen · {n} übrig", "starAria": "Speichern", "starAriaOn": "Aus Gespeichertem entfernen", "catAllDesc": "Alle Kategorien in einer Liste — filtere nach Situation oder suche in deiner Sprache.", "catSavedDesc": "Deine ⭐-Einträge bleiben auf diesem Gerät (localStorage).", "vibeTitle": "Vibe Slider — {vb} Temperatur-Trios", "vibeSub": "Eine Situation in drei Temperaturen: locker → höflich → formell. Ziehe den Regler und höre den Unterschied.", "vibeSegAria": "Vibe-Bereich", "vibeSegSlider": "🌡️ Regler · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzCtaSub": "Süße, charmante Komplimente — tippen zum Öffnen", "rizzCtaAria": "Rizz-Sprüche öffnen", "vibeCount": "{n} Situationen", "vibeCountOne": "1 Situation", "vibeEmpty": "Noch keine Situationen in dieser Kategorie.", "vibeLvCasual": "Stufe 1 · Locker", "vibeLvPolite": "Stufe 2 · Höflich", "vibeLvFormal": "Stufe 3 · Formell", "vibeLvCasualSub": "Freunde · entspannt", "vibeLvPoliteSub": "höflich · Alltag", "vibeLvFormalSub": "formell · Business", "vibeSliderAria": "Temperatur: locker, höflich oder formell", "rizzTitle": "💘 Komplimente & Opener — {rz} Zeilen", "rizzSub": "Wholesome compliments and openers in 3 vibes: cute · smooth · classy. Auf jeder Karte erfahren Sie, wann Sie sie verwenden müssen.", "rizzAll": "Alle · {n}", "rizzSaved": "⭐ Gespeichert · {n}", "rizzCount": "{n} Zeilen", "rizzCountOne": "1 Zeile", "rizzTip": "WANN NUTZEN", "rizzEmpty": "Noch keine Zeilen in diesem Vibe.", "vibeLabBtn": "🌡️ Vibe-Lab-Quiz", "patTitle": "Kernmuster — {pat} Formeln", "patSub": "Anfänger {patB} · Reise/Alltag {patT} · Höflich/Business {patE} · Alltag {patD}. Wechsle die Lücken und sprich — jedes Muster hat zwei fertige Beispiele.", "patPillAll": "Alle · {n}", "patSearch": "Muster oder Beispiele suchen…", "patCount": "{n} Muster", "patCountOne": "1 Muster", "patSlotTag": "LÜCKE", "patNuanceTag": "NUANCE", "patAllDesc": "Alle vier Ebenen in einer Liste – filtern Sie nach Ebene oder suchen Sie in Tagalog oder Ihrer Sprache.", "patEmptySearch": "Keine Muster gefunden. Versuche ein anderes Wort.", "survTitle": "Reise-Überleben — {surv} Sätze", "survSub": "29 echte Situationen — Flughafen, Einreise, Hotel, Restaurant, Taxi, Café, Einkaufen, Krankenhaus, Notfall, Nachtleben, Post, Miete, Salon, Boote, Kirche, Lieferdienst, Unfälle, Behörden, Hochzeiten, Bank, Schule & Eltern, Fitnessstudio, Auto & Tanken, Polizei & Barangay, Büro & Arbeit, Tierarzt & Haustiere, Online & Apps, Camping, Strand & Insel. Tippe 🔊 zum Hören, 🐢 langsam, ⭐ zum Speichern.", "survAll": "Alle · {n}", "survSaved": "⭐ Gespeichert · {n}", "survSearch": "Suchen Sie nach Tagalog oder Ihrer Sprache ...", "survClear": "Suche löschen", "survCount": "{n} Sätze", "survCountOne": "1 Satz", "survEmptySearch": "Keine Sätze gefunden. Versuche ein anderes Wort.", "survEmptySaved": "Noch keine gespeicherten Sätze — tippe bei einem Satz auf ⭐.", "survEmptyCat": "Noch keine Sätze in dieser Kategorie.", "dialTitle": "Tagalog vs Taglish · Cebuano/Bisaya · Ilocano · Hiligaynon – {rg} Vergleiche", "dialSub": "Reines Tagalog gegen alltägliches Manila Taglish, Cebuano/Bisaya, Ilocano und Hiligaynon (Ilonggo). Gleiche Bedeutung, unterschiedliche Wörter – und Klänge.", "dialAll": "Alle · {n}", "dialMeaning": "Was es bedeutet", "dialEmpty": "Noch keine Vergleiche in dieser Region.", "dialUs": "Tagalog", "textbookTitle": "Lehrbuch vs. echtes Tagalog – {tb} Karten", "textbookSub": "Was das Lehrbuch lehrt… und was Muttersprachler wirklich sagen. Nur eigene Sätze.", "textbookTextbook": "Lehrbuch", "textbookReal": "Echte Welt", "quizTitle": "Überlebens-Quiz · 5 Stufen", "quizSub": "Fünf Niveaus, jeweils 8 Fragen: Vokabeln → Café & Einkaufen → Reisen & Hotel → regionales Tagalog → Lehrbuch vs. echtes. Sofortiges Feedback und eine gemeinsam nutzbare Ergebniskarte.", "quizLvBadge": "STUFE {n}", "quizLv1Name": "Wortschatz", "quizLv2Name": "Café & Einkaufen", "quizLv3Name": "Reise & Hotels", "quizLv4Name": "Regionaler Tagalog", "quizLv5Name": "Lehrbuch vs Realität", "quizLv1Desc": "8 Fragen · was bedeutet dieses Wort?", "quizLv2Desc": "8 Fragen · bestellen, zahlen, einkaufen", "quizLv3Desc": "8 Fragen · Flughäfen, Hotels und Taxis", "quizLv4Desc": "8 Fragen · Was würde ein Einheimischer sagen?", "quizLv5Desc": "8 Fragen · was würde ein Muttersprachler wirklich sagen?", "quizStart": "Start", "quizBest": "Bestes {s}/{n}", "quizNoBest": "Noch nicht gespielt", "quizBack": "Zurück zu den Stufen", "quizQof": "{i} / {n}", "quizScore": "Punkte {s}", "quizPromptMeaning": "Was bedeutet das?", "quizPromptPhrase": "Welchen Satz nutzt du hier?", "quizPromptWord": "Welches Wort bedeutet „{m}“?", "quizPromptRegional": "Wie würde jemand aus {r} das sagen?", "quizPromptTextbook": "Was würde ein Muttersprachler wirklich sagen?", "quizCorrect": "Richtig! 🎉", "quizWrong": "Fast — die richtige Antwort ist markiert.", "quizNext": "Weiter →", "quizSeeResult": "Ergebnis ansehen →", "quizResultTitle": "Stufe geschafft!", "quizResultScore": "{s} / {n} richtig", "quizResultPerfect": "Perfekt! Du sprichst wie ein Einheimischer.", "quizResultGreat": "Großartig – Ihr Tagalog wächst wirklich.", "quizResultGood": "Gut gemacht — schau dir die SAMPLE-Karten an und versuche es noch einmal.", "quizResultTry": "Guter Start — schau dich im Tab um und komm stärker zurück.", "quizShare": "Ergebnis teilen", "quizShareCopied": "In die Zwischenablage kopiert!", "quizPlayAgain": "Nochmal spielen", "quizNextLevel": "Nächste Stufe →", "quizAllLevels": "← Alle Stufen", "quizShareTitle": "MalPop Tagalog – Überlebensquiz", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Perfekte Punktzahl", "quizRankGreat": "Fast perfekt", "quizRankGood": "Reisebereit", "quizRankLow": "Neuling-Entdecker", "proTitle": "MalPop Pro", "proSub": "Schalte jedes PRO-Wort, jeden Satz, jedes Muster, jede Regionskarte, Lehrbuch-vs-Realität-Karte, jedes Vibe-Set und jede Rizz-Zeile frei.", "priceMonthly": "Monatlich", "priceMonthlySub": "Jederzeit kündbar", "priceYearly": "Jährlich", "priceYearlySub": "7 Tage Test zum Start · 4,17 $/Monat", "saveBadge": "40 % SPAREN", "priceLifetime": "Start-Lebenslang", "priceLifetimeSub": "Startpreis · für immer behalten", "perMo": "/Monat", "perYr": "/Jahr", "once": "einmalig", "proCta": "Pro öffnet zum Start auf Google Play", "proFine": "Diese Web-Vorschau ist zum Stöbern offen. Pro wird beim App-Start über Google Play bezahlt freigeschaltet.", "proNoteGeneric": "PRO-Elemente werden zum Start mit MalPop Pro freigeschaltet. Alles mit SAMPLE ist jetzt für dich offen.", "qaUnlock": "QA-Vorschau: alles auf diesem Gerät freischalten", "qaLock": "QA-Vorschau: wieder sperren", "proUnlockedToast": "Pro-Vorschau an — alle PRO-Elemente sind frei.", "proLockedToast": "Pro-Vorschau aus — SAMPLE-Grenzen wiederhergestellt.", "soonToast": "Pro öffnet zum Start — genieße bis dahin die SAMPLE-Elemente.", "close": "Schließen", "footTerms": "Bedingungen: Bildungsvorschau. SAMPLE-Elemente sind offen; PRO-Elemente werden mit MalPop Pro freigeschaltet. Alle Sätze sind eigene Inhalte, nicht aus Lehrbüchern, Sendungen oder Verlagen kopiert.", "footPrivacy": "Datenschutzerklärung", "footContact": "Kontakt", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Tagalog v2.1", "ttsUnsupported": "Sprachausgabe ist in diesem Browser nicht verfügbar — lies den Aussprache-Guide laut vor.", "loop3": "🔁 3×", "loop3Aria": "3× abspielen: 1.0x, 0.8x, 1.0x", "loopStopAria": "Wiederholung stoppen", "gsearchTitle": "🔍 Alles durchsuchen", "gsearchPh": "Suchen Sie nach Tagalog oder Ihrer Sprache ...", "gsearchHint": "{n} Treffer in allen Tabs", "gsearchEmpty": "Keine Treffer — versuche ein anderes Wort.", "gsearchStart": "Geben Sie ein Wort in Tagalog oder Ihrer Sprache ein, um alle Registerkarten gleichzeitig zu durchsuchen.", "gsearchGo": "Tab öffnen", "gsPron": "🔤 Laute", "gsVocab": "📚 Vokabeln", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Muster", "gsSurvival": "🧳 Überleben", "gsRegional": "🌍 Tagalog gegen Taglish · Bisaya", "gsTextbook": "📚 Lehrbuch vs Realität", "srcPron": "Laute", "srcVocab": "Vokabeln", "srcSurvival": "Überleben", "srcPatterns": "Muster", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Tagalog gegen Regional", "srcTextbook": "Lehrbuch vs Realität", "srcQuiz": "Quiz", "proNoteVocab": "PRO-Wörter ({vocP} von {voc}) werden mit MalPop Pro freigeschaltet. {vocS} SAMPLE-Wörter sind jetzt offen.", "proNoteVibe": "PRO-Vibe-Sets ({vbP} von {vb}) werden mit MalPop Pro freigeschaltet. {vbS} SAMPLE-Sets — das erste pro Kategorie — sind jetzt offen.", "proNoteRizz": "PRO-Rizz-Linien ({rzP} von {rz}) werden mit MalPop Pro geöffnet. Die {rzS} SAMPLE-Zeilen (2 pro Gruppe) sind derzeit geöffnet.", "proNotePatterns": "PRO-Muster ({patP} von {pat}) werden mit MalPop Pro freigeschaltet. {patS} SAMPLE-Muster sind jetzt offen.", "proNoteSurvival": "PRO-Sätze ({survP} von {surv}) werden mit MalPop Pro freigeschaltet. {survS} SAMPLE-Sätze — 5–6 pro Kategorie — sind jetzt offen.", "proNoteRegional": "PRO-Regionskarten ({rgP} von {rg}) werden mit MalPop Pro freigeschaltet. {rgS} SAMPLE-Karten — 6 pro Region — sind jetzt offen.", "proNoteTextbook": "PRO-Lehrbuch-vs-Realität-Karten ({tbP} von {tb}) werden mit MalPop Pro freigeschaltet. {tbS} SAMPLE-Karten sind jetzt offen.", "proF8t": "Vokabeln · Muster · Überleben · Regionen · Lehrbuch vs Realität — jede PRO-Karte", "proF8s": "SAMPLE-Elemente sind jetzt offen", "emgTitle": "Notrufnummern — tippen zum Anrufen", "emg911": "Nationale Notrufnummer der Philippinen · Polizei · Feuerwehr · Medizin (911)", "emg999": "Großbritannien · Notfall (Polizei · Feuerwehr · Krankenwagen)", "emg112": "Notrufnummer 112 – Europa und viele Länder", "emgNote": "Tippen zum direkten Anrufen auf dem Handy. Wenn du gerade in Gefahr bist, rufe zuerst die örtliche Notrufnummer an.", "ewTitle": "9:16-Reise-Notfall-Hintergrund", "ewSub": "Sperrbildschirm-Größe (1080×1920) mit Notrufnummern, deinen Allergien und deiner Hoteladresse — als PNG gespeichert.", "ewPeanut": "Keine Erdnüsse", "ewPork": "Kein Schweinefleisch", "ewShellfish": "Keine Krustentiere", "ewMild": "Nicht scharf", "ewVeg": "Vegetarisch", "ewPlacePh": "Hotel oder Adresse (optional)", "ewGen": "Hintergrund erstellen · PNG speichern", "ewPreviewAlt": "Vorschau des Notfall-Hintergrunds", "ewSavedToast": "Notfall-Hintergrund als PNG gespeichert.", "ewDownload": "PNG speichern", "ewShare": "Teilen", "ewShareTitle": "Reise-Notfall-Hintergrund teilen", "pronCount": "{n} Laute", "pronCountOne": "1 Laut", "questAria": "Täglicher 3-Minuten-Kurs", "questTitle": "🔥 Heutiger 3-Minuten-Kurs", "questProgress": "{n} / 3 erledigt", "questListen": "3× hören", "questSave": "Lesezeichen oder Wiederholung 1", "questQuiz": "1 Quiz abschließen", "questDoneMsg": "🎉 Malpopi: Heutiger 3-Minuten-Kurs geschafft! Bis morgen.", "questStreak": "🔥 {n} Tage in Folge", "questStreakZero": "🔥 Heute starten", "questFreezeTitle": "Wöchentlicher Serien-Frost — wird jeden Montag aufgefüllt und greift automatisch, wenn du einen Tag auslässt", "questWeekAria": "Flammenkalender dieser Woche", "questDays": "M,D,M,D,F,S,S", "questToneBtn": "🌡️ Vibe-Labor", "questSrsBtn": "🔁 Wiederholung", "questSrsDue": "Heute zu wiederholen: {n}", "questNoDue": "Nichts zu wiederholen", "srsKicker": "🔁 WIEDERHOLUNGSHEFT · 1 · 3 · 7 · 14 TAGE", "srsTitle": "Wir sehen uns wieder", "srsSub": "Karten, die du verpasst oder speicherst, kommen am richtigen Tag zurück — nach 1, 3, 7 und 14 Tagen.", "srsEmptyTitle": "Noch nichts zu wiederholen", "srsEmptyBody": "Tippe auf ＋ Wiederholung bei einer Karte oder verpasse eine Quizfrage — sie landet automatisch hier.", "srsDue": "Heute zu wiederholen: {n}", "srsTotal": "{n} in deinem Heft", "srsProgress": "{i} / {n}", "srsShow": "Bedeutung zeigen", "srsGood": "Gemerkt ✓", "srsForgot": "Noch nicht ✗", "srsNext": "Nächste Wiederholung: in {n} Tag(en)", "srsWrongNote": "Kein Problem — wir sehen uns morgen wieder.", "srsDoneTitle": "Wiederholung fertig!", "srsDoneBody": "Heute {n} Karten wiederholt.", "srsClose": "Fertig", "srsMore": "Mehr wiederholen", "srsLimit": "Heute hast du {n} Karten wiederholt — mit Pro unbegrenzt.", "srsAdd": "＋ Wiederholung", "srsAdded": "✓ Wiederholung", "srsAddAria": "Zum Wiederholungsheft hinzufügen", "srsToast": "Zum Wiederholungsheft hinzugefügt — erste Wiederholung in 1 Tag.", "srsAlready": "Diese Karte ist schon im Wiederholungsheft.", "srsStep": "Stufe {b}/4 · nächste in {d} Tagen", "srsFront": "Erinnere dich an die Bedeutung", "proNoteSrs": "Wiederholungsheft: bis zu 10 Wiederholungen pro Tag — mit Pro unbegrenzt.", "proF9t": "Wiederholungsheft (1 · 3 · 7 · 14 Tage) — unbegrenzt", "proF9s": "10 Karten-Wiederholungen pro Tag zum Testen · mit Pro unbegrenzt", "tqLaunch": "🌡️ Vibe-Lab-Quiz", "tqKicker": "🌡️ TON-LABOR · TEMPERATUR-QUIZ", "tqTitle": "Welche Temperatur passt?", "tqSub": "Lesen Sie die Situation, wählen Sie das richtige Tagalog aus – Fehlschläge landen direkt in Ihrem Bewertungsnotizbuch.", "tqQTemp": "Welche Temperatur hat dieser Satz?", "tqQPick": "Wählen Sie die Tagalog-Linie, die zu dieser Temperatur passt", "tqSituation": "Situation", "tqCorrect": "Richtig!", "tqWrong": "Fast — die richtige Antwort ist markiert.", "tqWhy": "👃 Gefühl-Punkt", "tqCompare": "Alle 3 Temperaturen", "tqSaveSet": "⭐ Dieses Set speichern", "tqSavedSet": "✓ In Wiederholung gespeichert", "tqNext": "Weiter →", "tqSeeResult": "Ergebnis ansehen", "tqDoneTitle": "Vibe-Labor geschafft!", "tqDoneScore": "{s} von {n} richtig", "tqDoneBest": "Bestes heute: {n} / 5", "tqPractice": "5 weitere üben (Pro)", "tqClose": "Fertig", "tqDaily": "Heute: {n} / 5 beantwortet · Pro unbegrenzt", "tqLimitTitle": "Du hast die 5 Fragen von heute geschafft", "tqLimitBody": "Pro öffnet unbegrenzte Runden in allen {vb} Situationen.", "tqWrongAdded": "Zum Wiederholungsheft hinzugefügt.", "tqSayIn": "Wie sagt man das in {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Im Wiederholungsheft gespeichert.", "proNoteToneQuiz": "Tone Lab: 5 Fragen pro Tag — Pro ergänzt unbegrenztes Üben in allen {vb} Sets.", "proF10t": "Vibe-Lab-Quiz — unbegrenzt üben", "proF10s": "5 Fragen pro Tag · {vb} Situationen · mit Pro unbegrenzt", "micAria": "Mit Mikrofon suchen", "micStopAria": "Mikrofon stoppen", "micHint": "🎙️ Sprich ins Mikrofon", "micListening": "Ich höre zu… sprich", "micUnsupported": "Dieser Browser unterstützt keine Sprachsuche.", "micDenied": "Mikrofon-Berechtigung wurde abgelehnt.", "micError": "Mikrofonfehler — versuche es erneut.", "micNoSpeech": "Nichts gehört — versuch es noch einmal.", "micResultToast": "Sprachsuche: „{q}“", "handsfreeBtn": "🎧 Freihändig hören", "handsfreeStop": "Freihändig stoppen", "handsfreeNow": "Läuft gerade · {i}/{n}", "handsfreeNextAria": "Weiter", "handsfreeCloseAria": "Player schließen", "handsfreeDone": "Durchgehört! Gut gemacht.", "handsfreeEmpty": "In dieser Liste gibt es nichts zum Anhören.", "handsfreeTrialToast": "Die 3 Probefragen sind durch — mit Pro unbegrenzt.", "proNoteMic": "🎙️ Die Sprachsuche per Mikrofon gibt es nur mit MalPop Pro – Spracherkennung in 10 Sprachen trägt deine Worte direkt ins Suchfeld ein.", "proNoteHandsfree": "🎧 Freihändiges Dauerhören ist mit Pro unbegrenzt – ohne Pro gibt es 3 Probefragen, danach öffnet sich der Pro-Hinweis.", "klookTitle": "🎟️ Reisetickets und Touren · Klook", "klookSub": "Flughafenzüge, Fähren, Eintrittskarten für Attraktionen, Inselrundfahrten und eSIM – buchen Sie im Voraus auf Klook.", "klookBtn": "🎟️ Auf Klook buchen ↗", "klookNote": "Affiliate-Link: Wir erhalten ggf. eine kleine Provision – ohne Mehrkosten für dich.", "vocLoading": "Wörter werden geladen…", "tabBusiness": "💼 Business ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Wörtlich→Natürlich ({lt})", "tabConnectors": "🔗 Klebewörter ({gw})", "bizTitle": "Business-Tagalog — {bz} Sätze", "bizSub": "E-Mail, Meetings, Termine, Verhandlung, Anrede: 5 Kategorien × 28. 🔊 hören, ⭐ speichern, 🔁 wiederholen.", "bizTipTag": "So geht's", "proNoteBusiness": "PRO-Sätze ({bzP} von {bz}) öffnen mit MalPop Pro. {bzS} SAMPLE (4 je Kategorie) sind sofort sichtbar.", "humTitle": "Humor & Zwischentöne — {hm}", "humSub": "Was gesagt wird und was gemeint ist: sanftes Nein, Untertreibung, Ironie, Neckerei, Idiome und Zwischentöne — mit Lese-Tipp.", "humSaid": "So sagen sie es", "humLiteral": "Wörtlich", "humReal": "Eigentlich gemeint", "humNunchi": "Lese-Tipp", "proNoteHumor": "PRO-Einträge ({hmP} von {hm}) öffnen mit MalPop Pro. {hmS} SAMPLE (5 je Kategorie) sind sofort sichtbar.", "litTitle": "Wörtlich → natürlich — {lt} Paare", "litSub": "❌ Wörtlich, holprig, Lehrbuchstil → ✅ natürliches Tagalog, mit Grund in einer Zeile.", "litWrong": "Wörtlich (klingt komisch)", "litRight": "Natürliches Tagalog", "litWhy": "Warum", "litCount": "{n} Paare", "litCountOne": "1 Paar", "proNoteLiteral": "PRO-Paare ({ltP} von {lt}) öffnen mit MalPop Pro. {ltS} SAMPLE (4 je Kategorie) sind sofort sichtbar.", "connTitle": "Klebewörter – {gw}-Paket", "connSub": "naman · lang · pala · ba · kasi · talaga · po / opo… 200 Satzklebewörter mit einer einzeiligen Bedeutung für Anfänger und einem Beispiel.", "connGuideTitle": "🔗 Was sind Klebewörter?", "connGuideBody": "Sie sind die „Kleber“-Wörter, die Sätze zusammenhalten. Lernen Sie nur eine davon und Ihre Sprache klingt viel natürlicher.", "connEasy": "Einfach erklärt", "connExample": "Beispiel", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "PRO-Klebewörter ({gwP} von {gw}) werden mit MalPop Pro geöffnet. Die {gwS} SAMPLE-Wörter (3 pro Kategorie) sind derzeit geöffnet.", "gsBusiness": "💼 Business", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Natürliches Tagalog", "gsConnectors": "🔗 Klebewörter", "srcBusiness": "Business", "srcHumor": "Humor", "srcLiteral": "Natürliches Tagalog", "srcConnectors": "Kleben Sie Wörter", "emg113": "Polizei-Hotline 113 – Italien und einige Länder", "emg118": "Rettungsdienst-Hotline 118 – Italien und einige Länder", "emg143": "Philippinisches Rotes Kreuz · Krankenwagen & Blut (143)", "emg8888": "Bürgerbeschwerdezentrum – Regierungs-Hotline (8888)", "gsearchTotal": "🔍 {n} Elemente durchsuchbar – alle Registerkarten gleichzeitig.", "ttsNoVoice": "Dieses Gerät hat keine philippinische Stimme — lies den Aussprache-Guide laut vor."},
    "pt": {"wpText": "tl.malpop.com · v2.1", "langAria": "Idioma do aprendiz", "searchBtn": "Buscar", "searchAria": "Buscar em todas as abas", "streakOne": "🔥 Sequência de 1 dia", "streakMany": "🔥 Sequência de {n} dias", "heroTitle": "Fale tagalo de verdade,<br>um pop de cada vez.", "heroSub": "{pron} sons · {voc} vocabulário · {vb} vibe · {rz} rizz · {pat} padrões · {surv} sobrevivência · {rg} Tagalog vs Taglish · Bisaya · {tb} livro vs real · {gw} palavras de cola", "phonTitle": "Fonética fácil", "phonSample": "estilo «sa-LA-mat»", "phonAria": "Fonética fácil", "tabPron": "🔤 Sons ({pron})", "tabVocab": "📚 Vocab ({voc})", "tabVibe": "🌡️ Vibe ({vb})", "tabPatterns": "🧩 Padrões ({pat})", "tabSurvival": "🧳 Sobrevivência ({surv})", "tabRegional": "🌍 Tagalog vs Taglish · Bisaya ({rg})", "tabTextbook": "📚 Livro vs Real ({tb})", "tabQuiz": "🎮 Quiz · 5 NV", "tabAria": "Modos", "pronTitle": "Pronúncia, acento e ng/po — {pron} sons", "pronSub": "A · E · I · O · U · oclusão glotal (impit) · ng · malumay / malumi / mabilis / maragsa · po & opo — com 1.0x / 0.8x / 🔁 3x MP3 · TTS.", "pronAll": "Todos · {n}", "pronIpa": "AFI", "pronSay": "Diga assim", "pronTip": "Como fazer o som", "pronEx": "Frases de exemplo", "pronPick": "Toque num bloco de som para ouvir.", "pronFoot": "Dica: não tente dizer cada palavra perfeita — conecte as palavras como um nativo. Toque em qualquer bloco para ouvir a 1.0x ou 0.8x, ou repita 3 vezes.", "pronG": "Grupo de sons", "vocTitle": "Vocab — {voc} palavras essenciais", "vocSub": "33 categorias · 7.000 palavras de alta frequência ({voc}) — 10 tópicos clássicos, 3.173 substantivos, 800 adjetivos, 77 advérbios, 1.000 palavras em 10 pacotes temáticos (saúde, lei, campo, ferramentas, crianças, mídia, casamento, natureza, dinheiro, esportes) e 1.000 mais em 10 pacotes do dia a dia (roupas, cozinha, escola, animais, clima, música, festa, romance, caráter, fé). Toque em 🔊 para ouvir a palavra e depois o exemplo em 1,0x ou 0,8x. ⭐ salva para depois.", "vocSearch": "Pesquise Tagalog ou seu idioma…", "vocAll": "Todas · {n}", "vocSaved": "⭐ Salvas · {n}", "vocCount": "{n} palavras", "vocCountOne": "1 palavra", "vocExLabel": "EXEMPLO", "vocEmptySearch": "Nenhuma palavra corresponde. Tente outra.", "vocEmptySaved": "Ainda não há palavras salvas — toque ⭐ em qualquer palavra.", "vocEmptyCat": "Ainda não há palavras nesta categoria.", "metaHint": "{s} SAMPLE · {p} PRO · toque 🔊 para ouvir", "sample": "SAMPLE", "pro": "PRO", "tipTag": "DICA", "noteTag": "NOTA", "vibeTag": "VIBE", "listen": "Ouvir 1.0x", "slow": "Lento 0.8x", "survLock": "🔒 Desbloqueie com MalPop Pro", "survSavedOn": "Salvo na sua lista ⭐", "survSavedOff": "Removido dos salvos", "survMore": "Ver mais · {n} restantes", "starAria": "Salvar", "starAriaOn": "Remover dos salvos", "catAllDesc": "Todas as categorias numa lista — filtre por situação ou busque no seu idioma.", "catSavedDesc": "Seus itens ⭐ ficam neste aparelho (localStorage).", "vibeTitle": "Vibe Slider — {vb} trios de temperatura", "vibeSub": "Uma situação em três temperaturas: casual → educado → formal. Arraste o controle e ouça a diferença.", "vibeSegAria": "Seção Vibe", "vibeSegSlider": "🌡️ Controle · {vb}", "vibeSegRizz": "💘 Rizz · {rz}", "rizzCtaSub": "Elogios doces e sedutores — toque para abrir", "rizzCtaAria": "Abrir frases de Rizz", "vibeCount": "{n} situações", "vibeCountOne": "1 situação", "vibeEmpty": "Ainda não há situações nesta categoria.", "vibeLvCasual": "Nv 1 · Casual", "vibeLvPolite": "Nv 2 · Educado", "vibeLvFormal": "Nv 3 · Formal", "vibeLvCasualSub": "amigos · relaxado", "vibeLvPoliteSub": "educado · dia a dia", "vibeLvFormalSub": "formal · negócios", "vibeSliderAria": "Temperatura: casual, educado ou formal", "rizzTitle": "💘 Elogios e aberturas — {rz} frases", "rizzSub": "Elogios saudáveis e aberturas em 3 vibrações: fofo · suave · elegante. Cada cartão informa quando usá-lo.", "rizzAll": "Todas · {n}", "rizzSaved": "⭐ Salvas · {n}", "rizzCount": "{n} frases", "rizzCountOne": "1 frase", "rizzTip": "QUANDO USAR", "rizzEmpty": "Ainda não há frases nesta vibe.", "vibeLabBtn": "🌡️ Quiz do Vibe Lab", "patTitle": "Padrões essenciais — {pat} fórmulas", "patSub": "Iniciante {patB} · Viagem/Dia a dia {patT} · Educado/Negócios {patE} · Dia a dia {patD}. Troque as lacunas e fale — cada padrão tem dois exemplos prontos.", "patPillAll": "Todos · {n}", "patSearch": "Busque padrões ou exemplos…", "patCount": "{n} padrões", "patCountOne": "1 padrão", "patSlotTag": "LACUNA", "patNuanceTag": "NUANCE", "patAllDesc": "Todos os quatro níveis em uma lista — filtre por nível ou pesquise em tagalo ou no seu idioma.", "patEmptySearch": "Nenhum padrão corresponde. Tente outra palavra.", "survTitle": "Sobrevivência em viagem — {surv} frases", "survSub": "29 situações reais — aeroporto, imigração, hotel, restaurante, táxi, café, compras, hospital, emergência, vida noturna, correios, aluguel, salão, barcos, igreja, delivery, acidentes, documentos, casamentos, banco, escola e pais, academia, carro e combustível, polícia e barangay, escritório e trabalho, veterinário e pets, online e apps, acampamento, praia e ilha. Toque 🔊 para ouvir, 🐢 lento, ⭐ para salvar.", "survAll": "Todas · {n}", "survSaved": "⭐ Salvas · {n}", "survSearch": "Pesquise Tagalog ou seu idioma…", "survClear": "Limpar busca", "survCount": "{n} frases", "survCountOne": "1 frase", "survEmptySearch": "Nenhuma frase corresponde. Tente outra palavra.", "survEmptySaved": "Ainda não há frases salvas — toque ⭐ em qualquer frase.", "survEmptyCat": "Ainda não há frases nesta categoria.", "dialTitle": "Tagalog vs Taglish · Cebuano/Bisaya · Ilocano · Hiligaynon — {rg} comparações", "dialSub": "Pure Tagalog vs todos os dias Manila Taglish, Cebuano/Bisaya, Ilocano e Hiligaynon (Ilonggo). Mesmo significado, palavras diferentes – e sons.", "dialAll": "Todas · {n}", "dialMeaning": "O que significa", "dialEmpty": "Ainda não há comparações nesta região.", "dialUs": "tagalo", "textbookTitle": "Livro didático vs tagalo real — {tb} cartões", "textbookSub": "O que o livro ensina… e o que os nativos dizem de verdade. Só frases originais.", "textbookTextbook": "Livro", "textbookReal": "Vida real", "quizTitle": "Quiz de sobrevivência · 5 níveis", "quizSub": "Cinco níveis, 8 perguntas cada: vocabulário → café e compras → viagens e hotéis → tagalo regional → livro didático vs real. Feedback instantâneo e um cartão de resultados compartilhável.", "quizLvBadge": "NV {n}", "quizLv1Name": "Vocabulário", "quizLv2Name": "Café e compras", "quizLv3Name": "Viagem e hotéis", "quizLv4Name": "Tagalo regional", "quizLv5Name": "Livro vs Real", "quizLv1Desc": "8 perguntas · o que esta palavra significa?", "quizLv2Desc": "8 perguntas · pedir, pagar e comprar", "quizLv3Desc": "8 perguntas · aeroportos, hotéis e táxis", "quizLv4Desc": "8 perguntas · o que um morador diria?", "quizLv5Desc": "8 perguntas · o que um nativo diria de verdade?", "quizStart": "Começar", "quizBest": "Melhor {s}/{n}", "quizNoBest": "Ainda não jogou", "quizBack": "Voltar aos níveis", "quizQof": "{i} / {n}", "quizScore": "Pontos {s}", "quizPromptMeaning": "O que significa?", "quizPromptPhrase": "Qual frase você usa aqui?", "quizPromptWord": "Qual palavra significa “{m}”?", "quizPromptRegional": "Como alguém de {r} diria isso?", "quizPromptTextbook": "O que um nativo diria de verdade?", "quizCorrect": "Certo! 🎉", "quizWrong": "Quase — a resposta certa está destacada.", "quizNext": "Próxima →", "quizSeeResult": "Ver resultado →", "quizResultTitle": "Nível concluído!", "quizResultScore": "{s} / {n} certas", "quizResultPerfect": "Perfeito! Você fala como um local.", "quizResultGreat": "Ótimo – seu Tagalog está realmente crescendo.", "quizResultGood": "Bom trabalho — revise os cartões SAMPLE e tente de novo.", "quizResultTry": "Bom começo — explore a aba e volte mais forte.", "quizShare": "Compartilhar resultado", "quizShareCopied": "Copiado para a área de transferência!", "quizPlayAgain": "Jogar de novo", "quizNextLevel": "Próximo nível →", "quizAllLevels": "← Todos os níveis", "quizShareTitle": "MalPop Tagalog – Questionário de Sobrevivência", "quizShareLine": "{lv} {name}: {s}/{n}", "quizRankPerfect": "Pontuação perfeita", "quizRankGreat": "Quase perfeito", "quizRankGood": "Pronto para viajar", "quizRankLow": "Explorador iniciante", "proTitle": "MalPop Pro", "proSub": "Desbloqueie cada palavra, frase, padrão, cartão regional, cartão livro-vs-real, set de vibe e frase rizz PRO.", "priceMonthly": "Mensal", "priceMonthlySub": "Cancele quando quiser", "priceYearly": "Anual", "priceYearlySub": "Teste de 7 dias no lançamento · US$ 4,17/mês", "saveBadge": "ECONOMIZE 40%", "priceLifetime": "Vitalício de lançamento", "priceLifetimeSub": "Preço de lançamento · para sempre", "perMo": "/mês", "perYr": "/ano", "once": "uma vez", "proCta": "A Pro abre no lançamento no Google Play", "proFine": "Esta prévia web está aberta para navegar. A Pro é desbloqueada com o pagamento do Google Play quando o app for lançado.", "proNoteGeneric": "Os itens PRO são desbloqueados com o MalPop Pro no lançamento. Tudo marcado SAMPLE é seu para explorar agora.", "qaUnlock": "Prévia QA: desbloquear tudo neste aparelho", "qaLock": "Prévia QA: bloquear de novo", "proUnlockedToast": "Prévia Pro ligada — todo item PRO está desbloqueado.", "proLockedToast": "Prévia Pro desligada — limites SAMPLE restaurados.", "soonToast": "A Pro abre no lançamento — aproveite os itens SAMPLE por enquanto.", "close": "Fechar", "footTerms": "Termos: prévia educativa. Itens SAMPLE estão abertos; itens PRO são desbloqueados com o MalPop Pro. Todas as frases são conteúdo original, não copiadas de livros, programas ou editoras.", "footPrivacy": "Política de Privacidade", "footContact": "Contato", "footCopy": "© 2026 ONVIA TRADING Co., Ltd. · MalPop Tagalog v2.1", "ttsUnsupported": "A voz não está disponível neste navegador — leia o guia de pronúncia em voz alta.", "loop3": "🔁 3x", "loop3Aria": "Tocar 3 vezes: 1.0x, 0.8x, 1.0x", "loopStopAria": "Parar repetição", "gsearchTitle": "🔍 Buscar tudo", "gsearchPh": "Pesquise Tagalog ou seu idioma…", "gsearchHint": "{n} resultados em todas as abas", "gsearchEmpty": "Sem resultados — tente outra palavra.", "gsearchStart": "Digite uma palavra em tagalo ou no seu idioma para pesquisar todas as guias de uma vez.", "gsearchGo": "Abrir aba", "gsPron": "🔤 Sons", "gsVocab": "📚 Vocab", "gsVibe": "🌡️ Vibe", "gsRizz": "💘 Rizz", "gsPatterns": "🧩 Padrões", "gsSurvival": "🧳 Sobrevivência", "gsRegional": "🌍 Tagalog vs Taglish · Bisaya", "gsTextbook": "📚 Livro vs Real", "srcPron": "Sons", "srcVocab": "Vocab", "srcSurvival": "Sobrevivência", "srcPatterns": "Padrões", "srcVibe": "Vibe", "srcRizz": "Rizz", "srcRegional": "Tagalo x Regional", "srcTextbook": "Livro vs Real", "srcQuiz": "Quiz", "proNoteVocab": "As palavras PRO ({vocP} de {voc}) desbloqueiam com o MalPop Pro. {vocS} palavras SAMPLE estão abertas agora.", "proNoteVibe": "Os sets de vibe PRO ({vbP} de {vb}) desbloqueiam com o MalPop Pro. {vbS} sets SAMPLE — o primeiro de cada categoria — estão abertos agora.", "proNoteRizz": "Linhas PRO Rizz ({rzP} de {rz}) abertas com MalPop Pro. As linhas {rzS} SAMPLE (2 por grupo) estão abertas agora.", "proNotePatterns": "Os padrões PRO ({patP} de {pat}) desbloqueiam com o MalPop Pro. {patS} padrões SAMPLE estão abertos agora.", "proNoteSurvival": "As frases PRO ({survP} de {surv}) desbloqueiam com o MalPop Pro. {survS} frases SAMPLE — 5–6 por categoria — estão abertas agora.", "proNoteRegional": "Os cartões regionais PRO ({rgP} de {rg}) desbloqueiam com o MalPop Pro. {rgS} cartões SAMPLE — 6 por região — estão abertos agora.", "proNoteTextbook": "Os cartões livro-vs-real PRO ({tbP} de {tb}) desbloqueiam com o MalPop Pro. {tbS} cartões SAMPLE estão abertos agora.", "proF8t": "Vocab · Padrões · Sobrevivência · Regiões · Livro vs Real — cada cartão PRO", "proF8s": "Itens SAMPLE estão abertos agora", "emgTitle": "Números de emergência — toque para ligar", "emg911": "Linha de emergência nacional das Filipinas · Polícia · Bombeiros · Médico (911)", "emg999": "Reino Unido · Emergência (Polícia · Bombeiros · Ambulância)", "emg112": "Número de emergência 112 – Europa e muitos países", "emgNote": "Toque para ligar direto do celular. Se você estiver em perigo agora, ligue primeiro para o número de emergência local.", "ewTitle": "Papel de parede de emergência de viagem 9:16", "ewSub": "Tamanho de tela de bloqueio (1080×1920) com os números de emergência, suas alergias e o endereço do hotel — salvo em PNG.", "ewPeanut": "Sem amendoim", "ewPork": "Sem carne de porco", "ewShellfish": "Sem frutos do mar", "ewMild": "Pouco apimentado", "ewVeg": "Vegetariano", "ewPlacePh": "Hotel ou endereço (opcional)", "ewGen": "Criar papel de parede · salvar PNG", "ewPreviewAlt": "Prévia do papel de parede de emergência", "ewSavedToast": "Papel de parede de emergência PNG salvo.", "ewDownload": "Salvar PNG", "ewShare": "Compartilhar", "ewShareTitle": "Compartilhar papel de parede de emergência de viagem", "pronCount": "{n} sons", "pronCountOne": "1 som", "questAria": "Curso diário de 3 minutos", "questTitle": "🔥 Curso de 3 minutos de hoje", "questProgress": "{n} / 3 feitos", "questListen": "Ouvir 3×", "questSave": "Salvar ou revisar 1", "questQuiz": "Completar 1 quiz", "questDoneMsg": "🎉 Malpopi: curso de 3 minutos de hoje concluído! Até amanhã.", "questStreak": "🔥 Sequência de {n} dias", "questStreakZero": "🔥 Comece hoje", "questFreezeTitle": "Congelamento semanal da sequência — recarrega toda segunda-feira e é usado sozinho se você faltar um dia", "questWeekAria": "Calendário de chamas desta semana", "questDays": "S,T,Q,Q,S,S,D", "questToneBtn": "🌡️ Vibe Lab", "questSrsBtn": "🔁 Revisão", "questSrsDue": "Revisão de hoje: {n}", "questNoDue": "Nada para revisar", "srsKicker": "🔁 CADERNO DE REVISÃO · 1 · 3 · 7 · 14 DIAS", "srsTitle": "Vamos nos ver de novo", "srsSub": "Os cards que você errar ou salvar voltam no dia certo — 1, 3, 7 e 14 dias depois.", "srsEmptyTitle": "Nada para revisar ainda", "srsEmptyBody": "Toque em ＋ Revisão em qualquer card ou erre uma questão do quiz — aparece aqui automaticamente.", "srsDue": "Revisão de hoje: {n}", "srsTotal": "{n} no seu caderno", "srsProgress": "{i} / {n}", "srsShow": "Ver significado", "srsGood": "Lembrei ✓", "srsForgot": "Ainda não ✗", "srsNext": "Próxima revisão: em {n} dia(s)", "srsWrongNote": "Sem problema — nos vemos de novo amanhã.", "srsDoneTitle": "Revisão concluída!", "srsDoneBody": "{n} cards revisados hoje.", "srsClose": "Concluir", "srsMore": "Revisar mais", "srsLimit": "Hoje você já revisou {n} cards — com Pro é ilimitado.", "srsAdd": "＋ Revisão", "srsAdded": "✓ Revisão", "srsAddAria": "Adicionar ao caderno de revisão", "srsToast": "Adicionado ao caderno de revisão — primeira revisão em 1 dia.", "srsAlready": "Este card já está no caderno de revisão.", "srsStep": "Etapa {b}/4 · próxima em {d} dias", "srsFront": "Lembre o significado", "proNoteSrs": "Caderno de revisão: até 10 revisões por dia — com Pro é ilimitado.", "proF9t": "Caderno de revisão (1 · 3 · 7 · 14 dias) — ilimitado", "proF9s": "10 revisões por dia para testar · ilimitado com Pro", "tqLaunch": "🌡️ Quiz do Vibe Lab", "tqKicker": "🌡️ LAB DE TOM · QUIZ DE TEMPERATURA", "tqTitle": "Qual é a temperatura?", "tqSub": "Leia a situação, escolha o Tagalog certo – os erros vão direto para o seu Caderno de Revisão.", "tqQTemp": "Qual é a temperatura desta frase?", "tqQPick": "Escolha a linha Tagalog que se adapta a esta temperatura", "tqSituation": "Situação", "tqCorrect": "Certo!", "tqWrong": "Quase — a resposta certa está destacada.", "tqWhy": "👃 Ponto de nuance", "tqCompare": "As 3 temperaturas", "tqSaveSet": "⭐ Salvar este conjunto", "tqSavedSet": "✓ Salvo na Revisão", "tqNext": "Próxima →", "tqSeeResult": "Ver resultado", "tqDoneTitle": "Vibe Lab concluído!", "tqDoneScore": "{s} de {n} certas", "tqDoneBest": "Melhor de hoje: {n} / 5", "tqPractice": "Praticar mais 5 (Pro)", "tqClose": "Concluir", "tqDaily": "Hoje: {n} / 5 respondidas · Pro ilimitado", "tqLimitTitle": "Você terminou as 5 perguntas de hoje", "tqLimitBody": "O Pro libera rodadas ilimitadas nas {vb} situações.", "tqWrongAdded": "Adicionado ao seu caderno de revisão.", "tqSayIn": "Como dizer em {level}?", "tqProgress": "{i} / {n}", "tqSaveToast": "Salvo no caderno de revisão.", "proNoteToneQuiz": "Tone Lab: 5 perguntas por dia — Pro adiciona prática ilimitada nos {vb} conjuntos.", "proF10t": "Quiz do Vibe Lab — prática ilimitada", "proF10s": "5 perguntas por dia · {vb} situações · ilimitado com Pro", "micAria": "Buscar com microfone", "micStopAria": "Parar microfone", "micHint": "🎙️ Fale no microfone", "micListening": "Ouvindo… fale agora", "micUnsupported": "Este navegador não suporta busca por voz.", "micDenied": "A permissão do microfone foi negada.", "micError": "Erro no microfone — tente de novo.", "micNoSpeech": "Não ouvi direito — tente de novo.", "micResultToast": "Busca por voz: “{q}”", "handsfreeBtn": "🎧 Escuta mãos livres", "handsfreeStop": "Parar mãos livres", "handsfreeNow": "Tocando · {i}/{n}", "handsfreeNextAria": "Próximo", "handsfreeCloseAria": "Fechar player", "handsfreeDone": "Fim da escuta! Muito bem.", "handsfreeEmpty": "Não há frases para ouvir nesta lista.", "handsfreeTrialToast": "As 3 frases de teste acabaram — no Pro é ilimitado.", "proNoteMic": "🎙️ A busca por voz com microfone é exclusiva do MalPop Pro — o reconhecimento em 10 idiomas preenche a busca na hora.", "proNoteHandsfree": "🎧 A escuta mãos livres é ilimitada no Pro — sem Pro, você ouve 3 frases de teste e o aviso do Pro abre.", "klookTitle": "🎟️ Bilhetes de viagem e passeios · Klook", "klookSub": "Trens do aeroporto, balsas, ingressos para atrações, passeios pela ilha e eSIM – reserve com antecedência no Klook.", "klookBtn": "🎟️ Reserve no Klook ↗", "klookNote": "Link de afiliado: podemos receber uma pequena comissão sem custo extra para você.", "vocLoading": "Carregando palavras…", "tabBusiness": "💼 Negócios ({bz})", "tabHumor": "😂 Humor ({hm})", "tabLiteral": "🔄 Literal→Natural ({lt})", "tabConnectors": "🔗 Colar palavras ({gw})", "bizTitle": "Tagalo de negócios — {bz} frases", "bizSub": "E-mail, reuniões, agenda, negociação e tratamento: 5 categorias × 28. 🔊 ouvir, ⭐ salvar, 🔁 revisar.", "bizTipTag": "Como usar", "proNoteBusiness": "As frases PRO ({bzP} de {bz}) abrem com o MalPop Pro. As {bzS} SAMPLE (4 por categoria) já aparecem.", "humTitle": "Humor e entrelinhas — {hm}", "humSub": "O que se diz e o que se quer dizer: não suave, atenuação, ironia, brincadeira, expressões e entrelinhas, com dica de leitura.", "humSaid": "Eles dizem", "humLiteral": "Sentido literal", "humReal": "Sentido real", "humNunchi": "Dica para entender", "proNoteHumor": "As entradas PRO ({hmP} de {hm}) abrem com o MalPop Pro. As {hmS} SAMPLE (5 por categoria) já aparecem.", "litTitle": "Literal → natural — {lt} pares", "litSub": "❌ Tradução literal, estilo livro → ✅ tagalo natural, com o motivo em uma linha.", "litWrong": "Literal (soa estranho)", "litRight": "Tagalo natural", "litWhy": "Por quê", "litCount": "{n} pares", "litCountOne": "1 par", "proNoteLiteral": "Os pares PRO ({ltP} de {lt}) abrem com o MalPop Pro. Os {ltS} SAMPLE (4 por categoria) já aparecem.", "connTitle": "Palavras de cola - pacote {gw}", "connSub": "naman · lang · pala · ba · kasi · talaga · po / opo… 200 frases para colar palavras com significado de uma linha para iniciantes e um exemplo.", "connGuideTitle": "🔗 O que são palavras-cola?", "connGuideBody": "São as palavras «cola» que unem as frases. Aprenda apenas um e sua fala soará muito mais natural.", "connEasy": "Em palavras simples", "connExample": "Exemplo", "gwCount": "{n}", "gwCountOne": "1", "proNoteConnectors": "Palavras cola PRO ({gwP} de {gw}) abertas com MalPop Pro. As palavras {gwS} AMOSTRA (3 por categoria) estão abertas agora.", "gsBusiness": "💼 Negócios", "gsHumor": "😂 Humor", "gsLiteral": "🔄 Tagalo natural", "gsConnectors": "🔗 Colar palavras", "srcBusiness": "Negócios", "srcHumor": "Humor", "srcLiteral": "Tagalo natural", "srcConnectors": "Cole palavras", "emg113": "Linha direta da polícia 113 – Itália e alguns países", "emg118": "Linha direta de ambulância 118 – Itália e alguns países", "emg143": "Cruz Vermelha Filipina · Ambulância e sangue (143)", "emg8888": "Centro de Reclamações do Cidadão — linha direta do governo (8888)", "gsearchTotal": "🔍 {n} itens pesquisáveis ​​— todas as guias de uma vez.", "ttsNoVoice": "Este dispositivo não tem voz em filipino — leia o guia de pronúncia em voz alta."},
  };


  /* ═══════════════ Storage & state ═══════════════ */
  var LS = {
    lang: 'malpop_tl_lang_v1', phon: 'malpop_tl_phon_v1', pro: 'malpop_tl_pro_v1',
    streak: 'malpop_tl_streak_v1', saved: 'malpop_tl_saved_v1', quiz: 'malpop_tl_quiz_v1',
    quest: 'malpop_tl_quest_v2', srs: 'malpop_tl_srs_v1', tq: 'malpop_tl_vibelab_v1',
    vocSaved: 'malpop_tl_vocab_saved_v1', vibeSaved: 'malpop_tl_vibe_saved_v1',
    voiceNote: 'malpop_tl_voice_note_v1'
  };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) {} },
    remove: function (k) { try { window.localStorage.removeItem(k); } catch (e) {} }
  };

  var LANGS = ['en', 'ko', 'ja', 'zh', 'es', 'vi', 'th', 'fr', 'de', 'pt'];
  var state = {
    lang: 'en', tab: 'pron', phon: true,
    prFilter: 'all', prSel: 'pr-th-01',
    patLevel: 'all', patQuery: '', patPage: 1,
    survCat: 'all', survQuery: '', survPage: 1,
    vocCat: 'all', vocQuery: '', vocPage: 1, vocSaved: {},
    vibeMode: 'slider', vibeCat: 'all', vibePage: 1, vibeSel: {}, vbSaved: {},
    rizzGroup: 'all', rizzPage: 1,
    dialRegion: 'all', dialOpen: null,
    bzCat: 'all', bzPage: 1, hmCat: 'all', hmPage: 1, ltCat: 'all', ltPage: 1, gwCat: 'all', gwPage: 1,
    saved: {},
    gsQuery: '',
    quiz: { view: 'levels', level: null, qs: [], idx: 0, score: 0, answered: false, chosen: -1 }
  };
  var PAGE = 12;
  var VOC_PAGE = 12;
  var VB_PAGE = 10;
  var RZ_PAGE = 12;
  var PAT_PAGE = 20;
  var BZ_PAGE = 12;
  var HM_PAGE = 12;
  var LT_PAGE = 12;
  var GW_PAGE = 12;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function extend(a, b) { for (var k in b) if (Object.prototype.hasOwnProperty.call(b, k)) a[k] = b[k]; return a; }

  /* ═══════════════ i18n ═══════════════ */
  function t(key) {
    var d = I18N[state.lang] || I18N.ko;
    var v = d[key] != null ? d[key] : (I18N.ko[key] != null ? I18N.ko[key] : key);
    return fmtCounts(v);
  }
  function fmt(key, vars) {
    var s = t(key);
    for (var k in vars) s = s.split('{' + k + '}').join(String(vars[k]).replace(/\B(?=(\d{3})+(?!\d))/g, ','));
    return s;
  }
  function pickL(obj, base) {
    if (!obj) return '';
    var v = obj[base + '_' + state.lang];
    if (v != null && v !== '') return v;
    v = obj[base + '_ko'];
    return v != null ? v : '';
  }
  function pick(localized) { return localized && localized[state.lang] != null ? localized[state.lang] : (localized ? localized.ko : ''); }

  /* ═══════════════ Data access ═══════════════ */
  function pronData() { return window.MALPOP_TL_PRON || { groups: [], items: [] }; }
  function pronGroup(id) { var r = null; pronData().groups.forEach(function (g) { if (g.id === id) r = g; }); return r; }
  function pronById(id) { var r = null; pronData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var survMerged = null;
  function survival() {
    var base = window.MALPOP_TL_SURVIVAL || { categories: [], items: [] };
    var ext = window.MALPOP_TL_SURVIVAL_2;
    var ext2 = window.MALPOP_TL_SURVIVAL_EXT2;
    var ext3 = window.MALPOP_TL_SURVIVAL_EXT3;
    var e1 = (ext && ext.items && ext.items.length) ? ext.items : [];
    var e2 = (ext2 && ext2.items && ext2.items.length) ? ext2.items : [];
    var e3 = (ext3 && ext3.items && ext3.items.length) ? ext3.items : [];
    if (!e3.length) {
      if (!e2.length) {
        if (!e1.length) return base;
        if (!survMerged || survMerged.packId !== 'survival-1000') survMerged = { version: 1, packId: 'survival-1000', total: base.items.length + e1.length, categories: base.categories, items: base.items.concat(e1) };
        return survMerged;
      }
      if (!survMerged || survMerged.packId !== 'survival-2000') survMerged = { version: 1, packId: 'survival-2000', total: base.items.length + e1.length + e2.length, categories: base.categories.concat(ext2.categories || []), items: base.items.concat(e1).concat(e2) };
      return survMerged;
    }
    if (!survMerged || survMerged.packId !== 'survival-3000') survMerged = { version: 1, packId: 'survival-3000', total: base.items.length + e1.length + e2.length + e3.length, categories: base.categories.concat(ext2.categories || []).concat(ext3.categories || []), items: base.items.concat(e1).concat(e2).concat(e3) };
    return survMerged;
  }
  function survTotal() { var b = window.MALPOP_TL_SURVIVAL || {}; var n = survival().items.length; return (b.total && b.total > n) ? b.total : n; }
  function survCat(id) { var r = null; survival().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }

  var regMerged = null;
  function regionalData() {
    var base = window.MALPOP_TL_REGIONAL || { regions: [], items: [] };
    var ext = window.MALPOP_TL_REGIONAL_2;
    if (!ext || !ext.items || !ext.items.length) return base;
    if (!regMerged) regMerged = { version: 1, packId: 'regional-400', total: base.items.length + ext.items.length, regions: base.regions.concat(ext.regions || []), items: base.items.concat(ext.items) };
    return regMerged;
  }
  function regionalRegion(id) { var r = null; regionalData().regions.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function regionLang(id) { return 'fil-PH'; }

  var tbMerged = null;
  function textbookData() {
    var base = window.MALPOP_TL_TEXTBOOK || { items: [] };
    var ext = window.MALPOP_TL_TEXTBOOK_2;
    if (!ext || !ext.items || !ext.items.length) return base;
    if (!tbMerged) tbMerged = { version: 1, packId: 'textbook-275', total: base.items.length + ext.items.length, items: base.items.concat(ext.items) };
    return tbMerged;
  }

  function vocabData() { return window.MALPOP_TL_VOCAB || { categories: [], items: [] }; }
  function vocCat(id) { var r = null; vocabData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function vocById(id) { var r = null; vocabData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  /* Vocab lazy chunks — data-vocab.js ships the first 500 words; +4,500 arrive via data-vocab-2.js … data-vocab-6.js, pack2, ext1k; +1,000 via data-vocab-ext2.js (10 themed categories × 100 → 6,000); +1,000 via data-vocab-ext3.js (10 everyday categories × 100 → 7,000) */
  var VOC_CHUNKS = ['data-vocab-2.js', 'data-vocab-3.js', 'data-vocab-4.js', 'data-vocab-5.js', 'data-vocab-6.js', 'data-vocab-pack2.js', 'data-vocab-ext1k.js', 'data-vocab-ext2.js?v=16000', 'data-vocab-ext3.js?v=16000'];
  var vocChunkState = 0, vocChunkCbs = [];
  function vocabReady() {
    var V = window.MALPOP_TL_VOCAB;
    if (!V || !V._chunks) return true;
    return !!(V._loaded && V._loadedCount >= V._chunks) && V.items.length >= ((V.counts && V.counts.total) || 0);
  }
  function loadVocabChunks(cb) {
    if (vocabReady()) { if (cb) cb(); return; }
    if (cb) vocChunkCbs.push(cb);
    if (vocChunkState === 1) return;
    vocChunkState = 1;
    var left = VOC_CHUNKS.length;
    function done() {
      if (--left > 0) return;
      vocChunkState = 2;
      gsCache = null; gsFp = '';
      var cbs = vocChunkCbs; vocChunkCbs = [];
      cbs.forEach(function (fn) { try { fn(); } catch (e) {} });
    }
    VOC_CHUNKS.forEach(function (src) {
      var sc = document.createElement('script');
      sc.src = src; sc.async = true; sc.onload = done; sc.onerror = done;
      document.body.appendChild(sc);
    });
  }

  var vibeMerged = null;
  function vibeData() {
    var base = window.MALPOP_TL_VIBE || { categories: [], items: [] };
    var ext = window.MALPOP_TL_VIBE_2;
    if (!ext || !ext.items || !ext.items.length) return base;
    if (!vibeMerged) vibeMerged = { version: 1, packId: 'vibe-100', total: base.items.length + ext.items.length, categories: base.categories.concat(ext.categories || []), items: base.items.concat(ext.items) };
    return vibeMerged;
  }
  function vibeCat(id) { var r = null; vibeData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function vbById(id) { var r = null; vibeData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  function rizzData() { return window.MALPOP_TL_RIZZ || { groups: [], items: [] }; }
  function rizzGroup(id) { var r = null; rizzData().groups.forEach(function (g) { if (g.id === id) r = g; }); return r; }
  function rzById(id) { var r = null; rizzData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  var patMerged = null;
  function patternsData() {
    var base = window.MALPOP_TL_PATTERNS || { levels: [], items: [] };
    var ext = window.MALPOP_TL_PATTERNS_EXT;
    var ext2 = window.MALPOP_TL_PATTERNS_EXT2;
    var hasExt = !!(ext && ext.items && ext.items.length);
    var hasExt2 = !!(ext2 && ext2.items && ext2.items.length);
    if (!hasExt && !hasExt2) return base;
    if (!patMerged) {
      var items = base.items.slice();
      var levels = base.levels.slice();
      if (hasExt) items = items.concat(ext.items);
      if (hasExt2) {
        items = items.concat(ext2.items);
        if (ext2.level && !levels.some(function (l) { return l.id === ext2.level.id; })) levels.push(ext2.level);
      }
      patMerged = { version: 1, packId: 'core-5000', levels: levels, counts: base.counts, items: items };
    }
    return patMerged;
  }
  function patLevel(id) { var r = null; patternsData().levels.forEach(function (x) { if (x.id === id) r = x; }); return r; }
  function patById(id) { var r = null; patternsData().items.forEach(function (x) { if (x.id === id) r = x; }); return r; }

  /* ═══════════════ v2.0 packs — 💼 Business 140 · 😂 Humor 300 · 🔄 Literal 200 · 🔗 Glue Words 100 (lazy loaded) ═══════════════ */
  function businessData() { return window.MALPOP_TL_BUSINESS || { categories: [], items: [] }; }
  function bizCat(id) { var r = null; businessData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function humorData() { return window.MALPOP_TL_HUMOR || { categories: [], items: [] }; }
  function humCat(id) { var r = null; humorData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function literalData() { return window.MALPOP_TL_LITERAL || { categories: [], items: [] }; }
  function litCat(id) { var r = null; literalData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  var connMerged = null;
  function connectorsData() {
    var base = window.MALPOP_TL_CONNECTORS || { categories: [], items: [] };
    var ext = window.MALPOP_TL_CONNECTORS_2;
    if (!ext || !ext.items || !ext.items.length) return base;
    if (!connMerged) {
      var its = base.items.concat(ext.items);
      var sc = tierCount(its);
      connMerged = { version: 1, packId: 'glue-words-200', total: its.length, counts: { total: its.length, sample: sc, pro: its.length - sc }, categories: base.categories, items: its };
    }
    return connMerged;
  }
  function connCat(id) { var r = null; connectorsData().categories.forEach(function (c) { if (c.id === id) r = c; }); return r; }
  function connEasyText(it) {
    if (!it) return '';
    var v = it['easy_' + state.lang];
    if (v != null && String(v).trim()) return v;
    if (state.lang === 'ko' && it.ko) return it.ko;
    return it.easy || '';
  }

  var LAZY = {
    patx: { src: 'data-patterns-ext.js', test: function () { return !!(window.MALPOP_TL_PATTERNS_EXT && window.MALPOP_TL_PATTERNS_EXT.items); } },
    surv: { src: 'data-survival-pack2.js', test: function () { return !!(window.MALPOP_TL_SURVIVAL_2 && window.MALPOP_TL_SURVIVAL_2.items); } },
    con: { src: 'data-connectors-100.js', test: function () { return !!(window.MALPOP_TL_CONNECTORS && window.MALPOP_TL_CONNECTORS.items); } },
    con2: { src: 'data-connectors-pack2.js', test: function () { return !!(window.MALPOP_TL_CONNECTORS_2 && window.MALPOP_TL_CONNECTORS_2.items); } },
    surv2: { src: 'data-survival-ext2.js?v=16000', test: function () { return !!(window.MALPOP_TL_SURVIVAL_EXT2 && window.MALPOP_TL_SURVIVAL_EXT2.items); } },
    patx2: { src: 'data-patterns-ext2.js?v=16000', test: function () { return !!(window.MALPOP_TL_PATTERNS_EXT2 && window.MALPOP_TL_PATTERNS_EXT2.items); } },
    surv3: { src: 'data-survival-ext3.js?v=16000', test: function () { return !!(window.MALPOP_TL_SURVIVAL_EXT3 && window.MALPOP_TL_SURVIVAL_EXT3.items); } }
  };
  var lazyState = {}, lazyCbs = {};
  function lazyReady(key) { return !!(LAZY[key] && LAZY[key].test()); }
  function ensureData(key, cb) {
    if (key === 'patx2' && !lazyReady('patx')) { ensureData('patx', function () { ensureData('patx2', cb); }); return; }
    if (key === 'surv3' && !lazyReady('surv2')) { ensureData('surv2', function () { ensureData('surv3', cb); }); return; }
    if (key === 'surv2' && !lazyReady('surv')) { ensureData('surv', function () { ensureData('surv2', cb); }); return; }
    if (!LAZY[key] || lazyReady(key)) { if (cb) cb(); return; }
    if (cb) { lazyCbs[key] = lazyCbs[key] || []; lazyCbs[key].push(cb); }
    if (lazyState[key] === 1) return;
    lazyState[key] = 1;
    var sc = document.createElement('script');
    sc.src = LAZY[key].src; sc.async = true;
    sc.onload = function () {
      lazyState[key] = 2;
      patMerged = null; vibeMerged = null; regMerged = null; survMerged = null; tbMerged = null; connMerged = null;
      gsCache = null; gsFp = '';
      afterDataLoaded(key);
      var cbs = lazyCbs[key] || []; lazyCbs[key] = [];
      cbs.forEach(function (fn) { try { fn(); } catch (e) {} });
    };
    sc.onerror = function () { lazyState[key] = 0; console.error('MalPop Tagalog: ' + LAZY[key].src + ' failed to load'); };
    document.body.appendChild(sc);
  }
  function afterDataLoaded(key) {
    applyStaticI18n();
    if (key === 'con') { ensureData('con2', function () { if (state.tab === 'connectors') renderConnectors(); if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender(); }); if (state.tab === 'connectors') renderConnectors(); }
    if (key === 'patx') { ensureData('patx2', function () { if (state.tab === 'patterns') renderPatterns(); if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender(); }); if (state.tab === 'patterns') renderPatterns(); }
    if (key === 'patx2' && state.tab === 'patterns') renderPatterns();
    if (key === 'surv') { ensureData('surv2', function () { if (state.tab === 'survival') renderSurv(); if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender(); }); if (state.tab === 'survival') renderSurv(); }
    if (key === 'surv2') { ensureData('surv3', function () { if (state.tab === 'survival') renderSurv(); if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender(); }); if (state.tab === 'survival') renderSurv(); }
    if (key === 'surv3' && state.tab === 'survival') renderSurv();
    if (key === 'con2' && state.tab === 'connectors') renderConnectors();
    if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
    if (hf.active) hfUpdateBar();
  }

  /* Live counts — every number shown in the UI is computed from the data files. */
  function tierCount(list) { var n = 0; list.forEach(function (x) { if (x.tier === 'sample') n++; }); return n; }
  function dataCounts() {
    var pr = pronData().items, sv = survival().items, pt = patternsData().items, rg = regionalData().items, tb = textbookData().items;
    var svTot = survTotal();
    var v = vocabData().items, vb = vibeData().items, rz = rizzData().items;
    var Pm = (window.MALPOP_TL_PATTERNS && window.MALPOP_TL_PATTERNS.counts) || {};
    var lv = { beginner: 0, travel: 0, polite: 0, daily: 0 };
    pt.forEach(function (x) { if (lv[x.level] != null) lv[x.level]++; });
    var pLv = Pm.levels || lv;
    var pat = Pm.total || pt.length;
    var patS = Pm.sample != null ? Pm.sample : tierCount(pt);
    var patP = Pm.pro != null ? Pm.pro : pat - patS;
    var bz = (window.MALPOP_TL_BUSINESS && window.MALPOP_TL_BUSINESS.counts) || { total: 0, sample: 0, pro: 0 };
    var hm = (window.MALPOP_TL_HUMOR && window.MALPOP_TL_HUMOR.counts) || { total: 0, sample: 0, pro: 0 };
    var lt = (window.MALPOP_TL_LITERAL && window.MALPOP_TL_LITERAL.counts) || { total: 0, sample: 0, pro: 0 };
    var gw = (window.MALPOP_TL_CONNECTORS && window.MALPOP_TL_CONNECTORS.counts) || { total: 100, sample: 15, pro: 85 };
    return {
      pron: pr.length,
      pat: pat, patS: patS, patP: patP,
      patB: pLv.beginner || 0, patT: pLv.travel || 0, patE: pLv.polite || 0, patD: pLv.daily || 0,
      surv: svTot, survS: tierCount(sv), survP: svTot - tierCount(sv),
      rg: rg.length, rgS: tierCount(rg), rgP: rg.length - tierCount(rg),
      tb: tb.length, tbS: tierCount(tb), tbP: tb.length - tierCount(tb),
      voc: (vocabData().counts && vocabData().counts.total) || v.length,
      vocS: (vocabData().counts && vocabData().counts.sample) || tierCount(v),
      vocP: (vocabData().counts && vocabData().counts.pro) || (v.length - tierCount(v)),
      vb: vb.length, vbS: tierCount(vb), vbP: vb.length - tierCount(vb),
      rz: rz.length, rzS: tierCount(rz), rzP: rz.length - tierCount(rz),
      bz: bz.total, bzS: bz.sample, bzP: bz.pro,
      hm: hm.total, hmS: hm.sample, hmP: hm.pro,
      lt: lt.total, ltS: lt.sample, ltP: lt.pro,
      gw: gw.total, gwS: gw.sample, gwP: gw.pro
    };
  }
  function fmtCounts(str) {
    var c = dataCounts();
    return String(str).replace(/\{(pron|patB|patT|patE|patD|patS|patP|pat|survS|survP|surv|rgS|rgP|rg|tbS|tbP|tb|voc|vocS|vocP|vb|vbS|vbP|rz|rzS|rzP|bz|bzS|bzP|hm|hmS|hmP|lt|ltS|ltP|gw|gwS|gwP)\}/g, function (m, k) {
      return c[k] != null ? String(c[k]).replace(/\B(?=(\d{3})+(?!\d))/g, ',') : m;
    });
  }

  /* ═══════════════ 🔊 Free-sample native MP3 map (audio/sample/*.mp3 · 367 clips · Sulafat 24 kHz mono 48 kbps −16 LUFS)
     Every SAMPLE-tier "first exposure" card — Survival 29 situations (base 9 × 6 · ext2 10 × 5 · ext3 10 × 3–5: sv-airport-03 … sv-beach-03 · +100 clips 2026-12-30),
     Vocab 23 categories × (word + example), Patterns 30 SAMPLE patterns × 2 examples (pt-b/t/p-01 … 10) + first 26 PRO beginner patterns (pt-b-11 … 36 × 2 · +52 clips),
     Vibe first 4 sets × 3 temperatures, Rizz all 6, Regional 4 regions × 2 × (Tagalog + regional),
     Textbook first 4 × (textbook + real), Glue Words all 15 × (word + example: gw-001 … gw-083 + gw-001-ex … gw-083-ex) — maps its exact Tagalog text → audio/sample/<id>.mp3.
     Mapped text ALWAYS plays <audio> first (1.0x / 0.8x / 0.75x through playbackRate, 🔁 3x loop); unmapped text falls back to the smart fil-PH speechSynthesis voice.
     +9,720 PRO clips (2026-12-31 · 1호기 500 + 2호기 1,000 + 3호기 1,000 + 4호기 1,000 + 5호기 70 Rizz + 6호기 150 Vibe + 7호기 1,000 B2 5차 + 8호기 1,000 B2 6차 + 9호기 1,000 B2 7차 + 10호기 1,000 B2 8차 + 11호기 1,000 B2 9차 + 12호기 1,000 B2 10차) live on Backblaze B2 → see B2_AUDIO_MAP below (local audio/sample first → B2 stream → TTS). ═══════════════ */
  var SAMPLE_AUDIO_DIR = 'audio/sample/';
  var SAMPLE_AUDIO_MAP = {
    "Nasaan po ang check-in counter?": "sv-airport-01",
    "May flight po ako papuntang Cebu ng alas-diyes.": "sv-airport-02",
    "Magandang araw po, ito po ang pasaporte ko.": "sv-immigration-01",
    "Bisita po ako rito.": "sv-immigration-02",
    "May reservation po ako. Eto po ang pangalan ko.": "sv-hotel-01",
    "Pwede po bang mag-check in na?": "sv-hotel-02",
    "May table po ba para sa dalawa?": "sv-restaurant-01",
    "Pwede po bang makita ang menu?": "sv-restaurant-02",
    "Isang taxi po papuntang paliparan, salamat.": "sv-taxi-01",
    "Pakihatid po ako sa address na ito.": "sv-taxi-02",
    "Isang kape po, please.": "sv-cafe-01",
    "Isang malamig na kape po.": "sv-cafe-02",
    "Magkano po ito?": "sv-shopping-01",
    "Magkano po ang isang kilo ng mangga?": "sv-shopping-02",
    "Masakit po ang tiyan ko.": "sv-hospital-01",
    "Masakit po ang ulo ko.": "sv-hospital-02",
    "Tulong po! May emergency!": "sv-emergency-01",
    "Tumawag po kayo ng 911!": "sv-emergency-02",
    "May bar po ba malapit dito?": "sv-nightlife-01",
    "Hanggang anong oras po kayo bukas?": "sv-nightlife-02",
    "Saan po ang pinakamalapit na post office?": "sv-post-01",
    "Bukas po ba ang post office ngayong Sabado?": "sv-post-02",
    "Upa po ba ito?": "sv-rent-01",
    "Available po ba ang bahay na ito?": "sv-rent-02",
    "Saan po ang pinakamalapit na salon?": "sv-salon-01",
    "Bukas po ba ang salon ngayon?": "sv-salon-02",
    "Saan po ang pantalan ng barko?": "sv-boat-01",
    "Anong oras po ang alis ng barko?": "sv-boat-02",
    "Saan po ang pinakamalapit na simbahan?": "sv-church-01",
    "Anong oras po ang misa?": "sv-church-02",
    "Gusto ko pong mag-order ng pagkain.": "sv-delivery-01",
    "Puwede po bang mag-order sa app?": "sv-delivery-02",
    "May aksidente po dito!": "sv-accident-01",
    "Tulong po!": "sv-accident-02",
    "Saan po ang barangay hall?": "sv-paperwork-01",
    "Saan po ang munisipyo?": "sv-paperwork-02",
    "Maligayang bati po sa inyong kasal!": "sv-wedding-01",
    "Binabati ko po kayo!": "sv-wedding-02",
    "kumusta": "voc-greet-01",
    "Kumusta ka, kaibigan?": "voc-greet-01-ex",
    "oras": "voc-time-01",
    "Anong oras na ba ngayon?": "voc-time-01-ex",
    "kanin": "voc-food-01",
    "Kumain ako ng tatlong tasang kanin.": "voc-food-01-ex",
    "paliparan": "voc-travel-01",
    "Maaga kami pumunta sa paliparan para sa flight.": "voc-travel-01-ex",
    "trabaho": "voc-work-01",
    "Maaga akong pumapasok sa trabaho.": "voc-work-01-ex",
    "telepono": "voc-tech-01",
    "Nawala ko ang telepono ko sa jeep.": "voc-tech-01-ex",
    "masaya": "voc-feel-01",
    "Masaya ang mga bata sa parke.": "voc-feel-01-ex",
    "bahay": "voc-home-01",
    "Malaki ang bahay ng lola ko sa probinsiya.": "voc-home-01-ex",
    "katawan": "voc-body-01",
    "Malusog ang kaniyang katawan dahil sa ehersisyo.": "voc-body-01-ex",
    "kumain": "voc-verb-01",
    "Kumain na kami bago umalis.": "voc-verb-01-ex",
    "kasama": "voc-noun-001",
    "Madalas siyang nanonood ng sine kasama niya.": "voc-noun-001-ex",
    "maganda": "voc-adj-001",
    "Laging maganda ang sinasabi tungkol kay Tom.": "voc-adj-001-ex",
    "lamang": "voc-adv-001",
    "Pasensiya na lamang sa tanong kong personal.": "voc-adv-001-ex",
    "sinat": "voc-health-001",
    "May sinat ang bata kaya pahinga muna siya.": "voc-health-001-ex",
    "aresto": "voc-law-001",
    "Inaresto ng pulis ang lalaki kahapon.": "voc-law-001-ex",
    "palayan": "voc-farm-001",
    "Luntian ang palayan pagkatapos ng ulan.": "voc-farm-001-ex",
    "liyabe": "voc-tools-001",
    "Nawala ang liyabe ng pinto ng aming bahay.": "voc-tools-001-ex",
    "tataw": "voc-kids-001",
    "Gusto ng bata ang bagong tataw sa tindahan.": "voc-kids-001-ex",
    "letra": "voc-media-001",
    "Malinaw ang letra sa karatula ng tindahan.": "voc-media-001-ex",
    "ikakasal": "voc-wedding-001",
    "Masaya ang ikakasal na mag-asawa ngayon.": "voc-wedding-001-ex",
    "mundo": "voc-nature-001",
    "Iba-iba ang kultura sa buong mundo.": "voc-nature-001-ex",
    "sobra": "voc-money-001",
    "May sobra pa sa pera natin ngayong buwan.": "voc-money-001-ex",
    "sagwan": "voc-sports-001",
    "Gamit ang sagwan sa paggaod ng bangka.": "voc-sports-001-ex",
    "Ako si Maria.": "pt-b-01-ex1",
    "Ako si Ben, taga-Cebu.": "pt-b-01-ex2",
    "Ikaw ba si Ana?": "pt-b-02-ex1",
    "Ikaw ba si Guro Cruz?": "pt-b-02-ex2",
    "Isang kape, please.": "pt-t-01-ex1",
    "Isang malamig na tubig, please.": "pt-t-01-ex2",
    "Dalawa po ng pandesal.": "pt-t-02-ex1",
    "Dalawa po ng tiket papuntang Tagaytay.": "pt-t-02-ex2",
    "Magandang umaga po, Ginoong Reyes.": "pt-p-01-ex1",
    "Magandang umaga po, Ginang Cruz.": "pt-p-01-ex2",
    "Maraming salamat po sa inyong pagtitiwala.": "pt-p-02-ex1",
    "Maraming salamat po sa inyong tulong.": "pt-p-02-ex2",
    "Uy! Ang tagal nating hindi nagkita!": "vb-greeting-01-lv0",
    "Kumusta po kayo? Ang tagal po nating hindi nagkita.": "vb-greeting-01-lv1",
    "Magandang araw po. Napakasaya kong makita kayong muli.": "vb-greeting-01-lv2",
    "Isa po ng kape, salamat.": "vb-cafe-01-lv1",
    "Maaari po ba akong humingi ng isang tasa ng kape?": "vb-cafe-01-lv2",
    "Pahiram naman ng charger.": "vb-request-01-lv0",
    "Pwede po ba akong makahiram ng charger?": "vb-request-01-lv1",
    "Maaari po ba akong makahiram ng inyong charger?": "vb-request-01-lv2",
    "Sorry, nahuli ako!": "vb-apology-01-lv0",
    "Paumanhin po, nahuli po ako.": "vb-apology-01-lv1",
    "Patawad po sa aking pagkaantala.": "vb-apology-01-lv2",
    "Ang ganda ng ngiti mo, nakakasaya ng araw ko.": "rz-cute-01",
    "Ikaw ang pinakamagandang bahagi ng araw ko.": "rz-cute-02",
    "Gusto mo bang mag-kape isang araw?": "rz-smooth-01",
    "May plano ka na ba ngayong weekend?": "rz-smooth-02",
    "Napakasaya kong makasama ka ngayong gabi.": "rz-classy-01",
    "Ang talino mo, nakaka-inspire.": "rz-classy-02",
    "Ayos lang, sige.": "rg-taglish-01-us",
    "Okay na, fine.": "rg-taglish-01-other",
    "Paumanhin, hindi ko sinasadya.": "rg-taglish-02-us",
    "Sorry, hindi ko sinasadya.": "rg-taglish-02-other",
    "Magandang umaga sa inyo.": "rg-bisaya-01-us",
    "Maayong buntag.": "rg-bisaya-01-other",
    "Magandang gabi sa lahat.": "rg-bisaya-02-us",
    "Maayong gabii.": "rg-bisaya-02-other",
    "Magandang umaga.": "rg-ilocano-01-us",
    "Naimbag a bigat.": "rg-ilocano-01-other",
    "Magandang hapon.": "rg-ilocano-02-us",
    "Naimbag a malem.": "rg-ilocano-02-other",
    "Magandang umaga po.": "rg-ilonggo-01-us",
    "Maayong aga.": "rg-ilonggo-01-other",
    "Magandang hapon po.": "rg-ilonggo-02-us",
    "Maayong hapon.": "rg-ilonggo-02-other",
    "Magandang araw po, kumusta po kayo?": "tb-01-tb",
    "Kumusta? Musta?": "tb-01-real",
    "Ako ay si Maria.": "tb-02-tb",
    "Ako si Maria, hi!": "tb-02-real",
    "Paalam, hanggang sa muli.": "tb-03-tb",
    "Sige, bye!": "tb-03-real",
    "Maraming salamat po.": "tb-04-tb",
    "Salamat, ha!": "tb-04-real",
    "at": "gw-001",
    "pero": "gw-002",
    "ngunit": "gw-003",
    "naman": "gw-021",
    "lang": "gw-022",
    "din": "gw-023",
    "ano": "gw-041",
    "ewan": "gw-042",
    "diba": "gw-043",
    "Saan ka pupunta? / Saan po kayo pupunta?": "gw-061",
    "Kumusta ka? / Kumusta po kayo?": "gw-062",
    "Ano ang pangalan mo? / Ano po ang pangalan ninyo?": "gw-063",
    "una sa lahat": "gw-081",
    "bago ang lahat": "gw-082",
    "pangalawa": "gw-083",
    "Bumili ako ng kanin at ulam.": "gw-001-ex",
    "Masarap ang adobo, pero maalat.": "gw-002-ex",
    "Mahal ang gamot, ngunit kailangan ito.": "gw-003-ex",
    "Masaya naman ako ngayon.": "gw-021-ex",
    "Isang kanta lang ang kinanta niya.": "gw-022-ex",
    "Pupunta din ako sa fiesta.": "gw-023-ex",
    "Ano, pupunta ka ba o hindi?": "gw-041-ex",
    "Ewan ko, hindi ko talaga alam.": "gw-042-ex",
    "Masarap ito, diba?": "gw-043-ex",
    "Saan ka pupunta? · Saan po kayo pupunta?": "gw-061-ex",
    "Kumusta ka? · Kumusta po kayo?": "gw-062-ex",
    "Ano ang pangalan mo? · Ano po ang pangalan ninyo?": "gw-063-ex",
    "Una sa lahat, salamat sa pagdalo.": "gw-081-ex",
    "Bago ang lahat, kumain muna tayo.": "gw-082-ex",
    "Pangalawa, tingnan natin ang presyo.": "gw-083-ex"
 ,
    "Eto po ang pasaporte at tiket ko.": "sv-airport-03",
    "Gusto ko po sana ng window seat.": "sv-airport-04",
    "Pwede po ba akong maupo sa aisle?": "sv-airport-05",
    "Ilang bagahe po ang pwede kong i-check in?": "sv-airport-06",
    "Magbabakasyon po ako ng dalawang linggo.": "sv-immigration-03",
    "Nasa hotel po ako sa Makati.": "sv-immigration-04",
    "Eto po ang address ng hotel ko.": "sv-immigration-05",
    "Bumibisita po ako sa pamilya ko.": "sv-immigration-06",
    "Anong oras po ang check-out?": "sv-hotel-03",
    "Kasama po ba ang almusal?": "sv-hotel-04",
    "Pwede po ba akong magpa-late check-out?": "sv-hotel-05",
    "May wifi po ba? Ano po ang password?": "sv-hotel-06",
    "Ano po ang specialty ninyo?": "sv-restaurant-03",
    "Ano po ang masarap dito?": "sv-restaurant-04",
    "Isang order po ng adobo.": "sv-restaurant-05",
    "Dalawa po ng sinigang.": "sv-restaurant-06",
    "Magkano po ang hanggang sa paliparan?": "sv-taxi-03",
    "Paki-on po ang metro.": "sv-taxi-04",
    "Pwede po bang pabilisan nang kaunti? Nagmamadali po ako.": "sv-taxi-05",
    "Dito po, salamat.": "sv-taxi-06",
    "Pwede po ba bang walang asukal?": "sv-cafe-03",
    "Pwede po bang kaunti lang ang gatas?": "sv-cafe-04",
    "May oat milk po ba kayo?": "sv-cafe-05",
    "Isang tsaa po, salamat.": "sv-cafe-06",
    "Mahal po, pwede po bang tawaran?": "sv-shopping-03",
    "Pwede po bang bawasan?": "sv-shopping-04",
    "May mas mura po ba?": "sv-shopping-05",
    "May iba po bang kulay?": "sv-shopping-06",
    "May lagnat po ako.": "sv-hospital-03",
    "Dalawang araw na po ito.": "sv-hospital-04",
    "May ubo at sipon po ako.": "sv-hospital-05",
    "Mahirap po akong huminga.": "sv-hospital-06",
    "May nawawalang bata.": "sv-emergency-03",
    "Sinunggaban po ako.": "sv-emergency-04",
    "Nawala po ang aking bag.": "sv-emergency-05",
    "Nawala ko po ang pasaporte ko.": "sv-emergency-06",
    "Puwede po ba kaming umupo dito?": "sv-nightlife-03",
    "Puwede po ba sa labas ang mesa?": "sv-nightlife-04",
    "Isa po pong table para sa dalawa.": "sv-nightlife-05",
    "Anong oras po ito nagsasara?": "sv-post-03",
    "Puwede po bang magpadala ng liham dito?": "sv-post-04",
    "Magkano po ang selyo para sa liham?": "sv-post-05",
    "Magkano po ang upa bawat buwan?": "sv-rent-03",
    "Kasama po ba ang kuryente sa upa?": "sv-rent-04",
    "Kasama po ba ang tubig sa upa?": "sv-rent-05",
    "Kailangan po ba ng appointment?": "sv-salon-03",
    "Puwede po ba akong magpa-appointment bukas?": "sv-salon-04",
    "May bakante po ba ngayon?": "sv-salon-05",
    "Anong oras po darating ang barko?": "sv-boat-03",
    "Magkano po ang pasahe papuntang Batangas?": "sv-boat-04",
    "Isang ticket po papuntang Puerto Galera.": "sv-boat-05",
    "May misa po ba ngayong umaga?": "sv-church-03",
    "Anong oras po nagsisimula ang unang misa?": "sv-church-04",
    "May misa po ba sa Tagalog?": "sv-church-05",
    "Anong app po ang gamit ninyo?": "sv-delivery-03",
    "May delivery po ba kayo?": "sv-delivery-04",
    "Magkano po ang delivery fee?": "sv-delivery-05",
    "May nasaktan po dito!": "sv-accident-03",
    "Tumawag po kayo ng ambulansya!": "sv-accident-04",
    "Puwede po bang tumawag ng pulis?": "sv-accident-05",
    "Anong oras po bukas ang opisina?": "sv-paperwork-03",
    "Hanggang anong oras po kayo?": "sv-paperwork-04",
    "Puwede po bang kumuha ng barangay clearance?": "sv-paperwork-05",
    "Masaya po kami para sa inyo.": "sv-wedding-03",
    "Ang ganda po ng kasal!": "sv-wedding-04",
    "Ang ganda po ng gown!": "sv-wedding-05",
    "Saan po ang pinakamalapit na bangko?": "sv-bank-01",
    "May ATM po ba malapit dito?": "sv-bank-02",
    "Anong oras po kayo bumubukas?": "sv-bank-03",
    "Hanggang anong oras po bukas ang tanggapan?": "sv-bank-04",
    "Bukas po ba kayo ngayong Sabado?": "sv-bank-05",
    "Saan po ang silid-aralan ng anak ko?": "sv-school-parents-01",
    "Alin po ang gusali ng elementarya?": "sv-school-parents-02",
    "Anong oras po nagsisimula ang klase?": "sv-school-parents-03",
    "Anong oras po ang uwian?": "sv-school-parents-04",
    "Puwede po ba akong makausap ang guro?": "sv-school-parents-05",
    "Magkano po ang monthly membership?": "sv-gym-01",
    "Magkano po ang walk-in rate?": "sv-gym-02",
    "May student discount po ba?": "sv-gym-03",
    "Saan po ang pinakamalapit na gasolinahan?": "sv-car-01",
    "Full tank po, unleaded.": "sv-car-02",
    "Diesel po ang kailangan ko.": "sv-car-03",
    "Saan po ang pinakamalapit na istasyon ng pulis?": "sv-police-01",
    "Tulong po! Ninakawan ako.": "sv-police-02",
    "Tinutukan po ako ng baril.": "sv-police-03",
    "Nasa saan po ang opisina ng HR?": "sv-office-01",
    "Nasa ikalawang palapag po ba?": "sv-office-02",
    "Anong oras po nagsisimula ang trabaho?": "sv-office-03",
    "Saan po ang pinakamalapit na vet clinic?": "sv-vet-01",
    "May doktor po ba para sa aso?": "sv-vet-02",
    "May vet po ba ngayon?": "sv-vet-03",
    "Paano po mag-order online?": "sv-online-01",
    "Anong app po ba ang pinakamadaling gamitin?": "sv-online-02",
    "Puwede po ba bang mag-order sa website?": "sv-online-03",
    "Saan po ang camping site?": "sv-camping-01",
    "Magkano po ang overnight fee?": "sv-camping-02",
    "Puwede po ba bang mag-tent dito?": "sv-camping-03",
    "Saan po ang pinakamalapit na beach?": "sv-beach-01",
    "Magkano po ang entrance fee?": "sv-beach-02",
    "Magkano po ang cottage?": "sv-beach-03",
    "Ito ay bahay namin.": "pt-b-03-ex1",
    "Ito ay libro ni ate.": "pt-b-03-ex2",
    "Iyan ay bag ko.": "pt-b-04-ex1",
    "Iyan ay larawan ng pamilya ko.": "pt-b-04-ex2",
    "Iyon ay simbahan ng bayan.": "pt-b-05-ex1",
    "Iyon ay bahay ni lola.": "pt-b-05-ex2",
    "Ang bahay ay malaki.": "pt-b-06-ex1",
    "Ang pagkain ay masarap.": "pt-b-06-ex2",
    "Si Pedro ay mabait.": "pt-b-07-ex1",
    "Si Lola ay matapang.": "pt-b-07-ex2",
    "Ako ay pagod na ngayon.": "pt-b-08-ex1",
    "Ako ay masayang makauwi.": "pt-b-08-ex2",
    "Ikaw ay mabait na tao.": "pt-b-09-ex1",
    "Ikaw ay matalino sa klase.": "pt-b-09-ex2",
    "Siya ay matalino.": "pt-b-10-ex1",
    "Siya ay bagong empleyado rito.": "pt-b-10-ex2",
    "May sinigang ba kayo ngayon?": "pt-t-03-ex1",
    "May halo-halo ba kayo?": "pt-t-03-ex2",
    "Ano ang pinakamasarap na ulam dito?": "pt-t-04-ex1",
    "Ano ang pinakamasarap na kakanin dito?": "pt-t-04-ex2",
    "Pahingi ng tubig, salamat.": "pt-t-05-ex1",
    "Pahingi ng extra na kanin.": "pt-t-05-ex2",
    "Pakiabot naman ng asin.": "pt-t-06-ex1",
    "Pakiabot naman ng kutsara ko.": "pt-t-06-ex2",
    "Hindi ko po makita ang aking pitaka.": "pt-t-07-ex1",
    "Hindi ko po makita ang resibo.": "pt-t-07-ex2",
    "Saan ko po mabibili ang pasalubong?": "pt-t-08-ex1",
    "Saan ko po mabibili ang bigas?": "pt-t-08-ex2",
    "Bukas po ba ang palengke ngayon?": "pt-t-09-ex1",
    "Bukas po ba ang museo ngayon?": "pt-t-09-ex2",
    "Anong oras po nagsasara ang bangko?": "pt-t-10-ex1",
    "Anong oras po nagsasara ang tindahan?": "pt-t-10-ex2",
    "Paumanhin po sa pagkaantala.": "pt-p-03-ex1",
    "Paumanhin po sa abala.": "pt-p-03-ex2",
    "Pwede po ba akong magtanong?": "pt-p-04-ex1",
    "Pwede po ba akong makipagkita bukas?": "pt-p-04-ex2",
    "Maaari po ba akong makahiram ng dokumento?": "pt-p-05-ex1",
    "Maaari po ba akong sumulat ng liham sa inyo?": "pt-p-05-ex2",
    "Pwede po ba ninyong ulitin ang presyo?": "pt-p-06-ex1",
    "Pwede po ba ninyong ipaliwanag ang kontrata?": "pt-p-06-ex2",
    "Maaari po ba ninyong kumpirmahin ang oras?": "pt-p-07-ex1",
    "Maaari po ba ninyong ipadala ang resibo?": "pt-p-07-ex2",
    "Pakiusap, hintayin po ninyo ako saglit.": "pt-p-08-ex1",
    "Pakiusap, huwag po ninyong isara ang pinto.": "pt-p-08-ex2",
    "Kung maaari po, bukas na lang po tayo magkita.": "pt-p-09-ex1",
    "Kung maaari po, i-email po ninyo ako.": "pt-p-09-ex2",
    "Sana po ay maging maayos ang inyong araw.": "pt-p-10-ex1",
    "Sana po ay matulungan ninyo kami.": "pt-p-10-ex2",
    "Kami ay nag-aaral ng Tagalog.": "pt-b-11-ex1",
    "Kami ay uuwi sa probinsiya.": "pt-b-11-ex2",
    "Tayo ay kakain ngayon.": "pt-b-12-ex1",
    "Tayo ay magkikita bukas.": "pt-b-12-ex2",
    "Sila ay naglalaro sa labas.": "pt-b-13-ex1",
    "Sila ay uuwi ngayong gabi.": "pt-b-13-ex2",
    "Magandang umaga po sa inyo.": "pt-b-14-ex1",
    "Magandang gabi po, tita.": "pt-b-14-ex2",
    "Paalam, Maria.": "pt-b-15-ex1",
    "Paalam, Guro Santos.": "pt-b-15-ex2",
    "Nasaan ang banyo?": "pt-b-16-ex1",
    "Nasaan ang susi ko?": "pt-b-16-ex2",
    "Saan ang palengke?": "pt-b-17-ex1",
    "Saan ang sakayan ng jeep?": "pt-b-17-ex2",
    "Ano ang pangalan mo?": "pt-b-18-ex1",
    "Ano ang ulam natin?": "pt-b-18-ex2",
    "Sino ang guro ninyo?": "pt-b-19-ex1",
    "Sino ang tumawag kanina?": "pt-b-19-ex2",
    "Kailan ang pulong?": "pt-b-20-ex1",
    "Kailan ang fiesta ng bayan?": "pt-b-20-ex2",
    "Bakit ka umiiyak?": "pt-b-21-ex1",
    "Bakit sarado ang tindahan?": "pt-b-21-ex2",
    "Paano ako pupunta sa palengke?": "pt-b-22-ex1",
    "Paano magluto ng adobo?": "pt-b-22-ex2",
    "Ilan ang anak ninyo?": "pt-b-23-ex1",
    "Ilan ang kailangan nating upuan?": "pt-b-23-ex2",
    "Magkano ang isang tasang kape?": "pt-b-24-ex1",
    "Magkano ang pamasahe papuntang Quiapo?": "pt-b-24-ex2",
    "Anong oras ang simula ng pasukan?": "pt-b-25-ex1",
    "Anong oras ka uuwi?": "pt-b-25-ex2",
    "Alin ang mas mura?": "pt-b-26-ex1",
    "Alin ang masarap sa menu?": "pt-b-26-ex2",
    "Kanino ang payong ito?": "pt-b-27-ex1",
    "Kanino ang bag na ito?": "pt-b-27-ex2",
    "Sino ang may ballpen?": "pt-b-28-ex1",
    "Sino ang may extra na ticket?": "pt-b-28-ex2",
    "May pagkain ba sa mesa?": "pt-b-29-ex1",
    "May bakanteng silya ba?": "pt-b-29-ex2",
    "Mayroon ka bang ballpen?": "pt-b-30-ex1",
    "Mayroon ka bang pera?": "pt-b-30-ex2",
    "May pagkain sa mesa.": "pt-b-31-ex1",
    "May tanong ako.": "pt-b-31-ex2",
    "Mayroon akong bagong bisikleta.": "pt-b-32-ex1",
    "Mayroon akong dalawang kapatid.": "pt-b-32-ex2",
    "Wala akong pera ngayon.": "pt-b-33-ex1",
    "Wala akong payong kanina.": "pt-b-33-ex2",
    "Mayroon siyang magandang bahay.": "pt-b-34-ex1",
    "Mayroon siyang bagong trabaho.": "pt-b-34-ex2",
    "Wala siyang cellphone ngayon.": "pt-b-35-ex1",
    "Wala siyang oras mamaya.": "pt-b-35-ex2",
    "Nasa kusina ang pagkain.": "pt-b-36-ex1",
    "Nasa opisina ang boss namin.": "pt-b-36-ex2"
  };
  /* ═══════════════ ☁️ Backblaze B2 PRO MP3 index (audio/b2/<id>.mp3 · 9,720 clips · 2026-12-31 · fil-PH-BlessicaNeural · edge-tts)
     1호기 500: Survival 188 (PRO of the 9 base situations 07–30 · sv-airport-07 … sv-emergency-20 + sv-airport-031 · 032)
       + Patterns 312 (pt-b-37 … 100 · pt-t-11 … 100 · pt-p-11 … 16 · both examples each).
     2호기 1,000: Survival 508 (data-survival-pack2 PRO continuation sv-airport-033 … sv-cafe-110 — airport · immigration · hotel ·
       restaurant · taxi · cafe) + Patterns 492 (246 patterns × both examples: pt-p-17 … 100 excl. pt-p-88 · pt-b-101 … pt-b-263).
     3호기 1,000: Survival 438 (data-survival-pack2 remainder sv-shopping-031 … sv-emergency-100 = 249 — shopping · hospital · emergency ·
       completes pack2 — + data-survival-ext2 PRO sv-nightlife-06 … sv-post-100 = 189 — nightlife · post) + Patterns 562
       (281 patterns × both examples: pt-b-264 … pt-b-544 — beginner).
     4호기 1,000: Survival 760 (data-survival-ext2 remainder sv-rent-06 … sv-wedding-100 = 759 — rent · salon · boats · church · delivery ·
       accidents · paperwork · weddings · completes ext2 PRO — + data-survival-ext3 sv-bank-06 = 1 — bank begins) + Patterns 240
       (120 patterns × both examples: pt-b-545 … pt-b-664 — beginner).
     Streamed from the public Backblaze B2 bucket `malpop-audio`:
     https://f004.backblazeb2.com/file/malpop-audio/tagalog/audio/b2/<id>.mp3 (CORS + Range enabled · audio/mpeg).
     5호기 70: Rizz +70 (rz-cute-11 … rz-classy-33 — 100-line Rizz expansion · 34 cute · 33 smooth · 33 classy · all PRO).
     6호기 150: 🌡️ Vibe +150 (data-vibe-2.js vb-family-01 … vb-online-05 — 10 new categories × 5 sets · casual/polite/formal · 10 SAMPLE / 40 PRO sets · all lines).
     7호기 1,000 (B2 5차): Survival 948 (data-survival-ext3 PRO continuation sv-bank-07 … sv-beach-99 — bank 94 · school-parents 95 ·
       gym 95 · car 95 · police 95 · office 95 · vet 95 · online 95 · camping 95 · beach 94 · sv-beach-100 held for the next wave) + Patterns 52
       (26 patterns × both examples: pt-b-665 … pt-b-690 — beginner).
     8호기 1,000 (B2 6차): Survival 1 (sv-beach-100 — completes data-survival-ext3 PRO · all 2,846 Survival PRO cards mapped) + Patterns 999
       (pt-b-691 … pt-b-1189 × both examples = 998 + pt-b-1190-ex1 — beginner · pt-b-1190-ex2 is the next cursor).
     9호기 1,000 (B2 7차): Patterns 1,000 — pt-b-1190-ex2 + pt-b-1191 … pt-b-1400 × both examples (210 patterns = 420) +
       pt-t-101 … pt-t-389 × both examples (289 patterns = 578) + pt-t-390-ex1 — beginner 421 · travel 579 · pt-t-390-ex2 is the next cursor.
     10호기 1,000 (B2 8차): Patterns 1,000 — pt-t-390-ex2 + pt-t-391 … pt-t-889 × both examples (499 patterns = 998) +
       pt-t-890-ex1 — travel 1,000 · pt-t-890-ex2 is the next cursor.
     11호기 1,000 (B2 9차): Patterns 1,000 — pt-t-890-ex2 + pt-t-891 … pt-t-1300 × both examples (410 patterns = 820) +
       pt-p-101 … pt-p-191 × both examples excl. pt-p-148 (89 patterns = 178) + pt-p-191-ex1 — travel 821 · polite 179 · pt-p-191-ex2 is the next cursor.
     12호기 1,000 (B2 10차): Patterns 1,000 — pt-p-191-ex2 + pt-p-192 … pt-p-690 × both examples (499 patterns = 998) +
       pt-p-691-ex1 — polite 1,000 · pt-p-691-ex2 is the next cursor.
     Playback order: repo-local audio/sample/*.mp3 (SAMPLE_AUDIO_MAP · 367 clips) FIRST → B2 stream (this map · 9,720 clips) → smart fil-PH TTS.
     Mirror of audio/b2_map.json (9,720 keys). ═══════════════ */
  var B2_AUDIO_BASE = 'https://f004.backblazeb2.com/file/malpop-audio/tagalog/';
  var B2_AUDIO_DIR = 'audio/b2/';
  var B2_AUDIO_MAP = {
    "Dalawang bagahe po ang ipapa-check in ko.": "sv-airport-07",
    "Sobra po ba ang bigat ng bagahe ko?": "sv-airport-08",
    "Isang hand-carry lang po ang dala ko.": "sv-airport-09",
    "Nasaan po ang security check?": "sv-airport-10",
    "Kailangan po bang tanggalin ang sapatos?": "sv-airport-11",
    "May laptop po ako sa loob ng bag.": "sv-airport-12",
    "Nasaan po ang boarding gate?": "sv-airport-13",
    "Nagbago po ba ang gate?": "sv-airport-14",
    "Anong oras po magsisimula ang boarding?": "sv-airport-15",
    "Nadelayed po ba ang flight?": "sv-airport-16",
    "On time po ba ang flight?": "sv-airport-17",
    "Kanselado po ba ang flight?": "sv-airport-18",
    "Nawala ko po ang boarding pass ko.": "sv-airport-19",
    "Nasaan po ang baggage claim?": "sv-airport-20",
    "Hindi po dumating ang bagahe ko.": "sv-airport-21",
    "Sira po ang aking maleta.": "sv-airport-22",
    "Saan po ako pwedeng maghain ng reklamo?": "sv-airport-23",
    "May flight po ba papuntang Davao ngayon?": "sv-airport-24",
    "Gusto ko po sana palitan ang flight ko.": "sv-airport-25",
    "Nasaan po ang banyo, salamat?": "sv-airport-26",
    "May tubig po ba dito?": "sv-airport-27",
    "Saan po ako pwede magpahinga habang naghihintay?": "sv-airport-28",
    "Pakisabi po kung malapit nang mag-board.": "sv-airport-29",
    "Salamat po sa tulong ninyo.": "sv-airport-30",
    "May return ticket po ako.": "sv-immigration-07",
    "Babalik po ako pagkatapos ng bakasyon.": "sv-immigration-08",
    "Wala po akong dalang pagkain.": "sv-immigration-09",
    "Para po sa sarili ko lang ang mga gamit ko.": "sv-immigration-10",
    "Wala po akong dalang kahit anong ipinagbabawal.": "sv-immigration-11",
    "Nandito po ang visa ko.": "sv-immigration-12",
    "Pwede po bang pakiulit?": "sv-immigration-13",
    "Hindi po ako masyadong nakakaintindi ng Ingles.": "sv-immigration-14",
    "May kasama po akong asawa.": "sv-immigration-15",
    "Dito po ako tutuloy sa aking kaibigan.": "sv-immigration-16",
    "Isang buwan po ang itatagal ko.": "sv-immigration-17",
    "Pupunta po ako sa Boracay at Cebu.": "sv-immigration-18",
    "May trabaho po ako sa aming bansa.": "sv-immigration-19",
    "Ito po ang hotel booking ko.": "sv-immigration-20",
    "Pwede po ba akong makausap ng interpreter?": "sv-immigration-21",
    "Ako po si Kim, turista.": "sv-immigration-22",
    "Saan po kinukuha ang bagahe?": "sv-immigration-23",
    "Salamat po, magandang araw po.": "sv-immigration-24",
    "Paumanhin po, hindi ko po maintindihan.": "sv-immigration-25",
    "Pwede po ba akong makahingi ng extra towel?": "sv-hotel-07",
    "Pwede po bang palitan ang kumot?": "sv-hotel-08",
    "Hindi po gumagana ang aircon.": "sv-hotel-09",
    "Malamig po ang tubig sa banyo.": "sv-hotel-10",
    "Walang mainit na tubig sa kuwarto.": "sv-hotel-11",
    "Sira po ang ilaw sa banyo.": "sv-hotel-12",
    "Pwede po ba akong lumipat ng kuwarto?": "sv-hotel-13",
    "Maingay po sa labas ng kuwarto.": "sv-hotel-14",
    "May ipis po sa kuwarto.": "sv-hotel-15",
    "Anong oras po ang almusal?": "sv-hotel-16",
    "Nasaan po ang restaurant ng hotel?": "sv-hotel-17",
    "Pwede po ba akong mag-iwan ng bagahe pagkatapos mag-check out?": "sv-hotel-18",
    "Pwede po ba ninyong tawagan ako ng taxi?": "sv-hotel-19",
    "Pwede po ba akong humingi ng dagdag na unan?": "sv-hotel-20",
    "May safe po ba sa kuwarto?": "sv-hotel-21",
    "Nasaan po ang elevator?": "sv-hotel-22",
    "Pwede po bang magbayad gamit ang credit card?": "sv-hotel-23",
    "Pwede po ba akong makakuha ng resibo?": "sv-hotel-24",
    "Magkano po ang dagdag na tao sa kuwarto?": "sv-hotel-25",
    "May pool po ba ang hotel?": "sv-hotel-26",
    "Anong oras po nagsasara ang pool?": "sv-hotel-27",
    "Pwede po ba akong magpa-print ng dokumento?": "sv-hotel-28",
    "Ihanda na po ninyo ang kuwenta ko, salamat.": "sv-hotel-29",
    "Salamat po sa magandang serbisyo.": "sv-hotel-30",
    "Pwede po bang hindi masyadong maanghang?": "sv-restaurant-07",
    "Hindi po ako kumakain ng baboy.": "sv-restaurant-08",
    "May allergy po ako sa mani.": "sv-restaurant-09",
    "Vegetarian po ako. May gulay po ba?": "sv-restaurant-10",
    "Pahingi po ng dagdag na kanin.": "sv-restaurant-11",
    "Pahingi po ng tubig.": "sv-restaurant-12",
    "May softdrinks po ba kayo?": "sv-restaurant-13",
    "Pahingi po ng kalamansi.": "sv-restaurant-14",
    "Pahingi po ng sarsa.": "sv-restaurant-15",
    "Pahingi po ng tissue.": "sv-restaurant-16",
    "Pahingi po ng extra na plato.": "sv-restaurant-17",
    "Kulang pa po ng kutsara.": "sv-restaurant-18",
    "Ang sarap po ng pagkain!": "sv-restaurant-19",
    "Pwede po bang paki-init ang sabaw?": "sv-restaurant-20",
    "Pwede po bang i-take out ang natira?": "sv-restaurant-21",
    "Yung kuwenta po, salamat.": "sv-restaurant-22",
    "Pwede po ba bang magkahiwalay ang bayad?": "sv-restaurant-23",
    "Kasama na po ba ang service charge?": "sv-restaurant-24",
    "May senior citizen discount po ba?": "sv-restaurant-25",
    "Salamat po, napakasarap ng lahat.": "sv-restaurant-26",
    "Nasaan po ang CR?": "sv-restaurant-27",
    "Pwede po ba akong magpareserba ng mesa para bukas?": "sv-restaurant-28",
    "Isang bote po ng tubig.": "sv-restaurant-29",
    "Pwede po bang pakiabot ang ketchup?": "sv-restaurant-30",
    "Sa susunod na kanto po.": "sv-taxi-07",
    "Sa kanan po.": "sv-taxi-08",
    "Sa kaliwa po.": "sv-taxi-09",
    "Dito na po ako bababa.": "sv-taxi-10",
    "Magkano po ang bayad?": "sv-taxi-11",
    "Pwede po bang makuha ang sukli?": "sv-taxi-12",
    "May resibo po ba kayo?": "sv-taxi-13",
    "Paki-lakasan po ang aircon.": "sv-taxi-14",
    "Paki-baba po ang bintana.": "sv-taxi-15",
    "Dahan-dahan po sa pagmamaneho.": "sv-taxi-16",
    "Ilan po ang pamasahe ng tricycle?": "sv-taxi-17",
    "Pwede po bang dalawa kaming sasakay?": "sv-taxi-18",
    "Sa terminal po ng bus.": "sv-taxi-19",
    "Paano po pumunta sa pier kung walang taxi?": "sv-taxi-20",
    "Saan po ako pwedeng mag-book ng Grab?": "sv-taxi-21",
    "Saan po ako sasakay ng jeep papuntang Quiapo?": "sv-taxi-22",
    "Paki-text po ninyo ako pagdating natin.": "sv-taxi-23",
    "Ilang minuto po ang biyahe papuntang hotel?": "sv-taxi-24",
    "Salamat po, ingat po kayo.": "sv-taxi-25",
    "Pahingi po ng isang baso ng tubig.": "sv-cafe-07",
    "Isang pandesal po.": "sv-cafe-08",
    "Isang ensaymada po.": "sv-cafe-09",
    "Anong kape po ang pinakamasarap dito?": "sv-cafe-10",
    "Pwede po bang paki-init?": "sv-cafe-11",
    "Pwede po bang i-take out ang kape?": "sv-cafe-12",
    "Ano po ang password ng wifi?": "sv-cafe-13",
    "May saksakan po ba dito?": "sv-cafe-14",
    "Pwede po ba akong mag-charge ng telepono?": "sv-cafe-15",
    "May upuan po ba sa labas?": "sv-cafe-16",
    "Pwede po ba akong maupo sa tabi ng bintana?": "sv-cafe-17",
    "Pahingi po ng straw.": "sv-cafe-18",
    "Pahingi po ng napkin.": "sv-cafe-19",
    "Isang baso po ng juice.": "sv-cafe-20",
    "May dessert po ba kayo?": "sv-cafe-21",
    "Pahingi po ng kuwenta.": "sv-cafe-22",
    "Ang sarap po ng kape ninyo.": "sv-cafe-23",
    "Tumanggap po ba kayo ng GCash?": "sv-cafe-24",
    "Salamat po, balik po ako mamaya.": "sv-cafe-25",
    "May mas malaki po ba?": "sv-shopping-07",
    "May mas maliit po ba?": "sv-shopping-08",
    "Pwede po bang i-try ang sapatos?": "sv-shopping-09",
    "Ano po ang size nito?": "sv-shopping-10",
    "Kumpleto po ba ito?": "sv-shopping-11",
    "Sariwa po ba ito?": "sv-shopping-12",
    "Ilang piraso po ang nasa isang pakete?": "sv-shopping-13",
    "Pahingi po ng plastic.": "sv-shopping-14",
    "Eto po ang bayad ko.": "sv-shopping-15",
    "Pahingi po ng resibo.": "sv-shopping-16",
    "Pwede po bang magbayad gamit ang card?": "sv-shopping-17",
    "May diskwento po ba sa maramihan?": "sv-shopping-18",
    "Saan po ang fitting room?": "sv-shopping-19",
    "May ibang branch po ba kayo?": "sv-shopping-20",
    "Pwede po bang palitan ito kung hindi kasya?": "sv-shopping-21",
    "Pwede po bang ibalik ito?": "sv-shopping-22",
    "Sira po ito, pwedeng palitan?": "sv-shopping-23",
    "Nawala ko po ang resibo.": "sv-shopping-24",
    "May garantiya po ba ito?": "sv-shopping-25",
    "Saan po ang bayaran?": "sv-shopping-26",
    "May malapit po ba kayong tindahan ng gamot?": "sv-shopping-27",
    "Pabili po ng dalawang kilo ng bigas.": "sv-shopping-28",
    "Pabili po ng load.": "sv-shopping-29",
    "Salamat po, babalik po ako.": "sv-shopping-30",
    "May allergy po ako sa penicillin.": "sv-hospital-07",
    "May sakit po ako sa puso.": "sv-hospital-08",
    "Umiinom po ako ng gamot na ito.": "sv-hospital-09",
    "Nasa dulo po ang sakit.": "sv-hospital-10",
    "Nasaan po ang emergency room?": "sv-hospital-11",
    "Pwede po bang magpatingin?": "sv-hospital-12",
    "May appointment po ako.": "sv-hospital-13",
    "Sino po ang doktor ninyo?": "sv-hospital-14",
    "Magkano po ang konsulta?": "sv-hospital-15",
    "May HMO po ba kayong tinatanggap?": "sv-hospital-16",
    "Pwede po bang paki-check ang dugo ko?": "sv-hospital-17",
    "Saan po ang botika?": "sv-hospital-18",
    "Pwede po bang bigyan ako ng reseta?": "sv-hospital-19",
    "Paano po inumin ang gamot na ito?": "sv-hospital-20",
    "Ilang beses po sa isang araw?": "sv-hospital-21",
    "May side effect po ba ito?": "sv-hospital-22",
    "Pwede po bang makakuha ng medical certificate?": "sv-hospital-23",
    "Masakit pa rin po.": "sv-hospital-24",
    "Salamat po, doktora.": "sv-hospital-25",
    "Nasaan po ang pinakamalapit na ospital?": "sv-emergency-07",
    "Nasaan po ang istasyon ng pulis?": "sv-emergency-08",
    "May nasaktan po.": "sv-emergency-09",
    "Hindi po ako makakilos.": "sv-emergency-10",
    "Paki-tawag po ang ambulansya.": "sv-emergency-11",
    "May sunog po!": "sv-emergency-12",
    "Paki-alis po kayo sa daan!": "sv-emergency-13",
    "Nandito po ang address ko.": "sv-emergency-14",
    "Ito po ang pangalan ko.": "sv-emergency-15",
    "Pwede po ba akong makahingi ng tulong sa inyo?": "sv-emergency-16",
    "Pwede po ba ninyong tawagan ang aking pamilya?": "sv-emergency-17",
    "Paano po makakatawag sa embahada?": "sv-emergency-18",
    "Kailangan ko po ng abogado.": "sv-emergency-19",
    "Salamat po, napakabait ninyo.": "sv-emergency-20",
    "Nasaan po ang information desk?": "sv-airport-031",
    "Nasaan po ang customs?": "sv-airport-032",
    "Nasa akin ang susi ng bahay.": "pt-b-37-ex1",
    "Nasa akin ang iyong libro.": "pt-b-37-ex2",
    "Ito ang bag ko.": "pt-b-38-ex1",
    "Ito ang kuwarto ko.": "pt-b-38-ex2",
    "Iyan ang upuan mo.": "pt-b-39-ex1",
    "Iyan ang tiket mo.": "pt-b-39-ex2",
    "Iyon ang sasakyan niya.": "pt-b-40-ex1",
    "Iyon ang guro niya.": "pt-b-40-ex2",
    "Sumulat ako ng liham sa aking lolo.": "pt-b-41-ex1",
    "Sumulat ako ng kanta para sa pamilya.": "pt-b-41-ex2",
    "Kumain ako ng adobo kaninang tanghali.": "pt-b-42-ex1",
    "Kumain ako ng isang mangga.": "pt-b-42-ex2",
    "Uminom ako ng kape bago umalis.": "pt-b-43-ex1",
    "Uminom ako ng malamig na tubig.": "pt-b-43-ex2",
    "Bumili ako ng bagong sapatos.": "pt-b-44-ex1",
    "Bumili ako ng regalo para kay nanay.": "pt-b-44-ex2",
    "Nagbasa ako ng libro kagabi.": "pt-b-45-ex1",
    "Nagbasa ako ng balita sa dyaryo.": "pt-b-45-ex2",
    "Pumunta ako sa palengke.": "pt-b-46-ex1",
    "Pumunta ako sa Cebu noong Sabado.": "pt-b-46-ex2",
    "Dumating ako nang alas-siyete.": "pt-b-47-ex1",
    "Dumating ako nang maaga sa opisina.": "pt-b-47-ex2",
    "Natulog ako nang maaga kagabi.": "pt-b-48-ex1",
    "Natulog ako nang walong oras.": "pt-b-48-ex2",
    "Gumising ako nang alas-sais.": "pt-b-49-ex1",
    "Gumising ako bago sumikat ang araw.": "pt-b-49-ex2",
    "Nagtanong ako sa guro tungkol sa exam.": "pt-b-50-ex1",
    "Nagtanong ako sa pulis ng direksyon.": "pt-b-50-ex2",
    "Tumulong ako sa aking kapitbahay.": "pt-b-51-ex1",
    "Tumulong ako sa nanay sa kusina.": "pt-b-51-ex2",
    "Nagluto ako ng sinigang kagabi.": "pt-b-52-ex1",
    "Nagluto ako ng pritong isda.": "pt-b-52-ex2",
    "Nakinig ako sa aking lolo.": "pt-b-53-ex1",
    "Nakinig ako sa balita sa radyo.": "pt-b-53-ex2",
    "Nagsalita ako sa amo ko kaninang umaga.": "pt-b-54-ex1",
    "Nagsalita ako sa pulong ng barangay.": "pt-b-54-ex2",
    "Sumagot ako sa tanong ng guro.": "pt-b-55-ex1",
    "Sumagot ako sa tawag ng aking tita.": "pt-b-55-ex2",
    "Pupunta ako sa Maynila bukas.": "pt-b-56-ex1",
    "Pupunta ako sa doktor ngayong hapon.": "pt-b-56-ex2",
    "Kakain ako ng sinigang mamayang hapon.": "pt-b-57-ex1",
    "Kakain ako ng halo-halo pagkatapos ng trabaho.": "pt-b-57-ex2",
    "Iinom ako ng tubig pagkatapos ng trabaho.": "pt-b-58-ex1",
    "Iinom ako ng tsaa bago matulog.": "pt-b-58-ex2",
    "Bibili ako ng regalo para kay nanay.": "pt-b-59-ex1",
    "Bibili ako ng bagong cellphone sa Linggo.": "pt-b-59-ex2",
    "Matutulog ako nang alas-diyes.": "pt-b-60-ex1",
    "Matutulog ako nang maaga ngayon.": "pt-b-60-ex2",
    "Gigising ako nang maaga bukas.": "pt-b-61-ex1",
    "Gigising ako nang alas-singko para sa biyahe.": "pt-b-61-ex2",
    "Mag-aaral ako ng Tagalog tuwing gabi.": "pt-b-62-ex1",
    "Mag-aaral ako ng bagong kanta.": "pt-b-62-ex2",
    "Magluluto ako ng adobo para sa hapunan.": "pt-b-63-ex1",
    "Magluluto ako ng pansit para sa handaan.": "pt-b-63-ex2",
    "Tatawag ako sa aking lola mamaya.": "pt-b-64-ex1",
    "Tatawag ako sa kompanya bukas.": "pt-b-64-ex2",
    "Susulat ako ng liham sa aking kaibigan.": "pt-b-65-ex1",
    "Susulat ako ng tala sa aking diary.": "pt-b-65-ex2",
    "Nag-aaral ako ng Filipino ngayong linggo.": "pt-b-66-ex1",
    "Nag-aaral ako ng pagluluto.": "pt-b-66-ex2",
    "Kumakain ako ng agahan ngayon.": "pt-b-67-ex1",
    "Kumakain ako ng itlog at kanin.": "pt-b-67-ex2",
    "Umiinom ako ng mainit na tsaa.": "pt-b-68-ex1",
    "Umiinom ako ng gatas tuwing umaga.": "pt-b-68-ex2",
    "Nagtatrabaho ako sa isang bangko.": "pt-b-69-ex1",
    "Nagtatrabaho ako sa Maynila.": "pt-b-69-ex2",
    "Nagluluto si nanay ng hapunan.": "pt-b-70-ex1",
    "Nagluluto si nanay ng tuyo at kamatis.": "pt-b-70-ex2",
    "Naglalaro ang mga bata sa parke.": "pt-b-71-ex1",
    "Naglalaro ang aso sa bakuran.": "pt-b-71-ex2",
    "Nagsasalita ang guro tungkol sa kasaysayan.": "pt-b-72-ex1",
    "Nagsasalita ang amo ko tungkol sa bagong proyekto.": "pt-b-72-ex2",
    "Nakikinig ako sa aking kapatid.": "pt-b-73-ex1",
    "Nakikinig ako sa paborito kong kanta.": "pt-b-73-ex2",
    "Binabasa ko ang bagong nobela.": "pt-b-74-ex1",
    "Binabasa ko ang reseta ng doktor.": "pt-b-74-ex2",
    "Sinusulat ko ang aking ulat.": "pt-b-75-ex1",
    "Sinusulat ko ang talaan ng mga bisita.": "pt-b-75-ex2",
    "Gusto ko ng kape.": "pt-b-76-ex1",
    "Gusto ko ng bagong sapatos.": "pt-b-76-ex2",
    "Gusto kong kumain ng halo-halo.": "pt-b-77-ex1",
    "Gusto kong matulog nang maaga.": "pt-b-77-ex2",
    "Ayaw ko ng maanghang na pagkain.": "pt-b-78-ex1",
    "Ayaw ko ng malamig na kape.": "pt-b-78-ex2",
    "Ayaw kong umalis nang maaga.": "pt-b-79-ex1",
    "Ayaw kong maglaba ngayong araw.": "pt-b-79-ex2",
    "Mahilig akong magluto.": "pt-b-80-ex1",
    "Mahilig akong magbasa ng kuwento.": "pt-b-80-ex2",
    "Mahilig ako sa musika.": "pt-b-81-ex1",
    "Mahilig ako sa mga prutas na matamis.": "pt-b-81-ex2",
    "Kailangan ko ng tubig.": "pt-b-82-ex1",
    "Kailangan ko ng bagong unan.": "pt-b-82-ex2",
    "Kailangan kong umuwi nang maaga.": "pt-b-83-ex1",
    "Kailangan kong mag-aral para sa exam.": "pt-b-83-ex2",
    "Pwede ba akong umupo rito?": "pt-b-84-ex1",
    "Pwede ba akong makahiram ng lapis?": "pt-b-84-ex2",
    "Pwede ka bang tumulong sa akin?": "pt-b-85-ex1",
    "Pwede ka bang magluto ng hapunan?": "pt-b-85-ex2",
    "Hindi ako marunong lumangoy.": "pt-b-86-ex1",
    "Hindi ako marunong magmaneho.": "pt-b-86-ex2",
    "Marunong ka bang magluto ng adobo?": "pt-b-87-ex1",
    "Marunong ka bang mag-Tagalog?": "pt-b-87-ex2",
    "Huwag kang mag-alala.": "pt-b-88-ex1",
    "Huwag kang aalis nang walang paalam.": "pt-b-88-ex2",
    "Tara, magluto tayo.": "pt-b-89-ex1",
    "Tara, manood tayo ng pelikula.": "pt-b-89-ex2",
    "Sabay tayong kumain mamayang gabi.": "pt-b-90-ex1",
    "Sabay tayong maglakad papuntang simbahan.": "pt-b-90-ex2",
    "Hinihintay ko ang aking kaibigan.": "pt-b-91-ex1",
    "Hinihintay ko ang bus papuntang bayan.": "pt-b-91-ex2",
    "May plano akong mag-aral sa Japan.": "pt-b-92-ex1",
    "May plano akong bumili ng bagong bahay.": "pt-b-92-ex2",
    "Pagod na ako kaya matutulog na ako.": "pt-b-93-ex1",
    "Pagod na ako kaya magpahinga muna ako.": "pt-b-93-ex2",
    "Dahan-dahan lang sa pagmamaneho.": "pt-b-94-ex1",
    "Dahan-dahan lang sa pagkain ng maanghang.": "pt-b-94-ex2",
    "Salamat sa tulong mo.": "pt-b-95-ex1",
    "Salamat sa masarap na hapunan.": "pt-b-95-ex2",
    "Pasensya na sa abala.": "pt-b-96-ex1",
    "Pasensya na sa pagkaantala ko.": "pt-b-96-ex2",
    "Sorry, hindi ko alam.": "pt-b-97-ex1",
    "Sorry, nakalimutan ko.": "pt-b-97-ex2",
    "Oo, sasama ako sa inyo.": "pt-b-98-ex1",
    "Oo, tama ang sinabi mo.": "pt-b-98-ex2",
    "Hindi po, salamat po sa alok.": "pt-b-99-ex1",
    "Hindi po, ako na po ang magbabayad.": "pt-b-99-ex2",
    "Sige, kita tayo mamaya.": "pt-b-100-ex1",
    "Sige, susubukan ko.": "pt-b-100-ex2",
    "Anong oras po bumubukas ang simbahan?": "pt-t-11-ex1",
    "Anong oras po bumubukas ang paliparan?": "pt-t-11-ex2",
    "Sarado po ba kayo sa Linggo?": "pt-t-12-ex1",
    "Sarado po ba kayo sa Pasko?": "pt-t-12-ex2",
    "Pwede po bang mag-order ng sisig?": "pt-t-13-ex1",
    "Pwede po bang mag-order ng hapunan para sa dalawa?": "pt-t-13-ex2",
    "May softdrinks ba kayong malamig?": "pt-t-14-ex1",
    "May gatas ba kayong malamig?": "pt-t-14-ex2",
    "Wala po bang sukli?": "pt-t-15-ex1",
    "Wala po bang plastic cover?": "pt-t-15-ex2",
    "Marami pang isda sa palengke.": "pt-t-16-ex1",
    "Marami pang mangga sa Baguio.": "pt-t-16-ex2",
    "Konti na lang ang kanin.": "pt-t-17-ex1",
    "Konti na lang ang oras natin.": "pt-t-17-ex2",
    "Mahal ang tela, may mas mura ba?": "pt-t-18-ex1",
    "Mahal ang sapatos, may mas mura ba?": "pt-t-18-ex2",
    "May diskwento ba ang gamot?": "pt-t-19-ex1",
    "May diskwento ba ang mga libro?": "pt-t-19-ex2",
    "Kulang ng asin ang sabaw.": "pt-t-20-ex1",
    "Kulang ng unan ang kama.": "pt-t-20-ex2",
    "Sobrang init ang kape.": "pt-t-21-ex1",
    "Sobrang tamis ang halo-halo.": "pt-t-21-ex2",
    "Nasaan po ang sakayan ng bus?": "pt-t-22-ex1",
    "Nasaan po ang pinakamalapit na botika?": "pt-t-22-ex2",
    "Saan po ang palikuran?": "pt-t-23-ex1",
    "Saan po ang labasan?": "pt-t-23-ex2",
    "Paano po pumunta sa Luneta?": "pt-t-24-ex1",
    "Paano po pumunta sa paliparan?": "pt-t-24-ex2",
    "Malayo ba ang simbahan mula rito?": "pt-t-25-ex1",
    "Malayo ba ang pantalan?": "pt-t-25-ex2",
    "Ilang minuto ang palengke mula rito?": "pt-t-26-ex1",
    "Ilang minuto ang istasyon mula rito?": "pt-t-26-ex2",
    "Diyan lang po ba ang terminal?": "pt-t-27-ex1",
    "Diyan lang po ba ang hotel?": "pt-t-27-ex2",
    "Kumanan ka sa kanto.": "pt-t-28-ex1",
    "Kumanan ka sa simbahan.": "pt-t-28-ex2",
    "Kumaliwa ka sa tulay.": "pt-t-29-ex1",
    "Kumaliwa ka sa bangko.": "pt-t-29-ex2",
    "Direkta lang hanggang sa simbahan.": "pt-t-30-ex1",
    "Direkta lang hanggang sa dulo ng kalye.": "pt-t-30-ex2",
    "Magkano ang pamasahe papuntang Cubao?": "pt-t-31-ex1",
    "Magkano ang pamasahe papuntang Batangas?": "pt-t-31-ex2",
    "Sa Quiapo po ako bababa.": "pt-t-32-ex1",
    "Sa kanto po ako bababa.": "pt-t-32-ex2",
    "Pakihatid ako sa paliparan.": "pt-t-33-ex1",
    "Pakihatid ako sa hotel na ito.": "pt-t-33-ex2",
    "Paano ba ang daan papuntang palengke?": "pt-t-34-ex1",
    "Paano ba ang daan papuntang dagat?": "pt-t-34-ex2",
    "May bus ba papuntang Baguio?": "pt-t-35-ex1",
    "May bangka ba papuntang isla?": "pt-t-35-ex2",
    "Saan po ako sasakay ng jeep?": "pt-t-36-ex1",
    "Saan po ako sasakay ng tren?": "pt-t-36-ex2",
    "Saan po ako bababa para sa palengke?": "pt-t-37-ex1",
    "Saan po ako bababa para sa museo?": "pt-t-37-ex2",
    "Ito po ba ang Luneta?": "pt-t-38-ex1",
    "Ito po ba ang terminal ng bus?": "pt-t-38-ex2",
    "Tama po ba ang ruta ko?": "pt-t-39-ex1",
    "Tama po ba ang sukli ko?": "pt-t-39-ex2",
    "Pwede po bang pakiulit ang direksyon?": "pt-t-40-ex1",
    "Pwede po bang pakiulit ang presyo?": "pt-t-40-ex2",
    "Dahan-dahan po sa pagmamaneho, may bata po.": "pt-t-41-ex1",
    "Dahan-dahan po sa pagmamaneho, madulas ang kalsada.": "pt-t-41-ex2",
    "Gaano katagal ang biyahe papuntang Bohol?": "pt-t-42-ex1",
    "Gaano katagal ang lakad papuntang falls?": "pt-t-42-ex2",
    "Malapit na ba tayo sa bayan?": "pt-t-43-ex1",
    "Malapit na ba tayo sa hotel?": "pt-t-43-ex2",
    "Bumaba po tayo sa susunod na kanto.": "pt-t-44-ex1",
    "Bumaba po tayo sa istasyon.": "pt-t-44-ex2",
    "May kainan ba sa terminal?": "pt-t-45-ex1",
    "May banyo ba sa sakayan?": "pt-t-45-ex2",
    "Umuwi na tayo sa bahay.": "pt-t-46-ex1",
    "Umuwi na tayo sa hotel.": "pt-t-46-ex2",
    "Reserbado po ba ang kuwarto namin?": "pt-t-47-ex1",
    "Reserbado po ba ang mesang ito?": "pt-t-47-ex2",
    "May bakanteng kuwarto ba ngayon?": "pt-t-48-ex1",
    "May bakanteng upuan ba?": "pt-t-48-ex2",
    "Magkano po ang kuwarto bawat gabi?": "pt-t-49-ex1",
    "Magkano po ang bunk bed bawat gabi?": "pt-t-49-ex2",
    "Kasama ba ang almusal sa presyo?": "pt-t-50-ex1",
    "Kasama ba ang wifi sa presyo?": "pt-t-50-ex2",
    "Maaari po bang magpareserba ng mesa?": "pt-t-52-ex1",
    "Maaari po bang humingi ng extra na towel?": "pt-t-52-ex2",
    "Paano po ba gamitin ang aircon?": "pt-t-53-ex1",
    "Paano po ba pumunta sa rooftop?": "pt-t-53-ex2",
    "Saan ko po ilalagay ang bagahe?": "pt-t-54-ex1",
    "Saan ko po ilalagay ang basura?": "pt-t-54-ex2",
    "May mainit na tubig po ba ang kuwarto?": "pt-t-55-ex1",
    "May aircon po ba ang kuwarto?": "pt-t-55-ex2",
    "Pwede po bang dalhin ang pagkain sa kuwarto?": "pt-t-58-ex1",
    "Pwede po bang dalhin ang bisikleta sa kuwarto?": "pt-t-58-ex2",
    "Ano ang paborito mong ulam?": "pt-t-60-ex1",
    "Ano ang paborito mong kanta?": "pt-t-60-ex2",
    "Mas mura ang isda kaysa sa karne.": "pt-t-61-ex1",
    "Mas malamig ang Baguio kaysa sa Maynila.": "pt-t-61-ex2",
    "Pinakamasarap ang laing dito.": "pt-t-62-ex1",
    "Pinakamasarap ang lechon dito sa Cebu.": "pt-t-62-ex2",
    "Kasing-tamis ng asukal ang mangga.": "pt-t-63-ex1",
    "Kasing-tamis ng pulot ang kaniyang ngiti.": "pt-t-63-ex2",
    "Masarap ang adobo pero maalat.": "pt-t-64-ex1",
    "Masarap ang pansit pero kulang sa sabaw.": "pt-t-64-ex2",
    "Isang upuan na lang ang natitira.": "pt-t-65-ex1",
    "Isang piraso na lang ang natitira.": "pt-t-65-ex2",
    "Hindi masyadong malinaw ang signal.": "pt-t-66-ex1",
    "Hindi masyadong malamig ang tubig.": "pt-t-66-ex2",
    "Gusto ko ng kape na hindi masyadong matamis.": "pt-t-67-ex1",
    "Gusto ko ng kuwarto na hindi maingay.": "pt-t-67-ex2",
    "Pakitanggal po ang yelo sa inumin ko.": "pt-t-68-ex1",
    "Pakitanggal po ang sibuyas sa pagkain.": "pt-t-68-ex2",
    "Paki-ingat ang aking bagahe.": "pt-t-69-ex1",
    "Paki-ingat ang batang ito, salamat.": "pt-t-69-ex2",
    "Huwag mo sanang kalimutan ang susi.": "pt-t-70-ex1",
    "Huwag mo sanang kalimutan ang pasalubong.": "pt-t-70-ex2",
    "Baka nakalimutan mo ang payong mo.": "pt-t-71-ex1",
    "Baka nakalimutan mo ang tiket.": "pt-t-71-ex2",
    "Naiwan ko ang telepono sa taxi.": "pt-t-72-ex1",
    "Naiwan ko ang bag ko sa upuan.": "pt-t-72-ex2",
    "Nawala ang pitaka ko sa palengke.": "pt-t-73-ex1",
    "Nawala ang susi ko.": "pt-t-73-ex2",
    "May nakita ka bang asong puti?": "pt-t-74-ex1",
    "May nakita ka bang cellphone sa mesa?": "pt-t-74-ex2",
    "Hinanap ko ang susi sa ilalim ng kama.": "pt-t-75-ex1",
    "Hinanap ko ang bata sa bakuran.": "pt-t-75-ex2",
    "Nakita ko na ang salamin ko.": "pt-t-76-ex1",
    "Nakita ko na ang nawawalang tiket.": "pt-t-76-ex2",
    "Paki-bili mo ako ng pandesal.": "pt-t-77-ex1",
    "Paki-bili mo ako ng bigas.": "pt-t-77-ex2",
    "Bumili ka ng isda sa palengke.": "pt-t-78-ex1",
    "Bumili ka ng gamot sa botika.": "pt-t-78-ex2",
    "May dala ba akong payong?": "pt-t-79-ex1",
    "May dala ba akong tubig?": "pt-t-79-ex2",
    "Kailangan nating bumili ng bigas.": "pt-t-80-ex1",
    "Kailangan nating bumili ng bagong ilaw.": "pt-t-80-ex2",
    "Pwede mo ba akong samahan sa palengke?": "pt-t-81-ex1",
    "Pwede mo ba akong samahan sa doktor?": "pt-t-81-ex2",
    "Tara sa palengke.": "pt-t-82-ex1",
    "Tara sa dalampasigan.": "pt-t-82-ex2",
    "Pupunta tayo sa Tagaytay bukas.": "pt-t-83-ex1",
    "Pupunta tayo sa tita ko bukas.": "pt-t-83-ex2",
    "Pahinga muna tayo sa lilim ng puno.": "pt-t-84-ex1",
    "Pahinga muna tayo sa bench.": "pt-t-84-ex2",
    "Kumain muna tayo sa karinderya.": "pt-t-85-ex1",
    "Kumain muna tayo sa tabi ng dagat.": "pt-t-85-ex2",
    "Matagal pa bago ang pista.": "pt-t-86-ex1",
    "Matagal pa bago ang alis ng barko.": "pt-t-86-ex2",
    "Malapit na ang Pasko.": "pt-t-87-ex1",
    "Malapit na ang dating ng eroplano.": "pt-t-87-ex2",
    "Kanina pa kami naghihintay sa sakayan.": "pt-t-88-ex1",
    "Kanina pa kami naghihintay sa labas.": "pt-t-88-ex2",
    "Hanggang alas-singko lang kami.": "pt-t-89-ex1",
    "Hanggang mamayang gabi lang kami.": "pt-t-89-ex2",
    "Simula alas-walo hanggang alas-singko.": "pt-t-90-ex1",
    "Simula Lunes hanggang Biyernes.": "pt-t-90-ex2",
    "Bago umalis, isara mo ang pinto.": "pt-t-91-ex1",
    "Bago matulog, magsepilyo ka.": "pt-t-91-ex2",
    "Pwede po bang pakisulat ang address?": "pt-t-92-ex1",
    "Pwede po bang pakisulat ang pangalan ninyo?": "pt-t-92-ex2",
    "Ano ang pangalan ng lugar na ito?": "pt-t-93-ex1",
    "Ano ang pangalan ng kalye natin?": "pt-t-93-ex2",
    "Gaano kalayo ang palengke mula rito?": "pt-t-94-ex1",
    "Gaano kalayo ang dagat sa hotel?": "pt-t-94-ex2",
    "Pwede bang magpalit ng tiket?": "pt-t-95-ex1",
    "Pwede bang magpalit ng sukli?": "pt-t-95-ex2",
    "Saang direksyon ang simbahan?": "pt-t-96-ex1",
    "Saang direksyon ang paliparan?": "pt-t-96-ex2",
    "Saan may botika dito?": "pt-t-97-ex1",
    "Saan may kainan dito?": "pt-t-97-ex2",
    "Anong klase ng isda ito?": "pt-t-98-ex1",
    "Anong klase ng kuwarto ito?": "pt-t-98-ex2",
    "Sasama ako sa palengke.": "pt-t-99-ex1",
    "Sasama ako sa inyong lakad.": "pt-t-99-ex2",
    "Kailangan ko ng jacket para sa bundok.": "pt-t-100-ex1",
    "Kailangan ko ng tiket para sa paglalakbay.": "pt-t-100-ex2",
    "Nais ko po sanang magpareserba ng mesa.": "pt-p-11-ex1",
    "Nais ko po sanang magtanong tungkol sa produkto.": "pt-p-11-ex2",
    "Gusto po sana naming makipagtulungan sa inyo.": "pt-p-12-ex1",
    "Gusto po sana naming bumili ng maramihan.": "pt-p-12-ex2",
    "Hihingi po ako ng tulong ninyo.": "pt-p-13-ex1",
    "Hihingi po ako ng kopya ng kontrata.": "pt-p-13-ex2",
    "Hihingi po ako ng paumanhin sa aming pagkakamali.": "pt-p-14-ex1",
    "Hihingi po ako ng paumanhin sa hindi namin pagsipot.": "pt-p-14-ex2",
    "Nagpapasalamat po ako sa inyong mabilis na tugon.": "pt-p-15-ex1",
    "Nagpapasalamat po ako sa inyong kabutihan.": "pt-p-15-ex2",
    "Ikinagagalak ko pong makilala kayo.": "pt-p-16-ex1",
    "Ikinagagalak ko pong maging bahagi ng koponan.": "pt-p-16-ex2",
    "Nasaan po ang immigration counter?": "sv-airport-033",
    "Nasaan po ang taxi stand?": "sv-airport-034",
    "Nasaan po ang shuttle bus stop?": "sv-airport-035",
    "Nasaan po ang luggage storage?": "sv-airport-036",
    "Nasaan po ang lounge?": "sv-airport-037",
    "Nasaan po ang prayer room?": "sv-airport-038",
    "Nasaan po ang ATM?": "sv-airport-039",
    "Nasaan po ang money changer?": "sv-airport-040",
    "Nasaan po ang drinking fountain?": "sv-airport-041",
    "Nasaan po ang arrival area?": "sv-airport-042",
    "Nasaan po ang departure area?": "sv-airport-043",
    "Nasaan po ang Terminal 2?": "sv-airport-044",
    "Nasaan po ang Gate B12?": "sv-airport-045",
    "Nasaan po ang lost and found?": "sv-airport-046",
    "Nasaan po ang medical clinic?": "sv-airport-047",
    "Nasaan po ang coffee shop?": "sv-airport-048",
    "Nasaan po ang bookstore?": "sv-airport-049",
    "Nasaan po ang duty-free shop?": "sv-airport-050",
    "Nasaan po ang bus stop?": "sv-airport-051",
    "Nasaan po ang parking lot?": "sv-airport-052",
    "Nasaan po ang escalator?": "sv-airport-053",
    "Paano po pumunta sa check-in counter?": "sv-airport-054",
    "Paano po pumunta sa baggage claim?": "sv-airport-055",
    "Paano po pumunta sa security check?": "sv-airport-056",
    "Paano po pumunta sa boarding gate?": "sv-airport-057",
    "Paano po pumunta sa CR?": "sv-airport-058",
    "Paano po pumunta sa information desk?": "sv-airport-059",
    "Paano po pumunta sa customs?": "sv-airport-060",
    "Paano po pumunta sa immigration counter?": "sv-airport-061",
    "Paano po pumunta sa taxi stand?": "sv-airport-062",
    "Paano po pumunta sa shuttle bus stop?": "sv-airport-063",
    "Paano po pumunta sa luggage storage?": "sv-airport-064",
    "Paano po pumunta sa lounge?": "sv-airport-065",
    "Paano po pumunta sa prayer room?": "sv-airport-066",
    "Paano po pumunta sa ATM?": "sv-airport-067",
    "Paano po pumunta sa money changer?": "sv-airport-068",
    "Paano po pumunta sa drinking fountain?": "sv-airport-069",
    "Paano po pumunta sa arrival area?": "sv-airport-070",
    "Paano po pumunta sa departure area?": "sv-airport-071",
    "Paano po pumunta sa Terminal 2?": "sv-airport-072",
    "Paano po pumunta sa Gate B12?": "sv-airport-073",
    "Paano po pumunta sa lost and found?": "sv-airport-074",
    "Paano po pumunta sa medical clinic?": "sv-airport-075",
    "Paano po pumunta sa coffee shop?": "sv-airport-076",
    "Paano po pumunta sa bookstore?": "sv-airport-077",
    "Paano po pumunta sa duty-free shop?": "sv-airport-078",
    "Paano po pumunta sa bus stop?": "sv-airport-079",
    "Paano po pumunta sa parking lot?": "sv-airport-080",
    "Paano po pumunta sa elevator?": "sv-airport-081",
    "Paano po pumunta sa escalator?": "sv-airport-082",
    "Malapit lang po ba ang CR?": "sv-airport-083",
    "Malapit lang po ba ang boarding gate?": "sv-airport-084",
    "Malapit lang po ba ang information desk?": "sv-airport-085",
    "Malapit lang po ba ang ATM?": "sv-airport-086",
    "Malapit lang po ba ang money changer?": "sv-airport-087",
    "Malapit lang po ba ang drinking fountain?": "sv-airport-088",
    "Malapit lang po ba ang coffee shop?": "sv-airport-089",
    "Malapit lang po ba ang bookstore?": "sv-airport-090",
    "Malapit lang po ba ang elevator?": "sv-airport-091",
    "Malapit lang po ba ang escalator?": "sv-airport-092",
    "Malapit lang po ba ang lost and found?": "sv-airport-093",
    "Malapit lang po ba ang medical clinic?": "sv-airport-094",
    "Anong oras po ang boarding?": "sv-airport-095",
    "Anong oras po ang pag-alis ng eroplano?": "sv-airport-096",
    "Anong oras po ang pagdating ng eroplano?": "sv-airport-097",
    "Anong oras po ang flight sa Maynila?": "sv-airport-098",
    "Anong oras po ang flight sa Cebu?": "sv-airport-099",
    "Anong oras po ang flight sa Davao?": "sv-airport-100",
    "Anong oras po ang flight sa Iloilo?": "sv-airport-101",
    "Anong oras po ang flight sa Bohol?": "sv-airport-102",
    "Anong oras po ang flight sa Palawan?": "sv-airport-103",
    "Anong oras po ang huling flight sa Cebu?": "sv-airport-104",
    "Anong oras po ang unang flight sa Maynila?": "sv-airport-105",
    "May prayer room po ba sa loob ng terminal?": "sv-airport-106",
    "May lounge po ba sa loob ng terminal?": "sv-airport-107",
    "May medical clinic po ba sa loob ng terminal?": "sv-airport-108",
    "May lost and found po ba sa loob ng terminal?": "sv-airport-109",
    "May luggage storage po ba sa loob ng terminal?": "sv-airport-110",
    "May money changer po ba sa loob ng terminal?": "sv-airport-111",
    "May ATM po ba sa loob ng terminal?": "sv-airport-112",
    "May drinking fountain po ba sa loob ng terminal?": "sv-airport-113",
    "Nasaan po ang check-in ng flight ko?": "sv-airport-114",
    "Anong oras po magbubukas ang check-in?": "sv-airport-115",
    "Ito po ang pasaporte ko.": "sv-immigration-026",
    "Ito po ang visa ko.": "sv-immigration-027",
    "Ito po ang tiket ko.": "sv-immigration-028",
    "Ito po ang boarding pass ko.": "sv-immigration-029",
    "Ito po ang invitation letter ko.": "sv-immigration-030",
    "Ito po ang return ticket ko.": "sv-immigration-031",
    "Ito po ang itinerary ko.": "sv-immigration-032",
    "Ito po ang ID ko.": "sv-immigration-033",
    "Ito po ang work permit ko.": "sv-immigration-034",
    "Narito po ang pasaporte ko.": "sv-immigration-035",
    "Narito po ang visa ko.": "sv-immigration-036",
    "Narito po ang tiket ko.": "sv-immigration-037",
    "Narito po ang boarding pass ko.": "sv-immigration-038",
    "Narito po ang hotel booking ko.": "sv-immigration-039",
    "Narito po ang invitation letter ko.": "sv-immigration-040",
    "Narito po ang return ticket ko.": "sv-immigration-041",
    "Narito po ang itinerary ko.": "sv-immigration-042",
    "Narito po ang ID ko.": "sv-immigration-043",
    "Narito po ang work permit ko.": "sv-immigration-044",
    "Kailangan ko po ng tulong.": "sv-immigration-045",
    "Kailangan ko po ng visa extension.": "sv-immigration-046",
    "Kailangan ko po ng form.": "sv-immigration-047",
    "Kailangan ko po ng interpreter.": "sv-immigration-048",
    "Kailangan ko po ng bagong stamp.": "sv-immigration-049",
    "Kailangan ko po ng kopya ng pasaporte.": "sv-immigration-050",
    "Kailangan ko po ng malinaw na sagot.": "sv-immigration-051",
    "Kailangan ko po ng gabay.": "sv-immigration-052",
    "Saan po ako pwedeng kumuha ng form?": "sv-immigration-053",
    "Saan po ako pwedeng magbayad ng fee?": "sv-immigration-054",
    "Saan po ako pwedeng mag-extend ng visa?": "sv-immigration-055",
    "Saan po ako pwedeng magpasa ng dokumento?": "sv-immigration-056",
    "Saan po ako pwedeng magpa-interview?": "sv-immigration-057",
    "Saan po ako pwedeng kumuha ng stamp?": "sv-immigration-058",
    "Saan po ako pwedeng magparehistro?": "sv-immigration-059",
    "Saan po ako pwedeng magtanong?": "sv-immigration-060",
    "Saan po ako pwedeng tumawag?": "sv-immigration-061",
    "Saan po ako pwedeng maghintay?": "sv-immigration-062",
    "Magkano po ang visa fee?": "sv-immigration-063",
    "Magkano po ang extension fee?": "sv-immigration-064",
    "Magkano po ang express fee?": "sv-immigration-065",
    "Magkano po ang photo fee?": "sv-immigration-066",
    "Magkano po ang form?": "sv-immigration-067",
    "Magkano po ang re-entry permit?": "sv-immigration-068",
    "Gaano katagal po ang proseso?": "sv-immigration-069",
    "Gaano katagal po ang interview?": "sv-immigration-070",
    "Gaano katagal po ang paghihintay?": "sv-immigration-071",
    "Gaano katagal po ang pag-apruba?": "sv-immigration-072",
    "Gaano katagal po ang visa extension?": "sv-immigration-073",
    "Puwede po ba ninyong ulitin?": "sv-immigration-074",
    "Puwede po ba ninyong ipaliwanag?": "sv-immigration-075",
    "Puwede po ba ninyong tulungan ako?": "sv-immigration-076",
    "Puwede po ba ninyong tingnan ang pasaporte ko?": "sv-immigration-077",
    "Puwede po ba ninyong isulat?": "sv-immigration-078",
    "Puwede po ba ninyong sabihin ulit?": "sv-immigration-079",
    "Nasaan po ang visa counter?": "sv-immigration-080",
    "Nasaan po ang immigration office?": "sv-immigration-081",
    "Nasaan po ang cashier?": "sv-immigration-082",
    "Nasaan po ang form table?": "sv-immigration-083",
    "Nasaan po ang photo booth?": "sv-immigration-084",
    "Nasaan po ang waiting area?": "sv-immigration-085",
    "Nasaan po ang interview room?": "sv-immigration-086",
    "Nasaan po ang exit?": "sv-immigration-087",
    "Nasaan po ang arrival hall?": "sv-immigration-088",
    "Magandang araw po, opisyal.": "sv-immigration-089",
    "Turista po ako.": "sv-immigration-090",
    "Bisita po ako sa pamilya ko.": "sv-immigration-091",
    "Dalawang linggo po ako rito.": "sv-immigration-092",
    "Isang buwan po ako rito.": "sv-immigration-093",
    "Nasa bahay po ako ng kaibigan ko.": "sv-immigration-094",
    "Bababa po ako sa Cebu sa Lunes.": "sv-immigration-095",
    "Wala po akong dalang kahit ano bawal.": "sv-immigration-096",
    "Personal na gamit lang po ito.": "sv-immigration-097",
    "Regalo po ito para sa pamilya ko.": "sv-immigration-098",
    "Puwede po bang paki-timpla ng sagot?": "sv-immigration-099",
    "Hindi ko po masyadong naiintindihan.": "sv-immigration-100",
    "Puwede po bang ulitin ninyo?": "sv-immigration-101",
    "Sino po ang pwedeng makausap?": "sv-immigration-102",
    "May maghihintay po sa akin sa labas.": "sv-immigration-103",
    "Narito po ang address ng hotel ko.": "sv-immigration-104",
    "Narito po ang numero ng kaibigan ko.": "sv-immigration-105",
    "Ako po ay isang guro.": "sv-immigration-106",
    "Ako po ay isang negosyante.": "sv-immigration-107",
    "Nagbabakasyon po ako nang dalawang linggo.": "sv-immigration-108",
    "Uuwi po ako sa Biyernes.": "sv-immigration-109",
    "Pasensya po, may tanong ako.": "sv-immigration-110",
    "May bakanteng kuwarto po ba kayo?": "sv-hotel-031",
    "May kuwartong may dalawang kama po ba kayo?": "sv-hotel-032",
    "May extra bed po ba kayo?": "sv-hotel-033",
    "May tuwalya po ba kayo?": "sv-hotel-034",
    "May extra unan po ba kayo?": "sv-hotel-035",
    "May kumot po ba kayo?": "sv-hotel-036",
    "May sipilyo po ba kayo?": "sv-hotel-037",
    "May mainit na tubig po ba kayo?": "sv-hotel-038",
    "May password ng wifi po ba kayo?": "sv-hotel-039",
    "May shuttle service po ba kayo?": "sv-hotel-040",
    "May almusal po ba kayo?": "sv-hotel-041",
    "May late check-out po ba kayo?": "sv-hotel-042",
    "May sabon po ba kayo?": "sv-hotel-043",
    "May shampoo po ba kayo?": "sv-hotel-044",
    "May tsinelas po ba kayo?": "sv-hotel-045",
    "May kandado po ba kayo?": "sv-hotel-046",
    "Nasaan po ang restawran?": "sv-hotel-047",
    "Nasaan po ang swimming pool?": "sv-hotel-048",
    "Nasaan po ang gym?": "sv-hotel-049",
    "Nasaan po ang lobby?": "sv-hotel-050",
    "Nasaan po ang terasa?": "sv-hotel-051",
    "Nasaan po ang laundry area?": "sv-hotel-052",
    "Anong oras po ang check-in?": "sv-hotel-053",
    "Anong oras po ang pagbubukas ng swimming pool?": "sv-hotel-054",
    "Anong oras po ang pagbubukas ng gym?": "sv-hotel-055",
    "Puwede po ba akong mag-check in?": "sv-hotel-056",
    "Puwede po ba akong mag-check out nang maaga?": "sv-hotel-057",
    "Puwede po ba akong mag-late check out?": "sv-hotel-058",
    "Puwede po ba akong magpalit ng kuwarto?": "sv-hotel-059",
    "Puwede po ba akong magpadala ng pagkain?": "sv-hotel-060",
    "Puwede po ba akong magpatawag ng taxi?": "sv-hotel-061",
    "Puwede po ba akong humingi ng extra tuwalya?": "sv-hotel-062",
    "Puwede po ba akong humingi ng tahimik na kuwarto?": "sv-hotel-063",
    "Magkano po ang isang gabi?": "sv-hotel-064",
    "Magkano po ang extra bed?": "sv-hotel-065",
    "Magkano po ang almusal?": "sv-hotel-066",
    "Magkano po ang late check-out?": "sv-hotel-067",
    "Magkano po ang deposit?": "sv-hotel-068",
    "Magkano po ang parking?": "sv-hotel-069",
    "Puwede po ba ninyong dalhin ang bag ko sa kuwarto?": "sv-hotel-070",
    "Puwede po ba ninyong palitan ang tuwalya?": "sv-hotel-071",
    "Puwede po ba ninyong linisin ang kuwarto?": "sv-hotel-072",
    "Puwede po ba ninyong ayusin ang aircon?": "sv-hotel-073",
    "Puwede po ba ninyong tawagan ang taxi?": "sv-hotel-074",
    "Puwede po ba ninyong ihanda ang almusal?": "sv-hotel-075",
    "Puwede po ba ninyong alisin ang extra charge?": "sv-hotel-076",
    "Puwede po ba ninyong iwan ang bag ko?": "sv-hotel-077",
    "May aircon po ba sa kuwarto?": "sv-hotel-078",
    "May mainit na tubig po ba sa kuwarto?": "sv-hotel-079",
    "May wifi po ba sa kuwarto?": "sv-hotel-080",
    "May bintana po ba sa kuwarto?": "sv-hotel-081",
    "May TV po ba sa kuwarto?": "sv-hotel-082",
    "May kumot po ba sa kuwarto?": "sv-hotel-083",
    "May tuwalya po ba sa kuwarto?": "sv-hotel-084",
    "May lababo po ba sa kuwarto?": "sv-hotel-085",
    "May reserbasyon po ako.": "sv-hotel-086",
    "Narito po ang reserbasyon ko.": "sv-hotel-087",
    "Pangalan ko po ay Santos.": "sv-hotel-088",
    "Puwede po bang mag-check in na ako?": "sv-hotel-089",
    "May dalawang gabi po ako.": "sv-hotel-090",
    "Puwede po bang paki-keep ang bag ko?": "sv-hotel-091",
    "Puwede po ba bang malaman ang password ng wifi?": "sv-hotel-092",
    "Walang po tubig sa CR.": "sv-hotel-093",
    "May sira po ang ilaw.": "sv-hotel-094",
    "Wala po bang tuwalya ang kuwarto?": "sv-hotel-095",
    "Puwede po bang maglinis muna ng kuwarto?": "sv-hotel-096",
    "Puwede po bang paki-ayos ang kuwarto?": "sv-hotel-097",
    "May itlog po ba sa almusal?": "sv-hotel-098",
    "Puwede po bang mag-request ng extra kumot?": "sv-hotel-099",
    "Puwede po bang magpatawag ng taxi?": "sv-hotel-100",
    "Puwede po bang mag-iwan ng mensahe?": "sv-hotel-101",
    "May elevator po ba papunta sa kuwarto?": "sv-hotel-102",
    "Puwede po bang paki-hatid ang bag ko sa kuwarto?": "sv-hotel-103",
    "Nasa anong floor po ang kuwarto ko?": "sv-hotel-104",
    "Puwede po ba akong magbayad ngayon?": "sv-hotel-105",
    "Puwede po ba bang mag-check out nang tanghali?": "sv-hotel-106",
    "Puwede po ba bang paki-check ang bill ko?": "sv-hotel-107",
    "May deposit po ba?": "sv-hotel-108",
    "Puwede po bang magbayad gamit ang card?": "sv-hotel-109",
    "Puwede po bang mag-request ng smoking room?": "sv-hotel-110",
    "Puwede po bang mag-request ng non-smoking room?": "sv-hotel-111",
    "May view po ba ang kuwarto?": "sv-hotel-112",
    "Puwede po bang paki-check kung bakante ang kuwarto?": "sv-hotel-113",
    "Puwede po bang magpabukas ng bintana?": "sv-hotel-114",
    "Puwede po bang magpa-extend ng isang gabi?": "sv-hotel-115",
    "Ano po ang rekomendasyon ninyo?": "sv-restaurant-031",
    "Ano po ang best seller?": "sv-restaurant-032",
    "Ano po ang pinakamasarap ninyo?": "sv-restaurant-033",
    "Ano po ang almusal?": "sv-restaurant-034",
    "Ano po ang hapunan?": "sv-restaurant-035",
    "Ano po ang dessert?": "sv-restaurant-036",
    "Ano po ang inumin?": "sv-restaurant-037",
    "May mesa para sa dalawa po ba kayo?": "sv-restaurant-038",
    "May mesa para sa apat po ba kayo?": "sv-restaurant-039",
    "May menu po ba kayo?": "sv-restaurant-040",
    "May kanin po ba kayo?": "sv-restaurant-041",
    "May tubig po ba kayo?": "sv-restaurant-042",
    "May serbisyo po ba kayo?": "sv-restaurant-043",
    "May child seat po ba kayo?": "sv-restaurant-044",
    "May panghimagas po ba kayo?": "sv-restaurant-045",
    "May takeout box po ba kayo?": "sv-restaurant-046",
    "May sabaw po ba kayo?": "sv-restaurant-047",
    "Nasaan po ang lababo?": "sv-restaurant-048",
    "Nasaan po ang kusina?": "sv-restaurant-049",
    "Nasaan po ang labasan?": "sv-restaurant-050",
    "Nasaan po ang pintuan?": "sv-restaurant-051",
    "Gusto ko po ng adobo.": "sv-restaurant-052",
    "Gusto ko po ng sinigang.": "sv-restaurant-053",
    "Gusto ko po ng pancit.": "sv-restaurant-054",
    "Gusto ko po ng kanin.": "sv-restaurant-055",
    "Gusto ko po ng pandesal.": "sv-restaurant-056",
    "Gusto ko po ng isda.": "sv-restaurant-057",
    "Gusto ko po ng manok.": "sv-restaurant-058",
    "Gusto ko po ng itlog.": "sv-restaurant-059",
    "Gusto ko po ng gulay.": "sv-restaurant-060",
    "Gusto ko po ng prutas.": "sv-restaurant-061",
    "Gusto ko po ng mangga.": "sv-restaurant-062",
    "Gusto ko po ng saging.": "sv-restaurant-063",
    "Gusto ko po ng halo-halo.": "sv-restaurant-064",
    "Gusto ko po ng turon.": "sv-restaurant-065",
    "Gusto ko po ng lumpia.": "sv-restaurant-066",
    "Gusto ko po ng sopas.": "sv-restaurant-067",
    "Isang adobo po.": "sv-restaurant-068",
    "Isang sinigang po.": "sv-restaurant-069",
    "Isang pancit po.": "sv-restaurant-070",
    "Isang kanin po.": "sv-restaurant-071",
    "Isang isda po.": "sv-restaurant-072",
    "Isang manok po.": "sv-restaurant-073",
    "Isang itlog po.": "sv-restaurant-074",
    "Isang gulay po.": "sv-restaurant-075",
    "Isang prutas po.": "sv-restaurant-076",
    "Isang mangga po.": "sv-restaurant-077",
    "Isang saging po.": "sv-restaurant-078",
    "Isang halo-halo po.": "sv-restaurant-079",
    "Isang turon po.": "sv-restaurant-080",
    "Isang lumpia po.": "sv-restaurant-081",
    "Isang sopas po.": "sv-restaurant-082",
    "Puwede po ba akong mag-order?": "sv-restaurant-083",
    "Puwede po ba akong hingin ang menu?": "sv-restaurant-084",
    "Puwede po ba akong palitan ang order ko?": "sv-restaurant-085",
    "Puwede po ba akong ipakita ang resibo?": "sv-restaurant-086",
    "Puwede po ba akong bilihin ang natira?": "sv-restaurant-087",
    "Puwede po ba akong magbayad ng card?": "sv-restaurant-088",
    "Puwede po ba akong magbayad ng cash?": "sv-restaurant-089",
    "Puwede po ba akong umupo sa tabi ng bintana?": "sv-restaurant-090",
    "Puwede po ba kaming umupo rito?": "sv-restaurant-091",
    "May bakanteng mesa po ba?": "sv-restaurant-092",
    "Hinihintay po namin ang kaibigan namin.": "sv-restaurant-093",
    "Puwede po bang paki-linis ang mesa?": "sv-restaurant-094",
    "Ano po ang inirerekomenda ninyo?": "sv-restaurant-095",
    "Anong specialty po dito?": "sv-restaurant-096",
    "Matabang po ba ang sinigang?": "sv-restaurant-097",
    "Maanghang po ba ito?": "sv-restaurant-098",
    "Puwede po bang hindi masyadong maanghang?": "sv-restaurant-099",
    "Puwede po bang walang sibuyas?": "sv-restaurant-100",
    "Puwede po bang extra kanin?": "sv-restaurant-101",
    "Puwede po bang paki-hatid ang tubig?": "sv-restaurant-102",
    "Puwede po bang paki-abot ang menu?": "sv-restaurant-103",
    "Isang serbesa po, please.": "sv-restaurant-104",
    "Puwede po bang paki-split ang bayad?": "sv-restaurant-105",
    "Puwede po bang magbayad kami nang hiwalay?": "sv-restaurant-106",
    "Bayaan po ninyo ang sukli.": "sv-restaurant-107",
    "Puwede po bang paki-balot ang natira?": "sv-restaurant-108",
    "Masarap po ang pagkain!": "sv-restaurant-109",
    "Puwede po bang paki-ayos ang order ko?": "sv-restaurant-110",
    "Hindi po ito ang order ko.": "sv-restaurant-111",
    "Wala pa po ang order namin.": "sv-restaurant-112",
    "Puwede po bang mas mabilis?": "sv-restaurant-113",
    "May dessert po ba?": "sv-restaurant-114",
    "Wala na po bang ibang pagkain?": "sv-restaurant-115",
    "Pupunta po ako sa Maynila.": "sv-taxi-026",
    "Pupunta po ako sa Makati.": "sv-taxi-027",
    "Pupunta po ako sa Quezon City.": "sv-taxi-028",
    "Pupunta po ako sa BGC.": "sv-taxi-029",
    "Pupunta po ako sa Pasay.": "sv-taxi-030",
    "Pupunta po ako sa paliparan.": "sv-taxi-031",
    "Pupunta po ako sa Terminal 3.": "sv-taxi-032",
    "Pupunta po ako sa MOA.": "sv-taxi-033",
    "Pupunta po ako sa Quiapo.": "sv-taxi-034",
    "Pupunta po ako sa Intramuros.": "sv-taxi-035",
    "Pupunta po ako sa Tagaytay.": "sv-taxi-036",
    "Pupunta po ako sa Antipolo.": "sv-taxi-037",
    "Pupunta po ako sa Ayala.": "sv-taxi-038",
    "Pupunta po ako sa Ortigas.": "sv-taxi-039",
    "Pupunta po ako sa Binondo.": "sv-taxi-040",
    "Pupunta po ako sa Divisoria.": "sv-taxi-041",
    "Pupunta po ako sa Pasig.": "sv-taxi-042",
    "Pupunta po ako sa Mandaluyong.": "sv-taxi-043",
    "Magkano po papuntang Maynila?": "sv-taxi-044",
    "Magkano po papuntang Makati?": "sv-taxi-045",
    "Magkano po papuntang Quezon City?": "sv-taxi-046",
    "Magkano po papuntang BGC?": "sv-taxi-047",
    "Magkano po papuntang Pasay?": "sv-taxi-048",
    "Magkano po papuntang paliparan?": "sv-taxi-049",
    "Magkano po papuntang Terminal 3?": "sv-taxi-050",
    "Magkano po papuntang MOA?": "sv-taxi-051",
    "Magkano po papuntang Quiapo?": "sv-taxi-052",
    "Magkano po papuntang Intramuros?": "sv-taxi-053",
    "Magkano po papuntang Tagaytay?": "sv-taxi-054",
    "Magkano po papuntang Antipolo?": "sv-taxi-055",
    "Magkano po papuntang Ayala?": "sv-taxi-056",
    "Magkano po papuntang Ortigas?": "sv-taxi-057",
    "Magkano po papuntang Binondo?": "sv-taxi-058",
    "Magkano po papuntang Divisoria?": "sv-taxi-059",
    "Magkano po papuntang Pasig?": "sv-taxi-060",
    "Magkano po papuntang Mandaluyong?": "sv-taxi-061",
    "Puwede po ba sa Maynila?": "sv-taxi-062",
    "Puwede po ba sa Makati?": "sv-taxi-063",
    "Puwede po ba sa Quezon City?": "sv-taxi-064",
    "Puwede po ba sa BGC?": "sv-taxi-065",
    "Puwede po ba sa Pasay?": "sv-taxi-066",
    "Puwede po ba sa paliparan?": "sv-taxi-067",
    "Puwede po ba sa Terminal 3?": "sv-taxi-068",
    "Puwede po ba sa MOA?": "sv-taxi-069",
    "Puwede po ba sa Quiapo?": "sv-taxi-070",
    "Puwede po ba sa Intramuros?": "sv-taxi-071",
    "Puwede po ba sa Tagaytay?": "sv-taxi-072",
    "Puwede po ba sa Antipolo?": "sv-taxi-073",
    "Puwede po ba sa Ayala?": "sv-taxi-074",
    "Puwede po ba sa Ortigas?": "sv-taxi-075",
    "Puwede po ba sa Binondo?": "sv-taxi-076",
    "Puwede po ba sa Divisoria?": "sv-taxi-077",
    "Puwede po ba sa Pasig?": "sv-taxi-078",
    "Puwede po ba sa Mandaluyong?": "sv-taxi-079",
    "Gaano katagal po papuntang Maynila?": "sv-taxi-080",
    "Gaano katagal po papuntang Makati?": "sv-taxi-081",
    "Gaano katagal po papuntang Quezon City?": "sv-taxi-082",
    "Gaano katagal po papuntang BGC?": "sv-taxi-083",
    "Gaano katagal po papuntang Pasay?": "sv-taxi-084",
    "Gaano katagal po papuntang paliparan?": "sv-taxi-085",
    "Gaano katagal po papuntang Terminal 3?": "sv-taxi-086",
    "Gaano katagal po papuntang MOA?": "sv-taxi-087",
    "Gaano katagal po papuntang Quiapo?": "sv-taxi-088",
    "Gaano katagal po papuntang Intramuros?": "sv-taxi-089",
    "Gaano katagal po papuntang Tagaytay?": "sv-taxi-090",
    "Gaano katagal po papuntang Antipolo?": "sv-taxi-091",
    "Gaano katagal po papuntang Ayala?": "sv-taxi-092",
    "Gaano katagal po papuntang Ortigas?": "sv-taxi-093",
    "Gaano katagal po papuntang Binondo?": "sv-taxi-094",
    "Gaano katagal po papuntang Divisoria?": "sv-taxi-095",
    "Gaano katagal po papuntang Pasig?": "sv-taxi-096",
    "Gaano katagal po papuntang Mandaluyong?": "sv-taxi-097",
    "Saan po ako bababa para sa Maynila?": "sv-taxi-098",
    "Saan po ako bababa para sa Makati?": "sv-taxi-099",
    "Saan po ako bababa para sa Quezon City?": "sv-taxi-100",
    "Saan po ako bababa para sa BGC?": "sv-taxi-101",
    "Saan po ako bababa para sa Pasay?": "sv-taxi-102",
    "Saan po ako bababa para sa paliparan?": "sv-taxi-103",
    "Saan po ako bababa para sa Terminal 3?": "sv-taxi-104",
    "Saan po ako bababa para sa MOA?": "sv-taxi-105",
    "Saan po ako bababa para sa Quiapo?": "sv-taxi-106",
    "Saan po ako bababa para sa Intramuros?": "sv-taxi-107",
    "Saan po ako bababa para sa Tagaytay?": "sv-taxi-108",
    "Saan po ako bababa para sa Antipolo?": "sv-taxi-109",
    "Saan po ako bababa para sa Ayala?": "sv-taxi-110",
    "Gusto ko po ng kape.": "sv-cafe-026",
    "Gusto ko po ng tsaa.": "sv-cafe-027",
    "Gusto ko po ng tubig.": "sv-cafe-028",
    "Gusto ko po ng gatas.": "sv-cafe-029",
    "Gusto ko po ng juice.": "sv-cafe-030",
    "Gusto ko po ng softdrinks.": "sv-cafe-031",
    "Gusto ko po ng tsokolate.": "sv-cafe-032",
    "Gusto ko po ng buko juice.": "sv-cafe-033",
    "Gusto ko po ng iced tea.": "sv-cafe-034",
    "Gusto ko po ng milk tea.": "sv-cafe-035",
    "Gusto ko po ng kapeng barako.": "sv-cafe-036",
    "Gusto ko po ng lemonade.": "sv-cafe-037",
    "Isang kape po.": "sv-cafe-038",
    "Isang tsaa po.": "sv-cafe-039",
    "Isang tubig po.": "sv-cafe-040",
    "Isang gatas po.": "sv-cafe-041",
    "Isang juice po.": "sv-cafe-042",
    "Isang softdrinks po.": "sv-cafe-043",
    "Isang tsokolate po.": "sv-cafe-044",
    "Isang buko juice po.": "sv-cafe-045",
    "Isang iced tea po.": "sv-cafe-046",
    "Isang milk tea po.": "sv-cafe-047",
    "Isang kapeng barako po.": "sv-cafe-048",
    "Isang lemonade po.": "sv-cafe-049",
    "May wifi po ba kayo?": "sv-cafe-050",
    "May socket po ba kayo?": "sv-cafe-051",
    "May creamer po ba kayo?": "sv-cafe-052",
    "May asukal po ba kayo?": "sv-cafe-053",
    "May cake po ba kayo?": "sv-cafe-054",
    "May sandwich po ba kayo?": "sv-cafe-055",
    "May pasta po ba kayo?": "sv-cafe-056",
    "May gatas po ba kayo?": "sv-cafe-057",
    "May straw po ba kayo?": "sv-cafe-058",
    "Puwede po ba konting yelo lang?": "sv-cafe-059",
    "Puwede po ba extra shot ng espresso?": "sv-cafe-060",
    "Puwede po ba walang asukal?": "sv-cafe-061",
    "Puwede po ba malamig na kape?": "sv-cafe-062",
    "Puwede po ba mainit na tsaa?": "sv-cafe-063",
    "Puwede po ba takeout?": "sv-cafe-064",
    "Puwede po ba ihiwalay ang yelo?": "sv-cafe-065",
    "Puwede po ba dalawang baso?": "sv-cafe-066",
    "Nasaan po ang counter?": "sv-cafe-067",
    "Nasaan po ang sulok na mesa?": "sv-cafe-068",
    "Nasaan po ang socket?": "sv-cafe-069",
    "Ano po ang pinakamasarap na kape?": "sv-cafe-070",
    "Ano po ang size ng cup?": "sv-cafe-071",
    "Ano po ang flavor ng kape?": "sv-cafe-072",
    "Ano po ang pinakamalaking cup?": "sv-cafe-073",
    "May tsaa po ba kayo?": "sv-cafe-074",
    "May tsokolate po ba kayo?": "sv-cafe-075",
    "May cookies po ba kayo?": "sv-cafe-076",
    "May pie po ba kayo?": "sv-cafe-077",
    "May prutas po ba kayo?": "sv-cafe-078",
    "Puwede po ba sugar-free?": "sv-cafe-079",
    "Puwede po ba konting gatas lang?": "sv-cafe-080",
    "Puwede po ba extra yelo?": "sv-cafe-081",
    "Puwede po ba mainit na tubig?": "sv-cafe-082",
    "Puwede po ba walang cream?": "sv-cafe-083",
    "Puwede po ba paki-init ang kape?": "sv-cafe-084",
    "Isang lemon tea po.": "sv-cafe-085",
    "Isang green tea po.": "sv-cafe-086",
    "Isang chai po.": "sv-cafe-087",
    "Isang americano po.": "sv-cafe-088",
    "Isang mocha po.": "sv-cafe-089",
    "Isang macchiato po.": "sv-cafe-090",
    "Isang flat white po.": "sv-cafe-091",
    "Isang affogato po.": "sv-cafe-092",
    "Gusto ko po ng lemon tea.": "sv-cafe-093",
    "Gusto ko po ng green tea.": "sv-cafe-094",
    "Gusto ko po ng chai.": "sv-cafe-095",
    "Gusto ko po ng americano.": "sv-cafe-096",
    "Gusto ko po ng mocha.": "sv-cafe-097",
    "Gusto ko po ng macchiato.": "sv-cafe-098",
    "Gusto ko po ng flat white.": "sv-cafe-099",
    "Gusto ko po ng affogato.": "sv-cafe-100",
    "May croissant po ba kayo?": "sv-cafe-101",
    "May muffin po ba kayo?": "sv-cafe-102",
    "May ice cream po ba kayo?": "sv-cafe-103",
    "May brownies po ba kayo?": "sv-cafe-104",
    "May pandesal po ba kayo?": "sv-cafe-105",
    "Puwede po ba paki-lagay sa takip?": "sv-cafe-106",
    "Puwede po ba dalawang straw?": "sv-cafe-107",
    "Puwede po ba paki-hiwalay ang kape at gatas?": "sv-cafe-108",
    "Puwede po ba extra cup?": "sv-cafe-109",
    "Puwede po ba paki-lagyan ng cinnamon?": "sv-cafe-110",
    "Pauna na po, aalis na po ako.": "pt-p-17-ex1",
    "Pauna na po, tatawag po ako sa ibang opisina.": "pt-p-17-ex2",
    "Pahintulutan po ninyong ipakilala ko ang aming kumpanya.": "pt-p-18-ex1",
    "Pahintulutan po ninyong magbigay ako ng paliwanag.": "pt-p-18-ex2",
    "Tungkol po sa pulong, bukas po ang aming iskedyul.": "pt-p-19-ex1",
    "Tungkol po sa bayad, natanggap na po namin.": "pt-p-19-ex2",
    "Ayon po sa kontrata, tatlong buwan ang palugit.": "pt-p-20-ex1",
    "Ayon po sa ahensya, aprubado na ang aplikasyon.": "pt-p-20-ex2",
    "Ako po si Liza Santos, mula sa Tanggapan ng Turismo.": "pt-p-21-ex1",
    "Ako po si Mark Tan, mula sa Kumpanya ng mga Prutas.": "pt-p-21-ex2",
    "Nais ko po sanang makipag-usap kay Ginong Lim.": "pt-p-22-ex1",
    "Nais ko po sanang makipag-usap kay Doktora Reyes.": "pt-p-22-ex2",
    "Nandito po ba si Ginang Santos?": "pt-p-23-ex1",
    "Nandito po ba ang manager ninyo?": "pt-p-23-ex2",
    "Pwede po bang mag-iwan ng mensahe para sa amo ninyo?": "pt-p-24-ex1",
    "Pwede po bang mag-iwan ng mensahe kahit maikli?": "pt-p-24-ex2",
    "Pakisabi po kay Ginoong Cruz na tumawag ako.": "pt-p-25-ex1",
    "Pakisabi po kay Ate na nasa labas ako.": "pt-p-25-ex2",
    "Nagpadala po ako ng ulat kahapon.": "pt-p-26-ex1",
    "Nagpadala po ako ng email sa inyong tanggapan.": "pt-p-26-ex2",
    "Natanggap po ba ninyo ang liham ko?": "pt-p-27-ex1",
    "Natanggap po ba ninyo ang huling bayad?": "pt-p-27-ex2",
    "Ipinapaalala ko po ang pulong bukas.": "pt-p-28-ex1",
    "Ipinapaalala ko po ang inyong appointment.": "pt-p-28-ex2",
    "May tanong po ako tungkol sa bayad.": "pt-p-29-ex1",
    "May tanong po ako tungkol sa iskedyul.": "pt-p-29-ex2",
    "Handa po akong tumulong sa inyong proyekto.": "pt-p-30-ex1",
    "Handa po akong magsimula bukas ng umaga.": "pt-p-30-ex2",
    "Sino po ang mahahanap ko tungkol sa reserbasyon?": "pt-p-31-ex1",
    "Sino po ang mahahanap ko tungkol sa bayad?": "pt-p-31-ex2",
    "Pwede po ba nating ilipat ang pulong sa Huwebes?": "pt-p-32-ex1",
    "Pwede po ba nating ilipat ang appointment sa Lunes?": "pt-p-32-ex2",
    "Anong oras po ang mainam para sa inyong pagbisita?": "pt-p-33-ex1",
    "Anong oras po ang mainam para sa pagsusuri?": "pt-p-33-ex2",
    "Ipapasa ko po ang ulat bago ang alas-singko.": "pt-p-34-ex1",
    "Ipapasa ko po ang aplikasyon bago ang Biyernes.": "pt-p-34-ex2",
    "Paumanhin po, hindi po ako makakarating sa pulong.": "pt-p-35-ex1",
    "Paumanhin po, hindi po ako makakarating sa handaan.": "pt-p-35-ex2",
    "Salamat po sa inyong pasensya.": "pt-p-36-ex1",
    "Salamat po sa inyong mabilis na pagtugon.": "pt-p-36-ex2",
    "Salamat po sa mabilis na aksyon.": "pt-p-37-ex1",
    "Salamat po sa mabilis na pagpapadala.": "pt-p-37-ex2",
    "Nagagalak po akong malaman na aprubado ang proyekto.": "pt-p-38-ex1",
    "Nagagalak po akong makasama sa inyong koponan.": "pt-p-38-ex2",
    "Inaasahan ko po ang inyong sagot.": "pt-p-39-ex1",
    "Inaasahan ko po ang ating muling pagkikita.": "pt-p-39-ex2",
    "Ipagpaumanhin po ninyo ang aking pagkaantala.": "pt-p-40-ex1",
    "Ipagpaumanhin po ninyo ang abalang araw namin.": "pt-p-40-ex2",
    "Kung may katanungan po kayo, tawagan po ninyo ako.": "pt-p-41-ex1",
    "Kung may katanungan po kayo, mag-email po kayo.": "pt-p-41-ex2",
    "Maaari po ba ninyong kumpirmahin ang booking ko?": "pt-p-42-ex1",
    "Maaari po ba ninyong kumpirmahin ang presyo?": "pt-p-42-ex2",
    "Nakalakip po ang aking resume.": "pt-p-43-ex1",
    "Nakalakip po ang larawan ng produkto.": "pt-p-43-ex2",
    "Nasa ibaba po ang mga detalye ng bayad.": "pt-p-44-ex1",
    "Nasa ibaba po ang aking impormasyon.": "pt-p-44-ex2",
    "Magandang araw po sa inyong lahat, salamat sa pagdalo.": "pt-p-45-ex1",
    "Magandang araw po sa inyong lahat, narito po ang aming ulat.": "pt-p-45-ex2",
    "Iminumungkahi ko po ang bagong iskedyul.": "pt-p-46-ex1",
    "Iminumungkahi ko po ang mas mababang presyo.": "pt-p-46-ex2",
    "Sa aking opinyon, maganda ang iyong plano.": "pt-p-47-ex1",
    "Sa aking opinyon, mas mainam na maghintay tayo.": "pt-p-47-ex2",
    "Sang-ayon po ako sa inyong mungkahi.": "pt-p-48-ex1",
    "Sang-ayon po ako sa bagong patakaran.": "pt-p-48-ex2",
    "Hindi po ako lubos na sang-ayon sa desisyong iyon.": "pt-p-49-ex1",
    "Hindi po ako lubos na sang-ayon sa halaga.": "pt-p-49-ex2",
    "Maaari po ba ninyong ipaliwanag ang kontrata?": "pt-p-50-ex1",
    "Maaari po ba ninyong ipaliwanag ang proseso?": "pt-p-50-ex2",
    "Ulitin po natin ang mga detalye ng proyekto.": "pt-p-51-ex1",
    "Ulitin po natin ang ating napag-usapan.": "pt-p-51-ex2",
    "May mungkahi po ba kayo tungkol sa gastusin?": "pt-p-52-ex1",
    "May mungkahi po ba kayo tungkol sa iskedyul?": "pt-p-52-ex2",
    "Pag-uusapan po natin ang bayad sa pulong.": "pt-p-53-ex1",
    "Pag-uusapan po natin ang plano sa Lunes.": "pt-p-53-ex2",
    "Tungkol po sa iskedyul, nabago po ang oras natin.": "pt-p-54-ex1",
    "Tungkol po sa iskedyul, bukas na po tayo magkikita.": "pt-p-54-ex2",
    "Kailangan po nating tapusin ang ulat ngayon.": "pt-p-55-ex1",
    "Kailangan po nating magpulong muli.": "pt-p-55-ex2",
    "Ako po ang bahala sa dokumento.": "pt-p-56-ex1",
    "Ako po ang bahala sa mga bisita.": "pt-p-56-ex2",
    "Ipapaalam ko po sa inyo ang desisyon bukas.": "pt-p-57-ex1",
    "Ipapaalam ko po sa inyo ang oras ng pulong.": "pt-p-57-ex2",
    "Pasensya po, may korreksyon ako sa presyo.": "pt-p-58-ex1",
    "Pasensya po, may korreksyon ako sa petsa.": "pt-p-58-ex2",
    "Tapos na po ang paghahanda sa handaan.": "pt-p-59-ex1",
    "Tapos na po ang ulat para sa inyo.": "pt-p-59-ex2",
    "Susunod po nating pag-usapan ang badyet.": "pt-p-60-ex1",
    "Susunod po nating pag-usapan ang iskedyul.": "pt-p-60-ex2",
    "Paumanhin po, mayroon po ba kayong ballpen?": "pt-p-61-ex1",
    "Paumanhin po, mayroon po ba kayong mapa?": "pt-p-61-ex2",
    "Paumanhin po, saan po ang botika?": "pt-p-62-ex1",
    "Paumanhin po, saan po ang istasyon?": "pt-p-62-ex2",
    "Pakisuyo po, buksan po ninyo ang pinto.": "pt-p-63-ex1",
    "Pakisuyo po, ituro po ninyo ang daan.": "pt-p-63-ex2",
    "Ate, pahingi po ng isang tasa ng kape.": "pt-p-64-ex1",
    "Ate, pahingi po ng extra na kanin.": "pt-p-64-ex2",
    "Tatangkilikin po namin ang inyong kainan.": "pt-p-65-ex1",
    "Tatangkilikin po namin ang inyong tindahan.": "pt-p-65-ex2",
    "Ang ganda po ng bahay ninyo.": "pt-p-66-ex1",
    "Ang ganda po ng tanim ninyo.": "pt-p-66-ex2",
    "Napakasarap po ng adobo ninyo.": "pt-p-67-ex1",
    "Napakasarap po ng kakanin ninyo.": "pt-p-67-ex2",
    "Salamat po at napakabait ninyo sa amin.": "pt-p-68-ex1",
    "Salamat po at napakabait ninyo sa mga bata.": "pt-p-68-ex2",
    "Hindi po ako sigurado kung bukas ang tindahan.": "pt-p-69-ex1",
    "Hindi po ako sigurado kung tama ang direksyon.": "pt-p-69-ex2",
    "Magtanong po sana ako tungkol sa presyo.": "pt-p-70-ex1",
    "Magtanong po sana ako tungkol sa tricycle.": "pt-p-70-ex2",
    "Paumanhin po sa istorbo, pwede po ba akong magtanong?": "pt-p-71-ex1",
    "Paumanhin po sa istorbo, nasaan po ang kalsada?": "pt-p-71-ex2",
    "Pwede po ba kaming maupo rito sa harap?": "pt-p-72-ex1",
    "Pwede po ba kaming maupo rito habang naghihintay?": "pt-p-72-ex2",
    "Pwede po ba akong dumaan sa gitna ninyo?": "pt-p-73-ex1",
    "Pwede po ba akong dumaan sa pila?": "pt-p-73-ex2",
    "Pakiabot po ang tubig, salamat po.": "pt-p-74-ex1",
    "Pakiabot po ang menu, salamat po.": "pt-p-74-ex2",
    "Pakihatid po ako sa paliparan, salamat po.": "pt-p-75-ex1",
    "Pakihatid po ako sa ospital, salamat po.": "pt-p-75-ex2",
    "Pakihintay po ako ng limang minuto.": "pt-p-76-ex1",
    "Pakihintay po ako ng kaunti.": "pt-p-76-ex2",
    "Pakisamahan po ako hanggang sa sakayan.": "pt-p-77-ex1",
    "Pakisamahan po ako hanggang sa lobby.": "pt-p-77-ex2",
    "Pwede po ba akong magtanong tungkol sa ruta?": "pt-p-78-ex1",
    "Pwede po ba akong magtanong sa inyong tungkulin?": "pt-p-78-ex2",
    "Huwag po kayong mag-alala, maayos ang lahat.": "pt-p-79-ex1",
    "Huwag po kayong mag-alala, ako ang bahala.": "pt-p-79-ex2",
    "Ingat po kayo sa daan.": "pt-p-80-ex1",
    "Ingat po kayo sa biyahe ninyo.": "pt-p-80-ex2",
    "Ano po ang maipaglilingkod ko sa inyo ngayon?": "pt-p-81-ex1",
    "Ano po ang maipaglilingkod ko sa inyo, Ginang?": "pt-p-81-ex2",
    "Sandali lang po, titingnan ko ang stock.": "pt-p-82-ex1",
    "Sandali lang po, tatawagin ko ang manager.": "pt-p-82-ex2",
    "Pasensya po sa paghihintay, mahaba ang pila.": "pt-p-83-ex1",
    "Pasensya po sa paghihintay, darating na siya.": "pt-p-83-ex2",
    "Salamat po sa pagtitiwala sa aming kumpanya.": "pt-p-84-ex1",
    "Salamat po sa pagtitiwala, ingat po kayo.": "pt-p-84-ex2",
    "Ipapadala po namin ang order sa Lunes.": "pt-p-85-ex1",
    "Ipapadala po namin ang resibo sa email.": "pt-p-85-ex2",
    "May halaga po na limandaang piso ang tray.": "pt-p-86-ex1",
    "May halaga po na isandaang piso ang deliveri.": "pt-p-86-ex2",
    "May kasamang drinks ang meal.": "pt-p-87-ex1",
    "May kasamang towel ang kuwarto.": "pt-p-87-ex2",
    "Tumanggap po kami ng cash at card.": "pt-p-89-ex1",
    "Tumanggap po kami ng bank transfer.": "pt-p-89-ex2",
    "Narito po ang inyong resibo.": "pt-p-90-ex1",
    "Narito po ang inyong order.": "pt-p-90-ex2",
    "Paki-check po ang sukli bago umalis.": "pt-p-91-ex1",
    "Paki-check po ang bagahe bago umalis.": "pt-p-91-ex2",
    "Kung may problema po, tumawag po kayo agad.": "pt-p-92-ex1",
    "Kung may problema po, ipaalam po ninyo sa amin.": "pt-p-92-ex2",
    "Ipaaabot po ninyo sa akin ang inyong sagot.": "pt-p-93-ex1",
    "Ipaaabot po ninyo sa akin ang problema.": "pt-p-93-ex2",
    "Handa po kaming tumulong sa inyong proyekto.": "pt-p-94-ex1",
    "Handa po kaming tumulong sa mga bisita.": "pt-p-94-ex2",
    "Nilulutas na po namin ang problema sa sistema.": "pt-p-95-ex1",
    "Nilulutas na po namin ang kakulangan ng stock.": "pt-p-95-ex2",
    "Paumanhin po sa abala, sandali po lamang.": "pt-p-96-ex1",
    "Paumanhin po sa abala, ibabalik po namin ang bayad.": "pt-p-96-ex2",
    "Salamat po at magandang araw po sa inyo, tita.": "pt-p-97-ex1",
    "Salamat po at magandang araw po sa inyo, mga bisita.": "pt-p-97-ex2",
    "Huwag po ninyong kalimutang dalhin ang resibo.": "pt-p-98-ex1",
    "Huwag po ninyong kalimutang magdala ng payong.": "pt-p-98-ex2",
    "Pwede po ba ninyong ipaalam sa akin ang oras?": "pt-p-99-ex1",
    "Pwede po ba ninyong ipaalam sa akin ang presyo?": "pt-p-99-ex2",
    "Maraming salamat po at hanggang sa muli, Ginang Santos.": "pt-p-100-ex1",
    "Maraming salamat po at hanggang sa muli, mga kaibigan.": "pt-p-100-ex2",
    "Ako ay maganda.": "pt-b-101-ex1",
    "Oo, ako ay maganda nga.": "pt-b-101-ex2",
    "Ako ay mabait.": "pt-b-102-ex1",
    "Oo, ako ay mabait nga.": "pt-b-102-ex2",
    "Ako ay mabilis.": "pt-b-103-ex1",
    "Oo, ako ay mabilis nga.": "pt-b-103-ex2",
    "Ako ay mabagal.": "pt-b-104-ex1",
    "Oo, ako ay mabagal nga.": "pt-b-104-ex2",
    "Ako ay malaki.": "pt-b-105-ex1",
    "Oo, ako ay malaki nga.": "pt-b-105-ex2",
    "Ako ay maliit.": "pt-b-106-ex1",
    "Oo, ako ay maliit nga.": "pt-b-106-ex2",
    "Ako ay mataas.": "pt-b-107-ex1",
    "Oo, ako ay mataas nga.": "pt-b-107-ex2",
    "Ako ay mababa.": "pt-b-108-ex1",
    "Oo, ako ay mababa nga.": "pt-b-108-ex2",
    "Ako ay mahaba.": "pt-b-109-ex1",
    "Oo, ako ay mahaba nga.": "pt-b-109-ex2",
    "Ako ay maikli.": "pt-b-110-ex1",
    "Oo, ako ay maikli nga.": "pt-b-110-ex2",
    "Ako ay mainit.": "pt-b-111-ex1",
    "Oo, ako ay mainit nga.": "pt-b-111-ex2",
    "Ako ay malamig.": "pt-b-112-ex1",
    "Oo, ako ay malamig nga.": "pt-b-112-ex2",
    "Ako ay malinis.": "pt-b-113-ex1",
    "Oo, ako ay malinis nga.": "pt-b-113-ex2",
    "Ako ay marumi.": "pt-b-114-ex1",
    "Oo, ako ay marumi nga.": "pt-b-114-ex2",
    "Ako ay mahal.": "pt-b-115-ex1",
    "Oo, ako ay mahal nga.": "pt-b-115-ex2",
    "Ako ay mura.": "pt-b-116-ex1",
    "Oo, ako ay mura nga.": "pt-b-116-ex2",
    "Ako ay masarap.": "pt-b-117-ex1",
    "Oo, ako ay masarap nga.": "pt-b-117-ex2",
    "Ako ay matamis.": "pt-b-118-ex1",
    "Oo, ako ay matamis nga.": "pt-b-118-ex2",
    "Ako ay maasim.": "pt-b-119-ex1",
    "Oo, ako ay maasim nga.": "pt-b-119-ex2",
    "Ako ay maanghang.": "pt-b-120-ex1",
    "Oo, ako ay maanghang nga.": "pt-b-120-ex2",
    "Ako ay malakas.": "pt-b-121-ex1",
    "Oo, ako ay malakas nga.": "pt-b-121-ex2",
    "Ako ay mahina.": "pt-b-122-ex1",
    "Oo, ako ay mahina nga.": "pt-b-122-ex2",
    "Ako ay bago.": "pt-b-123-ex1",
    "Oo, ako ay bago nga.": "pt-b-123-ex2",
    "Ako ay luma.": "pt-b-124-ex1",
    "Oo, ako ay luma nga.": "pt-b-124-ex2",
    "Ako ay masaya.": "pt-b-125-ex1",
    "Oo, ako ay masaya nga.": "pt-b-125-ex2",
    "Ako ay malungkot.": "pt-b-126-ex1",
    "Oo, ako ay malungkot nga.": "pt-b-126-ex2",
    "Ako ay magaling.": "pt-b-127-ex1",
    "Oo, ako ay magaling nga.": "pt-b-127-ex2",
    "Ako ay mahusay.": "pt-b-128-ex1",
    "Oo, ako ay mahusay nga.": "pt-b-128-ex2",
    "Ako ay madali.": "pt-b-129-ex1",
    "Oo, ako ay madali nga.": "pt-b-129-ex2",
    "Ako ay mahirap.": "pt-b-130-ex1",
    "Oo, ako ay mahirap nga.": "pt-b-130-ex2",
    "Ikaw ay maganda.": "pt-b-131-ex1",
    "Oo, ikaw ay maganda nga.": "pt-b-131-ex2",
    "Ikaw ay mabait.": "pt-b-132-ex1",
    "Oo, ikaw ay mabait nga.": "pt-b-132-ex2",
    "Ikaw ay mabilis.": "pt-b-133-ex1",
    "Oo, ikaw ay mabilis nga.": "pt-b-133-ex2",
    "Ikaw ay mabagal.": "pt-b-134-ex1",
    "Oo, ikaw ay mabagal nga.": "pt-b-134-ex2",
    "Ikaw ay malaki.": "pt-b-135-ex1",
    "Oo, ikaw ay malaki nga.": "pt-b-135-ex2",
    "Ikaw ay maliit.": "pt-b-136-ex1",
    "Oo, ikaw ay maliit nga.": "pt-b-136-ex2",
    "Ikaw ay mataas.": "pt-b-137-ex1",
    "Oo, ikaw ay mataas nga.": "pt-b-137-ex2",
    "Ikaw ay mababa.": "pt-b-138-ex1",
    "Oo, ikaw ay mababa nga.": "pt-b-138-ex2",
    "Ikaw ay mahaba.": "pt-b-139-ex1",
    "Oo, ikaw ay mahaba nga.": "pt-b-139-ex2",
    "Ikaw ay maikli.": "pt-b-140-ex1",
    "Oo, ikaw ay maikli nga.": "pt-b-140-ex2",
    "Ikaw ay mainit.": "pt-b-141-ex1",
    "Oo, ikaw ay mainit nga.": "pt-b-141-ex2",
    "Ikaw ay malamig.": "pt-b-142-ex1",
    "Oo, ikaw ay malamig nga.": "pt-b-142-ex2",
    "Ikaw ay malinis.": "pt-b-143-ex1",
    "Oo, ikaw ay malinis nga.": "pt-b-143-ex2",
    "Ikaw ay marumi.": "pt-b-144-ex1",
    "Oo, ikaw ay marumi nga.": "pt-b-144-ex2",
    "Ikaw ay mahal.": "pt-b-145-ex1",
    "Oo, ikaw ay mahal nga.": "pt-b-145-ex2",
    "Ikaw ay mura.": "pt-b-146-ex1",
    "Oo, ikaw ay mura nga.": "pt-b-146-ex2",
    "Ikaw ay masarap.": "pt-b-147-ex1",
    "Oo, ikaw ay masarap nga.": "pt-b-147-ex2",
    "Ikaw ay matamis.": "pt-b-148-ex1",
    "Oo, ikaw ay matamis nga.": "pt-b-148-ex2",
    "Ikaw ay maasim.": "pt-b-149-ex1",
    "Oo, ikaw ay maasim nga.": "pt-b-149-ex2",
    "Ikaw ay maanghang.": "pt-b-150-ex1",
    "Oo, ikaw ay maanghang nga.": "pt-b-150-ex2",
    "Ikaw ay malakas.": "pt-b-151-ex1",
    "Oo, ikaw ay malakas nga.": "pt-b-151-ex2",
    "Ikaw ay mahina.": "pt-b-152-ex1",
    "Oo, ikaw ay mahina nga.": "pt-b-152-ex2",
    "Ikaw ay bago.": "pt-b-153-ex1",
    "Oo, ikaw ay bago nga.": "pt-b-153-ex2",
    "Ikaw ay luma.": "pt-b-154-ex1",
    "Oo, ikaw ay luma nga.": "pt-b-154-ex2",
    "Ikaw ay masaya.": "pt-b-155-ex1",
    "Oo, ikaw ay masaya nga.": "pt-b-155-ex2",
    "Ikaw ay malungkot.": "pt-b-156-ex1",
    "Oo, ikaw ay malungkot nga.": "pt-b-156-ex2",
    "Ikaw ay magaling.": "pt-b-157-ex1",
    "Oo, ikaw ay magaling nga.": "pt-b-157-ex2",
    "Ikaw ay mahusay.": "pt-b-158-ex1",
    "Oo, ikaw ay mahusay nga.": "pt-b-158-ex2",
    "Ikaw ay madali.": "pt-b-159-ex1",
    "Oo, ikaw ay madali nga.": "pt-b-159-ex2",
    "Ikaw ay mahirap.": "pt-b-160-ex1",
    "Oo, ikaw ay mahirap nga.": "pt-b-160-ex2",
    "Siya ay maganda.": "pt-b-161-ex1",
    "Oo, siya ay maganda nga.": "pt-b-161-ex2",
    "Siya ay mabait.": "pt-b-162-ex1",
    "Oo, siya ay mabait nga.": "pt-b-162-ex2",
    "Siya ay mabilis.": "pt-b-163-ex1",
    "Oo, siya ay mabilis nga.": "pt-b-163-ex2",
    "Siya ay mabagal.": "pt-b-164-ex1",
    "Oo, siya ay mabagal nga.": "pt-b-164-ex2",
    "Siya ay malaki.": "pt-b-165-ex1",
    "Oo, siya ay malaki nga.": "pt-b-165-ex2",
    "Siya ay maliit.": "pt-b-166-ex1",
    "Oo, siya ay maliit nga.": "pt-b-166-ex2",
    "Siya ay mataas.": "pt-b-167-ex1",
    "Oo, siya ay mataas nga.": "pt-b-167-ex2",
    "Siya ay mababa.": "pt-b-168-ex1",
    "Oo, siya ay mababa nga.": "pt-b-168-ex2",
    "Siya ay mahaba.": "pt-b-169-ex1",
    "Oo, siya ay mahaba nga.": "pt-b-169-ex2",
    "Siya ay maikli.": "pt-b-170-ex1",
    "Oo, siya ay maikli nga.": "pt-b-170-ex2",
    "Siya ay mainit.": "pt-b-171-ex1",
    "Oo, siya ay mainit nga.": "pt-b-171-ex2",
    "Siya ay malamig.": "pt-b-172-ex1",
    "Oo, siya ay malamig nga.": "pt-b-172-ex2",
    "Siya ay malinis.": "pt-b-173-ex1",
    "Oo, siya ay malinis nga.": "pt-b-173-ex2",
    "Siya ay marumi.": "pt-b-174-ex1",
    "Oo, siya ay marumi nga.": "pt-b-174-ex2",
    "Siya ay mahal.": "pt-b-175-ex1",
    "Oo, siya ay mahal nga.": "pt-b-175-ex2",
    "Siya ay mura.": "pt-b-176-ex1",
    "Oo, siya ay mura nga.": "pt-b-176-ex2",
    "Siya ay masarap.": "pt-b-177-ex1",
    "Oo, siya ay masarap nga.": "pt-b-177-ex2",
    "Siya ay matamis.": "pt-b-178-ex1",
    "Oo, siya ay matamis nga.": "pt-b-178-ex2",
    "Siya ay maasim.": "pt-b-179-ex1",
    "Oo, siya ay maasim nga.": "pt-b-179-ex2",
    "Siya ay maanghang.": "pt-b-180-ex1",
    "Oo, siya ay maanghang nga.": "pt-b-180-ex2",
    "Siya ay malakas.": "pt-b-181-ex1",
    "Oo, siya ay malakas nga.": "pt-b-181-ex2",
    "Siya ay mahina.": "pt-b-182-ex1",
    "Oo, siya ay mahina nga.": "pt-b-182-ex2",
    "Siya ay bago.": "pt-b-183-ex1",
    "Oo, siya ay bago nga.": "pt-b-183-ex2",
    "Siya ay luma.": "pt-b-184-ex1",
    "Oo, siya ay luma nga.": "pt-b-184-ex2",
    "Siya ay masaya.": "pt-b-185-ex1",
    "Oo, siya ay masaya nga.": "pt-b-185-ex2",
    "Siya ay malungkot.": "pt-b-186-ex1",
    "Oo, siya ay malungkot nga.": "pt-b-186-ex2",
    "Siya ay magaling.": "pt-b-187-ex1",
    "Oo, siya ay magaling nga.": "pt-b-187-ex2",
    "Siya ay mahusay.": "pt-b-188-ex1",
    "Oo, siya ay mahusay nga.": "pt-b-188-ex2",
    "Siya ay madali.": "pt-b-189-ex1",
    "Oo, siya ay madali nga.": "pt-b-189-ex2",
    "Siya ay mahirap.": "pt-b-190-ex1",
    "Oo, siya ay mahirap nga.": "pt-b-190-ex2",
    "Kami ay maganda.": "pt-b-191-ex1",
    "Oo, kami ay maganda nga.": "pt-b-191-ex2",
    "Kami ay mabait.": "pt-b-192-ex1",
    "Oo, kami ay mabait nga.": "pt-b-192-ex2",
    "Kami ay mabilis.": "pt-b-193-ex1",
    "Oo, kami ay mabilis nga.": "pt-b-193-ex2",
    "Kami ay mabagal.": "pt-b-194-ex1",
    "Oo, kami ay mabagal nga.": "pt-b-194-ex2",
    "Kami ay malaki.": "pt-b-195-ex1",
    "Oo, kami ay malaki nga.": "pt-b-195-ex2",
    "Kami ay maliit.": "pt-b-196-ex1",
    "Oo, kami ay maliit nga.": "pt-b-196-ex2",
    "Kami ay mataas.": "pt-b-197-ex1",
    "Oo, kami ay mataas nga.": "pt-b-197-ex2",
    "Kami ay mababa.": "pt-b-198-ex1",
    "Oo, kami ay mababa nga.": "pt-b-198-ex2",
    "Kami ay mahaba.": "pt-b-199-ex1",
    "Oo, kami ay mahaba nga.": "pt-b-199-ex2",
    "Kami ay maikli.": "pt-b-200-ex1",
    "Oo, kami ay maikli nga.": "pt-b-200-ex2",
    "Kami ay mainit.": "pt-b-201-ex1",
    "Oo, kami ay mainit nga.": "pt-b-201-ex2",
    "Kami ay malamig.": "pt-b-202-ex1",
    "Oo, kami ay malamig nga.": "pt-b-202-ex2",
    "Kami ay malinis.": "pt-b-203-ex1",
    "Oo, kami ay malinis nga.": "pt-b-203-ex2",
    "Kami ay marumi.": "pt-b-204-ex1",
    "Oo, kami ay marumi nga.": "pt-b-204-ex2",
    "Kami ay mahal.": "pt-b-205-ex1",
    "Oo, kami ay mahal nga.": "pt-b-205-ex2",
    "Kami ay mura.": "pt-b-206-ex1",
    "Oo, kami ay mura nga.": "pt-b-206-ex2",
    "Kami ay masarap.": "pt-b-207-ex1",
    "Oo, kami ay masarap nga.": "pt-b-207-ex2",
    "Kami ay matamis.": "pt-b-208-ex1",
    "Oo, kami ay matamis nga.": "pt-b-208-ex2",
    "Kami ay maasim.": "pt-b-209-ex1",
    "Oo, kami ay maasim nga.": "pt-b-209-ex2",
    "Kami ay maanghang.": "pt-b-210-ex1",
    "Oo, kami ay maanghang nga.": "pt-b-210-ex2",
    "Kami ay malakas.": "pt-b-211-ex1",
    "Oo, kami ay malakas nga.": "pt-b-211-ex2",
    "Kami ay mahina.": "pt-b-212-ex1",
    "Oo, kami ay mahina nga.": "pt-b-212-ex2",
    "Kami ay bago.": "pt-b-213-ex1",
    "Oo, kami ay bago nga.": "pt-b-213-ex2",
    "Kami ay luma.": "pt-b-214-ex1",
    "Oo, kami ay luma nga.": "pt-b-214-ex2",
    "Kami ay masaya.": "pt-b-215-ex1",
    "Oo, kami ay masaya nga.": "pt-b-215-ex2",
    "Kami ay malungkot.": "pt-b-216-ex1",
    "Oo, kami ay malungkot nga.": "pt-b-216-ex2",
    "Kami ay magaling.": "pt-b-217-ex1",
    "Oo, kami ay magaling nga.": "pt-b-217-ex2",
    "Kami ay mahusay.": "pt-b-218-ex1",
    "Oo, kami ay mahusay nga.": "pt-b-218-ex2",
    "Kami ay madali.": "pt-b-219-ex1",
    "Oo, kami ay madali nga.": "pt-b-219-ex2",
    "Kami ay mahirap.": "pt-b-220-ex1",
    "Oo, kami ay mahirap nga.": "pt-b-220-ex2",
    "Tayo ay maganda.": "pt-b-221-ex1",
    "Oo, tayo ay maganda nga.": "pt-b-221-ex2",
    "Tayo ay mabait.": "pt-b-222-ex1",
    "Oo, tayo ay mabait nga.": "pt-b-222-ex2",
    "Tayo ay mabilis.": "pt-b-223-ex1",
    "Oo, tayo ay mabilis nga.": "pt-b-223-ex2",
    "Tayo ay mabagal.": "pt-b-224-ex1",
    "Oo, tayo ay mabagal nga.": "pt-b-224-ex2",
    "Tayo ay malaki.": "pt-b-225-ex1",
    "Oo, tayo ay malaki nga.": "pt-b-225-ex2",
    "Tayo ay maliit.": "pt-b-226-ex1",
    "Oo, tayo ay maliit nga.": "pt-b-226-ex2",
    "Tayo ay mataas.": "pt-b-227-ex1",
    "Oo, tayo ay mataas nga.": "pt-b-227-ex2",
    "Tayo ay mababa.": "pt-b-228-ex1",
    "Oo, tayo ay mababa nga.": "pt-b-228-ex2",
    "Tayo ay mahaba.": "pt-b-229-ex1",
    "Oo, tayo ay mahaba nga.": "pt-b-229-ex2",
    "Tayo ay maikli.": "pt-b-230-ex1",
    "Oo, tayo ay maikli nga.": "pt-b-230-ex2",
    "Tayo ay mainit.": "pt-b-231-ex1",
    "Oo, tayo ay mainit nga.": "pt-b-231-ex2",
    "Tayo ay malamig.": "pt-b-232-ex1",
    "Oo, tayo ay malamig nga.": "pt-b-232-ex2",
    "Tayo ay malinis.": "pt-b-233-ex1",
    "Oo, tayo ay malinis nga.": "pt-b-233-ex2",
    "Tayo ay marumi.": "pt-b-234-ex1",
    "Oo, tayo ay marumi nga.": "pt-b-234-ex2",
    "Tayo ay mahal.": "pt-b-235-ex1",
    "Oo, tayo ay mahal nga.": "pt-b-235-ex2",
    "Tayo ay mura.": "pt-b-236-ex1",
    "Oo, tayo ay mura nga.": "pt-b-236-ex2",
    "Tayo ay masarap.": "pt-b-237-ex1",
    "Oo, tayo ay masarap nga.": "pt-b-237-ex2",
    "Tayo ay matamis.": "pt-b-238-ex1",
    "Oo, tayo ay matamis nga.": "pt-b-238-ex2",
    "Tayo ay maasim.": "pt-b-239-ex1",
    "Oo, tayo ay maasim nga.": "pt-b-239-ex2",
    "Tayo ay maanghang.": "pt-b-240-ex1",
    "Oo, tayo ay maanghang nga.": "pt-b-240-ex2",
    "Tayo ay malakas.": "pt-b-241-ex1",
    "Oo, tayo ay malakas nga.": "pt-b-241-ex2",
    "Tayo ay mahina.": "pt-b-242-ex1",
    "Oo, tayo ay mahina nga.": "pt-b-242-ex2",
    "Tayo ay bago.": "pt-b-243-ex1",
    "Oo, tayo ay bago nga.": "pt-b-243-ex2",
    "Tayo ay luma.": "pt-b-244-ex1",
    "Oo, tayo ay luma nga.": "pt-b-244-ex2",
    "Tayo ay masaya.": "pt-b-245-ex1",
    "Oo, tayo ay masaya nga.": "pt-b-245-ex2",
    "Tayo ay malungkot.": "pt-b-246-ex1",
    "Oo, tayo ay malungkot nga.": "pt-b-246-ex2",
    "Tayo ay magaling.": "pt-b-247-ex1",
    "Oo, tayo ay magaling nga.": "pt-b-247-ex2",
    "Tayo ay mahusay.": "pt-b-248-ex1",
    "Oo, tayo ay mahusay nga.": "pt-b-248-ex2",
    "Tayo ay madali.": "pt-b-249-ex1",
    "Oo, tayo ay madali nga.": "pt-b-249-ex2",
    "Tayo ay mahirap.": "pt-b-250-ex1",
    "Oo, tayo ay mahirap nga.": "pt-b-250-ex2",
    "Kayo ay maganda.": "pt-b-251-ex1",
    "Oo, kayo ay maganda nga.": "pt-b-251-ex2",
    "Kayo ay mabait.": "pt-b-252-ex1",
    "Oo, kayo ay mabait nga.": "pt-b-252-ex2",
    "Kayo ay mabilis.": "pt-b-253-ex1",
    "Oo, kayo ay mabilis nga.": "pt-b-253-ex2",
    "Kayo ay mabagal.": "pt-b-254-ex1",
    "Oo, kayo ay mabagal nga.": "pt-b-254-ex2",
    "Kayo ay malaki.": "pt-b-255-ex1",
    "Oo, kayo ay malaki nga.": "pt-b-255-ex2",
    "Kayo ay maliit.": "pt-b-256-ex1",
    "Oo, kayo ay maliit nga.": "pt-b-256-ex2",
    "Kayo ay mataas.": "pt-b-257-ex1",
    "Oo, kayo ay mataas nga.": "pt-b-257-ex2",
    "Kayo ay mababa.": "pt-b-258-ex1",
    "Oo, kayo ay mababa nga.": "pt-b-258-ex2",
    "Kayo ay mahaba.": "pt-b-259-ex1",
    "Oo, kayo ay mahaba nga.": "pt-b-259-ex2",
    "Kayo ay maikli.": "pt-b-260-ex1",
    "Oo, kayo ay maikli nga.": "pt-b-260-ex2",
    "Kayo ay mainit.": "pt-b-261-ex1",
    "Oo, kayo ay mainit nga.": "pt-b-261-ex2",
    "Kayo ay malamig.": "pt-b-262-ex1",
    "Oo, kayo ay malamig nga.": "pt-b-262-ex2",
    "Kayo ay malinis.": "pt-b-263-ex1",
    "Oo, kayo ay malinis nga.": "pt-b-263-ex2",
    "Magkano po ang t-shirt?": "sv-shopping-031",
    "Magkano po ang pantalon?": "sv-shopping-032",
    "Magkano po ang sapatos?": "sv-shopping-033",
    "Magkano po ang bag?": "sv-shopping-034",
    "Magkano po ang sumbrero?": "sv-shopping-035",
    "Magkano po ang suklay?": "sv-shopping-036",
    "Magkano po ang sabon?": "sv-shopping-037",
    "Magkano po ang shampoo?": "sv-shopping-038",
    "Magkano po ang langis?": "sv-shopping-039",
    "Magkano po ang asukal?": "sv-shopping-040",
    "Magkano po ang bigas?": "sv-shopping-041",
    "Magkano po ang itlog?": "sv-shopping-042",
    "Magkano po ang gulay?": "sv-shopping-043",
    "Magkano po ang prutas?": "sv-shopping-044",
    "Magkano po ang isda?": "sv-shopping-045",
    "Magkano po ang karne?": "sv-shopping-046",
    "Magkano po ang baterya?": "sv-shopping-047",
    "Magkano po ang susi?": "sv-shopping-048",
    "Magkano po ang kandila?": "sv-shopping-049",
    "Magkano po ang payong?": "sv-shopping-050",
    "May may mas malaki po ba kayo?": "sv-shopping-051",
    "May may mas maliit po ba kayo?": "sv-shopping-052",
    "May may ibang kulay po ba kayo?": "sv-shopping-053",
    "May may iba pang klase po ba kayo?": "sv-shopping-054",
    "May may bago po ba kayo?": "sv-shopping-055",
    "May may mura po ba kayo?": "sv-shopping-056",
    "May may tested na po ba kayo?": "sv-shopping-057",
    "May may totoong gawa po ba kayo?": "sv-shopping-058",
    "Puwede po bang tingnan ang isang ito?": "sv-shopping-059",
    "Puwede po bang sukatin ang sapatos?": "sv-shopping-060",
    "Puwede po bang palitan ang kulay?": "sv-shopping-061",
    "Puwede po bang balutin ito?": "sv-shopping-062",
    "Puwede po bang bigyan ng supot?": "sv-shopping-063",
    "Puwede po bang tingnan ang iba?": "sv-shopping-064",
    "Puwede po bang magbayad ng card?": "sv-shopping-065",
    "Puwede po bang humingi ng resibo?": "sv-shopping-066",
    "Saan po ang t-shirt?": "sv-shopping-067",
    "Saan po ang pantalon?": "sv-shopping-068",
    "Saan po ang sapatos?": "sv-shopping-069",
    "Saan po ang bag?": "sv-shopping-070",
    "Saan po ang sumbrero?": "sv-shopping-071",
    "Saan po ang suklay?": "sv-shopping-072",
    "Saan po ang sabon?": "sv-shopping-073",
    "Saan po ang shampoo?": "sv-shopping-074",
    "Saan po ang langis?": "sv-shopping-075",
    "Saan po ang asukal?": "sv-shopping-076",
    "Saan po ang bigas?": "sv-shopping-077",
    "Saan po ang itlog?": "sv-shopping-078",
    "Saan po ang gulay?": "sv-shopping-079",
    "Saan po ang prutas?": "sv-shopping-080",
    "Saan po ang isda?": "sv-shopping-081",
    "Saan po ang karne?": "sv-shopping-082",
    "Saan po ang baterya?": "sv-shopping-083",
    "Saan po ang susi?": "sv-shopping-084",
    "Saan po ang kandila?": "sv-shopping-085",
    "Saan po ang payong?": "sv-shopping-086",
    "Ano po ito?": "sv-shopping-087",
    "Gawa po ba ito sa Pilipinas?": "sv-shopping-088",
    "May discount po ba ito?": "sv-shopping-089",
    "Puwede po bang tawaran?": "sv-shopping-090",
    "Puwede po bang mas mura?": "sv-shopping-091",
    "Magkano po lahat ng ito?": "sv-shopping-092",
    "Puwede po bang paki-timbang?": "sv-shopping-093",
    "Ilan po ang kasya sa isang kilo?": "sv-shopping-094",
    "Puwede po bang paki-pili ang maganda?": "sv-shopping-095",
    "Puwede po bang paki-hati sa dalawa?": "sv-shopping-096",
    "Puwede po bang paki-balot nang maayos?": "sv-shopping-097",
    "May sukli po ba ang isang libo?": "sv-shopping-098",
    "Kulang po ng dalawampung piso.": "sv-shopping-100",
    "Puwede po bang paki-resibo?": "sv-shopping-101",
    "May iba pa po ba kayong kulay?": "sv-shopping-102",
    "May warranty po ba ito?": "sv-shopping-103",
    "Puwede po bang paki-test?": "sv-shopping-104",
    "Hindi po ito gumagana.": "sv-shopping-105",
    "Puwede po bang paki-palit?": "sv-shopping-106",
    "Babalik po ako mamaya.": "sv-shopping-107",
    "Titingin lang po ako.": "sv-shopping-108",
    "Salamat po, maganda ang bili ko.": "sv-shopping-109",
    "Nasaan po ang bayad ng mga bilihin?": "sv-shopping-110",
    "Puwede po bang paki-pili ng maganda?": "sv-shopping-111",
    "Puwede po bang paki-tawad?": "sv-shopping-112",
    "Puwede po bang paki-bigay ng sukli?": "sv-shopping-113",
    "Puwede po bang paki-lagay sa supot?": "sv-shopping-114",
    "Puwede po bang paki-balot na regalo?": "sv-shopping-115",
    "Nasaan po ang OPD?": "sv-hospital-026",
    "Nasaan po ang pharmacy?": "sv-hospital-027",
    "Nasaan po ang laboratory?": "sv-hospital-028",
    "Nasaan po ang nurse station?": "sv-hospital-029",
    "Nasaan po ang radiology?": "sv-hospital-030",
    "Nasaan po ang ultrasound?": "sv-hospital-031",
    "Nasaan po ang injection room?": "sv-hospital-032",
    "Nasaan po ang doktor?": "sv-hospital-033",
    "Nasaan po ang dialysis?": "sv-hospital-034",
    "Nasaan po ang banyo?": "sv-hospital-035",
    "Kailangan ko po ng doktor.": "sv-hospital-036",
    "Kailangan ko po ng nars.": "sv-hospital-037",
    "Kailangan ko po ng gamot.": "sv-hospital-038",
    "Kailangan ko po ng prescription.": "sv-hospital-039",
    "Kailangan ko po ng wheelchair.": "sv-hospital-040",
    "Kailangan ko po ng unang lunas.": "sv-hospital-041",
    "Kailangan ko po ng reseta ni doktor.": "sv-hospital-042",
    "Kailangan ko po ng ambulansya.": "sv-hospital-043",
    "May sipon po ako.": "sv-hospital-044",
    "May ubo po ako.": "sv-hospital-045",
    "May sakit ng tiyan po ako.": "sv-hospital-046",
    "May sakit ng ulo po ako.": "sv-hospital-047",
    "May pagtatae po ako.": "sv-hospital-048",
    "May alergy po ako.": "sv-hospital-049",
    "May hirap sa paghinga po ako.": "sv-hospital-050",
    "May sugat po ako.": "sv-hospital-051",
    "May pinsala po ako.": "sv-hospital-052",
    "May pagsusuka po ako.": "sv-hospital-053",
    "May pamamaga po ako.": "sv-hospital-054",
    "May pananakit ng likod po ako.": "sv-hospital-055",
    "May panginginig po ako.": "sv-hospital-056",
    "May pagkahilo po ako.": "sv-hospital-057",
    "May pamamanhid po ako.": "sv-hospital-058",
    "Saan po ako pwedeng kumuha ng gamot?": "sv-hospital-059",
    "Saan po ako pwedeng magpa-check up?": "sv-hospital-060",
    "Saan po ako pwedeng magpa-blood test?": "sv-hospital-061",
    "Saan po ako pwedeng magpa-X-ray?": "sv-hospital-062",
    "Saan po ako pwedeng magpa-injection?": "sv-hospital-063",
    "Saan po ako pwedeng magbawas ng lagnat?": "sv-hospital-064",
    "Saan po ako pwedeng kumonsulta sa doktor?": "sv-hospital-065",
    "Saan po ako pwedeng magbayad ng bayad?": "sv-hospital-066",
    "Saan po ako pwedeng magpa-schedule ng appointment?": "sv-hospital-067",
    "Saan po ako pwedeng magback ng gamot?": "sv-hospital-068",
    "Puwede po ba ninyong tingnan ang sugat?": "sv-hospital-069",
    "Puwede po ba ninyong bigyan ng reseta?": "sv-hospital-070",
    "Puwede po ba ninyong bigyan ng gamot?": "sv-hospital-071",
    "Puwede po ba ninyong ipaliwanag ang gamot?": "sv-hospital-072",
    "Puwede po ba ninyong sukatin ang blood pressure ko?": "sv-hospital-073",
    "Puwede po ba ninyong tingnan ang anak ko?": "sv-hospital-074",
    "Puwede po ba ninyong tawagan ang doktor?": "sv-hospital-075",
    "Puwede po ba ninyong bigyan ng wheelchair?": "sv-hospital-076",
    "Puwede po ba ninyong isama ako sa kwarto?": "sv-hospital-077",
    "May sakit ng ngipin po ako.": "sv-hospital-078",
    "May sakit ng mata po ako.": "sv-hospital-079",
    "May sakit ng tenga po ako.": "sv-hospital-080",
    "May pilay po ako.": "sv-hospital-081",
    "May paso po ako.": "sv-hospital-082",
    "May pantal po ako.": "sv-hospital-083",
    "May sakit ng likod po ako.": "sv-hospital-084",
    "May hilo po ako.": "sv-hospital-085",
    "Kailangan ko po ng doktor na espesyalista.": "sv-hospital-086",
    "Kailangan ko po ng medical certificate.": "sv-hospital-087",
    "Kailangan ko po ng resulta ng test.": "sv-hospital-088",
    "Kailangan ko po ng reseta.": "sv-hospital-089",
    "Kailangan ko po ng bill.": "sv-hospital-090",
    "May appointment po ako kay Doktor Santos.": "sv-hospital-091",
    "Puwede po ba kaming magpa-check up?": "sv-hospital-092",
    "Nakikita po ba ninyo ang lagnat ko?": "sv-hospital-093",
    "Masama po ang pakiramdam ko.": "sv-hospital-094",
    "Saan po masakit?": "sv-hospital-095",
    "Masakit po ang aking tiyan.": "sv-hospital-096",
    "Masakit po ang ulo ko kahapon pa.": "sv-hospital-097",
    "May lagnat po ako mula kanina.": "sv-hospital-098",
    "Tatlong araw na po akong umuubo.": "sv-hospital-099",
    "May diabetes po ako.": "sv-hospital-100",
    "May alta presyon po ako.": "sv-hospital-101",
    "Alergic po ako sa penicillin.": "sv-hospital-102",
    "Puwede po bang paki-check ang dugo ko?": "sv-hospital-103",
    "Kailangan po ba ng X-ray?": "sv-hospital-104",
    "Magkano po ang check-up?": "sv-hospital-105",
    "May HMO po ako.": "sv-hospital-106",
    "Narito po ang card ko.": "sv-hospital-107",
    "Saan po ako magbabayad?": "sv-hospital-108",
    "Puwede po bang paki-explain ang reseta?": "sv-hospital-109",
    "Ilan po ang dapat inumin ko bawat araw?": "sv-hospital-110",
    "Kailangan po ng ambulansya!": "sv-emergency-021",
    "Kailangan po ng pulis!": "sv-emergency-022",
    "Kailangan po ng bumbero!": "sv-emergency-023",
    "Kailangan po ng doktor!": "sv-emergency-024",
    "May aksidente! Tulong po!": "sv-emergency-025",
    "May sunog! Tulong po!": "sv-emergency-026",
    "May baha! Tulong po!": "sv-emergency-027",
    "May lindol! Tulong po!": "sv-emergency-028",
    "May barado ang daan! Tulong po!": "sv-emergency-029",
    "May nawawalang bata! Tulong po!": "sv-emergency-030",
    "May nakaw! Tulong po!": "sv-emergency-031",
    "May hindi makahinga! Tulong po!": "sv-emergency-032",
    "May walang malay! Tulong po!": "sv-emergency-033",
    "May pumutok ang gulong! Tulong po!": "sv-emergency-034",
    "May kotseng nasira! Tulong po!": "sv-emergency-035",
    "May barkong lumulubog! Tulong po!": "sv-emergency-036",
    "May sunog sa gusali! Tulong po!": "sv-emergency-037",
    "May nakaw sa tindahan! Tulong po!": "sv-emergency-038",
    "May nakaharang na poste! Tulong po!": "sv-emergency-039",
    "May taong nakalutang! Tulong po!": "sv-emergency-040",
    "Tumawag po ng ambulansya, please!": "sv-emergency-041",
    "Tumawag po ng pulis, please!": "sv-emergency-042",
    "Tumawag po ng bumbero, please!": "sv-emergency-043",
    "Tumawag po ng doktor, please!": "sv-emergency-044",
    "May aksidente sa kalsada po dito!": "sv-emergency-045",
    "May nabangga po dito!": "sv-emergency-046",
    "May nasaksak po dito!": "sv-emergency-047",
    "May nakuryente po dito!": "sv-emergency-048",
    "May nalunod po dito!": "sv-emergency-049",
    "May nahulog sa hagdan po dito!": "sv-emergency-050",
    "May nasunog ang kawali po dito!": "sv-emergency-051",
    "May barado ang kanal po dito!": "sv-emergency-052",
    "May may pumasok na magnanakaw po dito!": "sv-emergency-053",
    "May may nawawalang aso po dito!": "sv-emergency-054",
    "May may naliligaw na bata po dito!": "sv-emergency-055",
    "May may lumangoy sa dagat po dito!": "sv-emergency-056",
    "May may dalang armas po dito!": "sv-emergency-057",
    "May may nakita kaming bangkay po dito!": "sv-emergency-058",
    "May may sumabog na tangke po dito!": "sv-emergency-059",
    "May may bumagsak na puno po dito!": "sv-emergency-060",
    "May may bumabang baha sa kalye po dito!": "sv-emergency-061",
    "May may nakaharang na bato po dito!": "sv-emergency-062",
    "May may sirang ilaw sa kalsada po dito!": "sv-emergency-063",
    "May may aso na galit po dito!": "sv-emergency-064",
    "May may bumagsak na bubong po dito!": "sv-emergency-065",
    "May may lumangoy na bata po dito!": "sv-emergency-066",
    "May may aksidente sa dagat po dito!": "sv-emergency-067",
    "May may nakita kaming nawawalang bag po dito!": "sv-emergency-068",
    "May may nasugatan na pasahero po dito!": "sv-emergency-069",
    "May may bumagsak na hagdan po dito!": "sv-emergency-070",
    "Tulong po! May aksidente!": "sv-emergency-071",
    "Tumawag po kayo ng pulis, please!": "sv-emergency-072",
    "May nasugatan, tumawag po ng tulong!": "sv-emergency-073",
    "Paki-tawag po ang barangay!": "sv-emergency-074",
    "Paki-tawag po ang rescue!": "sv-emergency-075",
    "Pumunta po kayo ng mabilis!": "sv-emergency-076",
    "Tumawag po kayo ng ambulance!": "sv-emergency-077",
    "May nasugatan po!": "sv-emergency-078",
    "May naghihingalo po!": "sv-emergency-079",
    "Nahulog po ang bata!": "sv-emergency-080",
    "Nasagasaan po ang kaibigan ko!": "sv-emergency-081",
    "Nasunog po ang bahay!": "sv-emergency-082",
    "May nakawan po!": "sv-emergency-083",
    "Ninakaw po ang telepono ko!": "sv-emergency-084",
    "Puwede po bang paki-dala kami sa ospital?": "sv-emergency-085",
    "Kailangan po namin ng doktor agad.": "sv-emergency-086",
    "Hindi po siya makahinga.": "sv-emergency-087",
    "Walang malay po siya.": "sv-emergency-088",
    "Nagdurugo po siya.": "sv-emergency-089",
    "May sakit po siya sa dibdib.": "sv-emergency-090",
    "Nalunok po niya ang gamot.": "sv-emergency-091",
    "Nakagat po siya ng aso.": "sv-emergency-092",
    "Natusok po siya ng karayom.": "sv-emergency-093",
    "Nasira po ang kotse namin.": "sv-emergency-094",
    "Nawawala po ang anak ko.": "sv-emergency-095",
    "Pulis po ba kayo? Tulong po!": "sv-emergency-096",
    "Salamat po sa mabilis na tulong.": "sv-emergency-097",
    "Puwede po bang paki-samahan ako?": "sv-emergency-098",
    "Nasa address po ito.": "sv-emergency-099",
    "Narito po ang numero ng contact ko.": "sv-emergency-100",
    "May reservation po kami sa pangalang Park.": "sv-nightlife-06",
    "Puwede po bang makita ang menu ng inumin?": "sv-nightlife-07",
    "Ano po ang rekomendado ninyong inumin?": "sv-nightlife-08",
    "May draft beer po ba kayo?": "sv-nightlife-09",
    "Isang boteng beer po, malamig.": "sv-nightlife-10",
    "Isang baso ng pulang wine po.": "sv-nightlife-11",
    "May espesyal po ba kayong cocktail?": "sv-nightlife-12",
    "Ano po ang halo ng inuming ito?": "sv-nightlife-13",
    "Mahina po ba ang alak nito?": "sv-nightlife-14",
    "Puwede po bang walang yelo?": "sv-nightlife-15",
    "Kaunti lang po ang yelo.": "sv-nightlife-16",
    "Isang basong tubig po.": "sv-nightlife-17",
    "Puwede po ba ng lemonada?": "sv-nightlife-18",
    "May non-alcoholic po ba kayong inumin?": "sv-nightlife-19",
    "May pica-pica po ba kayo?": "sv-nightlife-20",
    "Ano pong pica-pica ang masarap?": "sv-nightlife-21",
    "Isang order po ng manok at fries.": "sv-nightlife-22",
    "Masarap po ba ang sisig dito?": "sv-nightlife-23",
    "Puwede po bang maanghang?": "sv-nightlife-24",
    "Puwede po bang hindi maanghang?": "sv-nightlife-25",
    "May tissue po ba sa mesa?": "sv-nightlife-26",
    "Pahingi po ng dagdag na plato.": "sv-nightlife-27",
    "Pahingi po ng kutsara at tinidor.": "sv-nightlife-28",
    "Puwede po bang may straw?": "sv-nightlife-29",
    "Pahingi po ng abrelata.": "sv-nightlife-30",
    "Puwede po bang ilipat ang upuan?": "sv-nightlife-31",
    "Maingay po dito, puwede po sa tahimik na sulok?": "sv-nightlife-32",
    "Puwede po bang magdagdag ng upuan?": "sv-nightlife-33",
    "May live band po ba ngayong gabi?": "sv-nightlife-34",
    "Anong oras po nagsisimula ang banda?": "sv-nightlife-35",
    "May live music po ba tuwing Sabado?": "sv-nightlife-36",
    "Saan po ang dance floor?": "sv-nightlife-37",
    "Saan po ang CR dito?": "sv-nightlife-38",
    "May pila po ba sa CR?": "sv-nightlife-39",
    "Puwede po bang kumanta ng isang kanta?": "sv-nightlife-40",
    "Puwede po bang kumanta sa stage?": "sv-nightlife-41",
    "Puwede po bang humingi ng kanta sa DJ?": "sv-nightlife-42",
    "Pakisabi po sa DJ na gusto namin ang kantang ito.": "sv-nightlife-43",
    "Ang ganda ng tugtog ngayon!": "sv-nightlife-44",
    "Puwede po bang lakasan ang volume?": "sv-nightlife-45",
    "Puwede po bang hinaan ang volume?": "sv-nightlife-46",
    "Puwede po bang palitan ang kanta?": "sv-nightlife-47",
    "Isa pang round po para sa lahat!": "sv-nightlife-48",
    "Kanino po ako magbabayad?": "sv-nightlife-49",
    "Puwede po bang hiwalay-hiwalay ang bayad?": "sv-nightlife-50",
    "Puwede po bang hatiin ang bill?": "sv-nightlife-51",
    "Magkano po ang aking bahagi?": "sv-nightlife-52",
    "Puwede po bang gamitin ang credit card?": "sv-nightlife-53",
    "Puwede po bang magbayad ng cash?": "sv-nightlife-54",
    "May service charge po ba?": "sv-nightlife-55",
    "May VAT po ba ang bayad?": "sv-nightlife-56",
    "Puwede po bang makuha ang resibo?": "sv-nightlife-57",
    "Tama po ba ang halaga ng sukli?": "sv-nightlife-58",
    "Kulang po ang sukli.": "sv-nightlife-59",
    "Sobra po ang sukli.": "sv-nightlife-60",
    "Nakalimutan po ang order namin.": "sv-nightlife-61",
    "Matagal na po ang order namin.": "sv-nightlife-62",
    "Puwede po bang i-follow up ang order?": "sv-nightlife-63",
    "Hindi na po malamig ang beer.": "sv-nightlife-64",
    "Mabuti po ba itong brand?": "sv-nightlife-65",
    "Ano po ang pinakamabentang beer ninyo?": "sv-nightlife-66",
    "Meron po ba kayong local beer?": "sv-nightlife-67",
    "Isang shot po ng tequila.": "sv-nightlife-68",
    "Puwede po ba ng isang bucket ng beer?": "sv-nightlife-69",
    "Magkano po ang bucket?": "sv-nightlife-70",
    "May promo po ba ngayong gabi?": "sv-nightlife-71",
    "Anong oras po ang happy hour?": "sv-nightlife-72",
    "May kasamang shot po ba ang happy hour?": "sv-nightlife-73",
    "Puwede po bang tumabi sa bar?": "sv-nightlife-74",
    "Puwede po bang magtabi ng upuan?": "sv-nightlife-75",
    "Hinihintay po namin ang mga kaibigan namin.": "sv-nightlife-76",
    "Puwede po bang magdagdag ng mesa?": "sv-nightlife-77",
    "Puwede po bang lumabas muna at babalik kami?": "sv-nightlife-78",
    "May smoking area po ba?": "sv-nightlife-79",
    "May VIP area po ba kayo?": "sv-nightlife-80",
    "Magkano po ang VIP table?": "sv-nightlife-81",
    "Puwede po ba kaming umupo sa VIP?": "sv-nightlife-82",
    "Puwede po bang kunan ng litrato kami?": "sv-nightlife-83",
    "Puwede po ba tayong mag-selfie?": "sv-nightlife-84",
    "Saan po maganda ang tanawin dito?": "sv-nightlife-85",
    "May rooftop bar po ba malapit dito?": "sv-nightlife-86",
    "Saan po ang pinakamalapit na club?": "sv-nightlife-87",
    "May entrance fee po ba ang club?": "sv-nightlife-88",
    "Puwede po bang bumalik bukas?": "sv-nightlife-89",
    "Bukas po ba kayo sa Lunes?": "sv-nightlife-90",
    "Sarado po ba kayo tuwing Martes?": "sv-nightlife-91",
    "Anong oras po nagsasara ang bar?": "sv-nightlife-92",
    "May taxi stand po ba sa labas?": "sv-nightlife-93",
    "Puwede po bang tawagan ang taxi?": "sv-nightlife-94",
    "Saan po ang pinakamalapit na ATM?": "sv-nightlife-95",
    "Ingat po kayo sa pag-uwi.": "sv-nightlife-96",
    "Salamat po sa magandang gabi.": "sv-nightlife-97",
    "Uuwi na po kami.": "sv-nightlife-98",
    "Paalam po, sa muli!": "sv-nightlife-99",
    "May baso po ba para sa tubig?": "sv-nightlife-100",
    "Magkano po ang padala papuntang Korea?": "sv-post-06",
    "Ilang araw po bago dumating ang padala?": "sv-post-07",
    "Puwede po bang magpadala ng mahalagang dokumento?": "sv-post-08",
    "May express mail po ba kayo?": "sv-post-09",
    "Magkano po ang express?": "sv-post-10",
    "Puwede po bang magpadala ng pagkain?": "sv-post-11",
    "Bawal po ba ang likido sa padala?": "sv-post-12",
    "Paano po bang magpadala ng kahon?": "sv-post-13",
    "Kailangan po bang buksan ang kahon para sa inspeksiyon?": "sv-post-14",
    "Puwede po bang magpadala ng pera?": "sv-post-15",
    "Magkano po ang remittance?": "sv-post-16",
    "Ilang araw po bago matanggap ang pera?": "sv-post-17",
    "Kailangan po ba ng ID para sa remittance?": "sv-post-18",
    "Narito po ang aking pasaporte.": "sv-post-19",
    "Puwede po bang kumuha ng padala?": "sv-post-20",
    "May padala po ako sa pangalang Park.": "sv-post-21",
    "Narito po ang claim stub.": "sv-post-22",
    "Nawala po ang claim stub ko.": "sv-post-23",
    "Puwede po bang kunin gamit ang pasaporte?": "sv-post-24",
    "Kailangan po ba ng authorization letter?": "sv-post-25",
    "Narito po ang authorization letter.": "sv-post-26",
    "Puwede po bang kunin ng asawa ko?": "sv-post-27",
    "May abiso po ba sa akin?": "sv-post-28",
    "Wala po akong natanggap na abiso.": "sv-post-29",
    "Puwede po bang subaybayan ang padala?": "sv-post-30",
    "Ano po ang tracking number?": "sv-post-31",
    "Narito po ang tracking number ko.": "sv-post-32",
    "Wala pa po ba ang padala ko?": "sv-post-33",
    "Kailan po darating ang padala?": "sv-post-34",
    "Puwede po ba i-trace ang padala?": "sv-post-35",
    "Nawala po ang padala ko.": "sv-post-36",
    "Sira po ang kahon ng padala.": "sv-post-37",
    "Kulang po ang laman ng padala.": "sv-post-38",
    "Puwede po bang magreklamo?": "sv-post-39",
    "Saan po ako magrereklamo?": "sv-post-40",
    "Puwede po bang makita ang manager?": "sv-post-41",
    "May form po ba na kailangang punan?": "sv-post-42",
    "Puwede po ba akong bigyan ng form?": "sv-post-43",
    "Paano po punan ang form na ito?": "sv-post-44",
    "Anong nakasulat dito?": "sv-post-45",
    "Kailangan po ba ng pirma dito?": "sv-post-46",
    "Saan po ako pipirma?": "sv-post-47",
    "Narito po ang aking ID.": "sv-post-48",
    "Puwede po bang pakita ang ID ko?": "sv-post-49",
    "Puwede po bang gamitin ang photocopy ng ID?": "sv-post-50",
    "May scan o xerox po ba dito?": "sv-post-51",
    "Magkano po ang photocopy?": "sv-post-52",
    "Puwede po bang palitan ang address?": "sv-post-53",
    "Mali po ang address sa padala.": "sv-post-54",
    "Malapit po sa palengke ang aking address.": "sv-post-55",
    "Ano po ang ZIP code ninyo?": "sv-post-56",
    "Puwede po bang itanong ang ZIP code ng lugar?": "sv-post-57",
    "Saan po ang mailbox?": "sv-post-58",
    "Pakisuyo po, ilagay ito sa mailbox.": "sv-post-59",
    "Anong oras po kinukuha ang liham sa mailbox?": "sv-post-60",
    "May courier po ba kayo?": "sv-post-61",
    "Mas mabilis po ba ang courier?": "sv-post-62",
    "Magkano po ang courier papuntang Mindanao?": "sv-post-63",
    "Puwede po bang bayaran sa destination?": "sv-post-64",
    "Cash on delivery po ba ito?": "sv-post-65",
    "Puwede po bang magpadala ng kahon ng damit?": "sv-post-66",
    "Magkano po ang bayad sa timbang?": "sv-post-67",
    "Ano po ang timbang ng padala ko?": "sv-post-68",
    "Sobra po ba sa timbang?": "sv-post-69",
    "Puwede po bang hatiin sa dalawang kahon?": "sv-post-70",
    "Puwede po bang balutin ng tape?": "sv-post-71",
    "Magkano po ang tape?": "sv-post-72",
    "Kulang po ang balot.": "sv-post-73",
    "Puwede po bang tulungan akong buksan ito?": "sv-post-74",
    "Anong oras po kayo nagbubukas?": "sv-post-76",
    "Sarado po ba kayo tuwing Linggo?": "sv-post-77",
    "May sangay po ba kayo sa Malate?": "sv-post-78",
    "Saan po ang pinakamalapit na sangay?": "sv-post-79",
    "Puwede po bang ipadala sa ibang sangay?": "sv-post-80",
    "Puwede po ba ang pribadong courier?": "sv-post-81",
    "Sino po ang tatanggap ng padala?": "sv-post-82",
    "Ako po ang tatanggap.": "sv-post-83",
    "Puwede po bang ibigay sa kapitbahay?": "sv-post-84",
    "Puwede po bang iwanan sa harap ng pinto?": "sv-post-85",
    "Puwede po bang tawagan ako bago ibigay?": "sv-post-86",
    "Narito po ang aking numero.": "sv-post-87",
    "May bayad po ba sa pagtatanggap?": "sv-post-88",
    "Puwede po bang magpadala ng liham sa ibang bansa?": "sv-post-89",
    "Magkano po ang international na selyo?": "sv-post-90",
    "Kailangan po ba ng customs declaration?": "sv-post-91",
    "Anong laman po ang ideklara?": "sv-post-92",
    "Regalo po ito, hindi produkto.": "sv-post-93",
    "Puwede po bang lagyan ng babala ang kahon?": "sv-post-94",
    "Ilagay po ang salitang \"Fragile\".": "sv-post-95",
    "Puwede po bang itakda ang petsa ng dating?": "sv-post-96",
    "Puwede po bang ipadala sa P.O. Box?": "sv-post-97",
    "Narito po ang aking P.O. Box number.": "sv-post-98",
    "Maraming salamat po sa serbisyo.": "sv-post-99",
    "Tapos na po ba ang lahat?": "sv-post-100",
    "Kayo ay marumi.": "pt-b-264-ex1",
    "Oo, kayo ay marumi nga.": "pt-b-264-ex2",
    "Kayo ay mahal.": "pt-b-265-ex1",
    "Oo, kayo ay mahal nga.": "pt-b-265-ex2",
    "Kayo ay mura.": "pt-b-266-ex1",
    "Oo, kayo ay mura nga.": "pt-b-266-ex2",
    "Kayo ay masarap.": "pt-b-267-ex1",
    "Oo, kayo ay masarap nga.": "pt-b-267-ex2",
    "Kayo ay matamis.": "pt-b-268-ex1",
    "Oo, kayo ay matamis nga.": "pt-b-268-ex2",
    "Kayo ay maasim.": "pt-b-269-ex1",
    "Oo, kayo ay maasim nga.": "pt-b-269-ex2",
    "Kayo ay maanghang.": "pt-b-270-ex1",
    "Oo, kayo ay maanghang nga.": "pt-b-270-ex2",
    "Kayo ay malakas.": "pt-b-271-ex1",
    "Oo, kayo ay malakas nga.": "pt-b-271-ex2",
    "Kayo ay mahina.": "pt-b-272-ex1",
    "Oo, kayo ay mahina nga.": "pt-b-272-ex2",
    "Kayo ay bago.": "pt-b-273-ex1",
    "Oo, kayo ay bago nga.": "pt-b-273-ex2",
    "Kayo ay luma.": "pt-b-274-ex1",
    "Oo, kayo ay luma nga.": "pt-b-274-ex2",
    "Kayo ay masaya.": "pt-b-275-ex1",
    "Oo, kayo ay masaya nga.": "pt-b-275-ex2",
    "Kayo ay malungkot.": "pt-b-276-ex1",
    "Oo, kayo ay malungkot nga.": "pt-b-276-ex2",
    "Kayo ay magaling.": "pt-b-277-ex1",
    "Oo, kayo ay magaling nga.": "pt-b-277-ex2",
    "Kayo ay mahusay.": "pt-b-278-ex1",
    "Oo, kayo ay mahusay nga.": "pt-b-278-ex2",
    "Kayo ay madali.": "pt-b-279-ex1",
    "Oo, kayo ay madali nga.": "pt-b-279-ex2",
    "Kayo ay mahirap.": "pt-b-280-ex1",
    "Oo, kayo ay mahirap nga.": "pt-b-280-ex2",
    "Sila ay maganda.": "pt-b-281-ex1",
    "Oo, sila ay maganda nga.": "pt-b-281-ex2",
    "Sila ay mabait.": "pt-b-282-ex1",
    "Oo, sila ay mabait nga.": "pt-b-282-ex2",
    "Sila ay mabilis.": "pt-b-283-ex1",
    "Oo, sila ay mabilis nga.": "pt-b-283-ex2",
    "Sila ay mabagal.": "pt-b-284-ex1",
    "Oo, sila ay mabagal nga.": "pt-b-284-ex2",
    "Sila ay malaki.": "pt-b-285-ex1",
    "Oo, sila ay malaki nga.": "pt-b-285-ex2",
    "Sila ay maliit.": "pt-b-286-ex1",
    "Oo, sila ay maliit nga.": "pt-b-286-ex2",
    "Sila ay mataas.": "pt-b-287-ex1",
    "Oo, sila ay mataas nga.": "pt-b-287-ex2",
    "Sila ay mababa.": "pt-b-288-ex1",
    "Oo, sila ay mababa nga.": "pt-b-288-ex2",
    "Sila ay mahaba.": "pt-b-289-ex1",
    "Oo, sila ay mahaba nga.": "pt-b-289-ex2",
    "Sila ay maikli.": "pt-b-290-ex1",
    "Oo, sila ay maikli nga.": "pt-b-290-ex2",
    "Sila ay mainit.": "pt-b-291-ex1",
    "Oo, sila ay mainit nga.": "pt-b-291-ex2",
    "Sila ay malamig.": "pt-b-292-ex1",
    "Oo, sila ay malamig nga.": "pt-b-292-ex2",
    "Sila ay malinis.": "pt-b-293-ex1",
    "Oo, sila ay malinis nga.": "pt-b-293-ex2",
    "Sila ay marumi.": "pt-b-294-ex1",
    "Oo, sila ay marumi nga.": "pt-b-294-ex2",
    "Sila ay mahal.": "pt-b-295-ex1",
    "Oo, sila ay mahal nga.": "pt-b-295-ex2",
    "Sila ay mura.": "pt-b-296-ex1",
    "Oo, sila ay mura nga.": "pt-b-296-ex2",
    "Sila ay masarap.": "pt-b-297-ex1",
    "Oo, sila ay masarap nga.": "pt-b-297-ex2",
    "Sila ay matamis.": "pt-b-298-ex1",
    "Oo, sila ay matamis nga.": "pt-b-298-ex2",
    "Sila ay maasim.": "pt-b-299-ex1",
    "Oo, sila ay maasim nga.": "pt-b-299-ex2",
    "Sila ay maanghang.": "pt-b-300-ex1",
    "Oo, sila ay maanghang nga.": "pt-b-300-ex2",
    "Sila ay malakas.": "pt-b-301-ex1",
    "Oo, sila ay malakas nga.": "pt-b-301-ex2",
    "Sila ay mahina.": "pt-b-302-ex1",
    "Oo, sila ay mahina nga.": "pt-b-302-ex2",
    "Sila ay bago.": "pt-b-303-ex1",
    "Oo, sila ay bago nga.": "pt-b-303-ex2",
    "Sila ay luma.": "pt-b-304-ex1",
    "Oo, sila ay luma nga.": "pt-b-304-ex2",
    "Sila ay masaya.": "pt-b-305-ex1",
    "Oo, sila ay masaya nga.": "pt-b-305-ex2",
    "Sila ay malungkot.": "pt-b-306-ex1",
    "Oo, sila ay malungkot nga.": "pt-b-306-ex2",
    "Sila ay magaling.": "pt-b-307-ex1",
    "Oo, sila ay magaling nga.": "pt-b-307-ex2",
    "Sila ay mahusay.": "pt-b-308-ex1",
    "Oo, sila ay mahusay nga.": "pt-b-308-ex2",
    "Sila ay madali.": "pt-b-309-ex1",
    "Oo, sila ay madali nga.": "pt-b-309-ex2",
    "Sila ay mahirap.": "pt-b-310-ex1",
    "Oo, sila ay mahirap nga.": "pt-b-310-ex2",
    "Hindi ako maganda.": "pt-b-311-ex1",
    "Talaga? Hindi ako maganda?": "pt-b-311-ex2",
    "Hindi ako mabait.": "pt-b-312-ex1",
    "Talaga? Hindi ako mabait?": "pt-b-312-ex2",
    "Hindi ako mabilis.": "pt-b-313-ex1",
    "Talaga? Hindi ako mabilis?": "pt-b-313-ex2",
    "Hindi ako mabagal.": "pt-b-314-ex1",
    "Talaga? Hindi ako mabagal?": "pt-b-314-ex2",
    "Hindi ako malaki.": "pt-b-315-ex1",
    "Talaga? Hindi ako malaki?": "pt-b-315-ex2",
    "Hindi ako maliit.": "pt-b-316-ex1",
    "Talaga? Hindi ako maliit?": "pt-b-316-ex2",
    "Hindi ako mataas.": "pt-b-317-ex1",
    "Talaga? Hindi ako mataas?": "pt-b-317-ex2",
    "Hindi ako mababa.": "pt-b-318-ex1",
    "Talaga? Hindi ako mababa?": "pt-b-318-ex2",
    "Hindi ako mahaba.": "pt-b-319-ex1",
    "Talaga? Hindi ako mahaba?": "pt-b-319-ex2",
    "Hindi ako maikli.": "pt-b-320-ex1",
    "Talaga? Hindi ako maikli?": "pt-b-320-ex2",
    "Hindi ako mainit.": "pt-b-321-ex1",
    "Talaga? Hindi ako mainit?": "pt-b-321-ex2",
    "Hindi ako malamig.": "pt-b-322-ex1",
    "Talaga? Hindi ako malamig?": "pt-b-322-ex2",
    "Hindi ako malinis.": "pt-b-323-ex1",
    "Talaga? Hindi ako malinis?": "pt-b-323-ex2",
    "Hindi ako marumi.": "pt-b-324-ex1",
    "Talaga? Hindi ako marumi?": "pt-b-324-ex2",
    "Hindi ako mahal.": "pt-b-325-ex1",
    "Talaga? Hindi ako mahal?": "pt-b-325-ex2",
    "Hindi ako mura.": "pt-b-326-ex1",
    "Talaga? Hindi ako mura?": "pt-b-326-ex2",
    "Hindi ako masarap.": "pt-b-327-ex1",
    "Talaga? Hindi ako masarap?": "pt-b-327-ex2",
    "Hindi ako matamis.": "pt-b-328-ex1",
    "Talaga? Hindi ako matamis?": "pt-b-328-ex2",
    "Hindi ako maasim.": "pt-b-329-ex1",
    "Talaga? Hindi ako maasim?": "pt-b-329-ex2",
    "Hindi ako maanghang.": "pt-b-330-ex1",
    "Talaga? Hindi ako maanghang?": "pt-b-330-ex2",
    "Hindi ako malakas.": "pt-b-331-ex1",
    "Talaga? Hindi ako malakas?": "pt-b-331-ex2",
    "Hindi ako mahina.": "pt-b-332-ex1",
    "Talaga? Hindi ako mahina?": "pt-b-332-ex2",
    "Hindi ako bago.": "pt-b-333-ex1",
    "Talaga? Hindi ako bago?": "pt-b-333-ex2",
    "Hindi ako luma.": "pt-b-334-ex1",
    "Talaga? Hindi ako luma?": "pt-b-334-ex2",
    "Hindi ako masaya.": "pt-b-335-ex1",
    "Talaga? Hindi ako masaya?": "pt-b-335-ex2",
    "Hindi ako malungkot.": "pt-b-336-ex1",
    "Talaga? Hindi ako malungkot?": "pt-b-336-ex2",
    "Hindi ako magaling.": "pt-b-337-ex1",
    "Talaga? Hindi ako magaling?": "pt-b-337-ex2",
    "Hindi ako mahusay.": "pt-b-338-ex1",
    "Talaga? Hindi ako mahusay?": "pt-b-338-ex2",
    "Hindi ako madali.": "pt-b-339-ex1",
    "Talaga? Hindi ako madali?": "pt-b-339-ex2",
    "Hindi ako mahirap.": "pt-b-340-ex1",
    "Talaga? Hindi ako mahirap?": "pt-b-340-ex2",
    "Hindi ikaw maganda.": "pt-b-341-ex1",
    "Talaga? Hindi ikaw maganda?": "pt-b-341-ex2",
    "Hindi ikaw mabait.": "pt-b-342-ex1",
    "Talaga? Hindi ikaw mabait?": "pt-b-342-ex2",
    "Hindi ikaw mabilis.": "pt-b-343-ex1",
    "Talaga? Hindi ikaw mabilis?": "pt-b-343-ex2",
    "Hindi ikaw mabagal.": "pt-b-344-ex1",
    "Talaga? Hindi ikaw mabagal?": "pt-b-344-ex2",
    "Hindi ikaw malaki.": "pt-b-345-ex1",
    "Talaga? Hindi ikaw malaki?": "pt-b-345-ex2",
    "Hindi ikaw maliit.": "pt-b-346-ex1",
    "Talaga? Hindi ikaw maliit?": "pt-b-346-ex2",
    "Hindi ikaw mataas.": "pt-b-347-ex1",
    "Talaga? Hindi ikaw mataas?": "pt-b-347-ex2",
    "Hindi ikaw mababa.": "pt-b-348-ex1",
    "Talaga? Hindi ikaw mababa?": "pt-b-348-ex2",
    "Hindi ikaw mahaba.": "pt-b-349-ex1",
    "Talaga? Hindi ikaw mahaba?": "pt-b-349-ex2",
    "Hindi ikaw maikli.": "pt-b-350-ex1",
    "Talaga? Hindi ikaw maikli?": "pt-b-350-ex2",
    "Hindi ikaw mainit.": "pt-b-351-ex1",
    "Talaga? Hindi ikaw mainit?": "pt-b-351-ex2",
    "Hindi ikaw malamig.": "pt-b-352-ex1",
    "Talaga? Hindi ikaw malamig?": "pt-b-352-ex2",
    "Hindi ikaw malinis.": "pt-b-353-ex1",
    "Talaga? Hindi ikaw malinis?": "pt-b-353-ex2",
    "Hindi ikaw marumi.": "pt-b-354-ex1",
    "Talaga? Hindi ikaw marumi?": "pt-b-354-ex2",
    "Hindi ikaw mahal.": "pt-b-355-ex1",
    "Talaga? Hindi ikaw mahal?": "pt-b-355-ex2",
    "Hindi ikaw mura.": "pt-b-356-ex1",
    "Talaga? Hindi ikaw mura?": "pt-b-356-ex2",
    "Hindi ikaw masarap.": "pt-b-357-ex1",
    "Talaga? Hindi ikaw masarap?": "pt-b-357-ex2",
    "Hindi ikaw matamis.": "pt-b-358-ex1",
    "Talaga? Hindi ikaw matamis?": "pt-b-358-ex2",
    "Hindi ikaw maasim.": "pt-b-359-ex1",
    "Talaga? Hindi ikaw maasim?": "pt-b-359-ex2",
    "Hindi ikaw maanghang.": "pt-b-360-ex1",
    "Talaga? Hindi ikaw maanghang?": "pt-b-360-ex2",
    "Hindi ikaw malakas.": "pt-b-361-ex1",
    "Talaga? Hindi ikaw malakas?": "pt-b-361-ex2",
    "Hindi ikaw mahina.": "pt-b-362-ex1",
    "Talaga? Hindi ikaw mahina?": "pt-b-362-ex2",
    "Hindi ikaw bago.": "pt-b-363-ex1",
    "Talaga? Hindi ikaw bago?": "pt-b-363-ex2",
    "Hindi ikaw luma.": "pt-b-364-ex1",
    "Talaga? Hindi ikaw luma?": "pt-b-364-ex2",
    "Hindi ikaw masaya.": "pt-b-365-ex1",
    "Talaga? Hindi ikaw masaya?": "pt-b-365-ex2",
    "Hindi ikaw malungkot.": "pt-b-366-ex1",
    "Talaga? Hindi ikaw malungkot?": "pt-b-366-ex2",
    "Hindi ikaw magaling.": "pt-b-367-ex1",
    "Talaga? Hindi ikaw magaling?": "pt-b-367-ex2",
    "Hindi ikaw mahusay.": "pt-b-368-ex1",
    "Talaga? Hindi ikaw mahusay?": "pt-b-368-ex2",
    "Hindi ikaw madali.": "pt-b-369-ex1",
    "Talaga? Hindi ikaw madali?": "pt-b-369-ex2",
    "Hindi ikaw mahirap.": "pt-b-370-ex1",
    "Talaga? Hindi ikaw mahirap?": "pt-b-370-ex2",
    "Hindi siya maganda.": "pt-b-371-ex1",
    "Talaga? Hindi siya maganda?": "pt-b-371-ex2",
    "Hindi siya mabait.": "pt-b-372-ex1",
    "Talaga? Hindi siya mabait?": "pt-b-372-ex2",
    "Hindi siya mabilis.": "pt-b-373-ex1",
    "Talaga? Hindi siya mabilis?": "pt-b-373-ex2",
    "Hindi siya mabagal.": "pt-b-374-ex1",
    "Talaga? Hindi siya mabagal?": "pt-b-374-ex2",
    "Hindi siya malaki.": "pt-b-375-ex1",
    "Talaga? Hindi siya malaki?": "pt-b-375-ex2",
    "Hindi siya maliit.": "pt-b-376-ex1",
    "Talaga? Hindi siya maliit?": "pt-b-376-ex2",
    "Hindi siya mataas.": "pt-b-377-ex1",
    "Talaga? Hindi siya mataas?": "pt-b-377-ex2",
    "Hindi siya mababa.": "pt-b-378-ex1",
    "Talaga? Hindi siya mababa?": "pt-b-378-ex2",
    "Hindi siya mahaba.": "pt-b-379-ex1",
    "Talaga? Hindi siya mahaba?": "pt-b-379-ex2",
    "Hindi siya maikli.": "pt-b-380-ex1",
    "Talaga? Hindi siya maikli?": "pt-b-380-ex2",
    "Hindi siya mainit.": "pt-b-381-ex1",
    "Talaga? Hindi siya mainit?": "pt-b-381-ex2",
    "Hindi siya malamig.": "pt-b-382-ex1",
    "Talaga? Hindi siya malamig?": "pt-b-382-ex2",
    "Hindi siya malinis.": "pt-b-383-ex1",
    "Talaga? Hindi siya malinis?": "pt-b-383-ex2",
    "Hindi siya marumi.": "pt-b-384-ex1",
    "Talaga? Hindi siya marumi?": "pt-b-384-ex2",
    "Hindi siya mahal.": "pt-b-385-ex1",
    "Talaga? Hindi siya mahal?": "pt-b-385-ex2",
    "Hindi siya mura.": "pt-b-386-ex1",
    "Talaga? Hindi siya mura?": "pt-b-386-ex2",
    "Hindi siya masarap.": "pt-b-387-ex1",
    "Talaga? Hindi siya masarap?": "pt-b-387-ex2",
    "Hindi siya matamis.": "pt-b-388-ex1",
    "Talaga? Hindi siya matamis?": "pt-b-388-ex2",
    "Hindi siya maasim.": "pt-b-389-ex1",
    "Talaga? Hindi siya maasim?": "pt-b-389-ex2",
    "Hindi siya maanghang.": "pt-b-390-ex1",
    "Talaga? Hindi siya maanghang?": "pt-b-390-ex2",
    "Hindi siya malakas.": "pt-b-391-ex1",
    "Talaga? Hindi siya malakas?": "pt-b-391-ex2",
    "Hindi siya mahina.": "pt-b-392-ex1",
    "Talaga? Hindi siya mahina?": "pt-b-392-ex2",
    "Hindi siya bago.": "pt-b-393-ex1",
    "Talaga? Hindi siya bago?": "pt-b-393-ex2",
    "Hindi siya luma.": "pt-b-394-ex1",
    "Talaga? Hindi siya luma?": "pt-b-394-ex2",
    "Hindi siya masaya.": "pt-b-395-ex1",
    "Talaga? Hindi siya masaya?": "pt-b-395-ex2",
    "Hindi siya malungkot.": "pt-b-396-ex1",
    "Talaga? Hindi siya malungkot?": "pt-b-396-ex2",
    "Hindi siya magaling.": "pt-b-397-ex1",
    "Talaga? Hindi siya magaling?": "pt-b-397-ex2",
    "Hindi siya mahusay.": "pt-b-398-ex1",
    "Talaga? Hindi siya mahusay?": "pt-b-398-ex2",
    "Hindi siya madali.": "pt-b-399-ex1",
    "Talaga? Hindi siya madali?": "pt-b-399-ex2",
    "Hindi siya mahirap.": "pt-b-400-ex1",
    "Talaga? Hindi siya mahirap?": "pt-b-400-ex2",
    "Hindi kami maganda.": "pt-b-401-ex1",
    "Talaga? Hindi kami maganda?": "pt-b-401-ex2",
    "Hindi kami mabait.": "pt-b-402-ex1",
    "Talaga? Hindi kami mabait?": "pt-b-402-ex2",
    "Hindi kami mabilis.": "pt-b-403-ex1",
    "Talaga? Hindi kami mabilis?": "pt-b-403-ex2",
    "Hindi kami mabagal.": "pt-b-404-ex1",
    "Talaga? Hindi kami mabagal?": "pt-b-404-ex2",
    "Hindi kami malaki.": "pt-b-405-ex1",
    "Talaga? Hindi kami malaki?": "pt-b-405-ex2",
    "Hindi kami maliit.": "pt-b-406-ex1",
    "Talaga? Hindi kami maliit?": "pt-b-406-ex2",
    "Hindi kami mataas.": "pt-b-407-ex1",
    "Talaga? Hindi kami mataas?": "pt-b-407-ex2",
    "Hindi kami mababa.": "pt-b-408-ex1",
    "Talaga? Hindi kami mababa?": "pt-b-408-ex2",
    "Hindi kami mahaba.": "pt-b-409-ex1",
    "Talaga? Hindi kami mahaba?": "pt-b-409-ex2",
    "Hindi kami maikli.": "pt-b-410-ex1",
    "Talaga? Hindi kami maikli?": "pt-b-410-ex2",
    "Hindi kami mainit.": "pt-b-411-ex1",
    "Talaga? Hindi kami mainit?": "pt-b-411-ex2",
    "Hindi kami malamig.": "pt-b-412-ex1",
    "Talaga? Hindi kami malamig?": "pt-b-412-ex2",
    "Hindi kami malinis.": "pt-b-413-ex1",
    "Talaga? Hindi kami malinis?": "pt-b-413-ex2",
    "Hindi kami marumi.": "pt-b-414-ex1",
    "Talaga? Hindi kami marumi?": "pt-b-414-ex2",
    "Hindi kami mahal.": "pt-b-415-ex1",
    "Talaga? Hindi kami mahal?": "pt-b-415-ex2",
    "Hindi kami mura.": "pt-b-416-ex1",
    "Talaga? Hindi kami mura?": "pt-b-416-ex2",
    "Hindi kami masarap.": "pt-b-417-ex1",
    "Talaga? Hindi kami masarap?": "pt-b-417-ex2",
    "Hindi kami matamis.": "pt-b-418-ex1",
    "Talaga? Hindi kami matamis?": "pt-b-418-ex2",
    "Hindi kami maasim.": "pt-b-419-ex1",
    "Talaga? Hindi kami maasim?": "pt-b-419-ex2",
    "Hindi kami maanghang.": "pt-b-420-ex1",
    "Talaga? Hindi kami maanghang?": "pt-b-420-ex2",
    "Hindi kami malakas.": "pt-b-421-ex1",
    "Talaga? Hindi kami malakas?": "pt-b-421-ex2",
    "Hindi kami mahina.": "pt-b-422-ex1",
    "Talaga? Hindi kami mahina?": "pt-b-422-ex2",
    "Hindi kami bago.": "pt-b-423-ex1",
    "Talaga? Hindi kami bago?": "pt-b-423-ex2",
    "Hindi kami luma.": "pt-b-424-ex1",
    "Talaga? Hindi kami luma?": "pt-b-424-ex2",
    "Hindi kami masaya.": "pt-b-425-ex1",
    "Talaga? Hindi kami masaya?": "pt-b-425-ex2",
    "Hindi kami malungkot.": "pt-b-426-ex1",
    "Talaga? Hindi kami malungkot?": "pt-b-426-ex2",
    "Hindi kami magaling.": "pt-b-427-ex1",
    "Talaga? Hindi kami magaling?": "pt-b-427-ex2",
    "Hindi kami mahusay.": "pt-b-428-ex1",
    "Talaga? Hindi kami mahusay?": "pt-b-428-ex2",
    "Hindi kami madali.": "pt-b-429-ex1",
    "Talaga? Hindi kami madali?": "pt-b-429-ex2",
    "Hindi kami mahirap.": "pt-b-430-ex1",
    "Talaga? Hindi kami mahirap?": "pt-b-430-ex2",
    "Hindi tayo maganda.": "pt-b-431-ex1",
    "Talaga? Hindi tayo maganda?": "pt-b-431-ex2",
    "Hindi tayo mabait.": "pt-b-432-ex1",
    "Talaga? Hindi tayo mabait?": "pt-b-432-ex2",
    "Hindi tayo mabilis.": "pt-b-433-ex1",
    "Talaga? Hindi tayo mabilis?": "pt-b-433-ex2",
    "Hindi tayo mabagal.": "pt-b-434-ex1",
    "Talaga? Hindi tayo mabagal?": "pt-b-434-ex2",
    "Hindi tayo malaki.": "pt-b-435-ex1",
    "Talaga? Hindi tayo malaki?": "pt-b-435-ex2",
    "Hindi tayo maliit.": "pt-b-436-ex1",
    "Talaga? Hindi tayo maliit?": "pt-b-436-ex2",
    "Hindi tayo mataas.": "pt-b-437-ex1",
    "Talaga? Hindi tayo mataas?": "pt-b-437-ex2",
    "Hindi tayo mababa.": "pt-b-438-ex1",
    "Talaga? Hindi tayo mababa?": "pt-b-438-ex2",
    "Hindi tayo mahaba.": "pt-b-439-ex1",
    "Talaga? Hindi tayo mahaba?": "pt-b-439-ex2",
    "Hindi tayo maikli.": "pt-b-440-ex1",
    "Talaga? Hindi tayo maikli?": "pt-b-440-ex2",
    "Hindi tayo mainit.": "pt-b-441-ex1",
    "Talaga? Hindi tayo mainit?": "pt-b-441-ex2",
    "Hindi tayo malamig.": "pt-b-442-ex1",
    "Talaga? Hindi tayo malamig?": "pt-b-442-ex2",
    "Hindi tayo malinis.": "pt-b-443-ex1",
    "Talaga? Hindi tayo malinis?": "pt-b-443-ex2",
    "Hindi tayo marumi.": "pt-b-444-ex1",
    "Talaga? Hindi tayo marumi?": "pt-b-444-ex2",
    "Hindi tayo mahal.": "pt-b-445-ex1",
    "Talaga? Hindi tayo mahal?": "pt-b-445-ex2",
    "Hindi tayo mura.": "pt-b-446-ex1",
    "Talaga? Hindi tayo mura?": "pt-b-446-ex2",
    "Hindi tayo masarap.": "pt-b-447-ex1",
    "Talaga? Hindi tayo masarap?": "pt-b-447-ex2",
    "Hindi tayo matamis.": "pt-b-448-ex1",
    "Talaga? Hindi tayo matamis?": "pt-b-448-ex2",
    "Hindi tayo maasim.": "pt-b-449-ex1",
    "Talaga? Hindi tayo maasim?": "pt-b-449-ex2",
    "Hindi tayo maanghang.": "pt-b-450-ex1",
    "Talaga? Hindi tayo maanghang?": "pt-b-450-ex2",
    "Hindi tayo malakas.": "pt-b-451-ex1",
    "Talaga? Hindi tayo malakas?": "pt-b-451-ex2",
    "Hindi tayo mahina.": "pt-b-452-ex1",
    "Talaga? Hindi tayo mahina?": "pt-b-452-ex2",
    "Hindi tayo bago.": "pt-b-453-ex1",
    "Talaga? Hindi tayo bago?": "pt-b-453-ex2",
    "Hindi tayo luma.": "pt-b-454-ex1",
    "Talaga? Hindi tayo luma?": "pt-b-454-ex2",
    "Hindi tayo masaya.": "pt-b-455-ex1",
    "Talaga? Hindi tayo masaya?": "pt-b-455-ex2",
    "Hindi tayo malungkot.": "pt-b-456-ex1",
    "Talaga? Hindi tayo malungkot?": "pt-b-456-ex2",
    "Hindi tayo magaling.": "pt-b-457-ex1",
    "Talaga? Hindi tayo magaling?": "pt-b-457-ex2",
    "Hindi tayo mahusay.": "pt-b-458-ex1",
    "Talaga? Hindi tayo mahusay?": "pt-b-458-ex2",
    "Hindi tayo madali.": "pt-b-459-ex1",
    "Talaga? Hindi tayo madali?": "pt-b-459-ex2",
    "Hindi tayo mahirap.": "pt-b-460-ex1",
    "Talaga? Hindi tayo mahirap?": "pt-b-460-ex2",
    "Hindi kayo maganda.": "pt-b-461-ex1",
    "Talaga? Hindi kayo maganda?": "pt-b-461-ex2",
    "Hindi kayo mabait.": "pt-b-462-ex1",
    "Talaga? Hindi kayo mabait?": "pt-b-462-ex2",
    "Hindi kayo mabilis.": "pt-b-463-ex1",
    "Talaga? Hindi kayo mabilis?": "pt-b-463-ex2",
    "Hindi kayo mabagal.": "pt-b-464-ex1",
    "Talaga? Hindi kayo mabagal?": "pt-b-464-ex2",
    "Hindi kayo malaki.": "pt-b-465-ex1",
    "Talaga? Hindi kayo malaki?": "pt-b-465-ex2",
    "Hindi kayo maliit.": "pt-b-466-ex1",
    "Talaga? Hindi kayo maliit?": "pt-b-466-ex2",
    "Hindi kayo mataas.": "pt-b-467-ex1",
    "Talaga? Hindi kayo mataas?": "pt-b-467-ex2",
    "Hindi kayo mababa.": "pt-b-468-ex1",
    "Talaga? Hindi kayo mababa?": "pt-b-468-ex2",
    "Hindi kayo mahaba.": "pt-b-469-ex1",
    "Talaga? Hindi kayo mahaba?": "pt-b-469-ex2",
    "Hindi kayo maikli.": "pt-b-470-ex1",
    "Talaga? Hindi kayo maikli?": "pt-b-470-ex2",
    "Hindi kayo mainit.": "pt-b-471-ex1",
    "Talaga? Hindi kayo mainit?": "pt-b-471-ex2",
    "Hindi kayo malamig.": "pt-b-472-ex1",
    "Talaga? Hindi kayo malamig?": "pt-b-472-ex2",
    "Hindi kayo malinis.": "pt-b-473-ex1",
    "Talaga? Hindi kayo malinis?": "pt-b-473-ex2",
    "Hindi kayo marumi.": "pt-b-474-ex1",
    "Talaga? Hindi kayo marumi?": "pt-b-474-ex2",
    "Hindi kayo mahal.": "pt-b-475-ex1",
    "Talaga? Hindi kayo mahal?": "pt-b-475-ex2",
    "Hindi kayo mura.": "pt-b-476-ex1",
    "Talaga? Hindi kayo mura?": "pt-b-476-ex2",
    "Hindi kayo masarap.": "pt-b-477-ex1",
    "Talaga? Hindi kayo masarap?": "pt-b-477-ex2",
    "Hindi kayo matamis.": "pt-b-478-ex1",
    "Talaga? Hindi kayo matamis?": "pt-b-478-ex2",
    "Hindi kayo maasim.": "pt-b-479-ex1",
    "Talaga? Hindi kayo maasim?": "pt-b-479-ex2",
    "Hindi kayo maanghang.": "pt-b-480-ex1",
    "Talaga? Hindi kayo maanghang?": "pt-b-480-ex2",
    "Hindi kayo malakas.": "pt-b-481-ex1",
    "Talaga? Hindi kayo malakas?": "pt-b-481-ex2",
    "Hindi kayo mahina.": "pt-b-482-ex1",
    "Talaga? Hindi kayo mahina?": "pt-b-482-ex2",
    "Hindi kayo bago.": "pt-b-483-ex1",
    "Talaga? Hindi kayo bago?": "pt-b-483-ex2",
    "Hindi kayo luma.": "pt-b-484-ex1",
    "Talaga? Hindi kayo luma?": "pt-b-484-ex2",
    "Hindi kayo masaya.": "pt-b-485-ex1",
    "Talaga? Hindi kayo masaya?": "pt-b-485-ex2",
    "Hindi kayo malungkot.": "pt-b-486-ex1",
    "Talaga? Hindi kayo malungkot?": "pt-b-486-ex2",
    "Hindi kayo magaling.": "pt-b-487-ex1",
    "Talaga? Hindi kayo magaling?": "pt-b-487-ex2",
    "Hindi kayo mahusay.": "pt-b-488-ex1",
    "Talaga? Hindi kayo mahusay?": "pt-b-488-ex2",
    "Hindi kayo madali.": "pt-b-489-ex1",
    "Talaga? Hindi kayo madali?": "pt-b-489-ex2",
    "Hindi kayo mahirap.": "pt-b-490-ex1",
    "Talaga? Hindi kayo mahirap?": "pt-b-490-ex2",
    "Hindi sila maganda.": "pt-b-491-ex1",
    "Talaga? Hindi sila maganda?": "pt-b-491-ex2",
    "Hindi sila mabait.": "pt-b-492-ex1",
    "Talaga? Hindi sila mabait?": "pt-b-492-ex2",
    "Hindi sila mabilis.": "pt-b-493-ex1",
    "Talaga? Hindi sila mabilis?": "pt-b-493-ex2",
    "Hindi sila mabagal.": "pt-b-494-ex1",
    "Talaga? Hindi sila mabagal?": "pt-b-494-ex2",
    "Hindi sila malaki.": "pt-b-495-ex1",
    "Talaga? Hindi sila malaki?": "pt-b-495-ex2",
    "Hindi sila maliit.": "pt-b-496-ex1",
    "Talaga? Hindi sila maliit?": "pt-b-496-ex2",
    "Hindi sila mataas.": "pt-b-497-ex1",
    "Talaga? Hindi sila mataas?": "pt-b-497-ex2",
    "Hindi sila mababa.": "pt-b-498-ex1",
    "Talaga? Hindi sila mababa?": "pt-b-498-ex2",
    "Hindi sila mahaba.": "pt-b-499-ex1",
    "Talaga? Hindi sila mahaba?": "pt-b-499-ex2",
    "Hindi sila maikli.": "pt-b-500-ex1",
    "Talaga? Hindi sila maikli?": "pt-b-500-ex2",
    "Hindi sila mainit.": "pt-b-501-ex1",
    "Talaga? Hindi sila mainit?": "pt-b-501-ex2",
    "Hindi sila malamig.": "pt-b-502-ex1",
    "Talaga? Hindi sila malamig?": "pt-b-502-ex2",
    "Hindi sila malinis.": "pt-b-503-ex1",
    "Talaga? Hindi sila malinis?": "pt-b-503-ex2",
    "Hindi sila marumi.": "pt-b-504-ex1",
    "Talaga? Hindi sila marumi?": "pt-b-504-ex2",
    "Hindi sila mahal.": "pt-b-505-ex1",
    "Talaga? Hindi sila mahal?": "pt-b-505-ex2",
    "Hindi sila mura.": "pt-b-506-ex1",
    "Talaga? Hindi sila mura?": "pt-b-506-ex2",
    "Hindi sila masarap.": "pt-b-507-ex1",
    "Talaga? Hindi sila masarap?": "pt-b-507-ex2",
    "Hindi sila matamis.": "pt-b-508-ex1",
    "Talaga? Hindi sila matamis?": "pt-b-508-ex2",
    "Hindi sila maasim.": "pt-b-509-ex1",
    "Talaga? Hindi sila maasim?": "pt-b-509-ex2",
    "Hindi sila maanghang.": "pt-b-510-ex1",
    "Talaga? Hindi sila maanghang?": "pt-b-510-ex2",
    "Hindi sila malakas.": "pt-b-511-ex1",
    "Talaga? Hindi sila malakas?": "pt-b-511-ex2",
    "Hindi sila mahina.": "pt-b-512-ex1",
    "Talaga? Hindi sila mahina?": "pt-b-512-ex2",
    "Hindi sila bago.": "pt-b-513-ex1",
    "Talaga? Hindi sila bago?": "pt-b-513-ex2",
    "Hindi sila luma.": "pt-b-514-ex1",
    "Talaga? Hindi sila luma?": "pt-b-514-ex2",
    "Hindi sila masaya.": "pt-b-515-ex1",
    "Talaga? Hindi sila masaya?": "pt-b-515-ex2",
    "Hindi sila malungkot.": "pt-b-516-ex1",
    "Talaga? Hindi sila malungkot?": "pt-b-516-ex2",
    "Hindi sila magaling.": "pt-b-517-ex1",
    "Talaga? Hindi sila magaling?": "pt-b-517-ex2",
    "Hindi sila mahusay.": "pt-b-518-ex1",
    "Talaga? Hindi sila mahusay?": "pt-b-518-ex2",
    "Hindi sila madali.": "pt-b-519-ex1",
    "Talaga? Hindi sila madali?": "pt-b-519-ex2",
    "Hindi sila mahirap.": "pt-b-520-ex1",
    "Talaga? Hindi sila mahirap?": "pt-b-520-ex2",
    "May libro ako ngayon.": "pt-b-521-ex1",
    "May telepono ako ngayon.": "pt-b-521-ex2",
    "May bag ako bukas.": "pt-b-522-ex1",
    "May susi ako bukas.": "pt-b-522-ex2",
    "May pera ako mamaya.": "pt-b-523-ex1",
    "May tiket ako mamaya.": "pt-b-523-ex2",
    "May payong ako ngayong umaga.": "pt-b-524-ex1",
    "May larawan ako ngayong umaga.": "pt-b-524-ex2",
    "May regalo ako ngayong hapon.": "pt-b-525-ex1",
    "May sulat ako ngayong hapon.": "pt-b-525-ex2",
    "May listahan ako ngayong gabi.": "pt-b-526-ex1",
    "May resibo ako ngayong gabi.": "pt-b-526-ex2",
    "May mapa ako bukas ng umaga.": "pt-b-527-ex1",
    "May lapis ako bukas ng umaga.": "pt-b-527-ex2",
    "May papel ako sa Lunes.": "pt-b-528-ex1",
    "May libro ako sa Lunes.": "pt-b-528-ex2",
    "May telepono ako sa Sabado.": "pt-b-529-ex1",
    "May bag ako sa Sabado.": "pt-b-529-ex2",
    "May susi ako ngayong linggo.": "pt-b-530-ex1",
    "May pera ako ngayong linggo.": "pt-b-530-ex2",
    "May tiket ka ngayon.": "pt-b-531-ex1",
    "May payong ka ngayon.": "pt-b-531-ex2",
    "May larawan ka bukas.": "pt-b-532-ex1",
    "May regalo ka bukas.": "pt-b-532-ex2",
    "May sulat ka mamaya.": "pt-b-533-ex1",
    "May listahan ka mamaya.": "pt-b-533-ex2",
    "May resibo ka ngayong umaga.": "pt-b-534-ex1",
    "May mapa ka ngayong umaga.": "pt-b-534-ex2",
    "May lapis ka ngayong hapon.": "pt-b-535-ex1",
    "May papel ka ngayong hapon.": "pt-b-535-ex2",
    "May libro ka ngayong gabi.": "pt-b-536-ex1",
    "May telepono ka ngayong gabi.": "pt-b-536-ex2",
    "May bag ka bukas ng umaga.": "pt-b-537-ex1",
    "May susi ka bukas ng umaga.": "pt-b-537-ex2",
    "May pera ka sa Lunes.": "pt-b-538-ex1",
    "May tiket ka sa Lunes.": "pt-b-538-ex2",
    "May payong ka sa Sabado.": "pt-b-539-ex1",
    "May larawan ka sa Sabado.": "pt-b-539-ex2",
    "May regalo ka ngayong linggo.": "pt-b-540-ex1",
    "May sulat ka ngayong linggo.": "pt-b-540-ex2",
    "May listahan siya ngayon.": "pt-b-541-ex1",
    "May resibo siya ngayon.": "pt-b-541-ex2",
    "May mapa siya bukas.": "pt-b-542-ex1",
    "May lapis siya bukas.": "pt-b-542-ex2",
    "May papel siya mamaya.": "pt-b-543-ex1",
    "May libro siya mamaya.": "pt-b-543-ex2",
    "May telepono siya ngayong umaga.": "pt-b-544-ex1",
    "May bag siya ngayong umaga.": "pt-b-544-ex2",
    "Magkano po ang bayad sa kuryente?": "sv-rent-06",
    "Magkano po ang bayad sa tubig?": "sv-rent-07",
    "May submeter po ba?": "sv-rent-08",
    "Kailangan po ba ng advance at deposit?": "sv-rent-09",
    "Magkano po ang advance?": "sv-rent-10",
    "Isang buwan po ba ang deposit?": "sv-rent-11",
    "Ilang buwan po ang advance?": "sv-rent-12",
    "Puwede po bang hulugan ang deposit?": "sv-rent-13",
    "Puwede po bang makita ang kuwarto?": "sv-rent-14",
    "Puwede po ba kaming mag-ikot?": "sv-rent-15",
    "Ilan po ang kuwarto sa bahay?": "sv-rent-16",
    "May banyo po ba sa loob?": "sv-rent-17",
    "May kusina po ba?": "sv-rent-18",
    "May gripo po ba ng tubig?": "sv-rent-19",
    "Malakas po ba ang tubig?": "sv-rent-20",
    "May kuryente po ba tuwing gabi?": "sv-rent-21",
    "May aircon po ba?": "sv-rent-22",
    "May kama po ba?": "sv-rent-23",
    "May ref po ba?": "sv-rent-24",
    "May washing machine po ba?": "sv-rent-25",
    "Puwede po ba bang magluto?": "sv-rent-26",
    "Bawal po ba ang alagang aso?": "sv-rent-27",
    "Bawal po ba ang bisita?": "sv-rent-28",
    "Hanggang anong oras po puwedeng mag-ingay?": "sv-rent-29",
    "May curfew po ba?": "sv-rent-30",
    "May parking po ba?": "sv-rent-31",
    "Kasama po ba ang parking sa upa?": "sv-rent-32",
    "May CCTV po ba?": "sv-rent-33",
    "Ligtas po ba ang lugar?": "sv-rent-34",
    "Malapit po ba ito sa sakayan?": "sv-rent-35",
    "Ilang minuto po papuntang eskwela?": "sv-rent-36",
    "May tindahan po ba malapit?": "sv-rent-37",
    "Puwede po bang bumisita ang asawa ko?": "sv-rent-38",
    "Puwede po ba ang pamilya ko?": "sv-rent-39",
    "Ilan po ang puwedeng tumira?": "sv-rent-40",
    "Kailan po puwedeng lumipat?": "sv-rent-41",
    "Kailan po matatapos ang kontrata?": "sv-rent-42",
    "Ilang buwan po ang kontrata?": "sv-rent-43",
    "May kontrata po ba?": "sv-rent-44",
    "Puwede po bang makita ang kontrata?": "sv-rent-45",
    "Basahin ko muna po ang kontrata.": "sv-rent-46",
    "May house rules po ba?": "sv-rent-47",
    "Puwede po bang bawasan ang upa?": "sv-rent-48",
    "Puwede po bang makipagtawaran?": "sv-rent-49",
    "Puwede po bang bayaran tuwing katapusan?": "sv-rent-50",
    "Puwede po bang bayaran tuwing ika-15?": "sv-rent-51",
    "Saan po ako magbabayad ng upa?": "sv-rent-52",
    "Puwede po ba bang magbayad sa GCash?": "sv-rent-53",
    "Pahingi po ng resibo ng upa.": "sv-rent-54",
    "May resibo po ba sa upa?": "sv-rent-55",
    "Puwede po bang pakita ang ID ninyo?": "sv-rent-56",
    "May ari-arian po ba kayo na kailangang alagaan?": "sv-rent-57",
    "May sirang gripo po sa banyo.": "sv-rent-58",
    "May tumutulong po ba sa pag-aayos?": "sv-rent-59",
    "Sira po ang ilaw sa kusina.": "sv-rent-60",
    "Sira po ang bintana.": "sv-rent-61",
    "Sira po ang kandado ng pinto.": "sv-rent-62",
    "Hindi po umaandar ang aircon.": "sv-rent-63",
    "May tumutulo po sa kisame.": "sv-rent-64",
    "Walang tubig po ngayong umaga.": "sv-rent-65",
    "Nawalan po ng kuryente kagabi.": "sv-rent-66",
    "Puwede po bang ipatawag ang tubero?": "sv-rent-67",
    "Puwede po bang ipatawag ang elektrisyan?": "sv-rent-68",
    "Kailan po darating ang manggagawa?": "sv-rent-69",
    "Sino po ang magbabayad sa pag-aayos?": "sv-rent-70",
    "Puwede po bang ibawas sa upa ang pag-aayos?": "sv-rent-71",
    "Nagbayad na po ako ng upa.": "sv-rent-72",
    "Narito po ang resibo ng upa.": "sv-rent-73",
    "Huli po ba ang bayad ko?": "sv-rent-74",
    "May multa po ba sa huli?": "sv-rent-75",
    "Puwede po bang palugitan ng dalawang araw?": "sv-rent-76",
    "Mababait po ba ang kapitbahay?": "sv-rent-77",
    "Maingay po ba sa gabi?": "sv-rent-78",
    "May amoy po ba sa banyo?": "sv-rent-79",
    "May ipis po ba sa kusina?": "sv-rent-80",
    "Kailangan po ba ng pest control?": "sv-rent-81",
    "Puwede po bang magtanim sa bakuran?": "sv-rent-82",
    "Puwede po bang magsampay ng damit sa labas?": "sv-rent-83",
    "Puwede po bang mag-alaga ng pusa?": "sv-rent-84",
    "Kailan po kayo magpapaayos ng bubong?": "sv-rent-85",
    "Puwede po bang magdagdag ng kandado?": "sv-rent-86",
    "May susi po ba para sa gate?": "sv-rent-87",
    "Ilan po ang susi na ibibigay ninyo?": "sv-rent-88",
    "Nawala po ang susi ko.": "sv-rent-89",
    "Puwede po bang gumawa ng kapalit na susi?": "sv-rent-90",
    "Aalis na po ako sa katapusan ng buwan.": "sv-rent-91",
    "Puwede po bang paalala ang isang buwan bago ako umalis?": "sv-rent-92",
    "Puwede po bang ibalik ang deposit?": "sv-rent-93",
    "Kelan po ibabalik ang deposit?": "sv-rent-94",
    "May bawas po ba sa deposit?": "sv-rent-95",
    "Inayos ko na po ang kuwarto bago umalis.": "sv-rent-96",
    "Puwede po bang magpa-inspeksiyon ng kuwarto?": "sv-rent-97",
    "Narito po ang mga susi.": "sv-rent-98",
    "Salamat po sa pag-alaga sa amin.": "sv-rent-99",
    "Maraming salamat po sa lahat.": "sv-rent-100",
    "Magkano po ang gupit?": "sv-salon-06",
    "Magkano po ang gupit ng bata?": "sv-salon-07",
    "Magkano po ang hair color?": "sv-salon-08",
    "Magkano po ang rebond?": "sv-salon-09",
    "Magkano po ang blow dry?": "sv-salon-10",
    "Magkano po ang manicure at pedicure?": "sv-salon-11",
    "Magkano po ang massage?": "sv-salon-12",
    "Magkano po ang facial?": "sv-salon-13",
    "Puwede po ba ang gupit lang?": "sv-salon-14",
    "Paikliin po ang buhok ko.": "sv-salon-15",
    "Kaunti lang po ang gupitin.": "sv-salon-16",
    "Isang pulgada lang po ang gupitin.": "sv-salon-17",
    "Huwag po masyadong maikli.": "sv-salon-18",
    "Mas maikli po sa gilid.": "sv-salon-19",
    "Pahabain po ang harapan.": "sv-salon-20",
    "Pantayin po ang dulo.": "sv-salon-21",
    "Gumupit po kayo ng bangs.": "sv-salon-22",
    "Huwag po ang bangs.": "sv-salon-23",
    "Layered po sana.": "sv-salon-24",
    "Pahabain po ang layers.": "sv-salon-25",
    "Pakulot po ang dulo.": "sv-salon-26",
    "Puwede po bang pakulutan?": "sv-salon-27",
    "Gusto ko po ng kulot.": "sv-salon-28",
    "Gusto ko po ng tuwid na buhok.": "sv-salon-29",
    "Gusto ko po ng kulay brown.": "sv-salon-30",
    "Gusto ko po ng mas maputi na kulay.": "sv-salon-31",
    "Gusto ko po ng natural na kulay.": "sv-salon-32",
    "Ano po ba ang bagay na kulay sa akin?": "sv-salon-33",
    "May color chart po ba kayo?": "sv-salon-34",
    "Puwede po bang makita ang mga kulay?": "sv-salon-35",
    "Magkano po ang extra sa color?": "sv-salon-36",
    "Masisira po ba ang buhok ko?": "sv-salon-37",
    "Puwede po bang may treatment pagkatapos?": "sv-salon-38",
    "Ano po ang magandang treatment?": "sv-salon-39",
    "Gusto ko po ng hair spa.": "sv-salon-40",
    "Gusto ko po ng hot oil.": "sv-salon-41",
    "Gusto ko po ng cellophane.": "sv-salon-42",
    "Gusto ko po ng foot spa.": "sv-salon-43",
    "Gusto ko po ng foot scrub.": "sv-salon-44",
    "Gusto ko po ng pedicure lang.": "sv-salon-45",
    "Puwede po bang kulayan ang kuko?": "sv-salon-46",
    "Kulay po ninyo itong pula.": "sv-salon-47",
    "French po sana.": "sv-salon-48",
    "Gusto ko po ng gel.": "sv-salon-49",
    "Gusto ko po ng matte.": "sv-salon-50",
    "Gusto ko po ng glossy.": "sv-salon-51",
    "Gusto ko po ng simple lang.": "sv-salon-52",
    "Gusto ko po ng pang-kasal na hairstyle.": "sv-salon-53",
    "Puwede po bang i-updo ang buhok ko?": "sv-salon-54",
    "Puwede po bang bun lang?": "sv-salon-55",
    "Puwede po bang ponytail?": "sv-salon-56",
    "Puwede po bang braid?": "sv-salon-57",
    "Gusto ko po ng bun at kaunting kulot.": "sv-salon-58",
    "Magkano po ang make-up?": "sv-salon-59",
    "Puwede po ba kayong mag-ayos ng mukha?": "sv-salon-60",
    "Gusto ko po ng natural make-up.": "sv-salon-61",
    "Gusto ko po ng pang-gabi.": "sv-salon-62",
    "May kilay po ba kayo?": "sv-salon-63",
    "Puwede po bang pa-thread ang kilay?": "sv-salon-64",
    "Puwede po bang pa-wax?": "sv-salon-65",
    "Puwede po bang pa-shave?": "sv-salon-66",
    "Masakit po ba?": "sv-salon-67",
    "Mahina po ba ang amoy ng chemical?": "sv-salon-68",
    "Puwede po bang sa tahimik na upuan?": "sv-salon-69",
    "Tagal po ba ng hintay?": "sv-salon-70",
    "Ilang minuto po ang gupit?": "sv-salon-71",
    "May pila po ba?": "sv-salon-72",
    "Saan po ako uupo?": "sv-salon-73",
    "Puwede po bang tumabi sa bintana?": "sv-salon-74",
    "Malamig po ba dito?": "sv-salon-75",
    "Puwede po bang magbasa ng magazine?": "sv-salon-76",
    "May Wi-Fi po ba?": "sv-salon-77",
    "Ano po ang password ng Wi-Fi?": "sv-salon-78",
    "Puwede po bang bigyan ako ng tubig?": "sv-salon-79",
    "Puwede po bang kumuha ng tasa?": "sv-salon-80",
    "Puwede po bang mag-CR muna?": "sv-salon-81",
    "Nasaan po ang banyo ninyo?": "sv-salon-82",
    "Sandali lang po, babalik ako.": "sv-salon-83",
    "Sobrang mahal po nito.": "sv-salon-84",
    "May diskwento po ba?": "sv-salon-85",
    "May senior discount po ba?": "sv-salon-86",
    "May promo po ba ngayon?": "sv-salon-87",
    "Puwede po bang bawasan ang bayad?": "sv-salon-88",
    "Puwede po bang credit card?": "sv-salon-89",
    "Puwede po bang GCash?": "sv-salon-90",
    "May resibo po ba para sa serbisyo?": "sv-salon-91",
    "Kung hindi po maganda, puwede bang ayusin?": "sv-salon-92",
    "Puwede po bang ibahin ang kulay?": "sv-salon-93",
    "Ayaw ko po ng ganitong kulay.": "sv-salon-94",
    "Puwede po bang i-cut muli?": "sv-salon-95",
    "Ang ganda po ng gupit!": "sv-salon-96",
    "Salamat po, ang galing ninyo!": "sv-salon-97",
    "Babalik po ako sa susunod.": "sv-salon-98",
    "Puwede po bang bigyan ng tip?": "sv-salon-99",
    "Paalam po!": "sv-salon-100",
    "Dalawang ticket po para sa magkasama.": "sv-boat-06",
    "Puwede po bang student ticket?": "sv-boat-07",
    "Puwede po ba ang senior card?": "sv-boat-08",
    "Sakay na po ba?": "sv-boat-09",
    "Saan po ang boarding gate?": "sv-boat-10",
    "Saan po ang waiting area?": "sv-boat-11",
    "Puwede po bang umupo sa tabi ng bintana?": "sv-boat-12",
    "Puwede po bang sa itaas na deck?": "sv-boat-13",
    "Puwede po bang sa aircon na bahagi?": "sv-boat-14",
    "Magkano po ang cabin?": "sv-boat-15",
    "May kama po ba sa cabin?": "sv-boat-16",
    "Puwede po bang makita ang cabin?": "sv-boat-17",
    "Ilang oras po ang biyahe?": "sv-boat-18",
    "Matagal po ba ang biyahe?": "sv-boat-19",
    "May pagkain po ba sa barko?": "sv-boat-20",
    "Magkano po ang pagkain?": "sv-boat-21",
    "May tubig po ba na maiinom?": "sv-boat-22",
    "May banyo po ba sa barko?": "sv-boat-23",
    "May life vest po ba?": "sv-boat-24",
    "Saan po ang life vest?": "sv-boat-25",
    "Paano po isusuot ang life vest?": "sv-boat-26",
    "Natatakot po ako sa alon.": "sv-boat-27",
    "Malakas po ba ang alon ngayon?": "sv-boat-28",
    "May gamot po ba sa suka?": "sv-boat-29",
    "Nahihilo po ako.": "sv-boat-30",
    "Puwede po bang makuha ng tubig?": "sv-boat-31",
    "May plastic bag po ba?": "sv-boat-32",
    "Saan po tayo sasakay?": "sv-boat-34",
    "Ito po ba ang barkong papuntang Cebu?": "sv-boat-35",
    "Saan po ito dadaan?": "sv-boat-36",
    "Ilang isla po ang dadaan?": "sv-boat-37",
    "May stopover po ba?": "sv-boat-38",
    "Ilang minuto po ang stopover?": "sv-boat-39",
    "Puwede po bang bumaba muna?": "sv-boat-40",
    "Ito po ba ang pantalan para sa Boracay?": "sv-boat-41",
    "Saan po ang ticket booth?": "sv-boat-42",
    "Puwede po bang bumili ng ticket online?": "sv-boat-43",
    "Kailangan po ba ng ID sa ticket?": "sv-boat-44",
    "Ito po ang aking ID.": "sv-boat-45",
    "Kailangan po ba ng printout ng ticket?": "sv-boat-46",
    "Puwede po bang digital ticket?": "sv-boat-47",
    "Nawala po ang ticket ko.": "sv-boat-48",
    "Puwede po bang palitan ang petsa ng ticket?": "sv-boat-49",
    "Puwede po bang i-refund ang ticket?": "sv-boat-50",
    "May cancelation fee po ba?": "sv-boat-51",
    "Kanselado po ba ang biyahe?": "sv-boat-52",
    "Dahil po ba sa bagyo?": "sv-boat-53",
    "Kailan po ang susunod na biyahe?": "sv-boat-54",
    "May bakante pa po ba sa susunod?": "sv-boat-55",
    "Puno na po ba?": "sv-boat-56",
    "Puwede po bang maghintay sa susunod?": "sv-boat-57",
    "Saan po ang sakayan ng bangka?": "sv-boat-58",
    "Magkano po ang bangka papuntang isla?": "sv-boat-59",
    "Ilang tao po ang laman ng bangka?": "sv-boat-60",
    "Puwede po bang umalis na?": "sv-boat-61",
    "Maghintay po tayo ng ibang pasahero.": "sv-boat-62",
    "Puwede po bang paki-bilisan?": "sv-boat-63",
    "Bayad po ito?": "sv-boat-64",
    "Saan po ang cashier?": "sv-boat-65",
    "Puwede po bang magbayad sa konduktor?": "sv-boat-66",
    "Narito po ang bayad ko.": "sv-boat-67",
    "Pahingi po ng ticket.": "sv-boat-68",
    "Ilan po ang natitirang bakante?": "sv-boat-69",
    "Saan po ang numero ng upuan ko?": "sv-boat-70",
    "Puwede po bang palitan ang upuan?": "sv-boat-71",
    "May anak po ako, kasama po siya.": "sv-boat-72",
    "Magkano po ang bata?": "sv-boat-73",
    "May bayad po ba ang sanggol?": "sv-boat-74",
    "Kailangan po ba ng life jacket ng bata?": "sv-boat-75",
    "Puwede po bang kumain sa loob?": "sv-boat-76",
    "Bawal po ba ang pagkain?": "sv-boat-77",
    "Bawal po ba ang hayop sa barko?": "sv-boat-78",
    "May alaga po akong aso.": "sv-boat-79",
    "Kailangan po ba ng cage ang aso?": "sv-boat-80",
    "May signal po ba sa dagat?": "sv-boat-81",
    "May charger po ba?": "sv-boat-82",
    "Puwede po bang mag-charge ng telepono?": "sv-boat-83",
    "May emergency exit po ba?": "sv-boat-84",
    "Saan po ang emergency exit?": "sv-boat-85",
    "May lifeguard po ba?": "sv-boat-86",
    "Puwede po bang lumangoy malapit sa bangka?": "sv-boat-87",
    "Saan po ang beach?": "sv-boat-88",
    "Ang ganda po ng dagat!": "sv-boat-89",
    "Puwede po ba kaming magpicture?": "sv-boat-90",
    "Paki-picture po kami kasama ang barko.": "sv-boat-91",
    "Puwede po bang paki-ingat ang bag ko?": "sv-boat-92",
    "Nawala po ang bag ko.": "sv-boat-93",
    "Nakalimutan ko po ang payong ko sa upuan.": "sv-boat-94",
    "May nakita po ba kayong bag?": "sv-boat-95",
    "Saan po ang lost and found?": "sv-boat-96",
    "Malapit na po ba tayo?": "sv-boat-97",
    "Narating na po ba natin ang isla?": "sv-boat-98",
    "Salamat po sa ligtas na biyahe.": "sv-boat-99",
    "Bababa na po ako!": "sv-boat-100",
    "May misa po ba sa Ingles?": "sv-church-06",
    "Ilang minuto po ang misa?": "sv-church-07",
    "Saan po ang upuan?": "sv-church-08",
    "Puwede po bang umupo sa likod?": "sv-church-09",
    "Puwede po bang umupo sa harap?": "sv-church-10",
    "Saan po ang entrance?": "sv-church-11",
    "Puwede po bang magdasal muna?": "sv-church-12",
    "Paano po magdasal dito?": "sv-church-13",
    "Ano po ang tamang kasuotan sa simbahan?": "sv-church-14",
    "Bawal po ba ang shorts?": "sv-church-15",
    "Bawal po ba ang sleeveless?": "sv-church-16",
    "Kailangan po ba ng takip sa ulo?": "sv-church-17",
    "Kailangan po bang mag-alis ng sapatos?": "sv-church-18",
    "Saan po ilalagay ang sapatos?": "sv-church-19",
    "May bulaklak po ba na mabibili?": "sv-church-20",
    "Magkano po ang bulaklak?": "sv-church-21",
    "May kandila po ba?": "sv-church-22",
    "Magkano po ang isang kandila?": "sv-church-23",
    "Saan po nagsisindi ng kandila?": "sv-church-24",
    "Puwede po bang magsindi ng kandila?": "sv-church-25",
    "Saan po ang altar?": "sv-church-26",
    "Saan po ang rebulto ni Santo Niño?": "sv-church-27",
    "Puwede po bang magpicture sa loob?": "sv-church-28",
    "Bawal po ba ang pagpicture?": "sv-church-29",
    "Puwede po bang mag-video?": "sv-church-30",
    "Puwede po bang tumahimik muna?": "sv-church-31",
    "May simbahan po ba sa tabi ng palengke?": "sv-church-32",
    "Saan po ang confession room?": "sv-church-33",
    "Puwede po bang magkumpisal?": "sv-church-34",
    "Anong oras po ang kumpisal?": "sv-church-35",
    "May pari po ba na puwedeng makausap?": "sv-church-36",
    "Gusto ko po magpakonsulta sa pari.": "sv-church-37",
    "May binyag po ba ngayong Linggo?": "sv-church-38",
    "May kasal po ba sa simbahan ngayon?": "sv-church-39",
    "Hindi po ba maabala ang misa?": "sv-church-40",
    "Puwede po bang makinig lang sa labas?": "sv-church-41",
    "Saan po ang speaker?": "sv-church-42",
    "Mahina po ang tunog.": "sv-church-43",
    "Saan po ang misal?": "sv-church-44",
    "Puwede po bang makahiram ng misal?": "sv-church-45",
    "Ano po ang pagbasa ngayon?": "sv-church-46",
    "Ano po ang Ebanghelyo ngayon?": "sv-church-47",
    "May choir po ba ngayon?": "sv-church-48",
    "Ang ganda po ng kanta.": "sv-church-49",
    "Puwede po bang sumali sa choir?": "sv-church-50",
    "Saan po ang koro?": "sv-church-51",
    "May kolekta po ba?": "sv-church-52",
    "Magkano po ang ihuhulog?": "sv-church-53",
    "Puwede po bang barya lang?": "sv-church-54",
    "Saan po ilalagay ang donasyon?": "sv-church-55",
    "May kahon po ba ng donasyon?": "sv-church-56",
    "Puwede po bang mag-offer ng bulaklak?": "sv-church-57",
    "May novena po ba ngayon?": "sv-church-58",
    "Anong araw po ang novena?": "sv-church-59",
    "May prusisyon po ba ngayong gabi?": "sv-church-60",
    "Saan po dadaan ang prusisyon?": "sv-church-61",
    "Puwede po bang sumama sa prusisyon?": "sv-church-62",
    "May piyesta po ba sa susunod na Linggo?": "sv-church-63",
    "Kailan po ang piyesta ng barangay?": "sv-church-64",
    "May simbang-gabi po ba?": "sv-church-65",
    "Anong oras po ang simbang-gabi?": "sv-church-66",
    "Puwede po bang sumunod sa simbang-gabi?": "sv-church-67",
    "May puto at bibingka po ba pagkatapos?": "sv-church-68",
    "Saan po ang tindahan ng kandila?": "sv-church-69",
    "May religious na souvenir po ba?": "sv-church-70",
    "Magkano po ang rosaryo?": "sv-church-71",
    "May rosaryo po ba kayo?": "sv-church-72",
    "Puwede po bang magdala ng rosaryo?": "sv-church-73",
    "Paano po gamitin ang rosaryo?": "sv-church-74",
    "May dasal po ba para sa namatayan?": "sv-church-75",
    "Gusto ko po magdasal para sa pamilya ko.": "sv-church-76",
    "Saan po ang sementeryo?": "sv-church-77",
    "Anong oras po bukas ang sementeryo?": "sv-church-78",
    "May undas po ba ngayong buwan?": "sv-church-79",
    "Puwede po bang magdala ng kandila sa libingan?": "sv-church-80",
    "May kapilya po ba sa sementeryo?": "sv-church-81",
    "Saan po ang kapilya?": "sv-church-82",
    "May misa po ba sa kapilya?": "sv-church-83",
    "Anong oras po ang misa sa kapilya?": "sv-church-84",
    "Puwede po bang magpamisa?": "sv-church-85",
    "Magkano po ang pamisa?": "sv-church-86",
    "Ipasasaad po ang pangalan ng aking lola.": "sv-church-87",
    "Anong pangalan po ang ilalagay?": "sv-church-88",
    "Salamat po sa pagdarasal.": "sv-church-89",
    "Pagpalain po kayo ng Diyos.": "sv-church-90",
    "Ingat po sa pag-uwi.": "sv-church-91",
    "Saan po ang pinakamalapit na mosque?": "sv-church-92",
    "May prayer room po ba sa mall?": "sv-church-93",
    "Puwede po bang magdasal sa loob?": "sv-church-94",
    "Saan po ang direksiyon ng Jerusalem?": "sv-church-95",
    "May wudu area po ba?": "sv-church-96",
    "Puwede po bang maghugas muna?": "sv-church-97",
    "Anong oras po ang prayer time?": "sv-church-98",
    "Salamat po sa pagtanggap sa amin.": "sv-church-99",
    "Paalam po at pagpalain kayo.": "sv-church-100",
    "May bayad po ba ang delivery?": "sv-delivery-06",
    "Ilang minuto po ang delivery?": "sv-delivery-07",
    "Hanggang saan po ang delivery?": "sv-delivery-08",
    "Puwede po ba sa labas ng lungsod?": "sv-delivery-09",
    "Puwede po bang mag-order ngayon?": "sv-delivery-10",
    "Sarado na po ba ang kitchen?": "sv-delivery-11",
    "Anong oras po kayo nagsasara?": "sv-delivery-12",
    "Hanggang anong oras po kayo nagde-deliver?": "sv-delivery-13",
    "Gusto ko po ng isang bucket ng manok.": "sv-delivery-14",
    "Gusto ko po ng burger at fries.": "sv-delivery-15",
    "Isang order po ng spaghetti.": "sv-delivery-16",
    "Isang order po ng pansit.": "sv-delivery-17",
    "Dalawang order po ng adobo.": "sv-delivery-18",
    "Ayaw ko po ng sibuyas.": "sv-delivery-19",
    "Puwede po bang walang bawang?": "sv-delivery-20",
    "Puwede po bang dagdagan ng kanin?": "sv-delivery-21",
    "Puwede po bang extra sauce?": "sv-delivery-22",
    "Puwede po bang medyo maanghang?": "sv-delivery-23",
    "Huwag po masyadong maanghang.": "sv-delivery-24",
    "Gusto ko po ng Regular size.": "sv-delivery-25",
    "Gusto ko po ng Large size.": "sv-delivery-26",
    "Isang baso po ng iced tea.": "sv-delivery-27",
    "Isang lata po ng softdrinks.": "sv-delivery-28",
    "Isang bote po ng mineral water.": "sv-delivery-29",
    "Puwede po bang may kasamang kanin?": "sv-delivery-30",
    "Magkano po ang minimum order?": "sv-delivery-31",
    "May limit po ba ang order?": "sv-delivery-32",
    "Puwede po bang cash on delivery?": "sv-delivery-33",
    "Puwede po ba ang GCash?": "sv-delivery-34",
    "Puwede po ba ang credit card?": "sv-delivery-35",
    "Kailan po darating ang order ko?": "sv-delivery-36",
    "Puwede po bang i-track ang order?": "sv-delivery-37",
    "Ano po ang order number ko?": "sv-delivery-38",
    "Nasa daan na po ba ang rider?": "sv-delivery-39",
    "Nasaan na po ang rider?": "sv-delivery-40",
    "Tawagan po ba ako pagdating?": "sv-delivery-41",
    "Narito po ang aking address.": "sv-delivery-42",
    "Ito po ang landmark: sa tapat ng simbahan.": "sv-delivery-43",
    "Nasa ika-3 palapag po ako.": "sv-delivery-44",
    "May gate po ba?": "sv-delivery-45",
    "Bukas po ang gate.": "sv-delivery-46",
    "Itoktok po ang pinto.": "sv-delivery-47",
    "Tawagan po ako pagdating sa lobby.": "sv-delivery-48",
    "Puwede po bang iwanan sa guard?": "sv-delivery-49",
    "Puwede po bang iwanan sa lobby?": "sv-delivery-50",
    "Paki-ingat po ang pagkain.": "sv-delivery-51",
    "Nasabwag po ang sabaw.": "sv-delivery-52",
    "Sira na po ang lalagyan.": "sv-delivery-53",
    "Malamig na po ang pagkain.": "sv-delivery-54",
    "Kulang po ang order ko.": "sv-delivery-55",
    "Mali po ang order na dumating.": "sv-delivery-56",
    "Wala po ang fries ko.": "sv-delivery-57",
    "Nakalimutan po ang drink ko.": "sv-delivery-58",
    "Sobrang tagal na po ng delivery.": "sv-delivery-59",
    "Puwede po bang i-cancel ang order?": "sv-delivery-60",
    "Puwede po bang i-refund?": "sv-delivery-61",
    "Magkano po ang na-refund?": "sv-delivery-62",
    "Puwede po bang palitan ang order?": "sv-delivery-63",
    "Gusto ko po ng replacement.": "sv-delivery-64",
    "Puwede po bang ireklamo ang rider?": "sv-delivery-65",
    "Mabait po ang rider.": "sv-delivery-66",
    "Bigyan po natin ng tip ang rider.": "sv-delivery-67",
    "Puwede po bang magbigay ng tip sa app?": "sv-delivery-68",
    "Magkano po ang tip?": "sv-delivery-69",
    "May promo code po ba?": "sv-delivery-70",
    "Anong promo code po ang gamit?": "sv-delivery-71",
    "Puwede po bang gamitin ang voucher?": "sv-delivery-72",
    "May buy-one-take-one po ba?": "sv-delivery-73",
    "Puwede po bang dagdagan ang rice?": "sv-delivery-74",
    "Gusto ko po ng ulam na may sabaw.": "sv-delivery-75",
    "Ano po ang paborito ng mga customer?": "sv-delivery-76",
    "Masarap po ba ang palabok dito?": "sv-delivery-77",
    "May halo-halo po ba?": "sv-delivery-78",
    "May panghimagas po ba?": "sv-delivery-79",
    "Puwede po bang mag-order ng para sa pamilya?": "sv-delivery-80",
    "Para sa 4 na tao po.": "sv-delivery-81",
    "Puwede po bang hiwalay ang sauce?": "sv-delivery-82",
    "Puwede po bang hiwalay ang drink?": "sv-delivery-83",
    "Ayaw ko po ng maanghang na sauce.": "sv-delivery-84",
    "Gusto ko po ng extra na plastic spoon.": "sv-delivery-85",
    "Puwede po bang dagdag na tissue?": "sv-delivery-86",
    "Puwede po bang dagdag na kutsara?": "sv-delivery-87",
    "Salamat po sa mabilis na delivery.": "sv-delivery-88",
    "Babalik po ako sa app.": "sv-delivery-89",
    "Puwede po bang i-rate ang rider?": "sv-delivery-90",
    "Bibigyan ko po ng 5 star ang rider.": "sv-delivery-91",
    "Puwede po bang maghintay ng 5 minuto?": "sv-delivery-92",
    "Bababa po ako sa lobby.": "sv-delivery-93",
    "Narito na po ako.": "sv-delivery-94",
    "Kulay puti po ang kotse ko.": "sv-delivery-95",
    "Nag-order po ako ng pang-almusal.": "sv-delivery-96",
    "Pang-hapunan po ang order ko.": "sv-delivery-97",
    "Puwede po bang magpa-deliver bukas?": "sv-delivery-98",
    "Puwede po bang i-schedule ang order?": "sv-delivery-99",
    "Maraming salamat po sa pagkain!": "sv-delivery-100",
    "Tatawagan ko ang 911.": "sv-accident-06",
    "Mag-ingat po kayo!": "sv-accident-07",
    "Huwag po galawin ang nasugatan.": "sv-accident-08",
    "Nasugatan po ang paa ko.": "sv-accident-09",
    "Dumudugo po ang ulo niya.": "sv-accident-10",
    "Dumudugo po ang kamay ko.": "sv-accident-11",
    "Masakit po ang dibdib ko.": "sv-accident-12",
    "Hindi po ako makahinga.": "sv-accident-13",
    "Nalilito po ako.": "sv-accident-14",
    "Nasaan po ba kayo?": "sv-accident-15",
    "Ano po ang pangyayari?": "sv-accident-16",
    "Nabangga po ang kotse namin!": "sv-accident-17",
    "Bumangga po ang motorsiklo.": "sv-accident-18",
    "Nahulog po ang bata sa hagdan.": "sv-accident-19",
    "Nadulas po ako sa basang sahig.": "sv-accident-20",
    "Nalugmok po siya.": "sv-accident-21",
    "Naghihingalo po ba siya?": "sv-accident-22",
    "Buhay pa po ba siya?": "sv-accident-23",
    "Hindi po siya gumagalaw.": "sv-accident-24",
    "Binigyan ko po siya ng first aid.": "sv-accident-25",
    "Puwede po bang magbigay ng first aid?": "sv-accident-26",
    "Saan po ang pinakamalapit na ospital?": "sv-accident-27",
    "Dalhin po natin siya sa ospital.": "sv-accident-28",
    "Puwede po bang magpahatid sa ospital?": "sv-accident-29",
    "Saan po ang emergency room?": "sv-accident-30",
    "Kailangan po ng doktor.": "sv-accident-31",
    "Kailangan po ng nars.": "sv-accident-32",
    "Tatawagan po namin ang pamilya niya.": "sv-accident-33",
    "Anong pangalan po ninyo?": "sv-accident-34",
    "Anong address po ninyo?": "sv-accident-35",
    "May ID po ba kayo?": "sv-accident-36",
    "May kasama po ba kayo?": "sv-accident-37",
    "May allergy po ba kayo sa gamot?": "sv-accident-38",
    "May sakit po ba kayo sa puso?": "sv-accident-39",
    "May diabetes po ba kayo?": "sv-accident-40",
    "Umiinom po ba kayo ng gamot?": "sv-accident-41",
    "Saan po ba ang sakit?": "sv-accident-42",
    "Kailan po nagsimula?": "sv-accident-43",
    "Puwede po bang pakita ang lisensiya?": "sv-accident-44",
    "Puwede po bang pakita ang insurance?": "sv-accident-45",
    "Kunan po natin ng litrato ang kotse.": "sv-accident-46",
    "Kopyahin po natin ang plaka.": "sv-accident-47",
    "Ano po ang plate number ninyo?": "sv-accident-48",
    "Saan po kayo nakakabit na insurance?": "sv-accident-49",
    "May police report po ba?": "sv-accident-50",
    "Pumunta po tayo sa presinto.": "sv-accident-51",
    "Saan po ang presinto?": "sv-accident-52",
    "Puwede po bang mag-file ng report?": "sv-accident-53",
    "Kailangan po ba ng blotter?": "sv-accident-54",
    "Gusto ko po magpablotter.": "sv-accident-55",
    "Puwede po bang kumuha ng kopya ng report?": "sv-accident-56",
    "Magkano po ang bayad sa report?": "sv-accident-57",
    "Sino po ang nakakita?": "sv-accident-58",
    "May saksi po ba?": "sv-accident-59",
    "Puwede po ba kayong maging saksi?": "sv-accident-60",
    "Narito po ang numero ng saksi.": "sv-accident-61",
    "Nakita ko po ang nangyari.": "sv-accident-62",
    "Hindi ko po nakita.": "sv-accident-63",
    "Nakikipagkasundo po ba kayo?": "sv-accident-64",
    "Puwede po bang mag-usap tayo?": "sv-accident-65",
    "Puwede po ba bang magkasundo?": "sv-accident-66",
    "Magkano po ang ipapagawa sa kotse?": "sv-accident-67",
    "Puwede po bang i-quote ang repair?": "sv-accident-68",
    "Sasagutin po ba ng insurance?": "sv-accident-69",
    "Puwede po bang mag-claim sa insurance?": "sv-accident-70",
    "Anong dokumento po ang kailangan?": "sv-accident-71",
    "Kailangan po ba ng police report sa claim?": "sv-accident-72",
    "Kailangan po ba ng litrato?": "sv-accident-73",
    "Narito po ang mga litrato.": "sv-accident-74",
    "Kailan po po-proseso ang claim?": "sv-accident-75",
    "Ilang araw po bago makuha ang claim?": "sv-accident-76",
    "May participation fee po ba?": "sv-accident-77",
    "Magkano po ang deductible?": "sv-accident-78",
    "Hindi po sasagutin ng insurance ang ganito.": "sv-accident-79",
    "Puwede po bang mag-apela?": "sv-accident-80",
    "Nakalimutan ko po ang pangalan ng kumpanya.": "sv-accident-81",
    "Ito po ang aming policy number.": "sv-accident-82",
    "May saklaw po ba ang aksidente sa trabaho?": "sv-accident-83",
    "Nabangga po kami sa likod.": "sv-accident-84",
    "Ako po ang tumama sa kanya.": "sv-accident-85",
    "Siya po ang tumama sa akin.": "sv-accident-86",
    "Nagmamaneho po ba kayo?": "sv-accident-87",
    "Hindi po ako ang nagmamaneho.": "sv-accident-88",
    "Puwede po bang makausap ang driver?": "sv-accident-89",
    "Puwede po bang kunan ng detalye ang driver?": "sv-accident-90",
    "Narito po ang detalye ng driver.": "sv-accident-91",
    "Puwede po bang magpalit ng insurance?": "sv-accident-92",
    "Meron po ba kayong roadside assistance?": "sv-accident-93",
    "Puwede po bang magpatawag ng towing?": "sv-accident-94",
    "Magkano po ang towing?": "sv-accident-95",
    "Nasa tabing-kalsada po ang kotse.": "sv-accident-96",
    "Delikado po ba dito?": "sv-accident-97",
    "Paki-ingat po ang mga gamit namin.": "sv-accident-98",
    "Maraming salamat po sa tulong.": "sv-accident-99",
    "Sana po ay walang masamang nangyari.": "sv-accident-100",
    "Magkano po ang barangay clearance?": "sv-paperwork-06",
    "Anong kailangan para sa clearance?": "sv-paperwork-07",
    "Kailangan po ba ng ID?": "sv-paperwork-08",
    "Kailangan po ba ng cedula?": "sv-paperwork-09",
    "Saan po kumukuha ng cedula?": "sv-paperwork-10",
    "Magkano po ang cedula?": "sv-paperwork-11",
    "Puwede po bang kumuha ng NBI clearance?": "sv-paperwork-12",
    "Magkano po ang NBI clearance?": "sv-paperwork-13",
    "Paano po kumuha ng NBI clearance online?": "sv-paperwork-14",
    "Ilang araw po bago makuha ang NBI?": "sv-paperwork-15",
    "Puwede po bang mag-appointment?": "sv-paperwork-16",
    "Mahaba po ba ang pila?": "sv-paperwork-17",
    "Saan po ang pila?": "sv-paperwork-18",
    "Anong number po ako?": "sv-paperwork-19",
    "Saan po ang form?": "sv-paperwork-20",
    "Pahingi po ng form.": "sv-paperwork-21",
    "Ilang kopya po ang kailangan?": "sv-paperwork-22",
    "Paano po punan ang form?": "sv-paperwork-23",
    "Kailangan po ba ng picture?": "sv-paperwork-24",
    "Ilang picture po ang kailangan?": "sv-paperwork-25",
    "Saan po ang photo booth?": "sv-paperwork-26",
    "Magkano po ang picture?": "sv-paperwork-27",
    "Puwede po bang magpaphotocopy?": "sv-paperwork-28",
    "Ilang photocopy po?": "sv-paperwork-29",
    "Saan po ang xerox?": "sv-paperwork-30",
    "Puwede po bang kumuha ng birth certificate?": "sv-paperwork-31",
    "Magkano po ang birth certificate?": "sv-paperwork-32",
    "Puwede po bang kumuha ng marriage certificate?": "sv-paperwork-33",
    "Puwede po bang kumuha ng death certificate?": "sv-paperwork-34",
    "Puwede po bang kumuha ng police clearance?": "sv-paperwork-35",
    "Magkano po ang police clearance?": "sv-paperwork-36",
    "Kailangan po ba ng appointment sa DFA?": "sv-paperwork-37",
    "Paano po kumuha ng passport?": "sv-paperwork-38",
    "Puwede po bang mag-renew ng passport?": "sv-paperwork-39",
    "Magkano po ang passport?": "sv-paperwork-40",
    "Saan po ang DFA?": "sv-paperwork-41",
    "Puwede po bang kumuha ng SSS number?": "sv-paperwork-42",
    "Puwede po bang mag-update ng SSS?": "sv-paperwork-43",
    "Puwede po bang kumuha ng PhilHealth?": "sv-paperwork-44",
    "Puwede po bang magbayad ng SSS?": "sv-paperwork-45",
    "Puwede po bang kumuha ng Pag-IBIG?": "sv-paperwork-46",
    "Puwede po bang mag-loan sa Pag-IBIG?": "sv-paperwork-47",
    "Magkano po ang buwanang hulog?": "sv-paperwork-48",
    "Puwede po bang magbayad online?": "sv-paperwork-49",
    "Saan po ang cashier ng munisipyo?": "sv-paperwork-50",
    "Puwede po bang makuha ang opisyal na resibo?": "sv-paperwork-51",
    "Ilang araw po bago makuha?": "sv-paperwork-52",
    "Kailan po babalikan?": "sv-paperwork-53",
    "Puwede po bang ipadala sa email?": "sv-paperwork-54",
    "Puwede po bang padeliver?": "sv-paperwork-55",
    "May online po ba?": "sv-paperwork-56",
    "Saan po ang website?": "sv-paperwork-57",
    "Puwede po bang makuha ang link?": "sv-paperwork-58",
    "Saan po ang window 3?": "sv-paperwork-59",
    "Saang window po ako pupunta?": "sv-paperwork-60",
    "Pumila po kayo sa window 5.": "sv-paperwork-61",
    "Tapos na po ba ang papel ko?": "sv-paperwork-62",
    "Kulang po ba ang papel ko?": "sv-paperwork-63",
    "Anong kulang po?": "sv-paperwork-64",
    "Babalik po ako bukas.": "sv-paperwork-65",
    "Puwede po bang paki-follow up?": "sv-paperwork-66",
    "Pangalan ko po ay Park.": "sv-paperwork-67",
    "Narito po ang aking dokumento.": "sv-paperwork-68",
    "Ito po ang aking aplikasyon.": "sv-paperwork-69",
    "Puwede po bang pirmahan dito?": "sv-paperwork-70",
    "Saan po pipirma?": "sv-paperwork-71",
    "Kailangan po ba ng thumbmark?": "sv-paperwork-72",
    "Puwede po bang magpirma ng asawa ko?": "sv-paperwork-73",
    "Kailangan po ba ng authorization?": "sv-paperwork-74",
    "May expiration po ba ito?": "sv-paperwork-75",
    "Hanggang kailan po valid?": "sv-paperwork-76",
    "Puwede po bang pahabain?": "sv-paperwork-77",
    "Puwede po bang palitan ang pangalan?": "sv-paperwork-78",
    "May mali po sa pangalan ko.": "sv-paperwork-79",
    "May mali po sa petsa ng kapanganakan.": "sv-paperwork-80",
    "Puwede po bang i-correct?": "sv-paperwork-81",
    "Puwede po bang kumuha ng certification?": "sv-paperwork-82",
    "Magkano po ang certification?": "sv-paperwork-83",
    "Kailangan po ba ng notaryo?": "sv-paperwork-84",
    "Saan po ang notaryo?": "sv-paperwork-85",
    "Puwede po bang pakita ang requirements?": "sv-paperwork-86",
    "Saan po nakasulat ang requirements?": "sv-paperwork-87",
    "Puwede po bang kunan ng picture ang requirements?": "sv-paperwork-88",
    "Puwede po bang magtanong sa information?": "sv-paperwork-89",
    "Saan po ang information desk?": "sv-paperwork-90",
    "Mabait po ba ang staff dito?": "sv-paperwork-91",
    "Mabilis po ba ang proseso?": "sv-paperwork-92",
    "Matagal po ba ang hintay?": "sv-paperwork-93",
    "Salamat po sa pag-asikaso.": "sv-paperwork-94",
    "Balik po ako mamaya.": "sv-paperwork-95",
    "Puwede po bang umuwi muna ako?": "sv-paperwork-96",
    "Narito po ang claim slip ko.": "sv-paperwork-97",
    "Puwede po bang kunin ng kapatid ko?": "sv-paperwork-98",
    "Tapos na po ako.": "sv-paperwork-99",
    "Maraming salamat po!": "sv-paperwork-100",
    "Bagay po sa inyo ang kasal.": "sv-wedding-06",
    "Saan po ang simbahan ng kasal?": "sv-wedding-07",
    "Anong oras po magsisimula ang seremonya?": "sv-wedding-08",
    "Anong oras po ang reception?": "sv-wedding-09",
    "Saan po ang reception?": "sv-wedding-10",
    "Paano po pumunta sa reception?": "sv-wedding-11",
    "May sakayan po ba papunta sa reception?": "sv-wedding-12",
    "Puwede po ba kaming sumama?": "sv-wedding-13",
    "Saan po kami uupo?": "sv-wedding-14",
    "May seating plan po ba?": "sv-wedding-15",
    "Saang mesa po kami?": "sv-wedding-16",
    "Pangalan po namin ay Park.": "sv-wedding-17",
    "Puwede po bang sa tabi ng pamilya?": "sv-wedding-18",
    "May guestbook po ba?": "sv-wedding-19",
    "Saan po pipirma sa guestbook?": "sv-wedding-20",
    "Saan po ilalagay ang regalo?": "sv-wedding-21",
    "May registration po ba?": "sv-wedding-22",
    "May abay po ba na tutulong sa amin?": "sv-wedding-23",
    "Sino po ang abay?": "sv-wedding-24",
    "Puwede po bang makita ang programa?": "sv-wedding-25",
    "May programa po ba?": "sv-wedding-26",
    "Anong oras po ang kainan?": "sv-wedding-27",
    "May buffet po ba?": "sv-wedding-28",
    "May vegetarian po ba?": "sv-wedding-29",
    "Hindi po ako kumakain ng karne.": "sv-wedding-30",
    "Allergic po ako sa mani.": "sv-wedding-31",
    "May tubig po ba sa mesa?": "sv-wedding-32",
    "Puwede po bang dagdagan ng upuan?": "sv-wedding-33",
    "May bakanteng upuan po ba?": "sv-wedding-34",
    "Puwede po bang umupo kahit kaunti?": "sv-wedding-35",
    "Masaya po ang musika!": "sv-wedding-36",
    "Puwede po bang magsayaw?": "sv-wedding-37",
    "Puwede po bang makisayaw?": "sv-wedding-38",
    "Ang ganda po ng kanta!": "sv-wedding-39",
    "Sino po ang kakanta?": "sv-wedding-40",
    "May karaoke po ba mamaya?": "sv-wedding-41",
    "Puwede po bang magbigay ng mensahe?": "sv-wedding-42",
    "Gusto ko po magbigay ng maikling mensahe.": "sv-wedding-43",
    "Puwede po bang magtoast?": "sv-wedding-44",
    "Tagay po para sa bagong kasal!": "sv-wedding-45",
    "Tagay po!": "sv-wedding-46",
    "Masaya po ang sayawan!": "sv-wedding-47",
    "Puwede po bang magpicture?": "sv-wedding-48",
    "Paki-picture po kami!": "sv-wedding-49",
    "Selfie po tayo!": "sv-wedding-50",
    "Kunan po natin ang bagong kasal.": "sv-wedding-51",
    "Ang ganda po ng bulaklak!": "sv-wedding-52",
    "Sino po ang photographer?": "sv-wedding-53",
    "Saan po ang photobooth?": "sv-wedding-54",
    "May video po ba?": "sv-wedding-55",
    "Puwede po bang makakuha ng kopya ng litrato?": "sv-wedding-56",
    "Nasaan po ang CR sa venue?": "sv-wedding-57",
    "May parking po ba sa venue?": "sv-wedding-58",
    "Saan po ang parking?": "sv-wedding-59",
    "Puwede po bang magpark sa likod?": "sv-wedding-60",
    "May taxi po ba pauwi?": "sv-wedding-61",
    "Puwede po bang maghatid sa hotel?": "sv-wedding-62",
    "May susi po ba sa kwarto?": "sv-wedding-63",
    "May sopas po ba?": "sv-wedding-64",
    "Napakasarap po ng pagkain!": "sv-wedding-65",
    "Sino po ang nagluto?": "sv-wedding-66",
    "Puwede po bang take out?": "sv-wedding-67",
    "May pabalat po ba?": "sv-wedding-68",
    "Puwede po bang dagdagan ng tubig?": "sv-wedding-69",
    "Anong oras po matatapos ang kainan?": "sv-wedding-70",
    "Dumating na po ba ang bagong kasal?": "sv-wedding-71",
    "Saan po ang entablado?": "sv-wedding-72",
    "Puwede po bang bumati sa mag-asawa?": "sv-wedding-73",
    "Saan po ang bagong kasal?": "sv-wedding-74",
    "Puwede po bang magpaalam?": "sv-wedding-75",
    "Salamat po sa imbitasyon.": "sv-wedding-76",
    "Salamat po sa regalo.": "sv-wedding-77",
    "Ang ganda po ng singsing!": "sv-wedding-78",
    "Ang ganda po ng buhok ng nobya!": "sv-wedding-79",
    "Puwede po bang makita ang album?": "sv-wedding-80",
    "Saan po ang cake?": "sv-wedding-81",
    "Puwede po bang kumuha ng cake?": "sv-wedding-82",
    "Masarap po ang cake!": "sv-wedding-83",
    "Puwede po bang magdagdag ng cake?": "sv-wedding-84",
    "May souvenir po ba?": "sv-wedding-85",
    "Saan po kumukuha ng souvenir?": "sv-wedding-86",
    "Puwede po bang kumuha ng souvenir?": "sv-wedding-87",
    "May papel po ba para sa regalo?": "sv-wedding-88",
    "Puwede po bang paki-ingat ang regalo?": "sv-wedding-89",
    "Anong oras po ang pag-uwi?": "sv-wedding-90",
    "Hatid po ba kayo?": "sv-wedding-91",
    "Ingat po kayo pauwi.": "sv-wedding-92",
    "Maligayang buhay na pagsasama!": "sv-wedding-93",
    "Pagpalain po kayo.": "sv-wedding-94",
    "Nawa'y maging masaya kayo.": "sv-wedding-95",
    "Puwede po bang mag-usap mamaya?": "sv-wedding-96",
    "May para sa mga bata po ba?": "sv-wedding-97",
    "May lugar po ba para sa mga bata?": "sv-wedding-98",
    "Tapos na po ba ang seremonya?": "sv-wedding-99",
    "Paalam po at salamat!": "sv-wedding-100",
    "May pasok po ba kayo tuwing Linggo?": "sv-bank-06",
    "May susi siya ngayong hapon.": "pt-b-545-ex1",
    "May pera siya ngayong hapon.": "pt-b-545-ex2",
    "May tiket siya ngayong gabi.": "pt-b-546-ex1",
    "May payong siya ngayong gabi.": "pt-b-546-ex2",
    "May larawan siya bukas ng umaga.": "pt-b-547-ex1",
    "May regalo siya bukas ng umaga.": "pt-b-547-ex2",
    "May sulat siya sa Lunes.": "pt-b-548-ex1",
    "May listahan siya sa Lunes.": "pt-b-548-ex2",
    "May resibo siya sa Sabado.": "pt-b-549-ex1",
    "May mapa siya sa Sabado.": "pt-b-549-ex2",
    "May lapis siya ngayong linggo.": "pt-b-550-ex1",
    "May papel siya ngayong linggo.": "pt-b-550-ex2",
    "May libro kami ngayon.": "pt-b-551-ex1",
    "May telepono kami ngayon.": "pt-b-551-ex2",
    "May bag kami bukas.": "pt-b-552-ex1",
    "May susi kami bukas.": "pt-b-552-ex2",
    "May pera kami mamaya.": "pt-b-553-ex1",
    "May tiket kami mamaya.": "pt-b-553-ex2",
    "May payong kami ngayong umaga.": "pt-b-554-ex1",
    "May larawan kami ngayong umaga.": "pt-b-554-ex2",
    "May regalo kami ngayong hapon.": "pt-b-555-ex1",
    "May sulat kami ngayong hapon.": "pt-b-555-ex2",
    "May listahan kami ngayong gabi.": "pt-b-556-ex1",
    "May resibo kami ngayong gabi.": "pt-b-556-ex2",
    "May mapa kami bukas ng umaga.": "pt-b-557-ex1",
    "May lapis kami bukas ng umaga.": "pt-b-557-ex2",
    "May papel kami sa Lunes.": "pt-b-558-ex1",
    "May libro kami sa Lunes.": "pt-b-558-ex2",
    "May telepono kami sa Sabado.": "pt-b-559-ex1",
    "May bag kami sa Sabado.": "pt-b-559-ex2",
    "May susi kami ngayong linggo.": "pt-b-560-ex1",
    "May pera kami ngayong linggo.": "pt-b-560-ex2",
    "May tiket tayo ngayon.": "pt-b-561-ex1",
    "May payong tayo ngayon.": "pt-b-561-ex2",
    "May larawan tayo bukas.": "pt-b-562-ex1",
    "May regalo tayo bukas.": "pt-b-562-ex2",
    "May sulat tayo mamaya.": "pt-b-563-ex1",
    "May listahan tayo mamaya.": "pt-b-563-ex2",
    "May resibo tayo ngayong umaga.": "pt-b-564-ex1",
    "May mapa tayo ngayong umaga.": "pt-b-564-ex2",
    "May lapis tayo ngayong hapon.": "pt-b-565-ex1",
    "May papel tayo ngayong hapon.": "pt-b-565-ex2",
    "May libro tayo ngayong gabi.": "pt-b-566-ex1",
    "May telepono tayo ngayong gabi.": "pt-b-566-ex2",
    "May bag tayo bukas ng umaga.": "pt-b-567-ex1",
    "May susi tayo bukas ng umaga.": "pt-b-567-ex2",
    "May pera tayo sa Lunes.": "pt-b-568-ex1",
    "May tiket tayo sa Lunes.": "pt-b-568-ex2",
    "May payong tayo sa Sabado.": "pt-b-569-ex1",
    "May larawan tayo sa Sabado.": "pt-b-569-ex2",
    "May regalo tayo ngayong linggo.": "pt-b-570-ex1",
    "May sulat tayo ngayong linggo.": "pt-b-570-ex2",
    "May listahan kayo ngayon.": "pt-b-571-ex1",
    "May resibo kayo ngayon.": "pt-b-571-ex2",
    "May mapa kayo bukas.": "pt-b-572-ex1",
    "May lapis kayo bukas.": "pt-b-572-ex2",
    "May papel kayo mamaya.": "pt-b-573-ex1",
    "May libro kayo mamaya.": "pt-b-573-ex2",
    "May telepono kayo ngayong umaga.": "pt-b-574-ex1",
    "May bag kayo ngayong umaga.": "pt-b-574-ex2",
    "May susi kayo ngayong hapon.": "pt-b-575-ex1",
    "May pera kayo ngayong hapon.": "pt-b-575-ex2",
    "May tiket kayo ngayong gabi.": "pt-b-576-ex1",
    "May payong kayo ngayong gabi.": "pt-b-576-ex2",
    "May larawan kayo bukas ng umaga.": "pt-b-577-ex1",
    "May regalo kayo bukas ng umaga.": "pt-b-577-ex2",
    "May sulat kayo sa Lunes.": "pt-b-578-ex1",
    "May listahan kayo sa Lunes.": "pt-b-578-ex2",
    "May resibo kayo sa Sabado.": "pt-b-579-ex1",
    "May mapa kayo sa Sabado.": "pt-b-579-ex2",
    "May lapis kayo ngayong linggo.": "pt-b-580-ex1",
    "May papel kayo ngayong linggo.": "pt-b-580-ex2",
    "May libro sila ngayon.": "pt-b-581-ex1",
    "May telepono sila ngayon.": "pt-b-581-ex2",
    "May bag sila bukas.": "pt-b-582-ex1",
    "May susi sila bukas.": "pt-b-582-ex2",
    "May pera sila mamaya.": "pt-b-583-ex1",
    "May tiket sila mamaya.": "pt-b-583-ex2",
    "May payong sila ngayong umaga.": "pt-b-584-ex1",
    "May larawan sila ngayong umaga.": "pt-b-584-ex2",
    "May regalo sila ngayong hapon.": "pt-b-585-ex1",
    "May sulat sila ngayong hapon.": "pt-b-585-ex2",
    "May listahan sila ngayong gabi.": "pt-b-586-ex1",
    "May resibo sila ngayong gabi.": "pt-b-586-ex2",
    "May mapa sila bukas ng umaga.": "pt-b-587-ex1",
    "May lapis sila bukas ng umaga.": "pt-b-587-ex2",
    "May papel sila sa Lunes.": "pt-b-588-ex1",
    "May libro sila sa Lunes.": "pt-b-588-ex2",
    "May telepono sila sa Sabado.": "pt-b-589-ex1",
    "May bag sila sa Sabado.": "pt-b-589-ex2",
    "May susi sila ngayong linggo.": "pt-b-590-ex1",
    "May pera sila ngayong linggo.": "pt-b-590-ex2",
    "May tiket ba ako ngayon?": "pt-b-591-ex1",
    "May payong ba ako ngayon?": "pt-b-591-ex2",
    "May larawan ba ako bukas?": "pt-b-592-ex1",
    "May regalo ba ako bukas?": "pt-b-592-ex2",
    "May sulat ba ako mamaya?": "pt-b-593-ex1",
    "May listahan ba ako mamaya?": "pt-b-593-ex2",
    "May resibo ba ako ngayong umaga?": "pt-b-594-ex1",
    "May mapa ba ako ngayong umaga?": "pt-b-594-ex2",
    "May lapis ba ako ngayong hapon?": "pt-b-595-ex1",
    "May papel ba ako ngayong hapon?": "pt-b-595-ex2",
    "May libro ba ako ngayong gabi?": "pt-b-596-ex1",
    "May telepono ba ako ngayong gabi?": "pt-b-596-ex2",
    "May bag ba ako bukas ng umaga?": "pt-b-597-ex1",
    "May susi ba ako bukas ng umaga?": "pt-b-597-ex2",
    "May pera ba ako sa Lunes?": "pt-b-598-ex1",
    "May tiket ba ako sa Lunes?": "pt-b-598-ex2",
    "May payong ba ako sa Sabado?": "pt-b-599-ex1",
    "May larawan ba ako sa Sabado?": "pt-b-599-ex2",
    "May regalo ba ako ngayong linggo?": "pt-b-600-ex1",
    "May sulat ba ako ngayong linggo?": "pt-b-600-ex2",
    "May listahan ba ako kagabi?": "pt-b-601-ex1",
    "May resibo ba ako kagabi?": "pt-b-601-ex2",
    "May mapa ba ako kahapon?": "pt-b-602-ex1",
    "May lapis ba ako kahapon?": "pt-b-602-ex2",
    "May papel ba ka ngayon?": "pt-b-603-ex1",
    "May libro ba ka ngayon?": "pt-b-603-ex2",
    "May telepono ba ka bukas?": "pt-b-604-ex1",
    "May bag ba ka bukas?": "pt-b-604-ex2",
    "May susi ba ka mamaya?": "pt-b-605-ex1",
    "May pera ba ka mamaya?": "pt-b-605-ex2",
    "May tiket ba ka ngayong umaga?": "pt-b-606-ex1",
    "May payong ba ka ngayong umaga?": "pt-b-606-ex2",
    "May larawan ba ka ngayong hapon?": "pt-b-607-ex1",
    "May regalo ba ka ngayong hapon?": "pt-b-607-ex2",
    "May sulat ba ka ngayong gabi?": "pt-b-608-ex1",
    "May listahan ba ka ngayong gabi?": "pt-b-608-ex2",
    "May resibo ba ka bukas ng umaga?": "pt-b-609-ex1",
    "May mapa ba ka bukas ng umaga?": "pt-b-609-ex2",
    "May lapis ba ka sa Lunes?": "pt-b-610-ex1",
    "May papel ba ka sa Lunes?": "pt-b-610-ex2",
    "May libro ba ka sa Sabado?": "pt-b-611-ex1",
    "May telepono ba ka sa Sabado?": "pt-b-611-ex2",
    "May bag ba ka ngayong linggo?": "pt-b-612-ex1",
    "May susi ba ka ngayong linggo?": "pt-b-612-ex2",
    "May pera ba ka kagabi?": "pt-b-613-ex1",
    "May tiket ba ka kagabi?": "pt-b-613-ex2",
    "May payong ba ka kahapon?": "pt-b-614-ex1",
    "May larawan ba ka kahapon?": "pt-b-614-ex2",
    "May regalo ba siya ngayon?": "pt-b-615-ex1",
    "May sulat ba siya ngayon?": "pt-b-615-ex2",
    "May listahan ba siya bukas?": "pt-b-616-ex1",
    "May resibo ba siya bukas?": "pt-b-616-ex2",
    "May mapa ba siya mamaya?": "pt-b-617-ex1",
    "May lapis ba siya mamaya?": "pt-b-617-ex2",
    "May papel ba siya ngayong umaga?": "pt-b-618-ex1",
    "May libro ba siya ngayong umaga?": "pt-b-618-ex2",
    "May telepono ba siya ngayong hapon?": "pt-b-619-ex1",
    "May bag ba siya ngayong hapon?": "pt-b-619-ex2",
    "May susi ba siya ngayong gabi?": "pt-b-620-ex1",
    "May pera ba siya ngayong gabi?": "pt-b-620-ex2",
    "May tiket ba siya bukas ng umaga?": "pt-b-621-ex1",
    "May payong ba siya bukas ng umaga?": "pt-b-621-ex2",
    "May larawan ba siya sa Lunes?": "pt-b-622-ex1",
    "May regalo ba siya sa Lunes?": "pt-b-622-ex2",
    "May sulat ba siya sa Sabado?": "pt-b-623-ex1",
    "May listahan ba siya sa Sabado?": "pt-b-623-ex2",
    "May resibo ba siya ngayong linggo?": "pt-b-624-ex1",
    "May mapa ba siya ngayong linggo?": "pt-b-624-ex2",
    "May lapis ba siya kagabi?": "pt-b-625-ex1",
    "May papel ba siya kagabi?": "pt-b-625-ex2",
    "May libro ba siya kahapon?": "pt-b-626-ex1",
    "May telepono ba siya kahapon?": "pt-b-626-ex2",
    "May bag ba kami ngayon?": "pt-b-627-ex1",
    "May susi ba kami ngayon?": "pt-b-627-ex2",
    "May pera ba kami bukas?": "pt-b-628-ex1",
    "May tiket ba kami bukas?": "pt-b-628-ex2",
    "May payong ba kami mamaya?": "pt-b-629-ex1",
    "May larawan ba kami mamaya?": "pt-b-629-ex2",
    "May regalo ba kami ngayong umaga?": "pt-b-630-ex1",
    "May sulat ba kami ngayong umaga?": "pt-b-630-ex2",
    "May listahan ba kami ngayong hapon?": "pt-b-631-ex1",
    "May resibo ba kami ngayong hapon?": "pt-b-631-ex2",
    "May mapa ba kami ngayong gabi?": "pt-b-632-ex1",
    "May lapis ba kami ngayong gabi?": "pt-b-632-ex2",
    "May papel ba kami bukas ng umaga?": "pt-b-633-ex1",
    "May libro ba kami bukas ng umaga?": "pt-b-633-ex2",
    "May telepono ba kami sa Lunes?": "pt-b-634-ex1",
    "May bag ba kami sa Lunes?": "pt-b-634-ex2",
    "May susi ba kami sa Sabado?": "pt-b-635-ex1",
    "May pera ba kami sa Sabado?": "pt-b-635-ex2",
    "May tiket ba kami ngayong linggo?": "pt-b-636-ex1",
    "May payong ba kami ngayong linggo?": "pt-b-636-ex2",
    "May larawan ba kami kagabi?": "pt-b-637-ex1",
    "May regalo ba kami kagabi?": "pt-b-637-ex2",
    "May sulat ba kami kahapon?": "pt-b-638-ex1",
    "May listahan ba kami kahapon?": "pt-b-638-ex2",
    "May resibo ba tayo ngayon?": "pt-b-639-ex1",
    "May mapa ba tayo ngayon?": "pt-b-639-ex2",
    "May lapis ba tayo bukas?": "pt-b-640-ex1",
    "May papel ba tayo bukas?": "pt-b-640-ex2",
    "May libro ba tayo mamaya?": "pt-b-641-ex1",
    "May telepono ba tayo mamaya?": "pt-b-641-ex2",
    "May bag ba tayo ngayong umaga?": "pt-b-642-ex1",
    "May susi ba tayo ngayong umaga?": "pt-b-642-ex2",
    "May pera ba tayo ngayong hapon?": "pt-b-643-ex1",
    "May tiket ba tayo ngayong hapon?": "pt-b-643-ex2",
    "May payong ba tayo ngayong gabi?": "pt-b-644-ex1",
    "May larawan ba tayo ngayong gabi?": "pt-b-644-ex2",
    "May regalo ba tayo bukas ng umaga?": "pt-b-645-ex1",
    "May sulat ba tayo bukas ng umaga?": "pt-b-645-ex2",
    "May listahan ba tayo sa Lunes?": "pt-b-646-ex1",
    "May resibo ba tayo sa Lunes?": "pt-b-646-ex2",
    "May mapa ba tayo sa Sabado?": "pt-b-647-ex1",
    "May lapis ba tayo sa Sabado?": "pt-b-647-ex2",
    "May papel ba tayo ngayong linggo?": "pt-b-648-ex1",
    "May libro ba tayo ngayong linggo?": "pt-b-648-ex2",
    "May telepono ba tayo kagabi?": "pt-b-649-ex1",
    "May bag ba tayo kagabi?": "pt-b-649-ex2",
    "May susi ba tayo kahapon?": "pt-b-650-ex1",
    "May pera ba tayo kahapon?": "pt-b-650-ex2",
    "May tiket ba kayo ngayon?": "pt-b-651-ex1",
    "May payong ba kayo ngayon?": "pt-b-651-ex2",
    "May larawan ba kayo bukas?": "pt-b-652-ex1",
    "May regalo ba kayo bukas?": "pt-b-652-ex2",
    "May sulat ba kayo mamaya?": "pt-b-653-ex1",
    "May listahan ba kayo mamaya?": "pt-b-653-ex2",
    "May resibo ba kayo ngayong umaga?": "pt-b-654-ex1",
    "May mapa ba kayo ngayong umaga?": "pt-b-654-ex2",
    "May lapis ba kayo ngayong hapon?": "pt-b-655-ex1",
    "May papel ba kayo ngayong hapon?": "pt-b-655-ex2",
    "May libro ba kayo ngayong gabi?": "pt-b-656-ex1",
    "May telepono ba kayo ngayong gabi?": "pt-b-656-ex2",
    "May bag ba kayo bukas ng umaga?": "pt-b-657-ex1",
    "May susi ba kayo bukas ng umaga?": "pt-b-657-ex2",
    "May pera ba kayo sa Lunes?": "pt-b-658-ex1",
    "May tiket ba kayo sa Lunes?": "pt-b-658-ex2",
    "May payong ba kayo sa Sabado?": "pt-b-659-ex1",
    "May larawan ba kayo sa Sabado?": "pt-b-659-ex2",
    "May regalo ba kayo ngayong linggo?": "pt-b-660-ex1",
    "May sulat ba kayo ngayong linggo?": "pt-b-660-ex2",
    "May listahan ba kayo kagabi?": "pt-b-661-ex1",
    "May resibo ba kayo kagabi?": "pt-b-661-ex2",
    "May mapa ba kayo kahapon?": "pt-b-662-ex1",
    "May lapis ba kayo kahapon?": "pt-b-662-ex2",
    "May papel ba sila ngayon?": "pt-b-663-ex1",
    "May libro ba sila ngayon?": "pt-b-663-ex2",
    "May telepono ba sila bukas?": "pt-b-664-ex1",
    "May bag ba sila bukas?": "pt-b-664-ex2",
    "Tuwing nagti-text ka, parang gumigising ang buong phone ko.": "rz-cute-11",
    "Pag tumatawa ka, nawawala lahat ng pagod ko.": "rz-cute-12",
    "Maganda ang panahon ngayon, pero hindi kasing-ganda mo.": "rz-cute-13",
    "Ang sarap mong pakinggan, kahit paulit-ulit pa.": "rz-cute-14",
    "Alam mo ba kung ano ka sa akin? Ikaw ang paborito kong pahinga.": "rz-cute-15",
    "Kung ulan ka, hayaan mo akong mabasa buong araw.": "rz-cute-16",
    "Pag pasok mo sa kapehan, parang bumukas ang ilaw.": "rz-cute-17",
    "Pwede pa bang pakinggan ang boses mo ng konting oras pa?": "rz-cute-18",
    "Huwag kalimutang kumain ha, lagi kitang inaalala.": "rz-cute-19",
    "Ang tagal ko nang gustong sabihin ito sa'yo.": "rz-cute-20",
    "Pag nakikita kita, parang maayos na ang buong araw ko.": "rz-cute-21",
    "Ang ganda ng mga mata mo, parang may kuwento.": "rz-cute-22",
    "Ikaw lang ang dahilan kung bakit inaabangan ko ang Sabado.": "rz-cute-23",
    "Ang sarap mong kasabay kumain, kahit ordinaryong ulam lang.": "rz-cute-24",
    "Ang init ng kamay mo, puwede bang hawakan pa nang konti?": "rz-cute-25",
    "Tatlong beses ko nang binura at isinulat ulit ito bago ko naipadala.": "rz-cute-26",
    "Sa piling mo, parang lumalabas ang pinakabait na bersyon ko.": "rz-cute-27",
    "Gusto kita bago ko pa malaman kung bakit.": "rz-cute-28",
    "Isang araw na nakausap kita, siguradong maganda na ang araw ko.": "rz-cute-29",
    "Naririnig mo ba ang tibok ng puso ko? Ang bilis eh.": "rz-cute-30",
    "Hindi ako marunong magpuri, pero sa'yo ang dami kong nasasabi.": "rz-cute-31",
    "Kahit saan tayo magpunta, basta kasama ka, masaya na ako.": "rz-cute-32",
    "Ang ganda ng boses mo pag kumakanta, pakinggan kitang buong hapon.": "rz-cute-33",
    "Sa galerya ng phone ko, litrato mo ang pinakamarami.": "rz-cute-34",
    "May paborito akong kainan dito, samahan mo akong tumikim?": "rz-smooth-11",
    "Gusto mo bang manood ng sine sa Biyernes ng gabi?": "rz-smooth-12",
    "Pareho tayo ng trip, ah. Tara, kape minsan?": "rz-smooth-13",
    "Ikaw ang pumili ng lugar, ako ang bahala sa pagkain.": "rz-smooth-14",
    "May dalawang ticket ako ngayong weekend, sasama ka ba?": "rz-smooth-15",
    "May alam akong kapehan na maganda ang tanaw, dalhin kaya kita?": "rz-smooth-16",
    "Ang dali mong kausap. Ulitin kaya natin minsan?": "rz-smooth-17",
    "Taga-rito ka ba? May irerekomenda akong kapehan na sulit.": "rz-smooth-18",
    "May natutunan akong bagong linya: dahan-dahan lang, kasi gusto kitang makasama nang mas matagal.": "rz-smooth-19",
    "Parang uulan na, ihahatid kaya kita?": "rz-smooth-20",
    "Kape ka na ba? Oorder ako ng dalawa.": "rz-smooth-21",
    "Ituloy mo lang ang kuwento mo, hindi pa ako nagsasawa.": "rz-smooth-22",
    "May utang akong kape sa'yo, kailan ka libre?": "rz-smooth-23",
    "Kailan ka libre? Ako nang magpareserba.": "rz-smooth-24",
    "Anong kainan ang irerekomenda mo? Tiwala ako sa panlasa mo.": "rz-smooth-25",
    "Sulit ang biyahe ko ngayon kasi nakita kita.": "rz-smooth-26",
    "Ang galing mo magkuwento, nakakalimutan ko ang oras.": "rz-smooth-27",
    "Pwede ba kitang hingan ng number para hindi na tayo mawalay sa usapan?": "rz-smooth-28",
    "Ang haba ng pila, pero ayos lang, kasama naman kita.": "rz-smooth-29",
    "Hulaan mo kung ano ang unang gagawin ko pag-uwi? Iisipin kita.": "rz-smooth-30",
    "Dumaan ako sa panaderya kanina, tapos naisip agad kita.": "rz-smooth-31",
    "Mahilig ka bang maglakad tuwing gabi? Sabay tayo minsan.": "rz-smooth-32",
    "Totoo ha, mas masaya ang gabi ko kaysa sa inaasahan ko.": "rz-smooth-33",
    "Salamat sa pagbabahagi mo kanina, marami akong natutunan.": "rz-classy-11",
    "Ang lalim mo mag-isip, nakakamangha.": "rz-classy-12",
    "Pinapahalagahan ko ang pagiging totoo mo.": "rz-classy-13",
    "Maraming salamat sa oras mo ngayong araw.": "rz-classy-14",
    "Ang pino ng panlasa mo sa musika.": "rz-classy-15",
    "Ang paraan ng pag-aalaga mo sa mga tao ay kahanga-hanga.": "rz-classy-16",
    "Gusto ko ang paraan ng pakikinig mo sa iba.": "rz-classy-17",
    "Ang natural ng dating mo, nakakakuha ng atensyon.": "rz-classy-18",
    "Inaasahan kong magkausap tayo nang mas matagal balang araw.": "rz-classy-19",
    "Pag kausap ka, ramdam ng tao na nirerespeto mo sila.": "rz-classy-20",
    "Hanga ako sa kalmado mo kahit mahirap ang sitwasyon.": "rz-classy-21",
    "Gusto ko ang pagka-ayos ng bawat detalye sa'yo.": "rz-classy-22",
    "Isang malaking saya ang makilala ka ngayong araw.": "rz-classy-23",
    "May mata ka para sa ganda na madalas hindi napapansin ng iba.": "rz-classy-24",
    "Salamat sa tiwala at sa pagbabahagi mo ng kuwentong iyon.": "rz-classy-25",
    "Malawak ang puso mo, bihira ang ganyan.": "rz-classy-26",
    "Sana balang araw ay maituloy mo pa ang kuwentong iyon.": "rz-classy-27",
    "Ang dali mong kausap, komportable agad ang paligid.": "rz-classy-28",
    "Isang karangalan ang mabigyan mo ng oras.": "rz-classy-29",
    "Ang linaw ng pag-iisip mo, talagang hinahangaan kita.": "rz-classy-30",
    "Nawa'y maging maganda ang gabi mo, hanggang sa muli.": "rz-classy-31",
    "Salamat sa kabutihang ipinapakita mo sa lahat.": "rz-classy-32",
    "Sana marami pa tayong pagkakataong magkita tulad ngayon.": "rz-classy-33",
    "Ma, puwede pahingi ng baon?": "vb-family-01-cas",
    "Ma, puwede po bang humingi ng baon para sa school?": "vb-family-01-pol",
    "Inay, maaari po ba akong humingi ng kaunting baon para sa susunod na linggo?": "vb-family-01-for",
    "Ma, late ako uuwi ngayon ha!": "vb-family-02-cas",
    "Ma, uuwi po ako nang medyo late ngayon dahil sa trabaho.": "vb-family-02-pol",
    "Inay, ipinapaalam ko po na uuwi ako nang bahagyang huli ngayong gabi.": "vb-family-02-for",
    "Busog na 'ko, Ma. Ayos na!": "vb-family-03-cas",
    "Salamat po, Ma, busog na po ako.": "vb-family-03-pol",
    "Maraming salamat po, ngunit hindi na po ako makakakuha pa ng kanin — busog na po ako.": "vb-family-03-for",
    "Lola, ang sarap ng luto mo!": "vb-family-04-cas",
    "Lola, napakasarap po ng niluto ninyo.": "vb-family-04-pol",
    "Lola, lubos po akong humahanga sa inyong pagluluto — napakasarap po ng handa ninyo.": "vb-family-04-for",
    "Uy, pakinggan niyo 'to — may pag-uusapan tayo.": "vb-family-05-cas",
    "Tara po, mag-usap po tayo saglit tungkol sa isang bagay.": "vb-family-05-pol",
    "Kami po ay magpapatawag ng maikling pagpupulong ng pamilya upang pag-usapan ang isang mahalagang usapin.": "vb-family-05-for",
    "Magkano 'tong isda, Manang?": "vb-market-01-cas",
    "Magkano po ang isdang ito, Manang?": "vb-market-01-pol",
    "Paumanhin po, maaari po bang malaman ang halaga ng isdang ito?": "vb-market-01-for",
    "Tawad naman, Kuya — fifty na lang!": "vb-market-02-cas",
    "Puwede po bang makatawad, Kuya? Babaan po nang kaunti.": "vb-market-02-pol",
    "Maaari po ba akong makiusap ng kaunting bawas sa presyo?": "vb-market-02-for",
    "May sariwa bang gulay ngayon?": "vb-market-03-cas",
    "May sariwa po ba kayong gulay ngayon?": "vb-market-03-pol",
    "Maaari po bang itanong kung may sariwang gulay kayo ngayong araw?": "vb-market-03-for",
    "Pahingi ng plastic, please.": "vb-market-04-cas",
    "Pahingi po ng supot, salamat.": "vb-market-04-pol",
    "Maaari po ba akong humingi ng supot para sa mga pinamili?": "vb-market-04-for",
    "Sariwa ba 'tong baboy?": "vb-market-05-cas",
    "Sariwa po ba ang karneng baboy na ito?": "vb-market-05-pol",
    "Maaari po bang malaman kung sariwa ang karneng ito?": "vb-market-05-for",
    "Dadaan ba 'to sa mall?": "vb-transport-01-cas",
    "Dadaan po ba ito sa mall?": "vb-transport-01-pol",
    "Maaari po bang itanong kung dadaan ang sasakyang ito sa mall?": "vb-transport-01-for",
    "Dito na 'ko, Kuya!": "vb-transport-02-cas",
    "Para po! Dito na po ako bababa, salamat.": "vb-transport-02-pol",
    "Paumanhin po, maaari po ba akong ibaba sa kanto?": "vb-transport-02-for",
    "Grabe ang traffic ngayon!": "vb-transport-03-cas",
    "Napakabigat po ng traffic ngayon, ano po?": "vb-transport-03-pol",
    "Mukhang napakatagal po ng daloy ng trapiko ngayong araw.": "vb-transport-03-for",
    "Magkano 'to pagdating sa plaza?": "vb-transport-04-cas",
    "Magkano po ang pamasahe papunta sa plaza?": "vb-transport-04-pol",
    "Maaari po bang malaman ang pamasahe hanggang sa plaza?": "vb-transport-04-for",
    "Kuya, dahan-dahan lang!": "vb-transport-05-cas",
    "Kuya, paki-dahan po ang takbo, salamat.": "vb-transport-05-pol",
    "Paumanhin po, maaari po bang bawasan ang bilis ng pagmamaneho?": "vb-transport-05-for",
    "Isang tapsilog, please!": "vb-food-01-cas",
    "Isa po ng tapsilog, salamat.": "vb-food-01-pol",
    "Maaari po ba akong umorder ng isang tapsilog?": "vb-food-01-for",
    "Pa-dagdag ng rice!": "vb-food-02-cas",
    "Pahingi po ng dagdag na kanin, salamat.": "vb-food-02-pol",
    "Maaari po ba akong humingi ng dagdag na kanin?": "vb-food-02-for",
    "Maanghang ba 'to?": "vb-food-03-cas",
    "Maanghang po ba ang ulam na ito?": "vb-food-03-pol",
    "Maaari po bang malaman kung maanghang ang ulam na ito?": "vb-food-03-for",
    "Bill na, please!": "vb-food-04-cas",
    "Pahingi po ng bill namin, salamat.": "vb-food-04-pol",
    "Maaari po ba naming makuha ang aming bill?": "vb-food-04-for",
    "Ang sarap nito, ah!": "vb-food-05-cas",
    "Napakasarap po ng pagkain, salamat.": "vb-food-05-pol",
    "Napakasarap po ng inyong handa — lubos po akong nagpapasalamat.": "vb-food-05-for",
    "Ma'am, ulit nga po?": "vb-school-01-cas",
    "Ma'am, pakiulit po nang dahan-dahan?": "vb-school-01-pol",
    "Ma'am, maaari po bang ulitin ang huling bahagi nang bahagyang dahan-dahan?": "vb-school-01-for",
    "Uy, pahiram ng notes mo!": "vb-school-02-cas",
    "Puwede po bang makihiram ng notes ninyo?": "vb-school-02-pol",
    "Maaari po ba akong makiusap na makita ang inyong mga tala?": "vb-school-02-for",
    "Sir, puwede pa-extend ng deadline?": "vb-school-03-cas",
    "Sir, maaari po kayang i-extend ng dalawang araw ang deadline?": "vb-school-03-pol",
    "Magalang po akong humihingi ng dalawang araw na palugit para sa proyekto.": "vb-school-03-for",
    "Ma'am, ito na 'yung assignment ko!": "vb-school-04-cas",
    "Ma'am, narito po ang aking takdang-aralin.": "vb-school-04-pol",
    "Ma'am, ipinapasa ko po ang aking takdang-aralin sa takdang oras.": "vb-school-04-for",
    "Ano'ng covered sa exam?": "vb-school-05-cas",
    "Ano po ang mga kailangang aralin para sa exam?": "vb-school-05-pol",
    "Maaari po bang malaman ang mga saklaw ng darating na pagsusulit?": "vb-school-05-for",
    "Ang init ng ulo ko, parang nilalagnat ako.": "vb-health-01-cas",
    "Mukhang nilalagnat po ako — mainit po ang katawan ko.": "vb-health-01-pol",
    "Pakiramdam ko po ay may lagnat ako, at mataas ang aking temperatura.": "vb-health-01-for",
    "May gamot ba para sa sakit ng ulo?": "vb-health-02-cas",
    "Pahingi po ng gamot sa sakit ng ulo, salamat.": "vb-health-02-pol",
    "Maaari po ba akong makahingi ng gamot para sa pananakit ng ulo?": "vb-health-02-for",
    "Puwede ba magpa-check-up bukas?": "vb-health-03-cas",
    "Puwede po bang magpa-check-up bukas?": "vb-health-03-pol",
    "Maaari po ba akong magpareserba ng check-up para bukas?": "vb-health-03-for",
    "Masakit tiyan ko, parang nasusuka ako.": "vb-health-04-cas",
    "Masakit po ang tiyan ko at parang nasusuka po ako.": "vb-health-04-pol",
    "Sumasakit po ang aking tiyan at may pakiramdam po akong nasusuka.": "vb-health-04-for",
    "Ilan beses 'to iinum?": "vb-health-05-cas",
    "Ilan po beses itong iinumin at kailan po?": "vb-health-05-pol",
    "Maaari po bang linawin kung ilang beses at kailan iinumin ang gamot?": "vb-health-05-for",
    "Ate, pahingi ng sandok!": "vb-neighbor-01-cas",
    "Ate, puwede po bang makihiram ng sandok?": "vb-neighbor-01-pol",
    "Paumanhin po, maaari po ba akong makiusap na makihiram ng sandok?": "vb-neighbor-01-for",
    "Ate, hinaan naman ang tugtog, ha?": "vb-neighbor-02-cas",
    "Puwede po bang hinaan ang tugtog? Natutulog na po kasi ang bata.": "vb-neighbor-02-pol",
    "Paumanhin po, maaari po bang bawasan ang lakas ng musika dahil oras na po ng pagtulog?": "vb-neighbor-02-for",
    "Ate, tulungan na kita sa dala.": "vb-neighbor-03-cas",
    "Puwede po ba akong tumulong sa inyong dala?": "vb-neighbor-03-pol",
    "Maaari po ba akong mag-alok ng tulong sa inyong mga pinamili?": "vb-neighbor-03-for",
    "Wala bang kuryente sa inyo?": "vb-neighbor-04-cas",
    "May kuryente po ba sa inyo? Wala po kasi sa amin.": "vb-neighbor-04-pol",
    "Maaari po bang itanong kung may kuryente sa inyong bahay? Wala po kasi sa amin.": "vb-neighbor-04-for",
    "Ate, may parcel ka — iniwan ni Kuya rider.": "vb-neighbor-05-cas",
    "Ate, may iniwan pong parcel sa akin para sa inyo.": "vb-neighbor-05-pol",
    "Paumanhin po, iniwan po ng rider ang inyong parcel sa aming bahay para sa inyo.": "vb-neighbor-05-for",
    "Nasaan na 'yung rider?": "vb-delivery-01-cas",
    "Nasaan na po kaya ang rider?": "vb-delivery-01-pol",
    "Maaari po bang malaman kung nasaan na ang inyong rider?": "vb-delivery-01-for",
    "Kuya, iwan mo na lang sa guard!": "vb-delivery-02-cas",
    "Kuya, paki-iwan na lang po sa guard, salamat.": "vb-delivery-02-pol",
    "Maaari po bang ipagbilin na lamang sa guard ang aking parcel?": "vb-delivery-02-for",
    "Tama, number 12, green gate!": "vb-delivery-03-cas",
    "Opo, number 12 po, may berdeng gate po.": "vb-delivery-03-pol",
    "Opo, ang aking tirahan ay number 12, may berdeng gate po.": "vb-delivery-03-for",
    "Wala 'yung fries sa order ko!": "vb-delivery-04-cas",
    "Nawawala po ang fries sa order ko — paano po ito?": "vb-delivery-04-pol",
    "Nais ko po sanang iulat na kulang ang aking order — walang kasamang fries.": "vb-delivery-04-for",
    "Refund na lang, please.": "vb-delivery-05-cas",
    "Puwede po bang makahingi ng refund?": "vb-delivery-05-pol",
    "Maaari po ba akong humiling ng refund dahil hindi kumpleto ang aking order?": "vb-delivery-05-for",
    "Puwede pa-GCash na lang?": "vb-money-01-cas",
    "Puwede po bang sa GCash na lang ang bayad?": "vb-money-01-pol",
    "Maaari po ba bang ipadala na lamang sa GCash ang bayad?": "vb-money-01-for",
    "Puwede pahiram ng isang libo? Babayaran ko sa sweldo.": "vb-money-02-cas",
    "Puwede po bang makahiram ng isang libo? Ibabalik ko po sa sweldo.": "vb-money-02-pol",
    "Maaari po ba akong makiusap ng pautang na isang libo? Ibabalik ko po ito sa araw ng sahod.": "vb-money-02-for",
    "Kailan ba due 'yung bill?": "vb-money-03-cas",
    "Kailan po ba ang due date ng bill?": "vb-money-03-pol",
    "Maaari po bang malaman kung kailan ang takdang araw ng pagbabayad?": "vb-money-03-for",
    "Uy, paalala lang sa utang ha!": "vb-money-04-cas",
    "Paalala lang po sa inyong utang, salamat.": "vb-money-04-pol",
    "Magalang po akong magpapaalala tungkol sa natitirang balanse.": "vb-money-04-for",
    "May panukli ka ba para sa isang libo?": "vb-money-05-cas",
    "May panukli po ba kayo para sa isang libo?": "vb-money-05-pol",
    "Maaari po bang makahingi ng panukli para sa isang libong piso?": "vb-money-05-for",
    "Oo, game ako!": "vb-online-01-cas",
    "Sige po, okay po sa akin.": "vb-online-01-pol",
    "Sumasang-ayon po ako sa inyong mungkahi.": "vb-online-01-for",
    "Pahingi ng file, please.": "vb-online-02-cas",
    "Puwede po pahingi ng file sa chat?": "vb-online-02-pol",
    "Maaari po ba bang ipadala ang file sa chat?": "vb-online-02-for",
    "Sorry, ngayon lang ako nakakita!": "vb-online-03-cas",
    "Paumanhin po, ngayon lang po ako nakarating ng reply.": "vb-online-03-pol",
    "Humihingi po ako ng paumanhin sa aking huling pagtugon.": "vb-online-03-for",
    "Video call tayo?": "vb-online-04-cas",
    "Puwede po ba tayong mag-video call?": "vb-online-04-pol",
    "Maaari po ba tayong magpulong sa pamamagitan ng video call?": "vb-online-04-for",
    "Sige, bye na muna!": "vb-online-05-cas",
    "Sige po, salamat, paalam muna.": "vb-online-05-pol",
    "Maraming salamat po sa inyong oras — hanggang sa muli.": "vb-online-05-for",
    "Kukuha po ako ng numero.": "sv-bank-07",
    "Saan po ang pila para sa deposito?": "sv-bank-08",
    "Ilang tao po ang nasa unahan ko?": "sv-bank-09",
    "Puwede po ba akong maghintay sa upuan?": "sv-bank-10",
    "Pupunta po ako sa teller ngayon.": "sv-bank-11",
    "Magbubukas po ako ng savings account.": "sv-bank-12",
    "Anong mga dokumento po ang kailangan?": "sv-bank-13",
    "May dalawang valid ID po ako.": "sv-bank-14",
    "Kailangan po ba ng proof of billing?": "sv-bank-15",
    "Saan po ako kukuha ng barangay clearance?": "sv-bank-16",
    "Magkano po ang maintaining balance?": "sv-bank-17",
    "May monthly fee po ba ang account?": "sv-bank-18",
    "Ilang porsiyento po ang interes sa savings?": "sv-bank-19",
    "Puwede po ba akong mag-deposito ngayon?": "sv-bank-20",
    "Magdedeposito po ako ng dalawang libo.": "sv-bank-21",
    "Isusulat ko po ba ang slip?": "sv-bank-22",
    "Puwede po bang tulungan ako sa form?": "sv-bank-23",
    "Pakibasa po ng aking account number.": "sv-bank-24",
    "Ito po ba ang tamang patlang?": "sv-bank-25",
    "Nagkamali po ako sa number.": "sv-bank-26",
    "Puwede po ba akong kumuha ng bagong form?": "sv-bank-27",
    "Magwithdraw po ako ng isang libo.": "sv-bank-28",
    "Puwede po bang mag-withdraw sa over the counter?": "sv-bank-29",
    "Magkano po ang natitira sa account ko?": "sv-bank-30",
    "Puwede po bang paki-print ang balance?": "sv-bank-31",
    "Nawala po ang aking ATM card.": "sv-bank-32",
    "Puwede po bang mag-report ng lost card?": "sv-bank-33",
    "Gusto ko po ng bagong ATM card.": "sv-bank-34",
    "Ano po ang aking bagong PIN?": "sv-bank-35",
    "Huwag po ninyong ipakita ang aking PIN.": "sv-bank-36",
    "Nagkamali po ako ng PIN kanina.": "sv-bank-37",
    "Nakain po ng ATM ang aking card.": "sv-bank-38",
    "Puwede po bang paki-extract ang card ko?": "sv-bank-39",
    "Wala pong pera sa ATM kanina.": "sv-bank-40",
    "May limit po ba ang withdrawal ngayon?": "sv-bank-41",
    "Magkano po ang pinakamalaking withdrawal?": "sv-bank-42",
    "May charge po ba ang interbank withdrawal?": "sv-bank-43",
    "Magpapapalit po ako ng dolyar.": "sv-bank-44",
    "Ano po ang exchange rate ngayon?": "sv-bank-45",
    "Magkano po ang palitan ng isang daang dolyar?": "sv-bank-46",
    "Puwede po ba akong makakuha ng resibo?": "sv-bank-47",
    "Pakihanda po ang resibo.": "sv-bank-48",
    "Ipadala ko po ito sa aking pamilya.": "sv-bank-49",
    "Magpapadala po ako ng remittance.": "sv-bank-50",
    "Ilang araw po bago dumating?": "sv-bank-51",
    "Magkano po ang fee ng remittance?": "sv-bank-52",
    "Kailangan po ba ang pangalan ng recipient?": "sv-bank-53",
    "Ano po ang reference number ng padala?": "sv-bank-54",
    "Puwede po ba akong magbayad ng bill dito?": "sv-bank-55",
    "Babayaran ko po ang kuryente.": "sv-bank-56",
    "Babayaran ko po ang tubig.": "sv-bank-57",
    "Magkano po ang kabuuang babayaran?": "sv-bank-58",
    "Nagbayad po ako ng buong halaga.": "sv-bank-59",
    "Puwede po bang instalment ang bayad?": "sv-bank-60",
    "Ilang buwan po ang palugit?": "sv-bank-61",
    "Magkano po ang late fee?": "sv-bank-62",
    "Nagbayad po ako kahapon.": "sv-bank-63",
    "Wala pa po akong resibo.": "sv-bank-64",
    "Puwede po bang mag-print ng statement?": "sv-bank-65",
    "Gusto ko po ng bank statement ng dalawang buwan.": "sv-bank-66",
    "Mag-apply po ako ng loan.": "sv-bank-67",
    "Anong mga requirement po sa loan?": "sv-bank-68",
    "Magkano po ang pwedeng i-loan?": "sv-bank-69",
    "Ilang taon po bayaran ang loan?": "sv-bank-70",
    "Magkano po ang interest ng loan?": "sv-bank-71",
    "May collateral po ba na kailangan?": "sv-bank-72",
    "Puwede po ba ang guarantor?": "sv-bank-73",
    "Mag-apply po ako ng credit card.": "sv-bank-74",
    "Deklinado po ang aking aplikasyon.": "sv-bank-75",
    "Bakit po ako na-decline?": "sv-bank-76",
    "Pakicheck po ang aking account status.": "sv-bank-77",
    "Hindi po gumagana ang aking online banking.": "sv-bank-78",
    "Nakalimutan ko po ang aking password.": "sv-bank-79",
    "Puwede po bang reset ng password?": "sv-bank-80",
    "Nagpadala po ako ng OTP.": "sv-bank-81",
    "Hindi po dumarating ang OTP.": "sv-bank-82",
    "Naka-lock po ang account ko.": "sv-bank-83",
    "Puwede po bang buksan ang account ko?": "sv-bank-84",
    "May hold po ba ang aking deposito?": "sv-bank-85",
    "Saan po ang customer service counter?": "sv-bank-86",
    "Gusto ko po mag-file ng reklamo.": "sv-bank-87",
    "Hindi po tugma ang aking balance.": "sv-bank-88",
    "Nawala po ang pera sa aking account.": "sv-bank-89",
    "May transaksyon po ako na hindi ko kilala.": "sv-bank-90",
    "Puwede po bang i-dispute ang transaksyon?": "sv-bank-91",
    "Maraming salamat po sa mabilis na serbisyo.": "sv-bank-92",
    "Puwede po ba akong makakuha ng contact number ninyo?": "sv-bank-93",
    "Magkano po ang kanilang minimum deposit?": "sv-bank-94",
    "Puwede po bang magpabago ng address?": "sv-bank-95",
    "Nakapagtataka po ang interbyu sa account ko.": "sv-bank-96",
    "Puwede po ba akong magdeposito ng barya?": "sv-bank-97",
    "May coin counter po ba kayo?": "sv-bank-98",
    "Puwede po ba akong mag-inquire tungkol sa account?": "sv-bank-99",
    "Sino po ang manager ng branch na ito?": "sv-bank-100",
    "Ako po ang magulang ni Juan.": "sv-school-parents-06",
    "Kaklase po ni Juan ang anak ko.": "sv-school-parents-07",
    "May meeting po ba ngayong araw?": "sv-school-parents-08",
    "Saan po gaganapin ang pagpupulong?": "sv-school-parents-09",
    "Dumating po ako para sa parent-teacher conference.": "sv-school-parents-10",
    "Kumusta po ang performance ng anak ko?": "sv-school-parents-11",
    "Maganda po ba ang kanyang grado?": "sv-school-parents-12",
    "Ano po ang pinakamababang grado niya?": "sv-school-parents-13",
    "Ano po ang paboritong asignatura niya?": "sv-school-parents-14",
    "Mahina po ba siya sa matematika?": "sv-school-parents-15",
    "Nagpapabaya po ba siya sa takdang-aralin?": "sv-school-parents-16",
    "Masipag po ba siyang mag-aral?": "sv-school-parents-17",
    "Maingay po ba siya sa klase?": "sv-school-parents-18",
    "Nakikinig po ba siya sa guro?": "sv-school-parents-19",
    "May problema po ba ang anak ko?": "sv-school-parents-20",
    "Puwede po bang malaman ang attendance niya?": "sv-school-parents-21",
    "Ilang araw po siyang lumiban?": "sv-school-parents-22",
    "Nag-absent po siya kahapon dahil may sakit.": "sv-school-parents-23",
    "Narito po ang medical certificate.": "sv-school-parents-24",
    "Nagkaroon po siya ng lagnat kagabi.": "sv-school-parents-25",
    "Puwede po ba siyang mag-make-up ng test?": "sv-school-parents-26",
    "Kailan po ang susunod na pagsusulit?": "sv-school-parents-27",
    "Paano po ang grading system?": "sv-school-parents-28",
    "Ilang porsiyento po ang written exam?": "sv-school-parents-29",
    "May project po ba na kailangan?": "sv-school-parents-30",
    "Magkano po ang ambag sa proyekto?": "sv-school-parents-31",
    "Kailangan po ba ng kopya ng Birth Certificate?": "sv-school-parents-32",
    "Narito po ang kopya ng report card.": "sv-school-parents-33",
    "Kailangan po bang i-return ang report card?": "sv-school-parents-34",
    "Saan po ako kukuha ng form?": "sv-school-parents-35",
    "Pupunan ko po ang enrollment form.": "sv-school-parents-36",
    "Mag-eenroll po ako ng anak ko sa Grade 1.": "sv-school-parents-37",
    "Magkano po ang tuition fee?": "sv-school-parents-38",
    "May scholarship po ba para sa estudyante?": "sv-school-parents-39",
    "Puwede po ba akong mag-apply ng scholarship?": "sv-school-parents-40",
    "Anong requirements po ang kailangan?": "sv-school-parents-41",
    "Kailanga po ba ng barangay clearance?": "sv-school-parents-42",
    "May discount po ba kung may dalawang anak?": "sv-school-parents-43",
    "Puwede po bang hulugan ang tuition?": "sv-school-parents-44",
    "Kailan po ang huling araw ng bayad?": "sv-school-parents-45",
    "Saan po ako magbabayad ng tuition?": "sv-school-parents-46",
    "Magbabayad po ako ng buong halaga ngayon.": "sv-school-parents-47",
    "Puwede po ba bang humingi ng opisyal na resibo?": "sv-school-parents-48",
    "Narito po ang aking bayad.": "sv-school-parents-49",
    "Sino po ang adviser ng anak ko?": "sv-school-parents-50",
    "Saan po ang opisina ng adviser?": "sv-school-parents-51",
    "Nakausap ko na po ang adviser niya.": "sv-school-parents-52",
    "Salamat po sa oras ninyo.": "sv-school-parents-53",
    "Saan po ang kantina?": "sv-school-parents-54",
    "Magkano po ang baon ng anak ko?": "sv-school-parents-55",
    "Puwede po bang magbaon ang anak ko?": "sv-school-parents-56",
    "Saan po ang tubigan?": "sv-school-parents-57",
    "May service po ba ang school?": "sv-school-parents-58",
    "Magkano po ang school service?": "sv-school-parents-59",
    "Sino po ang tsuper ng school service?": "sv-school-parents-60",
    "Saan po ang paradahan ng school service?": "sv-school-parents-61",
    "Puwede po ba akong sunduin ang anak ko ng maaga?": "sv-school-parents-62",
    "Kailangan po ba ng sulat ng pahintulot para sumundo?": "sv-school-parents-63",
    "Puwede po ba ang tita ang sumundo?": "sv-school-parents-64",
    "Narito po ang ID ko bilang magulang.": "sv-school-parents-65",
    "Nakalimutan ko po ang pick-up card.": "sv-school-parents-66",
    "May nakita po ba kayong lunchbox?": "sv-school-parents-67",
    "Naiwan po ng anak ko ang bag niya.": "sv-school-parents-68",
    "Puwede po bang tumawag sa anak ko?": "sv-school-parents-69",
    "May bagyo po ba kaya walang klase?": "sv-school-parents-70",
    "Suspendido po ba ang klase ngayon?": "sv-school-parents-71",
    "Ano po ang numero ng barangay para sa update?": "sv-school-parents-72",
    "May text blast po ba tungkol sa klase?": "sv-school-parents-73",
    "Puwede po ba akong magbigay ng update number?": "sv-school-parents-74",
    "Nasaan po ang bulletin board?": "sv-school-parents-75",
    "May paligsahan po ba sa school?": "sv-school-parents-76",
    "Sasali po ba ang anak ko sa field trip?": "sv-school-parents-77",
    "Magkano po ang bayad sa field trip?": "sv-school-parents-78",
    "Kailangan po ba ng parent consent?": "sv-school-parents-79",
    "Pipirmahan ko po ang consent form.": "sv-school-parents-80",
    "Anong oras po ang graduation?": "sv-school-parents-81",
    "Saan po gaganapin ang graduation?": "sv-school-parents-82",
    "Kailangan po ba ng toga?": "sv-school-parents-83",
    "Magkano po ang toga?": "sv-school-parents-84",
    "Puwede po ba akong kumuha ng litrato ng anak ko?": "sv-school-parents-85",
    "Saan po ako uupo sa graduation?": "sv-school-parents-86",
    "May parangal po ba ang anak ko?": "sv-school-parents-87",
    "Proud po ako sa anak ko.": "sv-school-parents-88",
    "Mag-aaral po akong mabuti.": "sv-school-parents-89",
    "Puwede po ba akong humingi ng listahan ng gamit?": "sv-school-parents-90",
    "Magkano po ang buong set ng gamit?": "sv-school-parents-91",
    "Saan po ako bibili ng aklat?": "sv-school-parents-92",
    "Saan po ang library?": "sv-school-parents-93",
    "Puwede po bang gamitin ang library?": "sv-school-parents-94",
    "May kompyuter po ba sa library?": "sv-school-parents-95",
    "Anong oras po bumubukas ang library?": "sv-school-parents-96",
    "Salamat po sa pag-aasikaso sa anak ko.": "sv-school-parents-97",
    "Puwede po ba akong magpareserba ng appointment?": "sv-school-parents-98",
    "Mag-follow up po ako bukas.": "sv-school-parents-99",
    "Sino po ang pwedeng kausapin tungkol sa grado?": "sv-school-parents-100",
    "May libreng trial po ba?": "sv-gym-06",
    "Anong oras po nagbubukas ang gym tuwing umaga?": "sv-gym-07",
    "Anong oras po nagsasara ang gym tuwing gabi?": "sv-gym-08",
    "Bukas po ba kayo ng Linggo?": "sv-gym-09",
    "Saan po ang locker room?": "sv-gym-10",
    "May locker po ba na puwedeng gamitin?": "sv-gym-11",
    "Magkano po ang upa sa locker?": "sv-gym-12",
    "Kailangan po ba ng sariling kandado?": "sv-gym-13",
    "Saan po ang shower?": "sv-gym-14",
    "May mainit na tubig po ba?": "sv-gym-15",
    "May sabon po ba at shampoo?": "sv-gym-16",
    "May tuwalya po ba?": "sv-gym-17",
    "Magkano po ang renta ng tuwalya?": "sv-gym-18",
    "Saan po ang dressing room?": "sv-gym-19",
    "Puwede po ba akong uminom ng tubig dito?": "sv-gym-20",
    "Saan po ang fountain ng tubig?": "sv-gym-21",
    "May tindahan po ba ng tubig dito?": "sv-gym-22",
    "Gusto ko po mag-gym ngayon.": "sv-gym-23",
    "Magpapa-register po ako bilang bagong miyembro.": "sv-gym-24",
    "Sino po ang trainer dito?": "sv-gym-25",
    "May personal trainer po ba?": "sv-gym-26",
    "Magkano po ang per session ng trainer?": "sv-gym-27",
    "Puwede po ba kaming mag-schedule ng session?": "sv-gym-28",
    "Anong oras po available ang trainer?": "sv-gym-29",
    "Gusto ko po magbawas ng timbang.": "sv-gym-30",
    "Gusto ko po magpaliwanag ng program.": "sv-gym-31",
    "Puwede po ba akong mag-bench press?": "sv-gym-32",
    "Saan po ang mga dumbbells?": "sv-gym-33",
    "May puwang po ba sa treadmill?": "sv-gym-34",
    "Paano po gamitin ang treadmill?": "sv-gym-35",
    "Paano po i-on ang treadmill?": "sv-gym-36",
    "May timer po ba sa treadmill?": "sv-gym-37",
    "Puwede po ba akong mag-adjust ng speed?": "sv-gym-38",
    "Saan po ang stationary bike?": "sv-gym-39",
    "May rowing machine po ba kayo?": "sv-gym-40",
    "Puwede po ba akong mag-lift ng mabigat?": "sv-gym-41",
    "May spotter po ba ako?": "sv-gym-42",
    "Tulungan po ninyo ako sa bar.": "sv-gym-43",
    "Puwede po bang malaman ang tamang form?": "sv-gym-44",
    "Masakit po ang aking likod.": "sv-gym-45",
    "Na-sprain po ang aking bukung-bukong.": "sv-gym-46",
    "Saan po ang first aid kit?": "sv-gym-47",
    "May ice pack po ba?": "sv-gym-48",
    "Puwede po ba akong magpahinga?": "sv-gym-49",
    "May upuan po ba para sa pahinga?": "sv-gym-50",
    "Nagpawis po ako ng marami.": "sv-gym-51",
    "Puwede po ba akong hugasan ang aking kamay?": "sv-gym-52",
    "Saan po ang banyo?": "sv-gym-53",
    "May sabon po ba sa banyo?": "sv-gym-54",
    "Kailangan po ba ng membership card?": "sv-gym-55",
    "Nakalimutan ko po ang membership card ko.": "sv-gym-56",
    "Puwede po ba banggitin ang aking pangalan?": "sv-gym-57",
    "Paano po ang pag-renew ng membership?": "sv-gym-58",
    "Mag-eexpire na po ang aking membership.": "sv-gym-59",
    "Puwede po ba bang i-freeze ang membership?": "sv-gym-60",
    "Magkano po ang penalty sa late payment?": "sv-gym-61",
    "May group class po ba dito?": "sv-gym-62",
    "Anong oras po ang yoga class?": "sv-gym-63",
    "Anong oras po ang zumba class?": "sv-gym-64",
    "Anong oras po ang boxing class?": "sv-gym-65",
    "Magkano po ang boxing class?": "sv-gym-66",
    "May boxing gloves po ba?": "sv-gym-67",
    "Puwede po ba akong sumali sa spinning class?": "sv-gym-68",
    "Ilang tao po ang kailangan sa class?": "sv-gym-69",
    "Puwede po ba mag-enroll sa class?": "sv-gym-70",
    "Sino po ang instructor ng yoga?": "sv-gym-71",
    "Masaya po ba ang class?": "sv-gym-72",
    "Puwede po ba akong magdala ng kaibigan?": "sv-gym-73",
    "Magkano po ang guest fee?": "sv-gym-74",
    "May water dispenser po ba?": "sv-gym-75",
    "May aircon po ba sa gym?": "sv-gym-76",
    "Mainit po ba dito tuwing hapon?": "sv-gym-77",
    "Puwede po ba akong mag-picture?": "sv-gym-78",
    "Bawal po ba ang pag-picture?": "sv-gym-79",
    "May salamin po ba para sa form?": "sv-gym-80",
    "Saan po ang stretching area?": "sv-gym-81",
    "May foam roller po ba dito?": "sv-gym-82",
    "Puwede po ba akong gumamit ng yoga mat?": "sv-gym-83",
    "Saan po ang mga yoga mat?": "sv-gym-84",
    "May sauna po ba dito?": "sv-gym-85",
    "May steam room po ba?": "sv-gym-86",
    "Magkano po ang massage matapos mag-gym?": "sv-gym-87",
    "Anong oras po nagsasara ang sauna?": "sv-gym-88",
    "Salamat po sa tulong.": "sv-gym-89",
    "Puwede po ba akong kumuha ng flyer?": "sv-gym-90",
    "May website po ba kayo?": "sv-gym-91",
    "May Facebook page po ba kayo?": "sv-gym-92",
    "May contact number po ba kayo?": "sv-gym-93",
    "Balik po ako bukas.": "sv-gym-94",
    "Ingat po kayo.": "sv-gym-95",
    "May gym instructor po ba buong araw?": "sv-gym-96",
    "Puwede po ba bang gamitin ang lahat ng makina?": "sv-gym-97",
    "May promo po ba ngayong buwan?": "sv-gym-98",
    "Anong oras po pinakakonting tao?": "sv-gym-99",
    "May tubig na malamig po ba?": "sv-gym-100",
    "Paki-check po ang langis.": "sv-car-06",
    "Paki-check po ang tubig sa radiator.": "sv-car-07",
    "Mababa po ang hangin ng gulong ko.": "sv-car-08",
    "Paki-hanginan po ang apat na gulong.": "sv-car-09",
    "May butas po ang gulong ko.": "sv-car-10",
    "Puwede po bang paki-patch ang gulong?": "sv-car-11",
    "Magkano po ang vulcanizing?": "sv-car-12",
    "Kailangan po bang palitan ang gulong?": "sv-car-13",
    "May spare tire po ba ako?": "sv-car-14",
    "Nasaan po ang jack?": "sv-car-15",
    "Patulong po sa pagpapalit ng gulong.": "sv-car-16",
    "Ayaw po mag-start ng kotse.": "sv-car-17",
    "Walang kuryente po ang baterya.": "sv-car-18",
    "Paki-jump start po ang baterya.": "sv-car-19",
    "Kailangan po ba ng bagong baterya?": "sv-car-20",
    "Magkano po ang bagong baterya?": "sv-car-21",
    "Nag-blink po ang dashboard.": "sv-car-22",
    "May ilaw po na bumubukas sa dashboard.": "sv-car-23",
    "Maingay po ang makina.": "sv-car-24",
    "May usok po na lumalabas sa tambutso.": "sv-car-25",
    "Umiiyak po ang preno.": "sv-car-26",
    "Mahina po ang preno.": "sv-car-27",
    "Paki-check po ang brake fluid.": "sv-car-28",
    "Nag-o-overheat po ang kotse.": "sv-car-29",
    "Kailangan po bang magdagdag ng coolant?": "sv-car-30",
    "May tagas po ng langis.": "sv-car-31",
    "May tubig po sa ilalim ng kotse.": "sv-car-32",
    "Paki-check po ang makina.": "sv-car-33",
    "Anong sira po ang nakita ninyo?": "sv-car-34",
    "Magkano po ang estimate ng pagawa?": "sv-car-35",
    "Puwede po bang paki-explain?": "sv-car-36",
    "Kailangan po ba ng piyesa?": "sv-car-37",
    "Gaano po katagal ang pagawa?": "sv-car-38",
    "Puwede po ba bukas makuha?": "sv-car-39",
    "Ibibigay ko po ang kotse bukas ng umaga.": "sv-car-40",
    "Saan po ako maghihintay?": "sv-car-41",
    "May wifi po ba sa waiting area?": "sv-car-42",
    "May opisina po ba dito para sa papeles?": "sv-car-43",
    "Kailangan po ba ng OR at CR?": "sv-car-44",
    "Narito po ang rehistro ng sasakyan.": "sv-car-45",
    "Narito po ang aking lisensya.": "sv-car-46",
    "Mag-eexpire na po ang rehistro ko.": "sv-car-47",
    "Saan po ako magpapa-renew ng rehistro?": "sv-car-48",
    "Magkano po ang renewal ng rehistro?": "sv-car-49",
    "Kailangan po ba ng emission test?": "sv-car-50",
    "Saan po ang emission testing center?": "sv-car-51",
    "Puwede po ba akong magpa-insurance?": "sv-car-52",
    "Anong insurance po ang kailangan?": "sv-car-53",
    "May comprehensive insurance po ako.": "sv-car-54",
    "Saan po ako mag-file ng claim?": "sv-car-55",
    "Naaksidente po ako kahapon.": "sv-car-56",
    "May bangga po sa likod ng kotse ko.": "sv-car-57",
    "Puwede po bang paki-tow ang kotse?": "sv-car-58",
    "Magkano po ang towing fee?": "sv-car-59",
    "Paradahan po ba ito?": "sv-car-60",
    "Magkano po ang parking fee?": "sv-car-61",
    "Ilang oras po ang bayad?": "sv-car-62",
    "Puwede po ba akong mag-park dito?": "sv-car-63",
    "Bawal po ba mag-park dito?": "sv-car-64",
    "May parking slot po ba?": "sv-car-65",
    "Paki-bukas po ng gate ng parking.": "sv-car-66",
    "Nawala po ang susi ng kotse ko.": "sv-car-67",
    "Naiwan ko po ang susi sa loob.": "sv-car-68",
    "Paki-unlock po ang pinto.": "sv-car-69",
    "Hindi po bumubukas ang pinto.": "sv-car-70",
    "Paki-check po ang aircon.": "sv-car-71",
    "Mahina po ang aircon.": "sv-car-72",
    "Paki-linis po ang windshield.": "sv-car-73",
    "Kulang po ang tubig sa wiper.": "sv-car-74",
    "Paki-check po ang busina.": "sv-car-75",
    "Ayaw po tumunog ng busina.": "sv-car-76",
    "Paki-check po ang ilaw.": "sv-car-77",
    "Ayaw po bumukas ng ilaw.": "sv-car-78",
    "May pundidong ilaw po.": "sv-car-79",
    "Paki-check po ang side mirror.": "sv-car-80",
    "May gasgas po ang pintura.": "sv-car-81",
    "Puwede po bang paki-retouch ang gasgas?": "sv-car-82",
    "Magkano po ang retouch?": "sv-car-83",
    "Puwede po ba akong mag-car wash?": "sv-car-84",
    "Magkano po ang car wash?": "sv-car-85",
    "Paki-vacuum po ang loob.": "sv-car-86",
    "Paki-check po ang kambyo.": "sv-car-87",
    "Mahirap po ang kambyo.": "sv-car-88",
    "May tunog po kapag umiikot.": "sv-car-89",
    "Paki-check po ang shock absorber.": "sv-car-90",
    "Paki-align po ang gulong.": "sv-car-91",
    "Magkano po ang alignment?": "sv-car-92",
    "Paki-balance po ang gulong.": "sv-car-93",
    "Salamat po sa serbisyo.": "sv-car-94",
    "Magkano po lahat?": "sv-car-95",
    "Puwede po ba card ang bayad?": "sv-car-96",
    "Paki-lagay po ng hangin sa tatlumpu't dalawa.": "sv-car-97",
    "May car seat po ba para sa bata?": "sv-car-98",
    "Puwede po ba bang umutang ng gasolina?": "sv-car-99",
    "Saan po ang pinakamalapit na talyer?": "sv-car-100",
    "Saan po ako magrereport?": "sv-police-06",
    "Gusto ko po mag-file ng blotter.": "sv-police-07",
    "Anong oras po bukas ang istasyon ninyo?": "sv-police-08",
    "Sino po ang naka-duty ngayon?": "sv-police-09",
    "Puwede po ba akong makausap ang opisyal?": "sv-police-10",
    "Ako po ang biktima.": "sv-police-11",
    "Ito po ang aking driver's license.": "sv-police-12",
    "Ito po ang aking address.": "sv-police-13",
    "Nangyari po ito kahapon ng gabi.": "sv-police-14",
    "Nangyari po ito sa may kanto.": "sv-police-15",
    "May saksi po ako.": "sv-police-16",
    "Narito po ang saksi.": "sv-police-17",
    "Narito po ang mga larawan.": "sv-police-18",
    "Ito po ang numero ng plate.": "sv-police-19",
    "Itim po ang sasakyan.": "sv-police-20",
    "Nakita ko po ang mukha niya.": "sv-police-21",
    "May CCTV po ba sa lugar?": "sv-police-22",
    "Puwede po bang paki-check ang CCTV?": "sv-police-23",
    "Gusto ko po magreklamo.": "sv-police-24",
    "May reklamo po ako sa aking kapitbahay.": "sv-police-25",
    "Maingay po sila hanggang hatinggabi.": "sv-police-26",
    "Nagsasagutan po sila tuwing gabi.": "sv-police-27",
    "Sinaktan po ako.": "sv-police-28",
    "May pasa po ako sa braso.": "sv-police-29",
    "Nakikita po ba ng doktor ang sugat ko?": "sv-police-30",
    "Kailangan ko po ng sertipikong medikal.": "sv-police-31",
    "Puwede po ba akong magpa-medico?": "sv-police-32",
    "May hold-up po sa tindahan.": "sv-police-33",
    "May nakaaway po ako kanina.": "sv-police-34",
    "Nakipag-away po siya sa akin.": "sv-police-35",
    "Ayaw ko po mag-file ng kaso.": "sv-police-36",
    "Puwede po ba kaming mag-settle?": "sv-police-37",
    "Gusto ko po ng barangay settlement.": "sv-police-38",
    "Saan po matatagpuan ang bulwagan ng barangay?": "sv-police-39",
    "Sino po ang kapitan ng barangay?": "sv-police-40",
    "Kailangan po ba ng barangay clearance?": "sv-police-41",
    "Mag-a-apply po ako ng clearance.": "sv-police-42",
    "Magkano po ang clearance?": "sv-police-43",
    "Anong oras po makuha ang clearance?": "sv-police-44",
    "Narito po ang cedula ko.": "sv-police-45",
    "Kailangan po ba ng dalawang ID?": "sv-police-46",
    "May permit po ba ako.": "sv-police-47",
    "Wala po akong dalang permiso.": "sv-police-48",
    "Naiwan ko po ang lisensya ko.": "sv-police-49",
    "Puwede po ba bang pakita ang lisensya?": "sv-police-50",
    "Nagmamaneho po ako nang walang lisensya.": "sv-police-51",
    "Nasa checkpoint po kami.": "sv-police-52",
    "Paki-explain po kung bakit ako hinuli.": "sv-police-53",
    "Ano po ang aking violation?": "sv-police-54",
    "Hindi ko po alam ang batas na iyon.": "sv-police-55",
    "Puwede po ba bang bigyan ako ng warning?": "sv-police-56",
    "Magkano po ang multa?": "sv-police-57",
    "Saan po ako magbabayad ng multa?": "sv-police-58",
    "Narito po ang ticket ko.": "sv-police-59",
    "Pipirmahan ko po ba ito?": "sv-police-60",
    "Puwede po ba bang malaman ang pangalan ninyo?": "sv-police-61",
    "Puwede po ba makita ang inyong ID?": "sv-police-62",
    "Gusto ko po makipag-usap sa abogado.": "sv-police-63",
    "May karapatan po ba akong manahimik?": "sv-police-64",
    "Hindi po ako nagsasalita hanggang may abogado.": "sv-police-65",
    "Puwede po ba akong tumawag sa pamilya ko?": "sv-police-66",
    "Saan po ang telepono?": "sv-police-67",
    "Puwede po ba bang gamitin ang cellphone ko?": "sv-police-68",
    "Naiintindihan po ba ninyo ako?": "sv-police-69",
    "Nagsasalita po ako ng kaunting Tagalog.": "sv-police-70",
    "Kailangan ko po ng tagasalin ng wika.": "sv-police-71",
    "Puwede po ba bang magbayad ng piyansa?": "sv-police-72",
    "Magkano po ang piyansa?": "sv-police-73",
    "Sino po ang aking tagapagligtas?": "sv-police-74",
    "Kailan po ang pagdinig ng kaso?": "sv-police-75",
    "Saan po ang husgado?": "sv-police-76",
    "Pupunta po ako sa korte bukas.": "sv-police-77",
    "Narito po ang aking abogado.": "sv-police-78",
    "Nakatanggap po ako ng subpoena.": "sv-police-79",
    "Narito po ang dokumento.": "sv-police-80",
    "Puwede po ba bang kopyahin ito?": "sv-police-81",
    "Kailangan po ba ipanotaryo ang dokumentong ito?": "sv-police-82",
    "Anong oras po ang hearing?": "sv-police-83",
    "Nakabalik po ba ang aking cellphone?": "sv-police-84",
    "Puwede po bang malaman ang status ng kaso?": "sv-police-85",
    "Salamat po sa mabilis na pagtugon.": "sv-police-86",
    "Puwede po ba akong umuwi na?": "sv-police-87",
    "Pipirmahan ko po ang statement.": "sv-police-88",
    "Binabasa ko po muna bago pumirma.": "sv-police-89",
    "Hindi po totoo ang sinasabi niya.": "sv-police-90",
    "Saksi po ako sa nangyari.": "sv-police-91",
    "Nakita ko po ang buong pangyayari.": "sv-police-92",
    "Tumakbo po palayo ang suspek.": "sv-police-93",
    "Papunta po siya sa kanan.": "sv-police-94",
    "Nasa likod po siya ng gusali.": "sv-police-95",
    "May kasama po siyang dalawa.": "sv-police-96",
    "Puwede po ba akong makakuha ng kopya ng report?": "sv-police-97",
    "Magkano po ang kopya ng police report?": "sv-police-98",
    "Paalam po, ingat kayo.": "sv-police-99",
    "May desk po ba para sa mga reklamo?": "sv-police-100",
    "May attendance log po ba?": "sv-office-06",
    "Pipirmahan ko po ang attendance.": "sv-office-07",
    "Late po ako dahil sa traffic.": "sv-office-08",
    "Puwede po ba akong mag-leave bukas?": "sv-office-09",
    "Magfa-file po ako ng sick leave.": "sv-office-10",
    "Magfa-file po ako ng vacation leave.": "sv-office-11",
    "Narito po ang medical certificate ko.": "sv-office-12",
    "Kailangan po ba ng approval ng manager?": "sv-office-13",
    "Puwede po ba bang malaman ang status ng leave ko?": "sv-office-14",
    "Ilang araw po ang natitira kong leave?": "sv-office-15",
    "Puwede po ba akong mag-overtime ngayon?": "sv-office-16",
    "May overtime pay po ba?": "sv-office-17",
    "Anong oras po ang sahod?": "sv-office-18",
    "Narito po ang payslip ko.": "sv-office-19",
    "Mali po ang aking sahod.": "sv-office-20",
    "Kulang po ng isang araw ang sweldo ko.": "sv-office-21",
    "Puwede po ba bang ichECK ang payroll?": "sv-office-22",
    "Sino po ang dapat kong kausapin?": "sv-office-23",
    "Pupunta po ako sa accounting.": "sv-office-24",
    "Kailangan ko po ng certificate of employment.": "sv-office-25",
    "Puwede po ba bang humingi ng COE?": "sv-office-26",
    "Gaano po katagal ang processing?": "sv-office-27",
    "Kailan po makuha ang COE?": "sv-office-28",
    "Narito po ang aking resignation letter.": "sv-office-29",
    "Magreresign po ako sa katapusan ng buwan.": "sv-office-30",
    "Kailangan po ba ng 30 days notice?": "sv-office-31",
    "Puwede po ba bang paikliin ang notice?": "sv-office-32",
    "Gusto ko po mag-resign.": "sv-office-33",
    "Hingin ko po ang final pay ko.": "sv-office-34",
    "Puwede po ba bang makuha ang back pay?": "sv-office-35",
    "Saan po ako kukuha ng clearance?": "sv-office-36",
    "Narito po ang aking turn-over document.": "sv-office-37",
    "Tinapos ko na po ang lahat ng report.": "sv-office-38",
    "Ipadadala ko po ang file sa email.": "sv-office-39",
    "Narito po ang aking email address.": "sv-office-40",
    "Puwede po ba bang ipadala sa chat?": "sv-office-41",
    "May meeting po ba ngayon?": "sv-office-42",
    "Anong oras po ang meeting?": "sv-office-43",
    "Saan po ang meeting room?": "sv-office-44",
    "Pupunta po ako sa meeting.": "sv-office-45",
    "Narito po ang agenda.": "sv-office-46",
    "Narito po ang aking report.": "sv-office-47",
    "Puwede po ba bang malaman ang feedback?": "sv-office-48",
    "Kailangan po ba ng revision?": "sv-office-49",
    "Ire-revise ko po ito mamaya.": "sv-office-50",
    "Kailan po ang deadline?": "sv-office-51",
    "Puwede po ba bang i-extend ang deadline?": "sv-office-52",
    "Kailan po ninyo kailangan?": "sv-office-53",
    "Nasimulan ko na po ang gawain.": "sv-office-54",
    "80 porsiyento na po ang tapos.": "sv-office-55",
    "Kailangan ko po ng tulong dito.": "sv-office-56",
    "Puwede po ba bang tumulong kayo?": "sv-office-57",
    "Sino po ang kasama ko sa team?": "sv-office-58",
    "Puwede po ba akong makipagpulong sa kliyente?": "sv-office-59",
    "May kliyente po sa loob.": "sv-office-60",
    "Narito po ang kontrata.": "sv-office-61",
    "Pipirmahan po ba namin ito ngayon?": "sv-office-62",
    "Sino po ang magsi-sign?": "sv-office-63",
    "Kailangan po ba ng tatlong kopya?": "sv-office-64",
    "Narito po ang dalawang kopya.": "sv-office-65",
    "Paki-scan po ang dokumento.": "sv-office-66",
    "I-print po ninyo ang tatlong kopya.": "sv-office-67",
    "Saan po ang printer?": "sv-office-68",
    "Wala nang tinta ang printer.": "sv-office-69",
    "Wala pong papel ang printer.": "sv-office-70",
    "Paki-send po sa email ko.": "sv-office-71",
    "Paki-cc po ako sa email.": "sv-office-72",
    "Nasaan po ang folder ng proyekto?": "sv-office-73",
    "Nasa shared drive po ba?": "sv-office-74",
    "Puwede po ba bang i-share ang link?": "sv-office-75",
    "Hindi ko po mabuksan ang file.": "sv-office-76",
    "Password protected po ba ito?": "sv-office-77",
    "Ano po ang password?": "sv-office-78",
    "Kailangan ko po ng bagong laptop.": "sv-office-79",
    "Sira na po ang aking keyboard.": "sv-office-80",
    "Puwede po ba bang mag-request ng bagong mouse?": "sv-office-81",
    "Saan po ang IT desk?": "sv-office-82",
    "Tumawag po ako sa IT kahapon.": "sv-office-83",
    "Wala pa po akong internet connection.": "sv-office-84",
    "Mahina po ang wifi dito.": "sv-office-85",
    "Puwede po ba akong gumamit ng personal phone?": "sv-office-86",
    "May pantawag po ba ako sa opisina?": "sv-office-87",
    "Anong oras po ang lunch break?": "sv-office-88",
    "Saan po ang pantry?": "sv-office-89",
    "May libreng kape po ba?": "sv-office-90",
    "Salamat po sa pagtanggap sa akin.": "sv-office-91",
    "Salamat po sa araw ng trabaho.": "sv-office-92",
    "Puwede po ba akong mag-day off?": "sv-office-93",
    "Puwede po ba akong mag-half day?": "sv-office-94",
    "Sino po ang aking supervisor?": "sv-office-95",
    "May performance review po ba?": "sv-office-96",
    "Kailan po ang evaluation?": "sv-office-97",
    "Salamat po sa lahat ng tulong ninyo.": "sv-office-98",
    "May locker po ba para sa mga gamit?": "sv-office-99",
    "Saan po ang water dispenser?": "sv-office-100",
    "May lumang appointment po ako.": "sv-vet-06",
    "Nagpapasigla po ang alaga ko.": "sv-vet-07",
    "Hindi po kumakain ang aso ko.": "sv-vet-08",
    "Ayaw po uminom ng tubig ng pusa ko.": "sv-vet-09",
    "Sumusuka po ang alaga ko.": "sv-vet-10",
    "May diarrhea po ang aso ko.": "sv-vet-11",
    "Nahihirapang huminga po siya.": "sv-vet-12",
    "Nanginginig po ang katawan niya.": "sv-vet-13",
    "May sugat po sa paa niya.": "sv-vet-14",
    "May bukol po sa likod niya.": "sv-vet-15",
    "May garapata po ang alaga ko.": "sv-vet-16",
    "Puwede po ba bang i-treat ang flea?": "sv-vet-17",
    "Anong gamot po ang pwedeng ibigay?": "sv-vet-18",
    "Magkano po ang gamot?": "sv-vet-19",
    "Paano po ibibigay ang gamot?": "sv-vet-20",
    "Ilan po sa isang araw ang pagbigay ng gamot?": "sv-vet-21",
    "May side effect po ba?": "sv-vet-22",
    "Kailangan po ba ng chest x-ray ang alaga ko?": "sv-vet-23",
    "Magkano po ang x-ray?": "sv-vet-24",
    "Kailangan po ba ng blood test?": "sv-vet-25",
    "Magkano po ang laboratory test?": "sv-vet-26",
    "Magkano po ang consultation?": "sv-vet-27",
    "Puwede po ba bang paki-check ang temperatura?": "sv-vet-28",
    "May lagnat po ba siya?": "sv-vet-29",
    "Kailangan po ba ng antibiotic?": "sv-vet-30",
    "Kailangan po ba ng surgery?": "sv-vet-31",
    "Magkano po ang surgery?": "sv-vet-32",
    "Puwede po ba bang i-confine siya?": "sv-vet-33",
    "Magkano po ang confinement?": "sv-vet-34",
    "Ilang araw po siya kailangang manatili?": "sv-vet-35",
    "Puwede po ba kaming bumisita?": "sv-vet-36",
    "Anong oras po ang visiting hours?": "sv-vet-37",
    "Puwede po ba bang magpaiwan ng numero?": "sv-vet-38",
    "Tatawagan po ba ninyo ako?": "sv-vet-39",
    "Narito po ang contact number ko.": "sv-vet-40",
    "Kailangan po ba ng vaccine?": "sv-vet-41",
    "Anong vaccine po ang kailangan?": "sv-vet-42",
    "Magkano po ang anti-rabies vaccine?": "sv-vet-43",
    "Nakagat po ang alaga ko ng ibang aso.": "sv-vet-44",
    "Nangagat po ang alaga ko sa bata.": "sv-vet-45",
    "Kailangan po ba ng observation?": "sv-vet-46",
    "Puwede po ba bang malaman ang rabies status?": "sv-vet-47",
    "Nakita na po ba ng vet ang aso ko?": "sv-vet-48",
    "Alagang aso po ito.": "sv-vet-49",
    "Karaniwang aso po ang alaga ko, hindi kalabaw.": "sv-vet-50",
    "Anong lahi po ito?": "sv-vet-51",
    "Aspin po ang alaga ko.": "sv-vet-52",
    "Ilang taon na po ang alaga ko?": "sv-vet-53",
    "May record po ba siya?": "sv-vet-54",
    "Puwede po ba bang titingnan ang record niya?": "sv-vet-55",
    "Ano po ang timbang niya?": "sv-vet-56",
    "Kailangan po ba ng deworming?": "sv-vet-57",
    "Magkano po ang deworming?": "sv-vet-58",
    "Kailangan po ba ng vitamins?": "sv-vet-59",
    "Anong pagkain po ang mabuti?": "sv-vet-60",
    "Puwede po ba bang kibble?": "sv-vet-61",
    "Bawal po ba ang karne?": "sv-vet-62",
    "Puwede po ba ang kanin?": "sv-vet-63",
    "Magkano po ang sack ng dog food?": "sv-vet-64",
    "Saan po may mabibilhan ng dog food?": "sv-vet-65",
    "Kailangan po ba ng leash?": "sv-vet-66",
    "Nawala po ang alaga ko.": "sv-vet-67",
    "Nakita po ba ninyo ang aso ko?": "sv-vet-68",
    "May microchip po ba ang alaga ko?": "sv-vet-69",
    "Puwede po ba bang magpa-microchip?": "sv-vet-70",
    "Magkano po ang microchip?": "sv-vet-71",
    "Gusto ko po magpa-spay ng pusa.": "sv-vet-72",
    "Magkano po ang spay?": "sv-vet-73",
    "Gusto ko po magpa-neuter ng aso.": "sv-vet-74",
    "Magkano po ang neuter?": "sv-vet-75",
    "Puwede po ba bang magpa-groom?": "sv-vet-76",
    "Magkano po ang grooming?": "sv-vet-77",
    "Paki-kupit po ang kuko.": "sv-vet-78",
    "Paki-ligo po ang alaga ko.": "sv-vet-79",
    "Paki-brush po ang balahibo.": "sv-vet-80",
    "Paki-check po ang tenga niya.": "sv-vet-81",
    "Paki-check po ang ngipin niya.": "sv-vet-82",
    "May amoy po ang hininga niya.": "sv-vet-83",
    "Paki-linis po ang tenga.": "sv-vet-84",
    "Nangingitim po ang balahibo niya.": "sv-vet-85",
    "Puwede po ba bang kumuha ng larawan?": "sv-vet-86",
    "Puwede po ba bang i-email ang reseta?": "sv-vet-87",
    "Narito po ang reseta.": "sv-vet-88",
    "Magkano po ang kabuuang bill namin?": "sv-vet-89",
    "Puwede po ba bang magbayad ng card?": "sv-vet-90",
    "May discount po ba sa senior?": "sv-vet-91",
    "Salamat po sa pag-aalaga sa alaga ko.": "sv-vet-92",
    "Babantayan ko po ang alaga ko.": "sv-vet-93",
    "Salamat po at paalam.": "sv-vet-94",
    "May record po ba ng bakuna ang alaga ko?": "sv-vet-95",
    "Puwede po ba bang malaman ang resulta ng test?": "sv-vet-96",
    "May reseta po ba para sa antibiotic?": "sv-vet-97",
    "Puwede po ba bang mag-follow up next week?": "sv-vet-98",
    "Anong oras po ang susunod na appointment?": "sv-vet-99",
    "Puwede po ba bang paki-trim ang kuko ng pusa?": "sv-vet-100",
    "Kailangan po ba ng cellphone number?": "sv-online-06",
    "Hindi po ako makapasok sa account ko.": "sv-online-07",
    "Nakalimutan ko po ang password ko.": "sv-online-08",
    "Paano po mag-reset ng password?": "sv-online-09",
    "Hindi po dumarating ang code.": "sv-online-10",
    "Puwede po ba bang mag-resend ng OTP?": "sv-online-11",
    "May verification po ba?": "sv-online-12",
    "Paano po mag-verify ng account?": "sv-online-13",
    "Ano po ang promo code?": "sv-online-14",
    "Puwede po ba bang gamitin ang voucher?": "sv-online-15",
    "Magkano po ang shipping fee?": "sv-online-16",
    "Libre po ba ang shipping?": "sv-online-17",
    "Ilang araw po ang delivery?": "sv-online-18",
    "Puwede po ba bang mag-track ng order?": "sv-online-19",
    "Saan po makikita ang tracking number?": "sv-online-20",
    "Wala pa po bang update ang order ko?": "sv-online-21",
    "Matagal na po ang order ko.": "sv-online-22",
    "Puwede po ba bang i-cancel ang order?": "sv-online-23",
    "Anong dahilan po ng cancel?": "sv-online-24",
    "Puwede po ba bang palitan ang address?": "sv-online-25",
    "Mali po ang address na nailagay ko.": "sv-online-26",
    "Puwede po ba bang baguhin ang item?": "sv-online-27",
    "Mali po ang size na order ko.": "sv-online-28",
    "Mali po ang kulay na dumating.": "sv-online-29",
    "Sira po ang item na dumating.": "sv-online-30",
    "Kulang po ang laman ng package.": "sv-online-31",
    "Ibabalik ko po ang item.": "sv-online-32",
    "Paano po mag-return?": "sv-online-33",
    "Kailangan po ba ng proof of return?": "sv-online-34",
    "Puwede po ba bang i-refund?": "sv-online-35",
    "Magkano po ang refund?": "sv-online-36",
    "Gaano po katagal ang refund?": "sv-online-37",
    "Puwede po ba bang palitan ng bago?": "sv-online-38",
    "Kailan po darating ang replacement?": "sv-online-39",
    "Puwede po ba bang makipag-chat sa seller?": "sv-online-40",
    "Hindi po sumasagot ang seller.": "sv-online-41",
    "Puwede po ba bang i-report ang seller?": "sv-online-42",
    "Paano po mag-leave ng review?": "sv-online-43",
    "Puwede po ba bang magbigay ng rating?": "sv-online-44",
    "Anong rating po ang binigay ninyo?": "sv-online-45",
    "Paano po mag-follow ng store?": "sv-online-46",
    "Saan po makikita ang order history?": "sv-online-47",
    "Paano po mag-add sa cart?": "sv-online-48",
    "Paano po mag-checkout?": "sv-online-49",
    "May COD po ba?": "sv-online-50",
    "Puwede po ba bang cash on delivery?": "sv-online-51",
    "Puwede po ba bang credit card?": "sv-online-52",
    "Puwede po ba bang e-wallet?": "sv-online-53",
    "Puwede po ba bang GCash?": "sv-online-54",
    "Ano po ang numero ng GCash ninyo?": "sv-online-55",
    "Nagpadala na po ako ng payment.": "sv-online-56",
    "Narito po ang screenshot ng payment.": "sv-online-57",
    "Wala pa po akong natanggap na resibo.": "sv-online-58",
    "Puwede po ba bang mag-send ng e-receipt?": "sv-online-59",
    "Hindi po nag-o-open ang link.": "sv-online-60",
    "Ipinadala ko po sa kanila ang link.": "sv-online-61",
    "Puwede po ba bang mag-download ng app?": "sv-online-62",
    "Anong store po ang app?": "sv-online-63",
    "Puwede po ba sa iPhone?": "sv-online-64",
    "Kailangan po ba ng Android?": "sv-online-65",
    "Ang app po ba ay libre?": "sv-online-66",
    "Magkano po ang subscription?": "sv-online-67",
    "Puwede po ba bang mag-cancel ng subscription?": "sv-online-68",
    "Paano po mag-unsubscribe?": "sv-online-69",
    "Sino po ang customer service?": "sv-online-70",
    "Anong oras po ang customer service?": "sv-online-71",
    "Puwede po ba bang tumawag sa hotline?": "sv-online-72",
    "Ano po ang hotline number?": "sv-online-73",
    "Puwede po ba bang mag-email?": "sv-online-74",
    "Ano po ang email address nila?": "sv-online-75",
    "May chat support po ba?": "sv-online-76",
    "Anong oras po ang reply ng chat?": "sv-online-77",
    "Puwede po ba bang mag-file ng complaint?": "sv-online-78",
    "Hindi po gumagana ang internet ko.": "sv-online-79",
    "Mahina po ang signal dito.": "sv-online-80",
    "Paano po mag-reload ng data?": "sv-online-81",
    "Magkano po ang data promo?": "sv-online-82",
    "Ilang gigabytes po ang promo?": "sv-online-83",
    "Anong unli po ang available?": "sv-online-84",
    "Nag-expire na po ang promo ko.": "sv-online-85",
    "Puwede po ba bang mag-load ng load?": "sv-online-86",
    "Anong network po ang malakas dito?": "sv-online-87",
    "May wifi po ba dito?": "sv-online-88",
    "Ano po ang wifi password?": "sv-online-89",
    "Puwede po ba bang gumamit ng wifi?": "sv-online-90",
    "Mabilis po ba ang wifi?": "sv-online-91",
    "Ayaw po mag-connect ng wifi.": "sv-online-92",
    "Puwede po ba bang mag-report ng scam?": "sv-online-93",
    "Hindi po ako nag-order nito.": "sv-online-94",
    "Nag-text po ang unknown number.": "sv-online-95",
    "Puwede po ba bang i-block ang number?": "sv-online-96",
    "Salamat po sa mabilis na sagot.": "sv-online-97",
    "Paano po mag-change ng password?": "sv-online-98",
    "Paano po mag-link ng GCash?": "sv-online-99",
    "Puwede po ba bang mag-share ng screenshot?": "sv-online-100",
    "May banyo po ba malapit?": "sv-camping-06",
    "May shower po ba?": "sv-camping-07",
    "Puwede po ba bang mag-bonfire?": "sv-camping-08",
    "Saan po pwedeng mag-bonfire?": "sv-camping-09",
    "May kahoy po ba para sa apoy?": "sv-camping-10",
    "Puwede po ba bang magluto dito?": "sv-camping-11",
    "May lutuan po ba sa campsite?": "sv-camping-12",
    "May tubig po ba na pwedeng panghugas?": "sv-camping-13",
    "Puwede po ba bang uminom sa gripo?": "sv-camping-14",
    "Kailangan po bang pakuluan ang tubig?": "sv-camping-15",
    "May sari-sari store po ba sa may entrance?": "sv-camping-16",
    "May signal po ba dito?": "sv-camping-17",
    "Wala pong signal sa bundok.": "sv-camping-18",
    "May trail po ba papunta sa talon?": "sv-camping-19",
    "Gaano po kalayo ang talon?": "sv-camping-20",
    "Gaano po katagal maglakad?": "sv-camping-21",
    "Madulas po ba ang daan?": "sv-camping-22",
    "May gagamba po ba sa gubat?": "sv-camping-23",
    "May ahas po ba dito?": "sv-camping-24",
    "May lamok po ba sa gabi?": "sv-camping-25",
    "Kailangan po ba ng insect repellent?": "sv-camping-26",
    "Malamig po ba sa gabi?": "sv-camping-27",
    "Kailangan po ba ng jacket?": "sv-camping-28",
    "Puwede po ba bang maligo sa ilog?": "sv-camping-29",
    "Malalim po ba ang ilog?": "sv-camping-30",
    "May salbabida po ba para sa ilog?": "sv-camping-31",
    "Puwede po ba bang mag-hiking?": "sv-camping-32",
    "May guide po ba?": "sv-camping-33",
    "Magkano po ang guide?": "sv-camping-34",
    "Kailangan po ba ng permit?": "sv-camping-35",
    "Saan po ako kukuha ng permit?": "sv-camping-36",
    "Puwede po ba bang magpitch ng tent sa tabi ng ilog?": "sv-camping-37",
    "May tent po ba na pwedeng rentahan?": "sv-camping-38",
    "Magkano po ang renta ng tent?": "sv-camping-39",
    "May sleeping bag po ba?": "sv-camping-40",
    "May flashlight po ba?": "sv-camping-41",
    "Kailangan po ba ng flashlight?": "sv-camping-42",
    "Puwede po ba bang mag-charge ng phone?": "sv-camping-43",
    "May generator po ba?": "sv-camping-44",
    "May first aid kit po ba?": "sv-camping-45",
    "Nasugatan po ako sa bato.": "sv-camping-46",
    "Sumakit po ang paa ko sa lakad.": "sv-camping-47",
    "Puwede po ba bang magpahinga muna?": "sv-camping-48",
    "May ligaw po ba kami?": "sv-camping-49",
    "Hindi po namin makita ang tent namin.": "sv-camping-50",
    "Saan po ang daan pabalik?": "sv-camping-51",
    "Puwede po ba bang makisuyo sa caretaker?": "sv-camping-52",
    "Sino po ang caretaker dito?": "sv-camping-53",
    "May babala po ba tungkol sa bagyo?": "sv-camping-54",
    "Puwede po ba ba magbaon ng pagkain?": "sv-camping-55",
    "Saan po pwedeng itago ang pagkain?": "sv-camping-56",
    "May hayop po ba dito sa gabi?": "sv-camping-57",
    "Puwede po ba bang mag-ingat sa mga unggoy?": "sv-camping-58",
    "Hindi po namin sila pakakainin.": "sv-camping-59",
    "Bawal po ba ang aso sa campsite?": "sv-camping-60",
    "Puwede po ba bang magdala ng aso?": "sv-camping-61",
    "May paradahan po ba para sa sasakyan?": "sv-camping-62",
    "Magkano po ang bayad sa paradahan?": "sv-camping-63",
    "Puwede po ba bang mag-park sa tabi ng tent?": "sv-camping-64",
    "May table po ba sa site?": "sv-camping-65",
    "May bench po ba?": "sv-camping-66",
    "Puwede po ba bang mag-sarili ng pagkain?": "sv-camping-67",
    "May grill po ba?": "sv-camping-68",
    "May uling po ba?": "sv-camping-69",
    "Magkano po ang uling?": "sv-camping-70",
    "May yelo po ba?": "sv-camping-71",
    "Magkano po ang yelo?": "sv-camping-72",
    "Puwede po ba bang bumili ng kahoy?": "sv-camping-73",
    "Ilang oras po bago mamatay ang apoy?": "sv-camping-74",
    "Puwede po ba bang mag-star gaze?": "sv-camping-75",
    "Ang ganda po ng bituin dito.": "sv-camping-76",
    "Puwede po ba ba kumuha ng larawan?": "sv-camping-77",
    "Itturn off ko po ang flash.": "sv-camping-78",
    "Huwag po kayong maingay sa gabi.": "sv-camping-79",
    "Puwede po ba bang mag-ihaw?": "sv-camping-80",
    "May tubig panghugas po ba?": "sv-camping-81",
    "Saan po ang basurahan?": "sv-camping-82",
    "Dadalhin namin ang basura namin.": "sv-camping-83",
    "Salamat po sa pag-asikaso sa amin.": "sv-camping-84",
    "Ingat po kayo sa biyahe.": "sv-camping-85",
    "Anong pinakamagandang oras mag-hike?": "sv-camping-86",
    "May map po ba ng trail?": "sv-camping-87",
    "May ranger po ba sa campsite?": "sv-camping-88",
    "Puwede po ba bang magluto ng barbecue?": "sv-camping-89",
    "May tapayan po ba ng tubig?": "sv-camping-90",
    "Puwede po ba bang mag-ihaw sa site?": "sv-camping-91",
    "May tent pad po ba sa site?": "sv-camping-92",
    "Puwede po ba bang mag-play ng gitara sa gabi?": "sv-camping-93",
    "Bawal po ba ang maingay na musika?": "sv-camping-94",
    "May gabi-gabing patrolya po ba?": "sv-camping-95",
    "Puwede po ba bang mag-bike sa trail?": "sv-camping-96",
    "May renta ng bike po ba?": "sv-camping-97",
    "Puwede po ba bang mag-fishing sa ilog?": "sv-camping-98",
    "Kailangan po ba ng fishing permit?": "sv-camping-99",
    "Anong oras po pinapasok ang gate?": "sv-camping-100",
    "May palikuran po ba?": "sv-beach-06",
    "May paliguan po ba na may running water?": "sv-beach-07",
    "May changing room po ba?": "sv-beach-08",
    "May locker po ba?": "sv-beach-09",
    "Magkano po ang renta ng locker?": "sv-beach-10",
    "Puwede po ba bang mag-swim dito?": "sv-beach-11",
    "Malalim po ba ang tubig dito?": "sv-beach-12",
    "May strong current po ba?": "sv-beach-13",
    "May naka-duty po bang lifeguard tuwing umaga?": "sv-beach-14",
    "Anong oras po ang high tide?": "sv-beach-15",
    "Anong oras po ang low tide?": "sv-beach-16",
    "Puwede po ba bang mag-snorkel?": "sv-beach-17",
    "Magkano po ang renta ng snorkel?": "sv-beach-18",
    "Magkano po ang renta ng goggles?": "sv-beach-19",
    "May rentahan po ba ng life vest?": "sv-beach-20",
    "Kailangan po ba ng life vest?": "sv-beach-21",
    "Puwede po ba bang mag-island hopping?": "sv-beach-22",
    "Magkano po ang island hopping?": "sv-beach-23",
    "Ilang oras po ang island hopping?": "sv-beach-24",
    "May boat po ba papunta sa isla?": "sv-beach-25",
    "Magkano po ang pamasahe sa boat?": "sv-beach-26",
    "Anong oras po aalis ang boat?": "sv-beach-27",
    "Puwede po ba bang mag-reserve ng boat?": "sv-beach-28",
    "May tour guide po ba?": "sv-beach-29",
    "Magkano po ang tour guide?": "sv-beach-30",
    "Saan po ang dive shop?": "sv-beach-31",
    "Magkano po ang diving?": "sv-beach-32",
    "May beginner diving po ba?": "sv-beach-33",
    "Puwede po ba bang mag-surf?": "sv-beach-34",
    "May surfboard rental po ba?": "sv-beach-35",
    "Magkano po ang surfboard?": "sv-beach-36",
    "Magkano po ang kayak?": "sv-beach-37",
    "May paddle boat po ba?": "sv-beach-38",
    "Saan po ang pinaka-magandang sunset?": "sv-beach-39",
    "Puwede po ba bang manood ng sunset?": "sv-beach-40",
    "May kainan po ba sa beach?": "sv-beach-41",
    "Magkano po ang ulam sa kainan?": "sv-beach-42",
    "May tindahan po ba ng miryenda sa tabing dagat?": "sv-beach-43",
    "Puwede po ba bang magdala ng pagkain?": "sv-beach-44",
    "Bawal po ba ang alak?": "sv-beach-45",
    "Bawal po ba ang videoke?": "sv-beach-46",
    "Puwede po ba bang mag-bonfire sa beach?": "sv-beach-47",
    "May volleyball po ba dito?": "sv-beach-48",
    "Puwede po ba bang maglaro ng volleyball?": "sv-beach-49",
    "May renta ng bola po ba?": "sv-beach-50",
    "May banig po ba na rentahan?": "sv-beach-51",
    "Puwede po ba bang mag-picnic?": "sv-beach-52",
    "May mesa po ba sa cottage?": "sv-beach-53",
    "May gripo po ba para hugasan?": "sv-beach-54",
    "Puwede po ba bang mag-hugas ng buhangin?": "sv-beach-55",
    "May comfort room po ba na malinis?": "sv-beach-56",
    "May bayad po ba ang CR?": "sv-beach-57",
    "Magkano po ang bayad sa CR?": "sv-beach-58",
    "May tubig po ba para sa shower?": "sv-beach-59",
    "May tubig inumin po ba?": "sv-beach-60",
    "Puwede po ba bang bumili ng tubig?": "sv-beach-61",
    "Magkano po ang bottled water?": "sv-beach-62",
    "May sunscreen po ba?": "sv-beach-63",
    "Ini-sunburn po ako.": "sv-beach-64",
    "Pula po ang balat ko.": "sv-beach-65",
    "May aloe vera po ba?": "sv-beach-66",
    "Nasugatan po ako sa korales.": "sv-beach-67",
    "Natusok po ako ng sea urchin.": "sv-beach-68",
    "Kailangan po ba ng doktor?": "sv-beach-69",
    "Saan po ang clinic?": "sv-beach-70",
    "May jellyfish po ba ngayon?": "sv-beach-71",
    "Puwede po ba bang mag-ingat sa jellyfish?": "sv-beach-72",
    "Nawala po ang aking tsinelas.": "sv-beach-73",
    "May nakita po ba kayong salamin?": "sv-beach-74",
    "Naiwan po namin ang bag sa cottage.": "sv-beach-75",
    "Puwede po ba bang bantayan ang aming gamit?": "sv-beach-76",
    "Puwede po ba bang mag-picture?": "sv-beach-77",
    "Puwede po ba bang kumuha ng larawan ng sunset?": "sv-beach-78",
    "Bawal po ba ang drone?": "sv-beach-79",
    "Puwede po ba bang mag-drone?": "sv-beach-80",
    "May paradahan po ba para sa mga bisita?": "sv-beach-81",
    "Magkano po ang bayad sa parking area?": "sv-beach-82",
    "Puwede po ba bang mag-park malapit sa beach?": "sv-beach-83",
    "May resort po ba na may pool?": "sv-beach-84",
    "Magkano po ang overnight sa resort?": "sv-beach-85",
    "May kwarto po ba na bakante?": "sv-beach-86",
    "Puwede po ba ba mag-check in ngayon?": "sv-beach-87",
    "Anong oras po ang check out?": "sv-beach-88",
    "May breakfast po ba?": "sv-beach-89",
    "Salamat po, ang ganda dito!": "sv-beach-90",
    "Paalam po, hanggang sa muli.": "sv-beach-91",
    "Anong oras po pinaka-maganda mag-swim?": "sv-beach-92",
    "Puwede po ba bang mag-snorkel sa malapit?": "sv-beach-93",
    "May alon po ba ngayon?": "sv-beach-94",
    "Malinis po ba ang tubig ngayon?": "sv-beach-95",
    "May jellyfish po ba sa ganitong buwan?": "sv-beach-96",
    "May paupahan po ba ng banig?": "sv-beach-97",
    "Magkano po ang renta ng cottage na may bubong?": "sv-beach-98",
    "Puwede po ba bang magdala ng aso sa beach?": "sv-beach-99",
    "May susi ba sila mamaya?": "pt-b-665-ex1",
    "May pera ba sila mamaya?": "pt-b-665-ex2",
    "May tiket ba sila ngayong umaga?": "pt-b-666-ex1",
    "May payong ba sila ngayong umaga?": "pt-b-666-ex2",
    "May larawan ba sila ngayong hapon?": "pt-b-667-ex1",
    "May regalo ba sila ngayong hapon?": "pt-b-667-ex2",
    "May sulat ba sila ngayong gabi?": "pt-b-668-ex1",
    "May listahan ba sila ngayong gabi?": "pt-b-668-ex2",
    "May resibo ba sila bukas ng umaga?": "pt-b-669-ex1",
    "May mapa ba sila bukas ng umaga?": "pt-b-669-ex2",
    "May lapis ba sila sa Lunes?": "pt-b-670-ex1",
    "May papel ba sila sa Lunes?": "pt-b-670-ex2",
    "May libro ba sila sa Sabado?": "pt-b-671-ex1",
    "May telepono ba sila sa Sabado?": "pt-b-671-ex2",
    "May bag ba sila ngayong linggo?": "pt-b-672-ex1",
    "May susi ba sila ngayong linggo?": "pt-b-672-ex2",
    "May pera ba sila kagabi?": "pt-b-673-ex1",
    "May tiket ba sila kagabi?": "pt-b-673-ex2",
    "May payong ba sila kahapon?": "pt-b-674-ex1",
    "May larawan ba sila kahapon?": "pt-b-674-ex2",
    "Gusto ko ng adobo ngayon.": "pt-b-675-ex1",
    "Gusto ko ng sinigang ngayon.": "pt-b-675-ex2",
    "Gusto ko ng pancit bukas.": "pt-b-676-ex1",
    "Gusto ko ng kanin bukas.": "pt-b-676-ex2",
    "Gusto ko ng pandesal mamaya.": "pt-b-677-ex1",
    "Gusto ko ng isda mamaya.": "pt-b-677-ex2",
    "Gusto ko ng manok ngayong umaga.": "pt-b-678-ex1",
    "Gusto ko ng itlog ngayong umaga.": "pt-b-678-ex2",
    "Gusto ko ng gulay ngayong hapon.": "pt-b-679-ex1",
    "Gusto ko ng prutas ngayong hapon.": "pt-b-679-ex2",
    "Gusto ko ng mangga ngayong gabi.": "pt-b-680-ex1",
    "Gusto ko ng saging ngayong gabi.": "pt-b-680-ex2",
    "Gusto ko ng halo-halo bukas ng umaga.": "pt-b-681-ex1",
    "Gusto ko ng turon bukas ng umaga.": "pt-b-681-ex2",
    "Gusto ko ng lumpia sa Lunes.": "pt-b-682-ex1",
    "Gusto ko ng sopas sa Lunes.": "pt-b-682-ex2",
    "Gusto ko ng adobo sa Sabado.": "pt-b-683-ex1",
    "Gusto ko ng sinigang sa Sabado.": "pt-b-683-ex2",
    "Gusto ko ng pancit ngayong linggo.": "pt-b-684-ex1",
    "Gusto ko ng kanin ngayong linggo.": "pt-b-684-ex2",
    "Gusto mo ng pandesal ngayon.": "pt-b-685-ex1",
    "Gusto mo ng isda ngayon.": "pt-b-685-ex2",
    "Gusto mo ng manok bukas.": "pt-b-686-ex1",
    "Gusto mo ng itlog bukas.": "pt-b-686-ex2",
    "Gusto mo ng gulay mamaya.": "pt-b-687-ex1",
    "Gusto mo ng prutas mamaya.": "pt-b-687-ex2",
    "Gusto mo ng mangga ngayong umaga.": "pt-b-688-ex1",
    "Gusto mo ng saging ngayong umaga.": "pt-b-688-ex2",
    "Gusto mo ng halo-halo ngayong hapon.": "pt-b-689-ex1",
    "Gusto mo ng turon ngayong hapon.": "pt-b-689-ex2",
    "Gusto mo ng lumpia ngayong gabi.": "pt-b-690-ex1",
    "Gusto mo ng sopas ngayong gabi.": "pt-b-690-ex2",
    "Bawal po ba ang aso sa beach?": "sv-beach-100",
    "Gusto mo ng adobo bukas ng umaga.": "pt-b-691-ex1",
    "Gusto mo ng sinigang bukas ng umaga.": "pt-b-691-ex2",
    "Gusto mo ng pancit sa Lunes.": "pt-b-692-ex1",
    "Gusto mo ng kanin sa Lunes.": "pt-b-692-ex2",
    "Gusto mo ng pandesal sa Sabado.": "pt-b-693-ex1",
    "Gusto mo ng isda sa Sabado.": "pt-b-693-ex2",
    "Gusto mo ng manok ngayong linggo.": "pt-b-694-ex1",
    "Gusto mo ng itlog ngayong linggo.": "pt-b-694-ex2",
    "Gusto niya ng gulay ngayon.": "pt-b-695-ex1",
    "Gusto niya ng prutas ngayon.": "pt-b-695-ex2",
    "Gusto niya ng mangga bukas.": "pt-b-696-ex1",
    "Gusto niya ng saging bukas.": "pt-b-696-ex2",
    "Gusto niya ng halo-halo mamaya.": "pt-b-697-ex1",
    "Gusto niya ng turon mamaya.": "pt-b-697-ex2",
    "Gusto niya ng lumpia ngayong umaga.": "pt-b-698-ex1",
    "Gusto niya ng sopas ngayong umaga.": "pt-b-698-ex2",
    "Gusto niya ng adobo ngayong hapon.": "pt-b-699-ex1",
    "Gusto niya ng sinigang ngayong hapon.": "pt-b-699-ex2",
    "Gusto niya ng pancit ngayong gabi.": "pt-b-700-ex1",
    "Gusto niya ng kanin ngayong gabi.": "pt-b-700-ex2",
    "Gusto niya ng pandesal bukas ng umaga.": "pt-b-701-ex1",
    "Gusto niya ng isda bukas ng umaga.": "pt-b-701-ex2",
    "Gusto niya ng manok sa Lunes.": "pt-b-702-ex1",
    "Gusto niya ng itlog sa Lunes.": "pt-b-702-ex2",
    "Gusto niya ng gulay sa Sabado.": "pt-b-703-ex1",
    "Gusto niya ng prutas sa Sabado.": "pt-b-703-ex2",
    "Gusto niya ng mangga ngayong linggo.": "pt-b-704-ex1",
    "Gusto niya ng saging ngayong linggo.": "pt-b-704-ex2",
    "Gusto namin ng halo-halo ngayon.": "pt-b-705-ex1",
    "Gusto namin ng turon ngayon.": "pt-b-705-ex2",
    "Gusto namin ng lumpia bukas.": "pt-b-706-ex1",
    "Gusto namin ng sopas bukas.": "pt-b-706-ex2",
    "Gusto namin ng adobo mamaya.": "pt-b-707-ex1",
    "Gusto namin ng sinigang mamaya.": "pt-b-707-ex2",
    "Gusto namin ng pancit ngayong umaga.": "pt-b-708-ex1",
    "Gusto namin ng kanin ngayong umaga.": "pt-b-708-ex2",
    "Gusto namin ng pandesal ngayong hapon.": "pt-b-709-ex1",
    "Gusto namin ng isda ngayong hapon.": "pt-b-709-ex2",
    "Gusto namin ng manok ngayong gabi.": "pt-b-710-ex1",
    "Gusto namin ng itlog ngayong gabi.": "pt-b-710-ex2",
    "Gusto namin ng gulay bukas ng umaga.": "pt-b-711-ex1",
    "Gusto namin ng prutas bukas ng umaga.": "pt-b-711-ex2",
    "Gusto namin ng mangga sa Lunes.": "pt-b-712-ex1",
    "Gusto namin ng saging sa Lunes.": "pt-b-712-ex2",
    "Gusto namin ng halo-halo sa Sabado.": "pt-b-713-ex1",
    "Gusto namin ng turon sa Sabado.": "pt-b-713-ex2",
    "Gusto namin ng lumpia ngayong linggo.": "pt-b-714-ex1",
    "Gusto namin ng sopas ngayong linggo.": "pt-b-714-ex2",
    "Gusto natin ng adobo ngayon.": "pt-b-715-ex1",
    "Gusto natin ng sinigang ngayon.": "pt-b-715-ex2",
    "Gusto natin ng pancit bukas.": "pt-b-716-ex1",
    "Gusto natin ng kanin bukas.": "pt-b-716-ex2",
    "Gusto natin ng pandesal mamaya.": "pt-b-717-ex1",
    "Gusto natin ng isda mamaya.": "pt-b-717-ex2",
    "Gusto natin ng manok ngayong umaga.": "pt-b-718-ex1",
    "Gusto natin ng itlog ngayong umaga.": "pt-b-718-ex2",
    "Gusto natin ng gulay ngayong hapon.": "pt-b-719-ex1",
    "Gusto natin ng prutas ngayong hapon.": "pt-b-719-ex2",
    "Gusto natin ng mangga ngayong gabi.": "pt-b-720-ex1",
    "Gusto natin ng saging ngayong gabi.": "pt-b-720-ex2",
    "Gusto natin ng halo-halo bukas ng umaga.": "pt-b-721-ex1",
    "Gusto natin ng turon bukas ng umaga.": "pt-b-721-ex2",
    "Gusto natin ng lumpia sa Lunes.": "pt-b-722-ex1",
    "Gusto natin ng sopas sa Lunes.": "pt-b-722-ex2",
    "Gusto natin ng adobo sa Sabado.": "pt-b-723-ex1",
    "Gusto natin ng sinigang sa Sabado.": "pt-b-723-ex2",
    "Gusto natin ng pancit ngayong linggo.": "pt-b-724-ex1",
    "Gusto natin ng kanin ngayong linggo.": "pt-b-724-ex2",
    "Gusto ninyo ng pandesal ngayon.": "pt-b-725-ex1",
    "Gusto ninyo ng isda ngayon.": "pt-b-725-ex2",
    "Gusto ninyo ng manok bukas.": "pt-b-726-ex1",
    "Gusto ninyo ng itlog bukas.": "pt-b-726-ex2",
    "Gusto ninyo ng gulay mamaya.": "pt-b-727-ex1",
    "Gusto ninyo ng prutas mamaya.": "pt-b-727-ex2",
    "Gusto ninyo ng mangga ngayong umaga.": "pt-b-728-ex1",
    "Gusto ninyo ng saging ngayong umaga.": "pt-b-728-ex2",
    "Gusto ninyo ng halo-halo ngayong hapon.": "pt-b-729-ex1",
    "Gusto ninyo ng turon ngayong hapon.": "pt-b-729-ex2",
    "Gusto ninyo ng lumpia ngayong gabi.": "pt-b-730-ex1",
    "Gusto ninyo ng sopas ngayong gabi.": "pt-b-730-ex2",
    "Gusto ninyo ng adobo bukas ng umaga.": "pt-b-731-ex1",
    "Gusto ninyo ng sinigang bukas ng umaga.": "pt-b-731-ex2",
    "Gusto ninyo ng pancit sa Lunes.": "pt-b-732-ex1",
    "Gusto ninyo ng kanin sa Lunes.": "pt-b-732-ex2",
    "Gusto ninyo ng pandesal sa Sabado.": "pt-b-733-ex1",
    "Gusto ninyo ng isda sa Sabado.": "pt-b-733-ex2",
    "Gusto ninyo ng manok ngayong linggo.": "pt-b-734-ex1",
    "Gusto ninyo ng itlog ngayong linggo.": "pt-b-734-ex2",
    "Gusto nila ng gulay ngayon.": "pt-b-735-ex1",
    "Gusto nila ng prutas ngayon.": "pt-b-735-ex2",
    "Gusto nila ng mangga bukas.": "pt-b-736-ex1",
    "Gusto nila ng saging bukas.": "pt-b-736-ex2",
    "Gusto nila ng halo-halo mamaya.": "pt-b-737-ex1",
    "Gusto nila ng turon mamaya.": "pt-b-737-ex2",
    "Gusto nila ng lumpia ngayong umaga.": "pt-b-738-ex1",
    "Gusto nila ng sopas ngayong umaga.": "pt-b-738-ex2",
    "Gusto nila ng adobo ngayong hapon.": "pt-b-739-ex1",
    "Gusto nila ng sinigang ngayong hapon.": "pt-b-739-ex2",
    "Gusto nila ng pancit ngayong gabi.": "pt-b-740-ex1",
    "Gusto nila ng kanin ngayong gabi.": "pt-b-740-ex2",
    "Gusto nila ng pandesal bukas ng umaga.": "pt-b-741-ex1",
    "Gusto nila ng isda bukas ng umaga.": "pt-b-741-ex2",
    "Gusto nila ng manok sa Lunes.": "pt-b-742-ex1",
    "Gusto nila ng itlog sa Lunes.": "pt-b-742-ex2",
    "Gusto nila ng gulay sa Sabado.": "pt-b-743-ex1",
    "Gusto nila ng prutas sa Sabado.": "pt-b-743-ex2",
    "Gusto nila ng mangga ngayong linggo.": "pt-b-744-ex1",
    "Gusto nila ng saging ngayong linggo.": "pt-b-744-ex2",
    "Ayaw ko ng halo-halo ngayon.": "pt-b-745-ex1",
    "Ayaw ko ng turon ngayon.": "pt-b-745-ex2",
    "Ayaw ko ng lumpia bukas.": "pt-b-746-ex1",
    "Ayaw ko ng sopas bukas.": "pt-b-746-ex2",
    "Ayaw ko ng adobo mamaya.": "pt-b-747-ex1",
    "Ayaw ko ng sinigang mamaya.": "pt-b-747-ex2",
    "Ayaw ko ng pancit ngayong umaga.": "pt-b-748-ex1",
    "Ayaw ko ng kanin ngayong umaga.": "pt-b-748-ex2",
    "Ayaw ko ng pandesal ngayong hapon.": "pt-b-749-ex1",
    "Ayaw ko ng isda ngayong hapon.": "pt-b-749-ex2",
    "Ayaw ko ng manok ngayong gabi.": "pt-b-750-ex1",
    "Ayaw ko ng itlog ngayong gabi.": "pt-b-750-ex2",
    "Ayaw ko ng gulay bukas ng umaga.": "pt-b-751-ex1",
    "Ayaw ko ng prutas bukas ng umaga.": "pt-b-751-ex2",
    "Ayaw ko ng mangga sa Lunes.": "pt-b-752-ex1",
    "Ayaw ko ng saging sa Lunes.": "pt-b-752-ex2",
    "Ayaw ko ng halo-halo sa Sabado.": "pt-b-753-ex1",
    "Ayaw ko ng turon sa Sabado.": "pt-b-753-ex2",
    "Ayaw ko ng lumpia ngayong linggo.": "pt-b-754-ex1",
    "Ayaw ko ng sopas ngayong linggo.": "pt-b-754-ex2",
    "Ayaw mo ng adobo ngayon.": "pt-b-755-ex1",
    "Ayaw mo ng sinigang ngayon.": "pt-b-755-ex2",
    "Ayaw mo ng pancit bukas.": "pt-b-756-ex1",
    "Ayaw mo ng kanin bukas.": "pt-b-756-ex2",
    "Ayaw mo ng pandesal mamaya.": "pt-b-757-ex1",
    "Ayaw mo ng isda mamaya.": "pt-b-757-ex2",
    "Ayaw mo ng manok ngayong umaga.": "pt-b-758-ex1",
    "Ayaw mo ng itlog ngayong umaga.": "pt-b-758-ex2",
    "Ayaw mo ng gulay ngayong hapon.": "pt-b-759-ex1",
    "Ayaw mo ng prutas ngayong hapon.": "pt-b-759-ex2",
    "Ayaw mo ng mangga ngayong gabi.": "pt-b-760-ex1",
    "Ayaw mo ng saging ngayong gabi.": "pt-b-760-ex2",
    "Ayaw mo ng halo-halo bukas ng umaga.": "pt-b-761-ex1",
    "Ayaw mo ng turon bukas ng umaga.": "pt-b-761-ex2",
    "Ayaw mo ng lumpia sa Lunes.": "pt-b-762-ex1",
    "Ayaw mo ng sopas sa Lunes.": "pt-b-762-ex2",
    "Ayaw mo ng adobo sa Sabado.": "pt-b-763-ex1",
    "Ayaw mo ng sinigang sa Sabado.": "pt-b-763-ex2",
    "Ayaw mo ng pancit ngayong linggo.": "pt-b-764-ex1",
    "Ayaw mo ng kanin ngayong linggo.": "pt-b-764-ex2",
    "Ayaw niya ng pandesal ngayon.": "pt-b-765-ex1",
    "Ayaw niya ng isda ngayon.": "pt-b-765-ex2",
    "Ayaw niya ng manok bukas.": "pt-b-766-ex1",
    "Ayaw niya ng itlog bukas.": "pt-b-766-ex2",
    "Ayaw niya ng gulay mamaya.": "pt-b-767-ex1",
    "Ayaw niya ng prutas mamaya.": "pt-b-767-ex2",
    "Ayaw niya ng mangga ngayong umaga.": "pt-b-768-ex1",
    "Ayaw niya ng saging ngayong umaga.": "pt-b-768-ex2",
    "Ayaw niya ng halo-halo ngayong hapon.": "pt-b-769-ex1",
    "Ayaw niya ng turon ngayong hapon.": "pt-b-769-ex2",
    "Ayaw niya ng lumpia ngayong gabi.": "pt-b-770-ex1",
    "Ayaw niya ng sopas ngayong gabi.": "pt-b-770-ex2",
    "Ayaw niya ng adobo bukas ng umaga.": "pt-b-771-ex1",
    "Ayaw niya ng sinigang bukas ng umaga.": "pt-b-771-ex2",
    "Ayaw niya ng pancit sa Lunes.": "pt-b-772-ex1",
    "Ayaw niya ng kanin sa Lunes.": "pt-b-772-ex2",
    "Ayaw niya ng pandesal sa Sabado.": "pt-b-773-ex1",
    "Ayaw niya ng isda sa Sabado.": "pt-b-773-ex2",
    "Ayaw niya ng manok ngayong linggo.": "pt-b-774-ex1",
    "Ayaw niya ng itlog ngayong linggo.": "pt-b-774-ex2",
    "Ayaw namin ng gulay ngayon.": "pt-b-775-ex1",
    "Ayaw namin ng prutas ngayon.": "pt-b-775-ex2",
    "Ayaw namin ng mangga bukas.": "pt-b-776-ex1",
    "Ayaw namin ng saging bukas.": "pt-b-776-ex2",
    "Ayaw namin ng halo-halo mamaya.": "pt-b-777-ex1",
    "Ayaw namin ng turon mamaya.": "pt-b-777-ex2",
    "Ayaw namin ng lumpia ngayong umaga.": "pt-b-778-ex1",
    "Ayaw namin ng sopas ngayong umaga.": "pt-b-778-ex2",
    "Ayaw namin ng adobo ngayong hapon.": "pt-b-779-ex1",
    "Ayaw namin ng sinigang ngayong hapon.": "pt-b-779-ex2",
    "Ayaw namin ng pancit ngayong gabi.": "pt-b-780-ex1",
    "Ayaw namin ng kanin ngayong gabi.": "pt-b-780-ex2",
    "Ayaw namin ng pandesal bukas ng umaga.": "pt-b-781-ex1",
    "Ayaw namin ng isda bukas ng umaga.": "pt-b-781-ex2",
    "Ayaw namin ng manok sa Lunes.": "pt-b-782-ex1",
    "Ayaw namin ng itlog sa Lunes.": "pt-b-782-ex2",
    "Ayaw namin ng gulay sa Sabado.": "pt-b-783-ex1",
    "Ayaw namin ng prutas sa Sabado.": "pt-b-783-ex2",
    "Ayaw namin ng mangga ngayong linggo.": "pt-b-784-ex1",
    "Ayaw namin ng saging ngayong linggo.": "pt-b-784-ex2",
    "Ayaw natin ng halo-halo ngayon.": "pt-b-785-ex1",
    "Ayaw natin ng turon ngayon.": "pt-b-785-ex2",
    "Ayaw natin ng lumpia bukas.": "pt-b-786-ex1",
    "Ayaw natin ng sopas bukas.": "pt-b-786-ex2",
    "Ayaw natin ng adobo mamaya.": "pt-b-787-ex1",
    "Ayaw natin ng sinigang mamaya.": "pt-b-787-ex2",
    "Ayaw natin ng pancit ngayong umaga.": "pt-b-788-ex1",
    "Ayaw natin ng kanin ngayong umaga.": "pt-b-788-ex2",
    "Ayaw natin ng pandesal ngayong hapon.": "pt-b-789-ex1",
    "Ayaw natin ng isda ngayong hapon.": "pt-b-789-ex2",
    "Ayaw natin ng manok ngayong gabi.": "pt-b-790-ex1",
    "Ayaw natin ng itlog ngayong gabi.": "pt-b-790-ex2",
    "Ayaw natin ng gulay bukas ng umaga.": "pt-b-791-ex1",
    "Ayaw natin ng prutas bukas ng umaga.": "pt-b-791-ex2",
    "Ayaw natin ng mangga sa Lunes.": "pt-b-792-ex1",
    "Ayaw natin ng saging sa Lunes.": "pt-b-792-ex2",
    "Ayaw natin ng halo-halo sa Sabado.": "pt-b-793-ex1",
    "Ayaw natin ng turon sa Sabado.": "pt-b-793-ex2",
    "Ayaw natin ng lumpia ngayong linggo.": "pt-b-794-ex1",
    "Ayaw natin ng sopas ngayong linggo.": "pt-b-794-ex2",
    "Ayaw ninyo ng adobo ngayon.": "pt-b-795-ex1",
    "Ayaw ninyo ng sinigang ngayon.": "pt-b-795-ex2",
    "Ayaw ninyo ng pancit bukas.": "pt-b-796-ex1",
    "Ayaw ninyo ng kanin bukas.": "pt-b-796-ex2",
    "Ayaw ninyo ng pandesal mamaya.": "pt-b-797-ex1",
    "Ayaw ninyo ng isda mamaya.": "pt-b-797-ex2",
    "Ayaw ninyo ng manok ngayong umaga.": "pt-b-798-ex1",
    "Ayaw ninyo ng itlog ngayong umaga.": "pt-b-798-ex2",
    "Ayaw ninyo ng gulay ngayong hapon.": "pt-b-799-ex1",
    "Ayaw ninyo ng prutas ngayong hapon.": "pt-b-799-ex2",
    "Ayaw ninyo ng mangga ngayong gabi.": "pt-b-800-ex1",
    "Ayaw ninyo ng saging ngayong gabi.": "pt-b-800-ex2",
    "Ayaw ninyo ng halo-halo bukas ng umaga.": "pt-b-801-ex1",
    "Ayaw ninyo ng turon bukas ng umaga.": "pt-b-801-ex2",
    "Ayaw ninyo ng lumpia sa Lunes.": "pt-b-802-ex1",
    "Ayaw ninyo ng sopas sa Lunes.": "pt-b-802-ex2",
    "Ayaw ninyo ng adobo sa Sabado.": "pt-b-803-ex1",
    "Ayaw ninyo ng sinigang sa Sabado.": "pt-b-803-ex2",
    "Ayaw ninyo ng pancit ngayong linggo.": "pt-b-804-ex1",
    "Ayaw ninyo ng kanin ngayong linggo.": "pt-b-804-ex2",
    "Ayaw nila ng pandesal ngayon.": "pt-b-805-ex1",
    "Ayaw nila ng isda ngayon.": "pt-b-805-ex2",
    "Ayaw nila ng manok bukas.": "pt-b-806-ex1",
    "Ayaw nila ng itlog bukas.": "pt-b-806-ex2",
    "Ayaw nila ng gulay mamaya.": "pt-b-807-ex1",
    "Ayaw nila ng prutas mamaya.": "pt-b-807-ex2",
    "Ayaw nila ng mangga ngayong umaga.": "pt-b-808-ex1",
    "Ayaw nila ng saging ngayong umaga.": "pt-b-808-ex2",
    "Ayaw nila ng halo-halo ngayong hapon.": "pt-b-809-ex1",
    "Ayaw nila ng turon ngayong hapon.": "pt-b-809-ex2",
    "Ayaw nila ng lumpia ngayong gabi.": "pt-b-810-ex1",
    "Ayaw nila ng sopas ngayong gabi.": "pt-b-810-ex2",
    "Ayaw nila ng adobo bukas ng umaga.": "pt-b-811-ex1",
    "Ayaw nila ng sinigang bukas ng umaga.": "pt-b-811-ex2",
    "Ayaw nila ng pancit sa Lunes.": "pt-b-812-ex1",
    "Ayaw nila ng kanin sa Lunes.": "pt-b-812-ex2",
    "Ayaw nila ng pandesal sa Sabado.": "pt-b-813-ex1",
    "Ayaw nila ng isda sa Sabado.": "pt-b-813-ex2",
    "Ayaw nila ng manok ngayong linggo.": "pt-b-814-ex1",
    "Ayaw nila ng itlog ngayong linggo.": "pt-b-814-ex2",
    "Gusto kong kumain ngayon.": "pt-b-815-ex1",
    "Gusto kong kumain bukas.": "pt-b-815-ex2",
    "Gusto kong uminom mamaya.": "pt-b-816-ex1",
    "Gusto kong uminom ngayong gabi.": "pt-b-816-ex2",
    "Gusto kong matulog bukas ng umaga.": "pt-b-817-ex1",
    "Gusto kong matulog ngayong hapon.": "pt-b-817-ex2",
    "Gusto kong bumangon ngayon.": "pt-b-818-ex1",
    "Gusto kong bumangon bukas.": "pt-b-818-ex2",
    "Gusto kong tumakbo mamaya.": "pt-b-819-ex1",
    "Gusto kong tumakbo ngayong gabi.": "pt-b-819-ex2",
    "Gusto kong maglakad bukas ng umaga.": "pt-b-820-ex1",
    "Gusto kong maglakad ngayong hapon.": "pt-b-820-ex2",
    "Gusto kong sumakay ngayon.": "pt-b-821-ex1",
    "Gusto kong sumakay bukas.": "pt-b-821-ex2",
    "Gusto kong umuwi mamaya.": "pt-b-822-ex1",
    "Gusto kong umuwi ngayong gabi.": "pt-b-822-ex2",
    "Gusto kong pumasok bukas ng umaga.": "pt-b-823-ex1",
    "Gusto kong pumasok ngayong hapon.": "pt-b-823-ex2",
    "Gusto kong lumabas ngayon.": "pt-b-824-ex1",
    "Gusto kong lumabas bukas.": "pt-b-824-ex2",
    "Gusto kong tumawag mamaya.": "pt-b-825-ex1",
    "Gusto kong tumawag ngayong gabi.": "pt-b-825-ex2",
    "Gusto kong magbasa bukas ng umaga.": "pt-b-826-ex1",
    "Gusto kong magbasa ngayong hapon.": "pt-b-826-ex2",
    "Gusto kong magsulat ngayon.": "pt-b-827-ex1",
    "Gusto kong magsulat bukas.": "pt-b-827-ex2",
    "Gusto kong mag-aral mamaya.": "pt-b-828-ex1",
    "Gusto kong mag-aral ngayong gabi.": "pt-b-828-ex2",
    "Gusto kong magtrabaho bukas ng umaga.": "pt-b-829-ex1",
    "Gusto kong magtrabaho ngayong hapon.": "pt-b-829-ex2",
    "Gusto kong maglaro ngayon.": "pt-b-830-ex1",
    "Gusto kong maglaro bukas.": "pt-b-830-ex2",
    "Gusto kong kumanta mamaya.": "pt-b-831-ex1",
    "Gusto kong kumanta ngayong gabi.": "pt-b-831-ex2",
    "Gusto kong sumayaw bukas ng umaga.": "pt-b-832-ex1",
    "Gusto kong sumayaw ngayong hapon.": "pt-b-832-ex2",
    "Gusto kong magluto ngayon.": "pt-b-833-ex1",
    "Gusto kong magluto bukas.": "pt-b-833-ex2",
    "Gusto kong maglinis mamaya.": "pt-b-834-ex1",
    "Gusto kong maglinis ngayong gabi.": "pt-b-834-ex2",
    "Gusto kong maglaba bukas ng umaga.": "pt-b-835-ex1",
    "Gusto kong maglaba ngayong hapon.": "pt-b-835-ex2",
    "Gusto kong bumili ngayon.": "pt-b-836-ex1",
    "Gusto kong bumili bukas.": "pt-b-836-ex2",
    "Gusto kong magbayad mamaya.": "pt-b-837-ex1",
    "Gusto kong magbayad ngayong gabi.": "pt-b-837-ex2",
    "Gusto kong maghintay bukas ng umaga.": "pt-b-838-ex1",
    "Gusto kong maghintay ngayong hapon.": "pt-b-838-ex2",
    "Gusto kong magpahinga ngayon.": "pt-b-839-ex1",
    "Gusto kong magpahinga bukas.": "pt-b-839-ex2",
    "Gusto kong tumulong mamaya.": "pt-b-840-ex1",
    "Gusto kong tumulong ngayong gabi.": "pt-b-840-ex2",
    "Gusto kong magtanong bukas ng umaga.": "pt-b-841-ex1",
    "Gusto kong magtanong ngayong hapon.": "pt-b-841-ex2",
    "Gusto kong sumagot ngayon.": "pt-b-842-ex1",
    "Gusto kong sumagot bukas.": "pt-b-842-ex2",
    "Gusto mong kumain mamaya.": "pt-b-843-ex1",
    "Gusto mong kumain ngayong gabi.": "pt-b-843-ex2",
    "Gusto mong uminom bukas ng umaga.": "pt-b-844-ex1",
    "Gusto mong uminom ngayong hapon.": "pt-b-844-ex2",
    "Gusto mong matulog ngayon.": "pt-b-845-ex1",
    "Gusto mong matulog bukas.": "pt-b-845-ex2",
    "Gusto mong bumangon mamaya.": "pt-b-846-ex1",
    "Gusto mong bumangon ngayong gabi.": "pt-b-846-ex2",
    "Gusto mong tumakbo bukas ng umaga.": "pt-b-847-ex1",
    "Gusto mong tumakbo ngayong hapon.": "pt-b-847-ex2",
    "Gusto mong maglakad ngayon.": "pt-b-848-ex1",
    "Gusto mong maglakad bukas.": "pt-b-848-ex2",
    "Gusto mong sumakay mamaya.": "pt-b-849-ex1",
    "Gusto mong sumakay ngayong gabi.": "pt-b-849-ex2",
    "Gusto mong umuwi bukas ng umaga.": "pt-b-850-ex1",
    "Gusto mong umuwi ngayong hapon.": "pt-b-850-ex2",
    "Gusto mong pumasok ngayon.": "pt-b-851-ex1",
    "Gusto mong pumasok bukas.": "pt-b-851-ex2",
    "Gusto mong lumabas mamaya.": "pt-b-852-ex1",
    "Gusto mong lumabas ngayong gabi.": "pt-b-852-ex2",
    "Gusto mong tumawag bukas ng umaga.": "pt-b-853-ex1",
    "Gusto mong tumawag ngayong hapon.": "pt-b-853-ex2",
    "Gusto mong magbasa ngayon.": "pt-b-854-ex1",
    "Gusto mong magbasa bukas.": "pt-b-854-ex2",
    "Gusto mong magsulat mamaya.": "pt-b-855-ex1",
    "Gusto mong magsulat ngayong gabi.": "pt-b-855-ex2",
    "Gusto mong mag-aral bukas ng umaga.": "pt-b-856-ex1",
    "Gusto mong mag-aral ngayong hapon.": "pt-b-856-ex2",
    "Gusto mong magtrabaho ngayon.": "pt-b-857-ex1",
    "Gusto mong magtrabaho bukas.": "pt-b-857-ex2",
    "Gusto mong maglaro mamaya.": "pt-b-858-ex1",
    "Gusto mong maglaro ngayong gabi.": "pt-b-858-ex2",
    "Gusto mong kumanta bukas ng umaga.": "pt-b-859-ex1",
    "Gusto mong kumanta ngayong hapon.": "pt-b-859-ex2",
    "Gusto mong sumayaw ngayon.": "pt-b-860-ex1",
    "Gusto mong sumayaw bukas.": "pt-b-860-ex2",
    "Gusto mong magluto mamaya.": "pt-b-861-ex1",
    "Gusto mong magluto ngayong gabi.": "pt-b-861-ex2",
    "Gusto mong maglinis bukas ng umaga.": "pt-b-862-ex1",
    "Gusto mong maglinis ngayong hapon.": "pt-b-862-ex2",
    "Gusto mong maglaba ngayon.": "pt-b-863-ex1",
    "Gusto mong maglaba bukas.": "pt-b-863-ex2",
    "Gusto mong bumili mamaya.": "pt-b-864-ex1",
    "Gusto mong bumili ngayong gabi.": "pt-b-864-ex2",
    "Gusto mong magbayad bukas ng umaga.": "pt-b-865-ex1",
    "Gusto mong magbayad ngayong hapon.": "pt-b-865-ex2",
    "Gusto mong maghintay ngayon.": "pt-b-866-ex1",
    "Gusto mong maghintay bukas.": "pt-b-866-ex2",
    "Gusto mong magpahinga mamaya.": "pt-b-867-ex1",
    "Gusto mong magpahinga ngayong gabi.": "pt-b-867-ex2",
    "Gusto mong tumulong bukas ng umaga.": "pt-b-868-ex1",
    "Gusto mong tumulong ngayong hapon.": "pt-b-868-ex2",
    "Gusto mong magtanong ngayon.": "pt-b-869-ex1",
    "Gusto mong magtanong bukas.": "pt-b-869-ex2",
    "Gusto mong sumagot mamaya.": "pt-b-870-ex1",
    "Gusto mong sumagot ngayong gabi.": "pt-b-870-ex2",
    "Gusto niyang kumain bukas ng umaga.": "pt-b-871-ex1",
    "Gusto niyang kumain ngayong hapon.": "pt-b-871-ex2",
    "Gusto niyang uminom ngayon.": "pt-b-872-ex1",
    "Gusto niyang uminom bukas.": "pt-b-872-ex2",
    "Gusto niyang matulog mamaya.": "pt-b-873-ex1",
    "Gusto niyang matulog ngayong gabi.": "pt-b-873-ex2",
    "Gusto niyang bumangon bukas ng umaga.": "pt-b-874-ex1",
    "Gusto niyang bumangon ngayong hapon.": "pt-b-874-ex2",
    "Gusto niyang tumakbo ngayon.": "pt-b-875-ex1",
    "Gusto niyang tumakbo bukas.": "pt-b-875-ex2",
    "Gusto niyang maglakad mamaya.": "pt-b-876-ex1",
    "Gusto niyang maglakad ngayong gabi.": "pt-b-876-ex2",
    "Gusto niyang sumakay bukas ng umaga.": "pt-b-877-ex1",
    "Gusto niyang sumakay ngayong hapon.": "pt-b-877-ex2",
    "Gusto niyang umuwi ngayon.": "pt-b-878-ex1",
    "Gusto niyang umuwi bukas.": "pt-b-878-ex2",
    "Gusto niyang pumasok mamaya.": "pt-b-879-ex1",
    "Gusto niyang pumasok ngayong gabi.": "pt-b-879-ex2",
    "Gusto niyang lumabas bukas ng umaga.": "pt-b-880-ex1",
    "Gusto niyang lumabas ngayong hapon.": "pt-b-880-ex2",
    "Gusto niyang tumawag ngayon.": "pt-b-881-ex1",
    "Gusto niyang tumawag bukas.": "pt-b-881-ex2",
    "Gusto niyang magbasa mamaya.": "pt-b-882-ex1",
    "Gusto niyang magbasa ngayong gabi.": "pt-b-882-ex2",
    "Gusto niyang magsulat bukas ng umaga.": "pt-b-883-ex1",
    "Gusto niyang magsulat ngayong hapon.": "pt-b-883-ex2",
    "Gusto niyang mag-aral ngayon.": "pt-b-884-ex1",
    "Gusto niyang mag-aral bukas.": "pt-b-884-ex2",
    "Gusto niyang magtrabaho mamaya.": "pt-b-885-ex1",
    "Gusto niyang magtrabaho ngayong gabi.": "pt-b-885-ex2",
    "Gusto niyang maglaro bukas ng umaga.": "pt-b-886-ex1",
    "Gusto niyang maglaro ngayong hapon.": "pt-b-886-ex2",
    "Gusto niyang kumanta ngayon.": "pt-b-887-ex1",
    "Gusto niyang kumanta bukas.": "pt-b-887-ex2",
    "Gusto niyang sumayaw mamaya.": "pt-b-888-ex1",
    "Gusto niyang sumayaw ngayong gabi.": "pt-b-888-ex2",
    "Gusto niyang magluto bukas ng umaga.": "pt-b-889-ex1",
    "Gusto niyang magluto ngayong hapon.": "pt-b-889-ex2",
    "Gusto niyang maglinis ngayon.": "pt-b-890-ex1",
    "Gusto niyang maglinis bukas.": "pt-b-890-ex2",
    "Gusto niyang maglaba mamaya.": "pt-b-891-ex1",
    "Gusto niyang maglaba ngayong gabi.": "pt-b-891-ex2",
    "Gusto niyang bumili bukas ng umaga.": "pt-b-892-ex1",
    "Gusto niyang bumili ngayong hapon.": "pt-b-892-ex2",
    "Gusto niyang magbayad ngayon.": "pt-b-893-ex1",
    "Gusto niyang magbayad bukas.": "pt-b-893-ex2",
    "Gusto niyang maghintay mamaya.": "pt-b-894-ex1",
    "Gusto niyang maghintay ngayong gabi.": "pt-b-894-ex2",
    "Gusto niyang magpahinga bukas ng umaga.": "pt-b-895-ex1",
    "Gusto niyang magpahinga ngayong hapon.": "pt-b-895-ex2",
    "Gusto niyang tumulong ngayon.": "pt-b-896-ex1",
    "Gusto niyang tumulong bukas.": "pt-b-896-ex2",
    "Gusto niyang magtanong mamaya.": "pt-b-897-ex1",
    "Gusto niyang magtanong ngayong gabi.": "pt-b-897-ex2",
    "Gusto niyang sumagot bukas ng umaga.": "pt-b-898-ex1",
    "Gusto niyang sumagot ngayong hapon.": "pt-b-898-ex2",
    "Gusto naming kumain ngayon.": "pt-b-899-ex1",
    "Gusto naming kumain bukas.": "pt-b-899-ex2",
    "Gusto naming uminom mamaya.": "pt-b-900-ex1",
    "Gusto naming uminom ngayong gabi.": "pt-b-900-ex2",
    "Gusto naming matulog bukas ng umaga.": "pt-b-901-ex1",
    "Gusto naming matulog ngayong hapon.": "pt-b-901-ex2",
    "Gusto naming bumangon ngayon.": "pt-b-902-ex1",
    "Gusto naming bumangon bukas.": "pt-b-902-ex2",
    "Gusto naming tumakbo mamaya.": "pt-b-903-ex1",
    "Gusto naming tumakbo ngayong gabi.": "pt-b-903-ex2",
    "Gusto naming maglakad bukas ng umaga.": "pt-b-904-ex1",
    "Gusto naming maglakad ngayong hapon.": "pt-b-904-ex2",
    "Gusto naming sumakay ngayon.": "pt-b-905-ex1",
    "Gusto naming sumakay bukas.": "pt-b-905-ex2",
    "Gusto naming umuwi mamaya.": "pt-b-906-ex1",
    "Gusto naming umuwi ngayong gabi.": "pt-b-906-ex2",
    "Gusto naming pumasok bukas ng umaga.": "pt-b-907-ex1",
    "Gusto naming pumasok ngayong hapon.": "pt-b-907-ex2",
    "Gusto naming lumabas ngayon.": "pt-b-908-ex1",
    "Gusto naming lumabas bukas.": "pt-b-908-ex2",
    "Gusto naming tumawag mamaya.": "pt-b-909-ex1",
    "Gusto naming tumawag ngayong gabi.": "pt-b-909-ex2",
    "Gusto naming magbasa bukas ng umaga.": "pt-b-910-ex1",
    "Gusto naming magbasa ngayong hapon.": "pt-b-910-ex2",
    "Gusto naming magsulat ngayon.": "pt-b-911-ex1",
    "Gusto naming magsulat bukas.": "pt-b-911-ex2",
    "Gusto naming mag-aral mamaya.": "pt-b-912-ex1",
    "Gusto naming mag-aral ngayong gabi.": "pt-b-912-ex2",
    "Gusto naming magtrabaho bukas ng umaga.": "pt-b-913-ex1",
    "Gusto naming magtrabaho ngayong hapon.": "pt-b-913-ex2",
    "Gusto naming maglaro ngayon.": "pt-b-914-ex1",
    "Gusto naming maglaro bukas.": "pt-b-914-ex2",
    "Gusto naming kumanta mamaya.": "pt-b-915-ex1",
    "Gusto naming kumanta ngayong gabi.": "pt-b-915-ex2",
    "Gusto naming sumayaw bukas ng umaga.": "pt-b-916-ex1",
    "Gusto naming sumayaw ngayong hapon.": "pt-b-916-ex2",
    "Gusto naming magluto ngayon.": "pt-b-917-ex1",
    "Gusto naming magluto bukas.": "pt-b-917-ex2",
    "Gusto naming maglinis mamaya.": "pt-b-918-ex1",
    "Gusto naming maglinis ngayong gabi.": "pt-b-918-ex2",
    "Gusto naming maglaba bukas ng umaga.": "pt-b-919-ex1",
    "Gusto naming maglaba ngayong hapon.": "pt-b-919-ex2",
    "Gusto naming bumili ngayon.": "pt-b-920-ex1",
    "Gusto naming bumili bukas.": "pt-b-920-ex2",
    "Gusto naming magbayad mamaya.": "pt-b-921-ex1",
    "Gusto naming magbayad ngayong gabi.": "pt-b-921-ex2",
    "Gusto naming maghintay bukas ng umaga.": "pt-b-922-ex1",
    "Gusto naming maghintay ngayong hapon.": "pt-b-922-ex2",
    "Gusto naming magpahinga ngayon.": "pt-b-923-ex1",
    "Gusto naming magpahinga bukas.": "pt-b-923-ex2",
    "Gusto naming tumulong mamaya.": "pt-b-924-ex1",
    "Gusto naming tumulong ngayong gabi.": "pt-b-924-ex2",
    "Gusto naming magtanong bukas ng umaga.": "pt-b-925-ex1",
    "Gusto naming magtanong ngayong hapon.": "pt-b-925-ex2",
    "Gusto naming sumagot ngayon.": "pt-b-926-ex1",
    "Gusto naming sumagot bukas.": "pt-b-926-ex2",
    "Gusto nating kumain mamaya.": "pt-b-927-ex1",
    "Gusto nating kumain ngayong gabi.": "pt-b-927-ex2",
    "Gusto nating uminom bukas ng umaga.": "pt-b-928-ex1",
    "Gusto nating uminom ngayong hapon.": "pt-b-928-ex2",
    "Gusto nating matulog ngayon.": "pt-b-929-ex1",
    "Gusto nating matulog bukas.": "pt-b-929-ex2",
    "Gusto nating bumangon mamaya.": "pt-b-930-ex1",
    "Gusto nating bumangon ngayong gabi.": "pt-b-930-ex2",
    "Gusto nating tumakbo bukas ng umaga.": "pt-b-931-ex1",
    "Gusto nating tumakbo ngayong hapon.": "pt-b-931-ex2",
    "Gusto nating maglakad ngayon.": "pt-b-932-ex1",
    "Gusto nating maglakad bukas.": "pt-b-932-ex2",
    "Gusto nating sumakay mamaya.": "pt-b-933-ex1",
    "Gusto nating sumakay ngayong gabi.": "pt-b-933-ex2",
    "Gusto nating umuwi bukas ng umaga.": "pt-b-934-ex1",
    "Gusto nating umuwi ngayong hapon.": "pt-b-934-ex2",
    "Gusto nating pumasok ngayon.": "pt-b-935-ex1",
    "Gusto nating pumasok bukas.": "pt-b-935-ex2",
    "Gusto nating lumabas mamaya.": "pt-b-936-ex1",
    "Gusto nating lumabas ngayong gabi.": "pt-b-936-ex2",
    "Gusto nating tumawag bukas ng umaga.": "pt-b-937-ex1",
    "Gusto nating tumawag ngayong hapon.": "pt-b-937-ex2",
    "Gusto nating magbasa ngayon.": "pt-b-938-ex1",
    "Gusto nating magbasa bukas.": "pt-b-938-ex2",
    "Gusto nating magsulat mamaya.": "pt-b-939-ex1",
    "Gusto nating magsulat ngayong gabi.": "pt-b-939-ex2",
    "Gusto nating mag-aral bukas ng umaga.": "pt-b-940-ex1",
    "Gusto nating mag-aral ngayong hapon.": "pt-b-940-ex2",
    "Gusto nating magtrabaho ngayon.": "pt-b-941-ex1",
    "Gusto nating magtrabaho bukas.": "pt-b-941-ex2",
    "Gusto nating maglaro mamaya.": "pt-b-942-ex1",
    "Gusto nating maglaro ngayong gabi.": "pt-b-942-ex2",
    "Gusto nating kumanta bukas ng umaga.": "pt-b-943-ex1",
    "Gusto nating kumanta ngayong hapon.": "pt-b-943-ex2",
    "Gusto nating sumayaw ngayon.": "pt-b-944-ex1",
    "Gusto nating sumayaw bukas.": "pt-b-944-ex2",
    "Gusto nating magluto mamaya.": "pt-b-945-ex1",
    "Gusto nating magluto ngayong gabi.": "pt-b-945-ex2",
    "Gusto nating maglinis bukas ng umaga.": "pt-b-946-ex1",
    "Gusto nating maglinis ngayong hapon.": "pt-b-946-ex2",
    "Gusto nating maglaba ngayon.": "pt-b-947-ex1",
    "Gusto nating maglaba bukas.": "pt-b-947-ex2",
    "Gusto nating bumili mamaya.": "pt-b-948-ex1",
    "Gusto nating bumili ngayong gabi.": "pt-b-948-ex2",
    "Gusto nating magbayad bukas ng umaga.": "pt-b-949-ex1",
    "Gusto nating magbayad ngayong hapon.": "pt-b-949-ex2",
    "Gusto nating maghintay ngayon.": "pt-b-950-ex1",
    "Gusto nating maghintay bukas.": "pt-b-950-ex2",
    "Gusto nating magpahinga mamaya.": "pt-b-951-ex1",
    "Gusto nating magpahinga ngayong gabi.": "pt-b-951-ex2",
    "Gusto nating tumulong bukas ng umaga.": "pt-b-952-ex1",
    "Gusto nating tumulong ngayong hapon.": "pt-b-952-ex2",
    "Gusto nating magtanong ngayon.": "pt-b-953-ex1",
    "Gusto nating magtanong bukas.": "pt-b-953-ex2",
    "Gusto nating sumagot mamaya.": "pt-b-954-ex1",
    "Gusto nating sumagot ngayong gabi.": "pt-b-954-ex2",
    "Gusto ninyong kumain bukas ng umaga.": "pt-b-955-ex1",
    "Gusto ninyong kumain ngayong hapon.": "pt-b-955-ex2",
    "Gusto ninyong uminom ngayon.": "pt-b-956-ex1",
    "Gusto ninyong uminom bukas.": "pt-b-956-ex2",
    "Gusto ninyong matulog mamaya.": "pt-b-957-ex1",
    "Gusto ninyong matulog ngayong gabi.": "pt-b-957-ex2",
    "Gusto ninyong bumangon bukas ng umaga.": "pt-b-958-ex1",
    "Gusto ninyong bumangon ngayong hapon.": "pt-b-958-ex2",
    "Gusto ninyong tumakbo ngayon.": "pt-b-959-ex1",
    "Gusto ninyong tumakbo bukas.": "pt-b-959-ex2",
    "Gusto ninyong maglakad mamaya.": "pt-b-960-ex1",
    "Gusto ninyong maglakad ngayong gabi.": "pt-b-960-ex2",
    "Gusto ninyong sumakay bukas ng umaga.": "pt-b-961-ex1",
    "Gusto ninyong sumakay ngayong hapon.": "pt-b-961-ex2",
    "Gusto ninyong umuwi ngayon.": "pt-b-962-ex1",
    "Gusto ninyong umuwi bukas.": "pt-b-962-ex2",
    "Gusto ninyong pumasok mamaya.": "pt-b-963-ex1",
    "Gusto ninyong pumasok ngayong gabi.": "pt-b-963-ex2",
    "Gusto ninyong lumabas bukas ng umaga.": "pt-b-964-ex1",
    "Gusto ninyong lumabas ngayong hapon.": "pt-b-964-ex2",
    "Gusto ninyong tumawag ngayon.": "pt-b-965-ex1",
    "Gusto ninyong tumawag bukas.": "pt-b-965-ex2",
    "Gusto ninyong magbasa mamaya.": "pt-b-966-ex1",
    "Gusto ninyong magbasa ngayong gabi.": "pt-b-966-ex2",
    "Gusto ninyong magsulat bukas ng umaga.": "pt-b-967-ex1",
    "Gusto ninyong magsulat ngayong hapon.": "pt-b-967-ex2",
    "Gusto ninyong mag-aral ngayon.": "pt-b-968-ex1",
    "Gusto ninyong mag-aral bukas.": "pt-b-968-ex2",
    "Gusto ninyong magtrabaho mamaya.": "pt-b-969-ex1",
    "Gusto ninyong magtrabaho ngayong gabi.": "pt-b-969-ex2",
    "Gusto ninyong maglaro bukas ng umaga.": "pt-b-970-ex1",
    "Gusto ninyong maglaro ngayong hapon.": "pt-b-970-ex2",
    "Gusto ninyong kumanta ngayon.": "pt-b-971-ex1",
    "Gusto ninyong kumanta bukas.": "pt-b-971-ex2",
    "Gusto ninyong sumayaw mamaya.": "pt-b-972-ex1",
    "Gusto ninyong sumayaw ngayong gabi.": "pt-b-972-ex2",
    "Gusto ninyong magluto bukas ng umaga.": "pt-b-973-ex1",
    "Gusto ninyong magluto ngayong hapon.": "pt-b-973-ex2",
    "Gusto ninyong maglinis ngayon.": "pt-b-974-ex1",
    "Gusto ninyong maglinis bukas.": "pt-b-974-ex2",
    "Gusto ninyong maglaba mamaya.": "pt-b-975-ex1",
    "Gusto ninyong maglaba ngayong gabi.": "pt-b-975-ex2",
    "Gusto ninyong bumili bukas ng umaga.": "pt-b-976-ex1",
    "Gusto ninyong bumili ngayong hapon.": "pt-b-976-ex2",
    "Gusto ninyong magbayad ngayon.": "pt-b-977-ex1",
    "Gusto ninyong magbayad bukas.": "pt-b-977-ex2",
    "Gusto ninyong maghintay mamaya.": "pt-b-978-ex1",
    "Gusto ninyong maghintay ngayong gabi.": "pt-b-978-ex2",
    "Gusto ninyong magpahinga bukas ng umaga.": "pt-b-979-ex1",
    "Gusto ninyong magpahinga ngayong hapon.": "pt-b-979-ex2",
    "Gusto ninyong tumulong ngayon.": "pt-b-980-ex1",
    "Gusto ninyong tumulong bukas.": "pt-b-980-ex2",
    "Gusto ninyong magtanong mamaya.": "pt-b-981-ex1",
    "Gusto ninyong magtanong ngayong gabi.": "pt-b-981-ex2",
    "Gusto ninyong sumagot bukas ng umaga.": "pt-b-982-ex1",
    "Gusto ninyong sumagot ngayong hapon.": "pt-b-982-ex2",
    "Gusto nilang kumain ngayon.": "pt-b-983-ex1",
    "Gusto nilang kumain bukas.": "pt-b-983-ex2",
    "Gusto nilang uminom mamaya.": "pt-b-984-ex1",
    "Gusto nilang uminom ngayong gabi.": "pt-b-984-ex2",
    "Gusto nilang matulog bukas ng umaga.": "pt-b-985-ex1",
    "Gusto nilang matulog ngayong hapon.": "pt-b-985-ex2",
    "Gusto nilang bumangon ngayon.": "pt-b-986-ex1",
    "Gusto nilang bumangon bukas.": "pt-b-986-ex2",
    "Gusto nilang tumakbo mamaya.": "pt-b-987-ex1",
    "Gusto nilang tumakbo ngayong gabi.": "pt-b-987-ex2",
    "Gusto nilang maglakad bukas ng umaga.": "pt-b-988-ex1",
    "Gusto nilang maglakad ngayong hapon.": "pt-b-988-ex2",
    "Gusto nilang sumakay ngayon.": "pt-b-989-ex1",
    "Gusto nilang sumakay bukas.": "pt-b-989-ex2",
    "Gusto nilang umuwi mamaya.": "pt-b-990-ex1",
    "Gusto nilang umuwi ngayong gabi.": "pt-b-990-ex2",
    "Gusto nilang pumasok bukas ng umaga.": "pt-b-991-ex1",
    "Gusto nilang pumasok ngayong hapon.": "pt-b-991-ex2",
    "Gusto nilang lumabas ngayon.": "pt-b-992-ex1",
    "Gusto nilang lumabas bukas.": "pt-b-992-ex2",
    "Gusto nilang tumawag mamaya.": "pt-b-993-ex1",
    "Gusto nilang tumawag ngayong gabi.": "pt-b-993-ex2",
    "Gusto nilang magbasa bukas ng umaga.": "pt-b-994-ex1",
    "Gusto nilang magbasa ngayong hapon.": "pt-b-994-ex2",
    "Gusto nilang magsulat ngayon.": "pt-b-995-ex1",
    "Gusto nilang magsulat bukas.": "pt-b-995-ex2",
    "Gusto nilang mag-aral mamaya.": "pt-b-996-ex1",
    "Gusto nilang mag-aral ngayong gabi.": "pt-b-996-ex2",
    "Gusto nilang magtrabaho bukas ng umaga.": "pt-b-997-ex1",
    "Gusto nilang magtrabaho ngayong hapon.": "pt-b-997-ex2",
    "Gusto nilang maglaro ngayon.": "pt-b-998-ex1",
    "Gusto nilang maglaro bukas.": "pt-b-998-ex2",
    "Gusto nilang kumanta mamaya.": "pt-b-999-ex1",
    "Gusto nilang kumanta ngayong gabi.": "pt-b-999-ex2",
    "Gusto nilang sumayaw bukas ng umaga.": "pt-b-1000-ex1",
    "Gusto nilang sumayaw ngayong hapon.": "pt-b-1000-ex2",
    "Gusto nilang magluto ngayon.": "pt-b-1001-ex1",
    "Gusto nilang magluto bukas.": "pt-b-1001-ex2",
    "Gusto nilang maglinis mamaya.": "pt-b-1002-ex1",
    "Gusto nilang maglinis ngayong gabi.": "pt-b-1002-ex2",
    "Gusto nilang maglaba bukas ng umaga.": "pt-b-1003-ex1",
    "Gusto nilang maglaba ngayong hapon.": "pt-b-1003-ex2",
    "Gusto nilang bumili ngayon.": "pt-b-1004-ex1",
    "Gusto nilang bumili bukas.": "pt-b-1004-ex2",
    "Gusto nilang magbayad mamaya.": "pt-b-1005-ex1",
    "Gusto nilang magbayad ngayong gabi.": "pt-b-1005-ex2",
    "Gusto nilang maghintay bukas ng umaga.": "pt-b-1006-ex1",
    "Gusto nilang maghintay ngayong hapon.": "pt-b-1006-ex2",
    "Gusto nilang magpahinga ngayon.": "pt-b-1007-ex1",
    "Gusto nilang magpahinga bukas.": "pt-b-1007-ex2",
    "Gusto nilang tumulong mamaya.": "pt-b-1008-ex1",
    "Gusto nilang tumulong ngayong gabi.": "pt-b-1008-ex2",
    "Gusto nilang magtanong bukas ng umaga.": "pt-b-1009-ex1",
    "Gusto nilang magtanong ngayong hapon.": "pt-b-1009-ex2",
    "Gusto nilang sumagot ngayon.": "pt-b-1010-ex1",
    "Gusto nilang sumagot bukas.": "pt-b-1010-ex2",
    "Kailangan kong kumain mamaya.": "pt-b-1011-ex1",
    "Kailangan kong kumain ngayong gabi.": "pt-b-1011-ex2",
    "Kailangan kong uminom bukas ng umaga.": "pt-b-1012-ex1",
    "Kailangan kong uminom ngayong hapon.": "pt-b-1012-ex2",
    "Kailangan kong matulog ngayon.": "pt-b-1013-ex1",
    "Kailangan kong matulog bukas.": "pt-b-1013-ex2",
    "Kailangan kong bumangon mamaya.": "pt-b-1014-ex1",
    "Kailangan kong bumangon ngayong gabi.": "pt-b-1014-ex2",
    "Kailangan kong tumakbo bukas ng umaga.": "pt-b-1015-ex1",
    "Kailangan kong tumakbo ngayong hapon.": "pt-b-1015-ex2",
    "Kailangan kong maglakad ngayon.": "pt-b-1016-ex1",
    "Kailangan kong maglakad bukas.": "pt-b-1016-ex2",
    "Kailangan kong sumakay mamaya.": "pt-b-1017-ex1",
    "Kailangan kong sumakay ngayong gabi.": "pt-b-1017-ex2",
    "Kailangan kong umuwi bukas ng umaga.": "pt-b-1018-ex1",
    "Kailangan kong umuwi ngayong hapon.": "pt-b-1018-ex2",
    "Kailangan kong pumasok ngayon.": "pt-b-1019-ex1",
    "Kailangan kong pumasok bukas.": "pt-b-1019-ex2",
    "Kailangan kong lumabas mamaya.": "pt-b-1020-ex1",
    "Kailangan kong lumabas ngayong gabi.": "pt-b-1020-ex2",
    "Kailangan kong tumawag bukas ng umaga.": "pt-b-1021-ex1",
    "Kailangan kong tumawag ngayong hapon.": "pt-b-1021-ex2",
    "Kailangan kong magbasa ngayon.": "pt-b-1022-ex1",
    "Kailangan kong magbasa bukas.": "pt-b-1022-ex2",
    "Kailangan kong magsulat mamaya.": "pt-b-1023-ex1",
    "Kailangan kong magsulat ngayong gabi.": "pt-b-1023-ex2",
    "Kailangan kong mag-aral bukas ng umaga.": "pt-b-1024-ex1",
    "Kailangan kong mag-aral ngayong hapon.": "pt-b-1024-ex2",
    "Kailangan kong magtrabaho ngayon.": "pt-b-1025-ex1",
    "Kailangan kong magtrabaho bukas.": "pt-b-1025-ex2",
    "Kailangan kong maglaro mamaya.": "pt-b-1026-ex1",
    "Kailangan kong maglaro ngayong gabi.": "pt-b-1026-ex2",
    "Kailangan kong kumanta bukas ng umaga.": "pt-b-1027-ex1",
    "Kailangan kong kumanta ngayong hapon.": "pt-b-1027-ex2",
    "Kailangan kong sumayaw ngayon.": "pt-b-1028-ex1",
    "Kailangan kong sumayaw bukas.": "pt-b-1028-ex2",
    "Kailangan kong magluto mamaya.": "pt-b-1029-ex1",
    "Kailangan kong magluto ngayong gabi.": "pt-b-1029-ex2",
    "Kailangan kong maglinis bukas ng umaga.": "pt-b-1030-ex1",
    "Kailangan kong maglinis ngayong hapon.": "pt-b-1030-ex2",
    "Kailangan kong maglaba ngayon.": "pt-b-1031-ex1",
    "Kailangan kong maglaba bukas.": "pt-b-1031-ex2",
    "Kailangan kong bumili mamaya.": "pt-b-1032-ex1",
    "Kailangan kong bumili ngayong gabi.": "pt-b-1032-ex2",
    "Kailangan kong magbayad bukas ng umaga.": "pt-b-1033-ex1",
    "Kailangan kong magbayad ngayong hapon.": "pt-b-1033-ex2",
    "Kailangan kong maghintay ngayon.": "pt-b-1034-ex1",
    "Kailangan kong maghintay bukas.": "pt-b-1034-ex2",
    "Kailangan kong magpahinga mamaya.": "pt-b-1035-ex1",
    "Kailangan kong magpahinga ngayong gabi.": "pt-b-1035-ex2",
    "Kailangan kong tumulong bukas ng umaga.": "pt-b-1036-ex1",
    "Kailangan kong tumulong ngayong hapon.": "pt-b-1036-ex2",
    "Kailangan kong magtanong ngayon.": "pt-b-1037-ex1",
    "Kailangan kong magtanong bukas.": "pt-b-1037-ex2",
    "Kailangan kong sumagot mamaya.": "pt-b-1038-ex1",
    "Kailangan kong sumagot ngayong gabi.": "pt-b-1038-ex2",
    "Kailangan mong kumain bukas ng umaga.": "pt-b-1039-ex1",
    "Kailangan mong kumain ngayong hapon.": "pt-b-1039-ex2",
    "Kailangan mong uminom ngayon.": "pt-b-1040-ex1",
    "Kailangan mong uminom bukas.": "pt-b-1040-ex2",
    "Kailangan mong matulog mamaya.": "pt-b-1041-ex1",
    "Kailangan mong matulog ngayong gabi.": "pt-b-1041-ex2",
    "Kailangan mong bumangon bukas ng umaga.": "pt-b-1042-ex1",
    "Kailangan mong bumangon ngayong hapon.": "pt-b-1042-ex2",
    "Kailangan mong tumakbo ngayon.": "pt-b-1043-ex1",
    "Kailangan mong tumakbo bukas.": "pt-b-1043-ex2",
    "Kailangan mong maglakad mamaya.": "pt-b-1044-ex1",
    "Kailangan mong maglakad ngayong gabi.": "pt-b-1044-ex2",
    "Kailangan mong sumakay bukas ng umaga.": "pt-b-1045-ex1",
    "Kailangan mong sumakay ngayong hapon.": "pt-b-1045-ex2",
    "Kailangan mong umuwi ngayon.": "pt-b-1046-ex1",
    "Kailangan mong umuwi bukas.": "pt-b-1046-ex2",
    "Kailangan mong pumasok mamaya.": "pt-b-1047-ex1",
    "Kailangan mong pumasok ngayong gabi.": "pt-b-1047-ex2",
    "Kailangan mong lumabas bukas ng umaga.": "pt-b-1048-ex1",
    "Kailangan mong lumabas ngayong hapon.": "pt-b-1048-ex2",
    "Kailangan mong tumawag ngayon.": "pt-b-1049-ex1",
    "Kailangan mong tumawag bukas.": "pt-b-1049-ex2",
    "Kailangan mong magbasa mamaya.": "pt-b-1050-ex1",
    "Kailangan mong magbasa ngayong gabi.": "pt-b-1050-ex2",
    "Kailangan mong magsulat bukas ng umaga.": "pt-b-1051-ex1",
    "Kailangan mong magsulat ngayong hapon.": "pt-b-1051-ex2",
    "Kailangan mong mag-aral ngayon.": "pt-b-1052-ex1",
    "Kailangan mong mag-aral bukas.": "pt-b-1052-ex2",
    "Kailangan mong magtrabaho mamaya.": "pt-b-1053-ex1",
    "Kailangan mong magtrabaho ngayong gabi.": "pt-b-1053-ex2",
    "Kailangan mong maglaro bukas ng umaga.": "pt-b-1054-ex1",
    "Kailangan mong maglaro ngayong hapon.": "pt-b-1054-ex2",
    "Kailangan mong kumanta ngayon.": "pt-b-1055-ex1",
    "Kailangan mong kumanta bukas.": "pt-b-1055-ex2",
    "Kailangan mong sumayaw mamaya.": "pt-b-1056-ex1",
    "Kailangan mong sumayaw ngayong gabi.": "pt-b-1056-ex2",
    "Kailangan mong magluto bukas ng umaga.": "pt-b-1057-ex1",
    "Kailangan mong magluto ngayong hapon.": "pt-b-1057-ex2",
    "Kailangan mong maglinis ngayon.": "pt-b-1058-ex1",
    "Kailangan mong maglinis bukas.": "pt-b-1058-ex2",
    "Kailangan mong maglaba mamaya.": "pt-b-1059-ex1",
    "Kailangan mong maglaba ngayong gabi.": "pt-b-1059-ex2",
    "Kailangan mong bumili bukas ng umaga.": "pt-b-1060-ex1",
    "Kailangan mong bumili ngayong hapon.": "pt-b-1060-ex2",
    "Kailangan mong magbayad ngayon.": "pt-b-1061-ex1",
    "Kailangan mong magbayad bukas.": "pt-b-1061-ex2",
    "Kailangan mong maghintay mamaya.": "pt-b-1062-ex1",
    "Kailangan mong maghintay ngayong gabi.": "pt-b-1062-ex2",
    "Kailangan mong magpahinga bukas ng umaga.": "pt-b-1063-ex1",
    "Kailangan mong magpahinga ngayong hapon.": "pt-b-1063-ex2",
    "Kailangan mong tumulong ngayon.": "pt-b-1064-ex1",
    "Kailangan mong tumulong bukas.": "pt-b-1064-ex2",
    "Kailangan mong magtanong mamaya.": "pt-b-1065-ex1",
    "Kailangan mong magtanong ngayong gabi.": "pt-b-1065-ex2",
    "Kailangan mong sumagot bukas ng umaga.": "pt-b-1066-ex1",
    "Kailangan mong sumagot ngayong hapon.": "pt-b-1066-ex2",
    "Kailangan niyang kumain ngayon.": "pt-b-1067-ex1",
    "Kailangan niyang kumain bukas.": "pt-b-1067-ex2",
    "Kailangan niyang uminom mamaya.": "pt-b-1068-ex1",
    "Kailangan niyang uminom ngayong gabi.": "pt-b-1068-ex2",
    "Kailangan niyang matulog bukas ng umaga.": "pt-b-1069-ex1",
    "Kailangan niyang matulog ngayong hapon.": "pt-b-1069-ex2",
    "Kailangan niyang bumangon ngayon.": "pt-b-1070-ex1",
    "Kailangan niyang bumangon bukas.": "pt-b-1070-ex2",
    "Kailangan niyang tumakbo mamaya.": "pt-b-1071-ex1",
    "Kailangan niyang tumakbo ngayong gabi.": "pt-b-1071-ex2",
    "Kailangan niyang maglakad bukas ng umaga.": "pt-b-1072-ex1",
    "Kailangan niyang maglakad ngayong hapon.": "pt-b-1072-ex2",
    "Kailangan niyang sumakay ngayon.": "pt-b-1073-ex1",
    "Kailangan niyang sumakay bukas.": "pt-b-1073-ex2",
    "Kailangan niyang umuwi mamaya.": "pt-b-1074-ex1",
    "Kailangan niyang umuwi ngayong gabi.": "pt-b-1074-ex2",
    "Kailangan niyang pumasok bukas ng umaga.": "pt-b-1075-ex1",
    "Kailangan niyang pumasok ngayong hapon.": "pt-b-1075-ex2",
    "Kailangan niyang lumabas ngayon.": "pt-b-1076-ex1",
    "Kailangan niyang lumabas bukas.": "pt-b-1076-ex2",
    "Kailangan niyang tumawag mamaya.": "pt-b-1077-ex1",
    "Kailangan niyang tumawag ngayong gabi.": "pt-b-1077-ex2",
    "Kailangan niyang magbasa bukas ng umaga.": "pt-b-1078-ex1",
    "Kailangan niyang magbasa ngayong hapon.": "pt-b-1078-ex2",
    "Kailangan niyang magsulat ngayon.": "pt-b-1079-ex1",
    "Kailangan niyang magsulat bukas.": "pt-b-1079-ex2",
    "Kailangan niyang mag-aral mamaya.": "pt-b-1080-ex1",
    "Kailangan niyang mag-aral ngayong gabi.": "pt-b-1080-ex2",
    "Kailangan niyang magtrabaho bukas ng umaga.": "pt-b-1081-ex1",
    "Kailangan niyang magtrabaho ngayong hapon.": "pt-b-1081-ex2",
    "Kailangan niyang maglaro ngayon.": "pt-b-1082-ex1",
    "Kailangan niyang maglaro bukas.": "pt-b-1082-ex2",
    "Kailangan niyang kumanta mamaya.": "pt-b-1083-ex1",
    "Kailangan niyang kumanta ngayong gabi.": "pt-b-1083-ex2",
    "Kailangan niyang sumayaw bukas ng umaga.": "pt-b-1084-ex1",
    "Kailangan niyang sumayaw ngayong hapon.": "pt-b-1084-ex2",
    "Kailangan niyang magluto ngayon.": "pt-b-1085-ex1",
    "Kailangan niyang magluto bukas.": "pt-b-1085-ex2",
    "Kailangan niyang maglinis mamaya.": "pt-b-1086-ex1",
    "Kailangan niyang maglinis ngayong gabi.": "pt-b-1086-ex2",
    "Kailangan niyang maglaba bukas ng umaga.": "pt-b-1087-ex1",
    "Kailangan niyang maglaba ngayong hapon.": "pt-b-1087-ex2",
    "Kailangan niyang bumili ngayon.": "pt-b-1088-ex1",
    "Kailangan niyang bumili bukas.": "pt-b-1088-ex2",
    "Kailangan niyang magbayad mamaya.": "pt-b-1089-ex1",
    "Kailangan niyang magbayad ngayong gabi.": "pt-b-1089-ex2",
    "Kailangan niyang maghintay bukas ng umaga.": "pt-b-1090-ex1",
    "Kailangan niyang maghintay ngayong hapon.": "pt-b-1090-ex2",
    "Kailangan niyang magpahinga ngayon.": "pt-b-1091-ex1",
    "Kailangan niyang magpahinga bukas.": "pt-b-1091-ex2",
    "Kailangan niyang tumulong mamaya.": "pt-b-1092-ex1",
    "Kailangan niyang tumulong ngayong gabi.": "pt-b-1092-ex2",
    "Kailangan niyang magtanong bukas ng umaga.": "pt-b-1093-ex1",
    "Kailangan niyang magtanong ngayong hapon.": "pt-b-1093-ex2",
    "Kailangan niyang sumagot ngayon.": "pt-b-1094-ex1",
    "Kailangan niyang sumagot bukas.": "pt-b-1094-ex2",
    "Kailangan naming kumain mamaya.": "pt-b-1095-ex1",
    "Kailangan naming kumain ngayong gabi.": "pt-b-1095-ex2",
    "Kailangan naming uminom bukas ng umaga.": "pt-b-1096-ex1",
    "Kailangan naming uminom ngayong hapon.": "pt-b-1096-ex2",
    "Kailangan naming matulog ngayon.": "pt-b-1097-ex1",
    "Kailangan naming matulog bukas.": "pt-b-1097-ex2",
    "Kailangan naming bumangon mamaya.": "pt-b-1098-ex1",
    "Kailangan naming bumangon ngayong gabi.": "pt-b-1098-ex2",
    "Kailangan naming tumakbo bukas ng umaga.": "pt-b-1099-ex1",
    "Kailangan naming tumakbo ngayong hapon.": "pt-b-1099-ex2",
    "Kailangan naming maglakad ngayon.": "pt-b-1100-ex1",
    "Kailangan naming maglakad bukas.": "pt-b-1100-ex2",
    "Kailangan naming sumakay mamaya.": "pt-b-1101-ex1",
    "Kailangan naming sumakay ngayong gabi.": "pt-b-1101-ex2",
    "Kailangan naming umuwi bukas ng umaga.": "pt-b-1102-ex1",
    "Kailangan naming umuwi ngayong hapon.": "pt-b-1102-ex2",
    "Kailangan naming pumasok ngayon.": "pt-b-1103-ex1",
    "Kailangan naming pumasok bukas.": "pt-b-1103-ex2",
    "Kailangan naming lumabas mamaya.": "pt-b-1104-ex1",
    "Kailangan naming lumabas ngayong gabi.": "pt-b-1104-ex2",
    "Kailangan naming tumawag bukas ng umaga.": "pt-b-1105-ex1",
    "Kailangan naming tumawag ngayong hapon.": "pt-b-1105-ex2",
    "Kailangan naming magbasa ngayon.": "pt-b-1106-ex1",
    "Kailangan naming magbasa bukas.": "pt-b-1106-ex2",
    "Kailangan naming magsulat mamaya.": "pt-b-1107-ex1",
    "Kailangan naming magsulat ngayong gabi.": "pt-b-1107-ex2",
    "Kailangan naming mag-aral bukas ng umaga.": "pt-b-1108-ex1",
    "Kailangan naming mag-aral ngayong hapon.": "pt-b-1108-ex2",
    "Kailangan naming magtrabaho ngayon.": "pt-b-1109-ex1",
    "Kailangan naming magtrabaho bukas.": "pt-b-1109-ex2",
    "Kailangan naming maglaro mamaya.": "pt-b-1110-ex1",
    "Kailangan naming maglaro ngayong gabi.": "pt-b-1110-ex2",
    "Kailangan naming kumanta bukas ng umaga.": "pt-b-1111-ex1",
    "Kailangan naming kumanta ngayong hapon.": "pt-b-1111-ex2",
    "Kailangan naming sumayaw ngayon.": "pt-b-1112-ex1",
    "Kailangan naming sumayaw bukas.": "pt-b-1112-ex2",
    "Kailangan naming magluto mamaya.": "pt-b-1113-ex1",
    "Kailangan naming magluto ngayong gabi.": "pt-b-1113-ex2",
    "Kailangan naming maglinis bukas ng umaga.": "pt-b-1114-ex1",
    "Kailangan naming maglinis ngayong hapon.": "pt-b-1114-ex2",
    "Kailangan naming maglaba ngayon.": "pt-b-1115-ex1",
    "Kailangan naming maglaba bukas.": "pt-b-1115-ex2",
    "Kailangan naming bumili mamaya.": "pt-b-1116-ex1",
    "Kailangan naming bumili ngayong gabi.": "pt-b-1116-ex2",
    "Kailangan naming magbayad bukas ng umaga.": "pt-b-1117-ex1",
    "Kailangan naming magbayad ngayong hapon.": "pt-b-1117-ex2",
    "Kailangan naming maghintay ngayon.": "pt-b-1118-ex1",
    "Kailangan naming maghintay bukas.": "pt-b-1118-ex2",
    "Kailangan naming magpahinga mamaya.": "pt-b-1119-ex1",
    "Kailangan naming magpahinga ngayong gabi.": "pt-b-1119-ex2",
    "Kailangan naming tumulong bukas ng umaga.": "pt-b-1120-ex1",
    "Kailangan naming tumulong ngayong hapon.": "pt-b-1120-ex2",
    "Kailangan naming magtanong ngayon.": "pt-b-1121-ex1",
    "Kailangan naming magtanong bukas.": "pt-b-1121-ex2",
    "Kailangan naming sumagot mamaya.": "pt-b-1122-ex1",
    "Kailangan naming sumagot ngayong gabi.": "pt-b-1122-ex2",
    "Kailangan nating kumain bukas ng umaga.": "pt-b-1123-ex1",
    "Kailangan nating kumain ngayong hapon.": "pt-b-1123-ex2",
    "Kailangan nating uminom ngayon.": "pt-b-1124-ex1",
    "Kailangan nating uminom bukas.": "pt-b-1124-ex2",
    "Kailangan nating matulog mamaya.": "pt-b-1125-ex1",
    "Kailangan nating matulog ngayong gabi.": "pt-b-1125-ex2",
    "Kailangan nating bumangon bukas ng umaga.": "pt-b-1126-ex1",
    "Kailangan nating bumangon ngayong hapon.": "pt-b-1126-ex2",
    "Kailangan nating tumakbo ngayon.": "pt-b-1127-ex1",
    "Kailangan nating tumakbo bukas.": "pt-b-1127-ex2",
    "Kailangan nating maglakad mamaya.": "pt-b-1128-ex1",
    "Kailangan nating maglakad ngayong gabi.": "pt-b-1128-ex2",
    "Kailangan nating sumakay bukas ng umaga.": "pt-b-1129-ex1",
    "Kailangan nating sumakay ngayong hapon.": "pt-b-1129-ex2",
    "Kailangan nating umuwi ngayon.": "pt-b-1130-ex1",
    "Kailangan nating umuwi bukas.": "pt-b-1130-ex2",
    "Kailangan nating pumasok mamaya.": "pt-b-1131-ex1",
    "Kailangan nating pumasok ngayong gabi.": "pt-b-1131-ex2",
    "Kailangan nating lumabas bukas ng umaga.": "pt-b-1132-ex1",
    "Kailangan nating lumabas ngayong hapon.": "pt-b-1132-ex2",
    "Kailangan nating tumawag ngayon.": "pt-b-1133-ex1",
    "Kailangan nating tumawag bukas.": "pt-b-1133-ex2",
    "Kailangan nating magbasa mamaya.": "pt-b-1134-ex1",
    "Kailangan nating magbasa ngayong gabi.": "pt-b-1134-ex2",
    "Kailangan nating magsulat bukas ng umaga.": "pt-b-1135-ex1",
    "Kailangan nating magsulat ngayong hapon.": "pt-b-1135-ex2",
    "Kailangan nating mag-aral ngayon.": "pt-b-1136-ex1",
    "Kailangan nating mag-aral bukas.": "pt-b-1136-ex2",
    "Kailangan nating magtrabaho mamaya.": "pt-b-1137-ex1",
    "Kailangan nating magtrabaho ngayong gabi.": "pt-b-1137-ex2",
    "Kailangan nating maglaro bukas ng umaga.": "pt-b-1138-ex1",
    "Kailangan nating maglaro ngayong hapon.": "pt-b-1138-ex2",
    "Kailangan nating kumanta ngayon.": "pt-b-1139-ex1",
    "Kailangan nating kumanta bukas.": "pt-b-1139-ex2",
    "Kailangan nating sumayaw mamaya.": "pt-b-1140-ex1",
    "Kailangan nating sumayaw ngayong gabi.": "pt-b-1140-ex2",
    "Kailangan nating magluto bukas ng umaga.": "pt-b-1141-ex1",
    "Kailangan nating magluto ngayong hapon.": "pt-b-1141-ex2",
    "Kailangan nating maglinis ngayon.": "pt-b-1142-ex1",
    "Kailangan nating maglinis bukas.": "pt-b-1142-ex2",
    "Kailangan nating maglaba mamaya.": "pt-b-1143-ex1",
    "Kailangan nating maglaba ngayong gabi.": "pt-b-1143-ex2",
    "Kailangan nating bumili bukas ng umaga.": "pt-b-1144-ex1",
    "Kailangan nating bumili ngayong hapon.": "pt-b-1144-ex2",
    "Kailangan nating magbayad ngayon.": "pt-b-1145-ex1",
    "Kailangan nating magbayad bukas.": "pt-b-1145-ex2",
    "Kailangan nating maghintay mamaya.": "pt-b-1146-ex1",
    "Kailangan nating maghintay ngayong gabi.": "pt-b-1146-ex2",
    "Kailangan nating magpahinga bukas ng umaga.": "pt-b-1147-ex1",
    "Kailangan nating magpahinga ngayong hapon.": "pt-b-1147-ex2",
    "Kailangan nating tumulong ngayon.": "pt-b-1148-ex1",
    "Kailangan nating tumulong bukas.": "pt-b-1148-ex2",
    "Kailangan nating magtanong mamaya.": "pt-b-1149-ex1",
    "Kailangan nating magtanong ngayong gabi.": "pt-b-1149-ex2",
    "Kailangan nating sumagot bukas ng umaga.": "pt-b-1150-ex1",
    "Kailangan nating sumagot ngayong hapon.": "pt-b-1150-ex2",
    "Kailangan ninyong kumain ngayon.": "pt-b-1151-ex1",
    "Kailangan ninyong kumain bukas.": "pt-b-1151-ex2",
    "Kailangan ninyong uminom mamaya.": "pt-b-1152-ex1",
    "Kailangan ninyong uminom ngayong gabi.": "pt-b-1152-ex2",
    "Kailangan ninyong matulog bukas ng umaga.": "pt-b-1153-ex1",
    "Kailangan ninyong matulog ngayong hapon.": "pt-b-1153-ex2",
    "Kailangan ninyong bumangon ngayon.": "pt-b-1154-ex1",
    "Kailangan ninyong bumangon bukas.": "pt-b-1154-ex2",
    "Kailangan ninyong tumakbo mamaya.": "pt-b-1155-ex1",
    "Kailangan ninyong tumakbo ngayong gabi.": "pt-b-1155-ex2",
    "Kailangan ninyong maglakad bukas ng umaga.": "pt-b-1156-ex1",
    "Kailangan ninyong maglakad ngayong hapon.": "pt-b-1156-ex2",
    "Kailangan ninyong sumakay ngayon.": "pt-b-1157-ex1",
    "Kailangan ninyong sumakay bukas.": "pt-b-1157-ex2",
    "Kailangan ninyong umuwi mamaya.": "pt-b-1158-ex1",
    "Kailangan ninyong umuwi ngayong gabi.": "pt-b-1158-ex2",
    "Kailangan ninyong pumasok bukas ng umaga.": "pt-b-1159-ex1",
    "Kailangan ninyong pumasok ngayong hapon.": "pt-b-1159-ex2",
    "Kailangan ninyong lumabas ngayon.": "pt-b-1160-ex1",
    "Kailangan ninyong lumabas bukas.": "pt-b-1160-ex2",
    "Kailangan ninyong tumawag mamaya.": "pt-b-1161-ex1",
    "Kailangan ninyong tumawag ngayong gabi.": "pt-b-1161-ex2",
    "Kailangan ninyong magbasa bukas ng umaga.": "pt-b-1162-ex1",
    "Kailangan ninyong magbasa ngayong hapon.": "pt-b-1162-ex2",
    "Kailangan ninyong magsulat ngayon.": "pt-b-1163-ex1",
    "Kailangan ninyong magsulat bukas.": "pt-b-1163-ex2",
    "Kailangan ninyong mag-aral mamaya.": "pt-b-1164-ex1",
    "Kailangan ninyong mag-aral ngayong gabi.": "pt-b-1164-ex2",
    "Kailangan ninyong magtrabaho bukas ng umaga.": "pt-b-1165-ex1",
    "Kailangan ninyong magtrabaho ngayong hapon.": "pt-b-1165-ex2",
    "Kailangan ninyong maglaro ngayon.": "pt-b-1166-ex1",
    "Kailangan ninyong maglaro bukas.": "pt-b-1166-ex2",
    "Kailangan ninyong kumanta mamaya.": "pt-b-1167-ex1",
    "Kailangan ninyong kumanta ngayong gabi.": "pt-b-1167-ex2",
    "Kailangan ninyong sumayaw bukas ng umaga.": "pt-b-1168-ex1",
    "Kailangan ninyong sumayaw ngayong hapon.": "pt-b-1168-ex2",
    "Kailangan ninyong magluto ngayon.": "pt-b-1169-ex1",
    "Kailangan ninyong magluto bukas.": "pt-b-1169-ex2",
    "Kailangan ninyong maglinis mamaya.": "pt-b-1170-ex1",
    "Kailangan ninyong maglinis ngayong gabi.": "pt-b-1170-ex2",
    "Kailangan ninyong maglaba bukas ng umaga.": "pt-b-1171-ex1",
    "Kailangan ninyong maglaba ngayong hapon.": "pt-b-1171-ex2",
    "Kailangan ninyong bumili ngayon.": "pt-b-1172-ex1",
    "Kailangan ninyong bumili bukas.": "pt-b-1172-ex2",
    "Kailangan ninyong magbayad mamaya.": "pt-b-1173-ex1",
    "Kailangan ninyong magbayad ngayong gabi.": "pt-b-1173-ex2",
    "Kailangan ninyong maghintay bukas ng umaga.": "pt-b-1174-ex1",
    "Kailangan ninyong maghintay ngayong hapon.": "pt-b-1174-ex2",
    "Kailangan ninyong magpahinga ngayon.": "pt-b-1175-ex1",
    "Kailangan ninyong magpahinga bukas.": "pt-b-1175-ex2",
    "Kailangan ninyong tumulong mamaya.": "pt-b-1176-ex1",
    "Kailangan ninyong tumulong ngayong gabi.": "pt-b-1176-ex2",
    "Kailangan ninyong magtanong bukas ng umaga.": "pt-b-1177-ex1",
    "Kailangan ninyong magtanong ngayong hapon.": "pt-b-1177-ex2",
    "Kailangan ninyong sumagot ngayon.": "pt-b-1178-ex1",
    "Kailangan ninyong sumagot bukas.": "pt-b-1178-ex2",
    "Kailangan nilang kumain mamaya.": "pt-b-1179-ex1",
    "Kailangan nilang kumain ngayong gabi.": "pt-b-1179-ex2",
    "Kailangan nilang uminom bukas ng umaga.": "pt-b-1180-ex1",
    "Kailangan nilang uminom ngayong hapon.": "pt-b-1180-ex2",
    "Kailangan nilang matulog ngayon.": "pt-b-1181-ex1",
    "Kailangan nilang matulog bukas.": "pt-b-1181-ex2",
    "Kailangan nilang bumangon mamaya.": "pt-b-1182-ex1",
    "Kailangan nilang bumangon ngayong gabi.": "pt-b-1182-ex2",
    "Kailangan nilang tumakbo bukas ng umaga.": "pt-b-1183-ex1",
    "Kailangan nilang tumakbo ngayong hapon.": "pt-b-1183-ex2",
    "Kailangan nilang maglakad ngayon.": "pt-b-1184-ex1",
    "Kailangan nilang maglakad bukas.": "pt-b-1184-ex2",
    "Kailangan nilang sumakay mamaya.": "pt-b-1185-ex1",
    "Kailangan nilang sumakay ngayong gabi.": "pt-b-1185-ex2",
    "Kailangan nilang umuwi bukas ng umaga.": "pt-b-1186-ex1",
    "Kailangan nilang umuwi ngayong hapon.": "pt-b-1186-ex2",
    "Kailangan nilang pumasok ngayon.": "pt-b-1187-ex1",
    "Kailangan nilang pumasok bukas.": "pt-b-1187-ex2",
    "Kailangan nilang lumabas mamaya.": "pt-b-1188-ex1",
    "Kailangan nilang lumabas ngayong gabi.": "pt-b-1188-ex2",
    "Kailangan nilang tumawag bukas ng umaga.": "pt-b-1189-ex1",
    "Kailangan nilang tumawag ngayong hapon.": "pt-b-1189-ex2",
    "Kailangan nilang magbasa ngayon.": "pt-b-1190-ex1",
    "Kailangan nilang magbasa bukas.": "pt-b-1190-ex2",
    "Kailangan nilang magsulat mamaya.": "pt-b-1191-ex1",
    "Kailangan nilang magsulat ngayong gabi.": "pt-b-1191-ex2",
    "Kailangan nilang mag-aral bukas ng umaga.": "pt-b-1192-ex1",
    "Kailangan nilang mag-aral ngayong hapon.": "pt-b-1192-ex2",
    "Kailangan nilang magtrabaho ngayon.": "pt-b-1193-ex1",
    "Kailangan nilang magtrabaho bukas.": "pt-b-1193-ex2",
    "Kailangan nilang maglaro mamaya.": "pt-b-1194-ex1",
    "Kailangan nilang maglaro ngayong gabi.": "pt-b-1194-ex2",
    "Kailangan nilang kumanta bukas ng umaga.": "pt-b-1195-ex1",
    "Kailangan nilang kumanta ngayong hapon.": "pt-b-1195-ex2",
    "Kailangan nilang sumayaw ngayon.": "pt-b-1196-ex1",
    "Kailangan nilang sumayaw bukas.": "pt-b-1196-ex2",
    "Kailangan nilang magluto mamaya.": "pt-b-1197-ex1",
    "Kailangan nilang magluto ngayong gabi.": "pt-b-1197-ex2",
    "Kailangan nilang maglinis bukas ng umaga.": "pt-b-1198-ex1",
    "Kailangan nilang maglinis ngayong hapon.": "pt-b-1198-ex2",
    "Kailangan nilang maglaba ngayon.": "pt-b-1199-ex1",
    "Kailangan nilang maglaba bukas.": "pt-b-1199-ex2",
    "Kailangan nilang bumili mamaya.": "pt-b-1200-ex1",
    "Kailangan nilang bumili ngayong gabi.": "pt-b-1200-ex2",
    "Kailangan nilang magbayad bukas ng umaga.": "pt-b-1201-ex1",
    "Kailangan nilang magbayad ngayong hapon.": "pt-b-1201-ex2",
    "Kailangan nilang maghintay ngayon.": "pt-b-1202-ex1",
    "Kailangan nilang maghintay bukas.": "pt-b-1202-ex2",
    "Kailangan nilang magpahinga mamaya.": "pt-b-1203-ex1",
    "Kailangan nilang magpahinga ngayong gabi.": "pt-b-1203-ex2",
    "Kailangan nilang tumulong bukas ng umaga.": "pt-b-1204-ex1",
    "Kailangan nilang tumulong ngayong hapon.": "pt-b-1204-ex2",
    "Kailangan nilang magtanong ngayon.": "pt-b-1205-ex1",
    "Kailangan nilang magtanong bukas.": "pt-b-1205-ex2",
    "Kailangan nilang sumagot mamaya.": "pt-b-1206-ex1",
    "Kailangan nilang sumagot ngayong gabi.": "pt-b-1206-ex2",
    "Puwede ba akong kumain bukas ng umaga?": "pt-b-1207-ex1",
    "Puwede ba akong kumain ngayong hapon?": "pt-b-1207-ex2",
    "Puwede ba akong uminom ngayon?": "pt-b-1208-ex1",
    "Puwede ba akong uminom bukas?": "pt-b-1208-ex2",
    "Puwede ba akong matulog mamaya?": "pt-b-1209-ex1",
    "Puwede ba akong matulog ngayong gabi?": "pt-b-1209-ex2",
    "Puwede ba akong bumangon bukas ng umaga?": "pt-b-1210-ex1",
    "Puwede ba akong bumangon ngayong hapon?": "pt-b-1210-ex2",
    "Puwede ba akong tumakbo ngayon?": "pt-b-1211-ex1",
    "Puwede ba akong tumakbo bukas?": "pt-b-1211-ex2",
    "Puwede ba akong maglakad mamaya?": "pt-b-1212-ex1",
    "Puwede ba akong maglakad ngayong gabi?": "pt-b-1212-ex2",
    "Puwede ba akong sumakay bukas ng umaga?": "pt-b-1213-ex1",
    "Puwede ba akong sumakay ngayong hapon?": "pt-b-1213-ex2",
    "Puwede ba akong umuwi ngayon?": "pt-b-1214-ex1",
    "Puwede ba akong umuwi bukas?": "pt-b-1214-ex2",
    "Puwede ba akong pumasok mamaya?": "pt-b-1215-ex1",
    "Puwede ba akong pumasok ngayong gabi?": "pt-b-1215-ex2",
    "Puwede ba akong lumabas bukas ng umaga?": "pt-b-1216-ex1",
    "Puwede ba akong lumabas ngayong hapon?": "pt-b-1216-ex2",
    "Puwede ba akong tumawag ngayon?": "pt-b-1217-ex1",
    "Puwede ba akong tumawag bukas?": "pt-b-1217-ex2",
    "Puwede ba akong magbasa mamaya?": "pt-b-1218-ex1",
    "Puwede ba akong magbasa ngayong gabi?": "pt-b-1218-ex2",
    "Puwede ba akong magsulat bukas ng umaga?": "pt-b-1219-ex1",
    "Puwede ba akong magsulat ngayong hapon?": "pt-b-1219-ex2",
    "Puwede ba akong mag-aral ngayon?": "pt-b-1220-ex1",
    "Puwede ba akong mag-aral bukas?": "pt-b-1220-ex2",
    "Puwede ba akong magtrabaho mamaya?": "pt-b-1221-ex1",
    "Puwede ba akong magtrabaho ngayong gabi?": "pt-b-1221-ex2",
    "Puwede ba akong maglaro bukas ng umaga?": "pt-b-1222-ex1",
    "Puwede ba akong maglaro ngayong hapon?": "pt-b-1222-ex2",
    "Puwede ba akong kumanta ngayon?": "pt-b-1223-ex1",
    "Puwede ba akong kumanta bukas?": "pt-b-1223-ex2",
    "Puwede ba akong sumayaw mamaya?": "pt-b-1224-ex1",
    "Puwede ba akong sumayaw ngayong gabi?": "pt-b-1224-ex2",
    "Puwede ba akong magluto bukas ng umaga?": "pt-b-1225-ex1",
    "Puwede ba akong magluto ngayong hapon?": "pt-b-1225-ex2",
    "Puwede ba akong maglinis ngayon?": "pt-b-1226-ex1",
    "Puwede ba akong maglinis bukas?": "pt-b-1226-ex2",
    "Puwede ba akong maglaba mamaya?": "pt-b-1227-ex1",
    "Puwede ba akong maglaba ngayong gabi?": "pt-b-1227-ex2",
    "Puwede ba akong bumili bukas ng umaga?": "pt-b-1228-ex1",
    "Puwede ba akong bumili ngayong hapon?": "pt-b-1228-ex2",
    "Puwede ba akong magbayad ngayon?": "pt-b-1229-ex1",
    "Puwede ba akong magbayad bukas?": "pt-b-1229-ex2",
    "Puwede ba akong maghintay mamaya?": "pt-b-1230-ex1",
    "Puwede ba akong maghintay ngayong gabi?": "pt-b-1230-ex2",
    "Puwede ba akong magpahinga bukas ng umaga?": "pt-b-1231-ex1",
    "Puwede ba akong magpahinga ngayong hapon?": "pt-b-1231-ex2",
    "Puwede ba akong tumulong ngayon?": "pt-b-1232-ex1",
    "Puwede ba akong tumulong bukas?": "pt-b-1232-ex2",
    "Puwede ba akong magtanong mamaya?": "pt-b-1233-ex1",
    "Puwede ba akong magtanong ngayong gabi?": "pt-b-1233-ex2",
    "Puwede ba akong sumagot bukas ng umaga?": "pt-b-1234-ex1",
    "Puwede ba akong sumagot ngayong hapon?": "pt-b-1234-ex2",
    "Puwede ba kang kumain ngayon?": "pt-b-1235-ex1",
    "Puwede ba kang kumain bukas?": "pt-b-1235-ex2",
    "Puwede ba kang uminom mamaya?": "pt-b-1236-ex1",
    "Puwede ba kang uminom ngayong gabi?": "pt-b-1236-ex2",
    "Puwede ba kang matulog bukas ng umaga?": "pt-b-1237-ex1",
    "Puwede ba kang matulog ngayong hapon?": "pt-b-1237-ex2",
    "Puwede ba kang bumangon ngayon?": "pt-b-1238-ex1",
    "Puwede ba kang bumangon bukas?": "pt-b-1238-ex2",
    "Puwede ba kang tumakbo mamaya?": "pt-b-1239-ex1",
    "Puwede ba kang tumakbo ngayong gabi?": "pt-b-1239-ex2",
    "Puwede ba kang maglakad bukas ng umaga?": "pt-b-1240-ex1",
    "Puwede ba kang maglakad ngayong hapon?": "pt-b-1240-ex2",
    "Puwede ba kang sumakay ngayon?": "pt-b-1241-ex1",
    "Puwede ba kang sumakay bukas?": "pt-b-1241-ex2",
    "Puwede ba kang umuwi mamaya?": "pt-b-1242-ex1",
    "Puwede ba kang umuwi ngayong gabi?": "pt-b-1242-ex2",
    "Puwede ba kang pumasok bukas ng umaga?": "pt-b-1243-ex1",
    "Puwede ba kang pumasok ngayong hapon?": "pt-b-1243-ex2",
    "Puwede ba kang lumabas ngayon?": "pt-b-1244-ex1",
    "Puwede ba kang lumabas bukas?": "pt-b-1244-ex2",
    "Puwede ba kang tumawag mamaya?": "pt-b-1245-ex1",
    "Puwede ba kang tumawag ngayong gabi?": "pt-b-1245-ex2",
    "Puwede ba kang magbasa bukas ng umaga?": "pt-b-1246-ex1",
    "Puwede ba kang magbasa ngayong hapon?": "pt-b-1246-ex2",
    "Puwede ba kang magsulat ngayon?": "pt-b-1247-ex1",
    "Puwede ba kang magsulat bukas?": "pt-b-1247-ex2",
    "Puwede ba kang mag-aral mamaya?": "pt-b-1248-ex1",
    "Puwede ba kang mag-aral ngayong gabi?": "pt-b-1248-ex2",
    "Puwede ba kang magtrabaho bukas ng umaga?": "pt-b-1249-ex1",
    "Puwede ba kang magtrabaho ngayong hapon?": "pt-b-1249-ex2",
    "Puwede ba kang maglaro ngayon?": "pt-b-1250-ex1",
    "Puwede ba kang maglaro bukas?": "pt-b-1250-ex2",
    "Puwede ba kang kumanta mamaya?": "pt-b-1251-ex1",
    "Puwede ba kang kumanta ngayong gabi?": "pt-b-1251-ex2",
    "Puwede ba kang sumayaw bukas ng umaga?": "pt-b-1252-ex1",
    "Puwede ba kang sumayaw ngayong hapon?": "pt-b-1252-ex2",
    "Puwede ba kang magluto ngayon?": "pt-b-1253-ex1",
    "Puwede ba kang magluto bukas?": "pt-b-1253-ex2",
    "Puwede ba kang maglinis mamaya?": "pt-b-1254-ex1",
    "Puwede ba kang maglinis ngayong gabi?": "pt-b-1254-ex2",
    "Puwede ba kang maglaba bukas ng umaga?": "pt-b-1255-ex1",
    "Puwede ba kang maglaba ngayong hapon?": "pt-b-1255-ex2",
    "Puwede ba kang bumili ngayon?": "pt-b-1256-ex1",
    "Puwede ba kang bumili bukas?": "pt-b-1256-ex2",
    "Puwede ba kang magbayad mamaya?": "pt-b-1257-ex1",
    "Puwede ba kang magbayad ngayong gabi?": "pt-b-1257-ex2",
    "Puwede ba kang maghintay bukas ng umaga?": "pt-b-1258-ex1",
    "Puwede ba kang maghintay ngayong hapon?": "pt-b-1258-ex2",
    "Puwede ba kang magpahinga ngayon?": "pt-b-1259-ex1",
    "Puwede ba kang magpahinga bukas?": "pt-b-1259-ex2",
    "Puwede ba kang tumulong mamaya?": "pt-b-1260-ex1",
    "Puwede ba kang tumulong ngayong gabi?": "pt-b-1260-ex2",
    "Puwede ba kang magtanong bukas ng umaga?": "pt-b-1261-ex1",
    "Puwede ba kang magtanong ngayong hapon?": "pt-b-1261-ex2",
    "Puwede ba kang sumagot ngayon?": "pt-b-1262-ex1",
    "Puwede ba kang sumagot bukas?": "pt-b-1262-ex2",
    "Puwede ba siyang kumain mamaya?": "pt-b-1263-ex1",
    "Puwede ba siyang kumain ngayong gabi?": "pt-b-1263-ex2",
    "Puwede ba siyang uminom bukas ng umaga?": "pt-b-1264-ex1",
    "Puwede ba siyang uminom ngayong hapon?": "pt-b-1264-ex2",
    "Puwede ba siyang matulog ngayon?": "pt-b-1265-ex1",
    "Puwede ba siyang matulog bukas?": "pt-b-1265-ex2",
    "Puwede ba siyang bumangon mamaya?": "pt-b-1266-ex1",
    "Puwede ba siyang bumangon ngayong gabi?": "pt-b-1266-ex2",
    "Puwede ba siyang tumakbo bukas ng umaga?": "pt-b-1267-ex1",
    "Puwede ba siyang tumakbo ngayong hapon?": "pt-b-1267-ex2",
    "Puwede ba siyang maglakad ngayon?": "pt-b-1268-ex1",
    "Puwede ba siyang maglakad bukas?": "pt-b-1268-ex2",
    "Puwede ba siyang sumakay mamaya?": "pt-b-1269-ex1",
    "Puwede ba siyang sumakay ngayong gabi?": "pt-b-1269-ex2",
    "Puwede ba siyang umuwi bukas ng umaga?": "pt-b-1270-ex1",
    "Puwede ba siyang umuwi ngayong hapon?": "pt-b-1270-ex2",
    "Puwede ba siyang pumasok ngayon?": "pt-b-1271-ex1",
    "Puwede ba siyang pumasok bukas?": "pt-b-1271-ex2",
    "Puwede ba siyang lumabas mamaya?": "pt-b-1272-ex1",
    "Puwede ba siyang lumabas ngayong gabi?": "pt-b-1272-ex2",
    "Puwede ba siyang tumawag bukas ng umaga?": "pt-b-1273-ex1",
    "Puwede ba siyang tumawag ngayong hapon?": "pt-b-1273-ex2",
    "Puwede ba siyang magbasa ngayon?": "pt-b-1274-ex1",
    "Puwede ba siyang magbasa bukas?": "pt-b-1274-ex2",
    "Puwede ba siyang magsulat mamaya?": "pt-b-1275-ex1",
    "Puwede ba siyang magsulat ngayong gabi?": "pt-b-1275-ex2",
    "Puwede ba siyang mag-aral bukas ng umaga?": "pt-b-1276-ex1",
    "Puwede ba siyang mag-aral ngayong hapon?": "pt-b-1276-ex2",
    "Puwede ba siyang magtrabaho ngayon?": "pt-b-1277-ex1",
    "Puwede ba siyang magtrabaho bukas?": "pt-b-1277-ex2",
    "Puwede ba siyang maglaro mamaya?": "pt-b-1278-ex1",
    "Puwede ba siyang maglaro ngayong gabi?": "pt-b-1278-ex2",
    "Puwede ba siyang kumanta bukas ng umaga?": "pt-b-1279-ex1",
    "Puwede ba siyang kumanta ngayong hapon?": "pt-b-1279-ex2",
    "Puwede ba siyang sumayaw ngayon?": "pt-b-1280-ex1",
    "Puwede ba siyang sumayaw bukas?": "pt-b-1280-ex2",
    "Puwede ba siyang magluto mamaya?": "pt-b-1281-ex1",
    "Puwede ba siyang magluto ngayong gabi?": "pt-b-1281-ex2",
    "Puwede ba siyang maglinis bukas ng umaga?": "pt-b-1282-ex1",
    "Puwede ba siyang maglinis ngayong hapon?": "pt-b-1282-ex2",
    "Puwede ba siyang maglaba ngayon?": "pt-b-1283-ex1",
    "Puwede ba siyang maglaba bukas?": "pt-b-1283-ex2",
    "Puwede ba siyang bumili mamaya?": "pt-b-1284-ex1",
    "Puwede ba siyang bumili ngayong gabi?": "pt-b-1284-ex2",
    "Puwede ba siyang magbayad bukas ng umaga?": "pt-b-1285-ex1",
    "Puwede ba siyang magbayad ngayong hapon?": "pt-b-1285-ex2",
    "Puwede ba siyang maghintay ngayon?": "pt-b-1286-ex1",
    "Puwede ba siyang maghintay bukas?": "pt-b-1286-ex2",
    "Puwede ba siyang magpahinga mamaya?": "pt-b-1287-ex1",
    "Puwede ba siyang magpahinga ngayong gabi?": "pt-b-1287-ex2",
    "Puwede ba siyang tumulong bukas ng umaga?": "pt-b-1288-ex1",
    "Puwede ba siyang tumulong ngayong hapon?": "pt-b-1288-ex2",
    "Puwede ba siyang magtanong ngayon?": "pt-b-1289-ex1",
    "Puwede ba siyang magtanong bukas?": "pt-b-1289-ex2",
    "Puwede ba siyang sumagot mamaya?": "pt-b-1290-ex1",
    "Puwede ba siyang sumagot ngayong gabi?": "pt-b-1290-ex2",
    "Puwede ba kaming kumain bukas ng umaga?": "pt-b-1291-ex1",
    "Puwede ba kaming kumain ngayong hapon?": "pt-b-1291-ex2",
    "Puwede ba kaming uminom ngayon?": "pt-b-1292-ex1",
    "Puwede ba kaming uminom bukas?": "pt-b-1292-ex2",
    "Puwede ba kaming matulog mamaya?": "pt-b-1293-ex1",
    "Puwede ba kaming matulog ngayong gabi?": "pt-b-1293-ex2",
    "Puwede ba kaming bumangon bukas ng umaga?": "pt-b-1294-ex1",
    "Puwede ba kaming bumangon ngayong hapon?": "pt-b-1294-ex2",
    "Puwede ba kaming tumakbo ngayon?": "pt-b-1295-ex1",
    "Puwede ba kaming tumakbo bukas?": "pt-b-1295-ex2",
    "Puwede ba kaming maglakad mamaya?": "pt-b-1296-ex1",
    "Puwede ba kaming maglakad ngayong gabi?": "pt-b-1296-ex2",
    "Puwede ba kaming sumakay bukas ng umaga?": "pt-b-1297-ex1",
    "Puwede ba kaming sumakay ngayong hapon?": "pt-b-1297-ex2",
    "Puwede ba kaming umuwi ngayon?": "pt-b-1298-ex1",
    "Puwede ba kaming umuwi bukas?": "pt-b-1298-ex2",
    "Puwede ba kaming pumasok mamaya?": "pt-b-1299-ex1",
    "Puwede ba kaming pumasok ngayong gabi?": "pt-b-1299-ex2",
    "Puwede ba kaming lumabas bukas ng umaga?": "pt-b-1300-ex1",
    "Puwede ba kaming lumabas ngayong hapon?": "pt-b-1300-ex2",
    "Puwede ba kaming tumawag ngayon?": "pt-b-1301-ex1",
    "Puwede ba kaming tumawag bukas?": "pt-b-1301-ex2",
    "Puwede ba kaming magbasa mamaya?": "pt-b-1302-ex1",
    "Puwede ba kaming magbasa ngayong gabi?": "pt-b-1302-ex2",
    "Puwede ba kaming magsulat bukas ng umaga?": "pt-b-1303-ex1",
    "Puwede ba kaming magsulat ngayong hapon?": "pt-b-1303-ex2",
    "Puwede ba kaming mag-aral ngayon?": "pt-b-1304-ex1",
    "Puwede ba kaming mag-aral bukas?": "pt-b-1304-ex2",
    "Puwede ba kaming magtrabaho mamaya?": "pt-b-1305-ex1",
    "Puwede ba kaming magtrabaho ngayong gabi?": "pt-b-1305-ex2",
    "Puwede ba kaming maglaro bukas ng umaga?": "pt-b-1306-ex1",
    "Puwede ba kaming maglaro ngayong hapon?": "pt-b-1306-ex2",
    "Puwede ba kaming kumanta ngayon?": "pt-b-1307-ex1",
    "Puwede ba kaming kumanta bukas?": "pt-b-1307-ex2",
    "Puwede ba kaming sumayaw mamaya?": "pt-b-1308-ex1",
    "Puwede ba kaming sumayaw ngayong gabi?": "pt-b-1308-ex2",
    "Puwede ba kaming magluto bukas ng umaga?": "pt-b-1309-ex1",
    "Puwede ba kaming magluto ngayong hapon?": "pt-b-1309-ex2",
    "Puwede ba kaming maglinis ngayon?": "pt-b-1310-ex1",
    "Puwede ba kaming maglinis bukas?": "pt-b-1310-ex2",
    "Puwede ba kaming maglaba mamaya?": "pt-b-1311-ex1",
    "Puwede ba kaming maglaba ngayong gabi?": "pt-b-1311-ex2",
    "Puwede ba kaming bumili bukas ng umaga?": "pt-b-1312-ex1",
    "Puwede ba kaming bumili ngayong hapon?": "pt-b-1312-ex2",
    "Puwede ba kaming magbayad ngayon?": "pt-b-1313-ex1",
    "Puwede ba kaming magbayad bukas?": "pt-b-1313-ex2",
    "Puwede ba kaming maghintay mamaya?": "pt-b-1314-ex1",
    "Puwede ba kaming maghintay ngayong gabi?": "pt-b-1314-ex2",
    "Puwede ba kaming magpahinga bukas ng umaga?": "pt-b-1315-ex1",
    "Puwede ba kaming magpahinga ngayong hapon?": "pt-b-1315-ex2",
    "Puwede ba kaming tumulong ngayon?": "pt-b-1316-ex1",
    "Puwede ba kaming tumulong bukas?": "pt-b-1316-ex2",
    "Puwede ba kaming magtanong mamaya?": "pt-b-1317-ex1",
    "Puwede ba kaming magtanong ngayong gabi?": "pt-b-1317-ex2",
    "Puwede ba kaming sumagot bukas ng umaga?": "pt-b-1318-ex1",
    "Puwede ba kaming sumagot ngayong hapon?": "pt-b-1318-ex2",
    "Puwede ba tayong kumain ngayon?": "pt-b-1319-ex1",
    "Puwede ba tayong kumain bukas?": "pt-b-1319-ex2",
    "Puwede ba tayong uminom mamaya?": "pt-b-1320-ex1",
    "Puwede ba tayong uminom ngayong gabi?": "pt-b-1320-ex2",
    "Puwede ba tayong matulog bukas ng umaga?": "pt-b-1321-ex1",
    "Puwede ba tayong matulog ngayong hapon?": "pt-b-1321-ex2",
    "Puwede ba tayong bumangon ngayon?": "pt-b-1322-ex1",
    "Puwede ba tayong bumangon bukas?": "pt-b-1322-ex2",
    "Puwede ba tayong tumakbo mamaya?": "pt-b-1323-ex1",
    "Puwede ba tayong tumakbo ngayong gabi?": "pt-b-1323-ex2",
    "Puwede ba tayong maglakad bukas ng umaga?": "pt-b-1324-ex1",
    "Puwede ba tayong maglakad ngayong hapon?": "pt-b-1324-ex2",
    "Puwede ba tayong sumakay ngayon?": "pt-b-1325-ex1",
    "Puwede ba tayong sumakay bukas?": "pt-b-1325-ex2",
    "Puwede ba tayong umuwi mamaya?": "pt-b-1326-ex1",
    "Puwede ba tayong umuwi ngayong gabi?": "pt-b-1326-ex2",
    "Puwede ba tayong pumasok bukas ng umaga?": "pt-b-1327-ex1",
    "Puwede ba tayong pumasok ngayong hapon?": "pt-b-1327-ex2",
    "Puwede ba tayong lumabas ngayon?": "pt-b-1328-ex1",
    "Puwede ba tayong lumabas bukas?": "pt-b-1328-ex2",
    "Puwede ba tayong tumawag mamaya?": "pt-b-1329-ex1",
    "Puwede ba tayong tumawag ngayong gabi?": "pt-b-1329-ex2",
    "Puwede ba tayong magbasa bukas ng umaga?": "pt-b-1330-ex1",
    "Puwede ba tayong magbasa ngayong hapon?": "pt-b-1330-ex2",
    "Puwede ba tayong magsulat ngayon?": "pt-b-1331-ex1",
    "Puwede ba tayong magsulat bukas?": "pt-b-1331-ex2",
    "Puwede ba tayong mag-aral mamaya?": "pt-b-1332-ex1",
    "Puwede ba tayong mag-aral ngayong gabi?": "pt-b-1332-ex2",
    "Puwede ba tayong magtrabaho bukas ng umaga?": "pt-b-1333-ex1",
    "Puwede ba tayong magtrabaho ngayong hapon?": "pt-b-1333-ex2",
    "Puwede ba tayong maglaro ngayon?": "pt-b-1334-ex1",
    "Puwede ba tayong maglaro bukas?": "pt-b-1334-ex2",
    "Puwede ba tayong kumanta mamaya?": "pt-b-1335-ex1",
    "Puwede ba tayong kumanta ngayong gabi?": "pt-b-1335-ex2",
    "Puwede ba tayong sumayaw bukas ng umaga?": "pt-b-1336-ex1",
    "Puwede ba tayong sumayaw ngayong hapon?": "pt-b-1336-ex2",
    "Puwede ba tayong magluto ngayon?": "pt-b-1337-ex1",
    "Puwede ba tayong magluto bukas?": "pt-b-1337-ex2",
    "Puwede ba tayong maglinis mamaya?": "pt-b-1338-ex1",
    "Puwede ba tayong maglinis ngayong gabi?": "pt-b-1338-ex2",
    "Puwede ba tayong maglaba bukas ng umaga?": "pt-b-1339-ex1",
    "Puwede ba tayong maglaba ngayong hapon?": "pt-b-1339-ex2",
    "Puwede ba tayong bumili ngayon?": "pt-b-1340-ex1",
    "Puwede ba tayong bumili bukas?": "pt-b-1340-ex2",
    "Puwede ba tayong magbayad mamaya?": "pt-b-1341-ex1",
    "Puwede ba tayong magbayad ngayong gabi?": "pt-b-1341-ex2",
    "Puwede ba tayong maghintay bukas ng umaga?": "pt-b-1342-ex1",
    "Puwede ba tayong maghintay ngayong hapon?": "pt-b-1342-ex2",
    "Puwede ba tayong magpahinga ngayon?": "pt-b-1343-ex1",
    "Puwede ba tayong magpahinga bukas?": "pt-b-1343-ex2",
    "Puwede ba tayong tumulong mamaya?": "pt-b-1344-ex1",
    "Puwede ba tayong tumulong ngayong gabi?": "pt-b-1344-ex2",
    "Puwede ba tayong magtanong bukas ng umaga?": "pt-b-1345-ex1",
    "Puwede ba tayong magtanong ngayong hapon?": "pt-b-1345-ex2",
    "Puwede ba tayong sumagot ngayon?": "pt-b-1346-ex1",
    "Puwede ba tayong sumagot bukas?": "pt-b-1346-ex2",
    "Puwede ba kayong kumain mamaya?": "pt-b-1347-ex1",
    "Puwede ba kayong kumain ngayong gabi?": "pt-b-1347-ex2",
    "Puwede ba kayong uminom bukas ng umaga?": "pt-b-1348-ex1",
    "Puwede ba kayong uminom ngayong hapon?": "pt-b-1348-ex2",
    "Puwede ba kayong matulog ngayon?": "pt-b-1349-ex1",
    "Puwede ba kayong matulog bukas?": "pt-b-1349-ex2",
    "Puwede ba kayong bumangon mamaya?": "pt-b-1350-ex1",
    "Puwede ba kayong bumangon ngayong gabi?": "pt-b-1350-ex2",
    "Puwede ba kayong tumakbo bukas ng umaga?": "pt-b-1351-ex1",
    "Puwede ba kayong tumakbo ngayong hapon?": "pt-b-1351-ex2",
    "Puwede ba kayong maglakad ngayon?": "pt-b-1352-ex1",
    "Puwede ba kayong maglakad bukas?": "pt-b-1352-ex2",
    "Puwede ba kayong sumakay mamaya?": "pt-b-1353-ex1",
    "Puwede ba kayong sumakay ngayong gabi?": "pt-b-1353-ex2",
    "Puwede ba kayong umuwi bukas ng umaga?": "pt-b-1354-ex1",
    "Puwede ba kayong umuwi ngayong hapon?": "pt-b-1354-ex2",
    "Puwede ba kayong pumasok ngayon?": "pt-b-1355-ex1",
    "Puwede ba kayong pumasok bukas?": "pt-b-1355-ex2",
    "Puwede ba kayong lumabas mamaya?": "pt-b-1356-ex1",
    "Puwede ba kayong lumabas ngayong gabi?": "pt-b-1356-ex2",
    "Puwede ba kayong tumawag bukas ng umaga?": "pt-b-1357-ex1",
    "Puwede ba kayong tumawag ngayong hapon?": "pt-b-1357-ex2",
    "Puwede ba kayong magbasa ngayon?": "pt-b-1358-ex1",
    "Puwede ba kayong magbasa bukas?": "pt-b-1358-ex2",
    "Puwede ba kayong magsulat mamaya?": "pt-b-1359-ex1",
    "Puwede ba kayong magsulat ngayong gabi?": "pt-b-1359-ex2",
    "Puwede ba kayong mag-aral bukas ng umaga?": "pt-b-1360-ex1",
    "Puwede ba kayong mag-aral ngayong hapon?": "pt-b-1360-ex2",
    "Puwede ba kayong magtrabaho ngayon?": "pt-b-1361-ex1",
    "Puwede ba kayong magtrabaho bukas?": "pt-b-1361-ex2",
    "Puwede ba kayong maglaro mamaya?": "pt-b-1362-ex1",
    "Puwede ba kayong maglaro ngayong gabi?": "pt-b-1362-ex2",
    "Puwede ba kayong kumanta bukas ng umaga?": "pt-b-1363-ex1",
    "Puwede ba kayong kumanta ngayong hapon?": "pt-b-1363-ex2",
    "Puwede ba kayong sumayaw ngayon?": "pt-b-1364-ex1",
    "Puwede ba kayong sumayaw bukas?": "pt-b-1364-ex2",
    "Puwede ba kayong magluto mamaya?": "pt-b-1365-ex1",
    "Puwede ba kayong magluto ngayong gabi?": "pt-b-1365-ex2",
    "Puwede ba kayong maglinis bukas ng umaga?": "pt-b-1366-ex1",
    "Puwede ba kayong maglinis ngayong hapon?": "pt-b-1366-ex2",
    "Puwede ba kayong maglaba ngayon?": "pt-b-1367-ex1",
    "Puwede ba kayong maglaba bukas?": "pt-b-1367-ex2",
    "Puwede ba kayong bumili mamaya?": "pt-b-1368-ex1",
    "Puwede ba kayong bumili ngayong gabi?": "pt-b-1368-ex2",
    "Puwede ba kayong magbayad bukas ng umaga?": "pt-b-1369-ex1",
    "Puwede ba kayong magbayad ngayong hapon?": "pt-b-1369-ex2",
    "Puwede ba kayong maghintay ngayon?": "pt-b-1370-ex1",
    "Puwede ba kayong maghintay bukas?": "pt-b-1370-ex2",
    "Puwede ba kayong magpahinga mamaya?": "pt-b-1371-ex1",
    "Puwede ba kayong magpahinga ngayong gabi?": "pt-b-1371-ex2",
    "Puwede ba kayong tumulong bukas ng umaga?": "pt-b-1372-ex1",
    "Puwede ba kayong tumulong ngayong hapon?": "pt-b-1372-ex2",
    "Puwede ba kayong magtanong ngayon?": "pt-b-1373-ex1",
    "Puwede ba kayong magtanong bukas?": "pt-b-1373-ex2",
    "Puwede ba kayong sumagot mamaya?": "pt-b-1374-ex1",
    "Puwede ba kayong sumagot ngayong gabi?": "pt-b-1374-ex2",
    "Puwede ba silang kumain bukas ng umaga?": "pt-b-1375-ex1",
    "Puwede ba silang kumain ngayong hapon?": "pt-b-1375-ex2",
    "Puwede ba silang uminom ngayon?": "pt-b-1376-ex1",
    "Puwede ba silang uminom bukas?": "pt-b-1376-ex2",
    "Puwede ba silang matulog mamaya?": "pt-b-1377-ex1",
    "Puwede ba silang matulog ngayong gabi?": "pt-b-1377-ex2",
    "Puwede ba silang bumangon bukas ng umaga?": "pt-b-1378-ex1",
    "Puwede ba silang bumangon ngayong hapon?": "pt-b-1378-ex2",
    "Puwede ba silang tumakbo ngayon?": "pt-b-1379-ex1",
    "Puwede ba silang tumakbo bukas?": "pt-b-1379-ex2",
    "Puwede ba silang maglakad mamaya?": "pt-b-1380-ex1",
    "Puwede ba silang maglakad ngayong gabi?": "pt-b-1380-ex2",
    "Puwede ba silang sumakay bukas ng umaga?": "pt-b-1381-ex1",
    "Puwede ba silang sumakay ngayong hapon?": "pt-b-1381-ex2",
    "Puwede ba silang umuwi ngayon?": "pt-b-1382-ex1",
    "Puwede ba silang umuwi bukas?": "pt-b-1382-ex2",
    "Puwede ba silang pumasok mamaya?": "pt-b-1383-ex1",
    "Puwede ba silang pumasok ngayong gabi?": "pt-b-1383-ex2",
    "Puwede ba silang lumabas bukas ng umaga?": "pt-b-1384-ex1",
    "Puwede ba silang lumabas ngayong hapon?": "pt-b-1384-ex2",
    "Puwede ba silang tumawag ngayon?": "pt-b-1385-ex1",
    "Puwede ba silang tumawag bukas?": "pt-b-1385-ex2",
    "Puwede ba silang magbasa mamaya?": "pt-b-1386-ex1",
    "Puwede ba silang magbasa ngayong gabi?": "pt-b-1386-ex2",
    "Puwede ba silang magsulat bukas ng umaga?": "pt-b-1387-ex1",
    "Puwede ba silang magsulat ngayong hapon?": "pt-b-1387-ex2",
    "Puwede ba silang mag-aral ngayon?": "pt-b-1388-ex1",
    "Puwede ba silang mag-aral bukas?": "pt-b-1388-ex2",
    "Puwede ba silang magtrabaho mamaya?": "pt-b-1389-ex1",
    "Puwede ba silang magtrabaho ngayong gabi?": "pt-b-1389-ex2",
    "Puwede ba silang maglaro bukas ng umaga?": "pt-b-1390-ex1",
    "Puwede ba silang maglaro ngayong hapon?": "pt-b-1390-ex2",
    "Puwede ba silang kumanta ngayon?": "pt-b-1391-ex1",
    "Puwede ba silang kumanta bukas?": "pt-b-1391-ex2",
    "Puwede ba silang sumayaw mamaya?": "pt-b-1392-ex1",
    "Puwede ba silang sumayaw ngayong gabi?": "pt-b-1392-ex2",
    "Puwede ba silang magluto bukas ng umaga?": "pt-b-1393-ex1",
    "Puwede ba silang magluto ngayong hapon?": "pt-b-1393-ex2",
    "Puwede ba silang maglinis ngayon?": "pt-b-1394-ex1",
    "Puwede ba silang maglinis bukas?": "pt-b-1394-ex2",
    "Puwede ba silang maglaba mamaya?": "pt-b-1395-ex1",
    "Puwede ba silang maglaba ngayong gabi?": "pt-b-1395-ex2",
    "Puwede ba silang bumili bukas ng umaga?": "pt-b-1396-ex1",
    "Puwede ba silang bumili ngayong hapon?": "pt-b-1396-ex2",
    "Puwede ba silang magbayad ngayon?": "pt-b-1397-ex1",
    "Puwede ba silang magbayad bukas?": "pt-b-1397-ex2",
    "Puwede ba silang maghintay mamaya?": "pt-b-1398-ex1",
    "Puwede ba silang maghintay ngayong gabi?": "pt-b-1398-ex2",
    "Puwede ba silang magpahinga bukas ng umaga?": "pt-b-1399-ex1",
    "Puwede ba silang magpahinga ngayong hapon?": "pt-b-1399-ex2",
    "Puwede ba silang tumulong ngayon?": "pt-b-1400-ex1",
    "Puwede ba silang tumulong bukas?": "pt-b-1400-ex2",
    "Pupunta ako sa bahay bukas.": "pt-t-101-ex1",
    "Pupunta ako sa paaralan bukas.": "pt-t-101-ex2",
    "Pupunta ako sa opisina mamaya.": "pt-t-102-ex1",
    "Pupunta ako sa tindahan mamaya.": "pt-t-102-ex2",
    "Pupunta ako sa palengke ngayong hapon.": "pt-t-103-ex1",
    "Pupunta ako sa paliparan ngayong hapon.": "pt-t-103-ex2",
    "Pupunta ako sa istasyon ngayong gabi.": "pt-t-104-ex1",
    "Pupunta ako sa ospital ngayong gabi.": "pt-t-104-ex2",
    "Pupunta ako sa simbahan bukas ng umaga.": "pt-t-105-ex1",
    "Pupunta ako sa parke bukas ng umaga.": "pt-t-105-ex2",
    "Pupunta ako sa hardin bukas ng gabi.": "pt-t-106-ex1",
    "Pupunta ako sa kusina bukas ng gabi.": "pt-t-106-ex2",
    "Pupunta ako sa kuwarto sa Lunes.": "pt-t-107-ex1",
    "Pupunta ako sa restawran sa Lunes.": "pt-t-107-ex2",
    "Pupunta ako sa kapehan sa Sabado.": "pt-t-108-ex1",
    "Pupunta ako sa mall sa Sabado.": "pt-t-108-ex2",
    "Pupunta ako sa dagat sa susunod na linggo.": "pt-t-109-ex1",
    "Pupunta ako sa bundok sa susunod na linggo.": "pt-t-109-ex2",
    "Pupunta ako sa lungsod sa Linggo.": "pt-t-110-ex1",
    "Pupunta ako sa bayan sa Linggo.": "pt-t-110-ex2",
    "Pupunta ka sa bahay bukas.": "pt-t-111-ex1",
    "Pupunta ka sa paaralan bukas.": "pt-t-111-ex2",
    "Pupunta ka sa opisina mamaya.": "pt-t-112-ex1",
    "Pupunta ka sa tindahan mamaya.": "pt-t-112-ex2",
    "Pupunta ka sa palengke ngayong hapon.": "pt-t-113-ex1",
    "Pupunta ka sa paliparan ngayong hapon.": "pt-t-113-ex2",
    "Pupunta ka sa istasyon ngayong gabi.": "pt-t-114-ex1",
    "Pupunta ka sa ospital ngayong gabi.": "pt-t-114-ex2",
    "Pupunta ka sa simbahan bukas ng umaga.": "pt-t-115-ex1",
    "Pupunta ka sa parke bukas ng umaga.": "pt-t-115-ex2",
    "Pupunta ka sa hardin bukas ng gabi.": "pt-t-116-ex1",
    "Pupunta ka sa kusina bukas ng gabi.": "pt-t-116-ex2",
    "Pupunta ka sa kuwarto sa Lunes.": "pt-t-117-ex1",
    "Pupunta ka sa restawran sa Lunes.": "pt-t-117-ex2",
    "Pupunta ka sa kapehan sa Sabado.": "pt-t-118-ex1",
    "Pupunta ka sa mall sa Sabado.": "pt-t-118-ex2",
    "Pupunta ka sa dagat sa susunod na linggo.": "pt-t-119-ex1",
    "Pupunta ka sa bundok sa susunod na linggo.": "pt-t-119-ex2",
    "Pupunta ka sa lungsod sa Linggo.": "pt-t-120-ex1",
    "Pupunta ka sa bayan sa Linggo.": "pt-t-120-ex2",
    "Pupunta siya sa bahay bukas.": "pt-t-121-ex1",
    "Pupunta siya sa paaralan bukas.": "pt-t-121-ex2",
    "Pupunta siya sa opisina mamaya.": "pt-t-122-ex1",
    "Pupunta siya sa tindahan mamaya.": "pt-t-122-ex2",
    "Pupunta siya sa palengke ngayong hapon.": "pt-t-123-ex1",
    "Pupunta siya sa paliparan ngayong hapon.": "pt-t-123-ex2",
    "Pupunta siya sa istasyon ngayong gabi.": "pt-t-124-ex1",
    "Pupunta siya sa ospital ngayong gabi.": "pt-t-124-ex2",
    "Pupunta siya sa simbahan bukas ng umaga.": "pt-t-125-ex1",
    "Pupunta siya sa parke bukas ng umaga.": "pt-t-125-ex2",
    "Pupunta siya sa hardin bukas ng gabi.": "pt-t-126-ex1",
    "Pupunta siya sa kusina bukas ng gabi.": "pt-t-126-ex2",
    "Pupunta siya sa kuwarto sa Lunes.": "pt-t-127-ex1",
    "Pupunta siya sa restawran sa Lunes.": "pt-t-127-ex2",
    "Pupunta siya sa kapehan sa Sabado.": "pt-t-128-ex1",
    "Pupunta siya sa mall sa Sabado.": "pt-t-128-ex2",
    "Pupunta siya sa dagat sa susunod na linggo.": "pt-t-129-ex1",
    "Pupunta siya sa bundok sa susunod na linggo.": "pt-t-129-ex2",
    "Pupunta siya sa lungsod sa Linggo.": "pt-t-130-ex1",
    "Pupunta siya sa bayan sa Linggo.": "pt-t-130-ex2",
    "Pupunta kami sa bahay bukas.": "pt-t-131-ex1",
    "Pupunta kami sa paaralan bukas.": "pt-t-131-ex2",
    "Pupunta kami sa opisina mamaya.": "pt-t-132-ex1",
    "Pupunta kami sa tindahan mamaya.": "pt-t-132-ex2",
    "Pupunta kami sa palengke ngayong hapon.": "pt-t-133-ex1",
    "Pupunta kami sa paliparan ngayong hapon.": "pt-t-133-ex2",
    "Pupunta kami sa istasyon ngayong gabi.": "pt-t-134-ex1",
    "Pupunta kami sa ospital ngayong gabi.": "pt-t-134-ex2",
    "Pupunta kami sa simbahan bukas ng umaga.": "pt-t-135-ex1",
    "Pupunta kami sa parke bukas ng umaga.": "pt-t-135-ex2",
    "Pupunta kami sa hardin bukas ng gabi.": "pt-t-136-ex1",
    "Pupunta kami sa kusina bukas ng gabi.": "pt-t-136-ex2",
    "Pupunta kami sa kuwarto sa Lunes.": "pt-t-137-ex1",
    "Pupunta kami sa restawran sa Lunes.": "pt-t-137-ex2",
    "Pupunta kami sa kapehan sa Sabado.": "pt-t-138-ex1",
    "Pupunta kami sa mall sa Sabado.": "pt-t-138-ex2",
    "Pupunta kami sa dagat sa susunod na linggo.": "pt-t-139-ex1",
    "Pupunta kami sa bundok sa susunod na linggo.": "pt-t-139-ex2",
    "Pupunta kami sa lungsod sa Linggo.": "pt-t-140-ex1",
    "Pupunta kami sa bayan sa Linggo.": "pt-t-140-ex2",
    "Pupunta tayo sa bahay mamaya.": "pt-t-141-ex1",
    "Pupunta tayo sa paaralan mamaya.": "pt-t-141-ex2",
    "Pupunta tayo sa opisina ngayong hapon.": "pt-t-142-ex1",
    "Pupunta tayo sa tindahan ngayong hapon.": "pt-t-142-ex2",
    "Pupunta tayo sa palengke ngayong gabi.": "pt-t-143-ex1",
    "Pupunta tayo sa paliparan ngayong gabi.": "pt-t-143-ex2",
    "Pupunta tayo sa istasyon bukas ng umaga.": "pt-t-144-ex1",
    "Pupunta tayo sa ospital bukas ng umaga.": "pt-t-144-ex2",
    "Pupunta tayo sa simbahan bukas ng gabi.": "pt-t-145-ex1",
    "Pupunta tayo sa parke bukas ng gabi.": "pt-t-145-ex2",
    "Pupunta tayo sa hardin sa Lunes.": "pt-t-146-ex1",
    "Pupunta tayo sa kusina sa Lunes.": "pt-t-146-ex2",
    "Pupunta tayo sa kuwarto sa Sabado.": "pt-t-147-ex1",
    "Pupunta tayo sa restawran sa Sabado.": "pt-t-147-ex2",
    "Pupunta tayo sa kapehan sa susunod na linggo.": "pt-t-148-ex1",
    "Pupunta tayo sa mall sa susunod na linggo.": "pt-t-148-ex2",
    "Pupunta tayo sa dagat sa Linggo.": "pt-t-149-ex1",
    "Pupunta tayo sa bundok sa Linggo.": "pt-t-149-ex2",
    "Pupunta kayo sa lungsod bukas.": "pt-t-150-ex1",
    "Pupunta kayo sa bayan bukas.": "pt-t-150-ex2",
    "Pupunta kayo sa bahay mamaya.": "pt-t-151-ex1",
    "Pupunta kayo sa paaralan mamaya.": "pt-t-151-ex2",
    "Pupunta kayo sa opisina ngayong hapon.": "pt-t-152-ex1",
    "Pupunta kayo sa tindahan ngayong hapon.": "pt-t-152-ex2",
    "Pupunta kayo sa palengke ngayong gabi.": "pt-t-153-ex1",
    "Pupunta kayo sa paliparan ngayong gabi.": "pt-t-153-ex2",
    "Pupunta kayo sa istasyon bukas ng umaga.": "pt-t-154-ex1",
    "Pupunta kayo sa ospital bukas ng umaga.": "pt-t-154-ex2",
    "Pupunta kayo sa simbahan bukas ng gabi.": "pt-t-155-ex1",
    "Pupunta kayo sa parke bukas ng gabi.": "pt-t-155-ex2",
    "Pupunta kayo sa hardin sa Lunes.": "pt-t-156-ex1",
    "Pupunta kayo sa kusina sa Lunes.": "pt-t-156-ex2",
    "Pupunta kayo sa kuwarto sa Sabado.": "pt-t-157-ex1",
    "Pupunta kayo sa restawran sa Sabado.": "pt-t-157-ex2",
    "Pupunta kayo sa kapehan sa susunod na linggo.": "pt-t-158-ex1",
    "Pupunta kayo sa mall sa susunod na linggo.": "pt-t-158-ex2",
    "Pupunta kayo sa dagat sa Linggo.": "pt-t-159-ex1",
    "Pupunta kayo sa bundok sa Linggo.": "pt-t-159-ex2",
    "Pupunta sila sa lungsod bukas.": "pt-t-160-ex1",
    "Pupunta sila sa bayan bukas.": "pt-t-160-ex2",
    "Pupunta sila sa bahay mamaya.": "pt-t-161-ex1",
    "Pupunta sila sa paaralan mamaya.": "pt-t-161-ex2",
    "Pupunta sila sa opisina ngayong hapon.": "pt-t-162-ex1",
    "Pupunta sila sa tindahan ngayong hapon.": "pt-t-162-ex2",
    "Pupunta sila sa palengke ngayong gabi.": "pt-t-163-ex1",
    "Pupunta sila sa paliparan ngayong gabi.": "pt-t-163-ex2",
    "Pupunta sila sa istasyon bukas ng umaga.": "pt-t-164-ex1",
    "Pupunta sila sa ospital bukas ng umaga.": "pt-t-164-ex2",
    "Pupunta sila sa simbahan bukas ng gabi.": "pt-t-165-ex1",
    "Pupunta sila sa parke bukas ng gabi.": "pt-t-165-ex2",
    "Pupunta sila sa hardin sa Lunes.": "pt-t-166-ex1",
    "Pupunta sila sa kusina sa Lunes.": "pt-t-166-ex2",
    "Pupunta sila sa kuwarto sa Sabado.": "pt-t-167-ex1",
    "Pupunta sila sa restawran sa Sabado.": "pt-t-167-ex2",
    "Pupunta sila sa kapehan sa susunod na linggo.": "pt-t-168-ex1",
    "Pupunta sila sa mall sa susunod na linggo.": "pt-t-168-ex2",
    "Pupunta sila sa dagat sa Linggo.": "pt-t-169-ex1",
    "Pupunta sila sa bundok sa Linggo.": "pt-t-169-ex2",
    "Sasakay ako ng jeepney papuntang Maynila.": "pt-t-170-ex1",
    "Sasakay ako ng bus papuntang Maynila.": "pt-t-170-ex2",
    "Sasakay ako ng tricycle papuntang Cebu.": "pt-t-171-ex1",
    "Sasakay ako ng taxi papuntang Cebu.": "pt-t-171-ex2",
    "Sasakay ako ng Grab papuntang Davao.": "pt-t-172-ex1",
    "Sasakay ako ng MRT papuntang Davao.": "pt-t-172-ex2",
    "Sasakay ako ng LRT papuntang Baguio.": "pt-t-173-ex1",
    "Sasakay ako ng bangka papuntang Baguio.": "pt-t-173-ex2",
    "Sasakay ako ng jeepney papuntang Boracay.": "pt-t-174-ex1",
    "Sasakay ako ng bus papuntang Boracay.": "pt-t-174-ex2",
    "Sasakay ako ng tricycle papuntang Palawan.": "pt-t-175-ex1",
    "Sasakay ako ng taxi papuntang Palawan.": "pt-t-175-ex2",
    "Sasakay ako ng Grab papuntang Batangas.": "pt-t-176-ex1",
    "Sasakay ako ng MRT papuntang Batangas.": "pt-t-176-ex2",
    "Sasakay ako ng LRT papuntang Tagaytay.": "pt-t-177-ex1",
    "Sasakay ako ng bangka papuntang Tagaytay.": "pt-t-177-ex2",
    "Sasakay ako ng jeepney papuntang Vigan.": "pt-t-178-ex1",
    "Sasakay ako ng bus papuntang Vigan.": "pt-t-178-ex2",
    "Sasakay ako ng tricycle papuntang Iloilo.": "pt-t-179-ex1",
    "Sasakay ako ng taxi papuntang Iloilo.": "pt-t-179-ex2",
    "Sasakay ako ng Grab papuntang Bohol.": "pt-t-180-ex1",
    "Sasakay ako ng MRT papuntang Bohol.": "pt-t-180-ex2",
    "Sasakay ako ng LRT papuntang Bicol.": "pt-t-181-ex1",
    "Sasakay ako ng bangka papuntang Bicol.": "pt-t-181-ex2",
    "Sasakay ka ng jeepney papuntang Maynila.": "pt-t-182-ex1",
    "Sasakay ka ng bus papuntang Maynila.": "pt-t-182-ex2",
    "Sasakay ka ng tricycle papuntang Cebu.": "pt-t-183-ex1",
    "Sasakay ka ng taxi papuntang Cebu.": "pt-t-183-ex2",
    "Sasakay ka ng Grab papuntang Davao.": "pt-t-184-ex1",
    "Sasakay ka ng MRT papuntang Davao.": "pt-t-184-ex2",
    "Sasakay ka ng LRT papuntang Baguio.": "pt-t-185-ex1",
    "Sasakay ka ng bangka papuntang Baguio.": "pt-t-185-ex2",
    "Sasakay ka ng jeepney papuntang Boracay.": "pt-t-186-ex1",
    "Sasakay ka ng bus papuntang Boracay.": "pt-t-186-ex2",
    "Sasakay ka ng tricycle papuntang Palawan.": "pt-t-187-ex1",
    "Sasakay ka ng taxi papuntang Palawan.": "pt-t-187-ex2",
    "Sasakay ka ng Grab papuntang Batangas.": "pt-t-188-ex1",
    "Sasakay ka ng MRT papuntang Batangas.": "pt-t-188-ex2",
    "Sasakay ka ng LRT papuntang Tagaytay.": "pt-t-189-ex1",
    "Sasakay ka ng bangka papuntang Tagaytay.": "pt-t-189-ex2",
    "Sasakay ka ng jeepney papuntang Vigan.": "pt-t-190-ex1",
    "Sasakay ka ng bus papuntang Vigan.": "pt-t-190-ex2",
    "Sasakay ka ng tricycle papuntang Iloilo.": "pt-t-191-ex1",
    "Sasakay ka ng taxi papuntang Iloilo.": "pt-t-191-ex2",
    "Sasakay ka ng Grab papuntang Bohol.": "pt-t-192-ex1",
    "Sasakay ka ng MRT papuntang Bohol.": "pt-t-192-ex2",
    "Sasakay ka ng LRT papuntang Bicol.": "pt-t-193-ex1",
    "Sasakay ka ng bangka papuntang Bicol.": "pt-t-193-ex2",
    "Sasakay siya ng jeepney papuntang Maynila.": "pt-t-194-ex1",
    "Sasakay siya ng bus papuntang Maynila.": "pt-t-194-ex2",
    "Sasakay siya ng tricycle papuntang Cebu.": "pt-t-195-ex1",
    "Sasakay siya ng taxi papuntang Cebu.": "pt-t-195-ex2",
    "Sasakay siya ng Grab papuntang Davao.": "pt-t-196-ex1",
    "Sasakay siya ng MRT papuntang Davao.": "pt-t-196-ex2",
    "Sasakay siya ng LRT papuntang Baguio.": "pt-t-197-ex1",
    "Sasakay siya ng bangka papuntang Baguio.": "pt-t-197-ex2",
    "Sasakay siya ng jeepney papuntang Boracay.": "pt-t-198-ex1",
    "Sasakay siya ng bus papuntang Boracay.": "pt-t-198-ex2",
    "Sasakay siya ng tricycle papuntang Palawan.": "pt-t-199-ex1",
    "Sasakay siya ng taxi papuntang Palawan.": "pt-t-199-ex2",
    "Sasakay siya ng Grab papuntang Batangas.": "pt-t-200-ex1",
    "Sasakay siya ng MRT papuntang Batangas.": "pt-t-200-ex2",
    "Sasakay siya ng LRT papuntang Tagaytay.": "pt-t-201-ex1",
    "Sasakay siya ng bangka papuntang Tagaytay.": "pt-t-201-ex2",
    "Sasakay siya ng jeepney papuntang Vigan.": "pt-t-202-ex1",
    "Sasakay siya ng bus papuntang Vigan.": "pt-t-202-ex2",
    "Sasakay siya ng tricycle papuntang Iloilo.": "pt-t-203-ex1",
    "Sasakay siya ng taxi papuntang Iloilo.": "pt-t-203-ex2",
    "Sasakay siya ng Grab papuntang Bohol.": "pt-t-204-ex1",
    "Sasakay siya ng MRT papuntang Bohol.": "pt-t-204-ex2",
    "Sasakay siya ng LRT papuntang Bicol.": "pt-t-205-ex1",
    "Sasakay siya ng bangka papuntang Bicol.": "pt-t-205-ex2",
    "Sasakay kami ng jeepney papuntang Maynila.": "pt-t-206-ex1",
    "Sasakay kami ng bus papuntang Maynila.": "pt-t-206-ex2",
    "Sasakay kami ng tricycle papuntang Cebu.": "pt-t-207-ex1",
    "Sasakay kami ng taxi papuntang Cebu.": "pt-t-207-ex2",
    "Sasakay kami ng Grab papuntang Davao.": "pt-t-208-ex1",
    "Sasakay kami ng MRT papuntang Davao.": "pt-t-208-ex2",
    "Sasakay kami ng LRT papuntang Baguio.": "pt-t-209-ex1",
    "Sasakay kami ng bangka papuntang Baguio.": "pt-t-209-ex2",
    "Sasakay kami ng jeepney papuntang Boracay.": "pt-t-210-ex1",
    "Sasakay kami ng bus papuntang Boracay.": "pt-t-210-ex2",
    "Sasakay kami ng tricycle papuntang Palawan.": "pt-t-211-ex1",
    "Sasakay kami ng taxi papuntang Palawan.": "pt-t-211-ex2",
    "Sasakay kami ng Grab papuntang Batangas.": "pt-t-212-ex1",
    "Sasakay kami ng MRT papuntang Batangas.": "pt-t-212-ex2",
    "Sasakay kami ng LRT papuntang Tagaytay.": "pt-t-213-ex1",
    "Sasakay kami ng bangka papuntang Tagaytay.": "pt-t-213-ex2",
    "Sasakay kami ng jeepney papuntang Vigan.": "pt-t-214-ex1",
    "Sasakay kami ng bus papuntang Vigan.": "pt-t-214-ex2",
    "Sasakay kami ng tricycle papuntang Iloilo.": "pt-t-215-ex1",
    "Sasakay kami ng taxi papuntang Iloilo.": "pt-t-215-ex2",
    "Sasakay kami ng Grab papuntang Bohol.": "pt-t-216-ex1",
    "Sasakay kami ng MRT papuntang Bohol.": "pt-t-216-ex2",
    "Sasakay kami ng LRT papuntang Bicol.": "pt-t-217-ex1",
    "Sasakay kami ng bangka papuntang Bicol.": "pt-t-217-ex2",
    "Sasakay tayo ng jeepney papuntang Maynila.": "pt-t-218-ex1",
    "Sasakay tayo ng bus papuntang Maynila.": "pt-t-218-ex2",
    "Sasakay tayo ng tricycle papuntang Cebu.": "pt-t-219-ex1",
    "Sasakay tayo ng taxi papuntang Cebu.": "pt-t-219-ex2",
    "Sasakay tayo ng Grab papuntang Davao.": "pt-t-220-ex1",
    "Sasakay tayo ng MRT papuntang Davao.": "pt-t-220-ex2",
    "Sasakay tayo ng LRT papuntang Baguio.": "pt-t-221-ex1",
    "Sasakay tayo ng bangka papuntang Baguio.": "pt-t-221-ex2",
    "Sasakay tayo ng jeepney papuntang Boracay.": "pt-t-222-ex1",
    "Sasakay tayo ng bus papuntang Boracay.": "pt-t-222-ex2",
    "Sasakay tayo ng tricycle papuntang Palawan.": "pt-t-223-ex1",
    "Sasakay tayo ng taxi papuntang Palawan.": "pt-t-223-ex2",
    "Sasakay tayo ng Grab papuntang Batangas.": "pt-t-224-ex1",
    "Sasakay tayo ng MRT papuntang Batangas.": "pt-t-224-ex2",
    "Sasakay tayo ng LRT papuntang Tagaytay.": "pt-t-225-ex1",
    "Sasakay tayo ng bangka papuntang Tagaytay.": "pt-t-225-ex2",
    "Sasakay tayo ng jeepney papuntang Vigan.": "pt-t-226-ex1",
    "Sasakay tayo ng bus papuntang Vigan.": "pt-t-226-ex2",
    "Sasakay tayo ng tricycle papuntang Iloilo.": "pt-t-227-ex1",
    "Sasakay tayo ng taxi papuntang Iloilo.": "pt-t-227-ex2",
    "Sasakay tayo ng Grab papuntang Bohol.": "pt-t-228-ex1",
    "Sasakay tayo ng MRT papuntang Bohol.": "pt-t-228-ex2",
    "Sasakay tayo ng LRT papuntang Bicol.": "pt-t-229-ex1",
    "Sasakay tayo ng bangka papuntang Bicol.": "pt-t-229-ex2",
    "Sasakay kayo ng jeepney papuntang Maynila.": "pt-t-230-ex1",
    "Sasakay kayo ng bus papuntang Maynila.": "pt-t-230-ex2",
    "Sasakay kayo ng tricycle papuntang Cebu.": "pt-t-231-ex1",
    "Sasakay kayo ng taxi papuntang Cebu.": "pt-t-231-ex2",
    "Sasakay kayo ng Grab papuntang Davao.": "pt-t-232-ex1",
    "Sasakay kayo ng MRT papuntang Davao.": "pt-t-232-ex2",
    "Sasakay kayo ng LRT papuntang Baguio.": "pt-t-233-ex1",
    "Sasakay kayo ng bangka papuntang Baguio.": "pt-t-233-ex2",
    "Sasakay kayo ng jeepney papuntang Boracay.": "pt-t-234-ex1",
    "Sasakay kayo ng bus papuntang Boracay.": "pt-t-234-ex2",
    "Sasakay kayo ng tricycle papuntang Palawan.": "pt-t-235-ex1",
    "Sasakay kayo ng taxi papuntang Palawan.": "pt-t-235-ex2",
    "Sasakay kayo ng Grab papuntang Batangas.": "pt-t-236-ex1",
    "Sasakay kayo ng MRT papuntang Batangas.": "pt-t-236-ex2",
    "Sasakay kayo ng LRT papuntang Tagaytay.": "pt-t-237-ex1",
    "Sasakay kayo ng bangka papuntang Tagaytay.": "pt-t-237-ex2",
    "Sasakay kayo ng jeepney papuntang Vigan.": "pt-t-238-ex1",
    "Sasakay kayo ng bus papuntang Vigan.": "pt-t-238-ex2",
    "Sasakay kayo ng tricycle papuntang Iloilo.": "pt-t-239-ex1",
    "Sasakay kayo ng taxi papuntang Iloilo.": "pt-t-239-ex2",
    "Sasakay kayo ng Grab papuntang Bohol.": "pt-t-240-ex1",
    "Sasakay kayo ng MRT papuntang Bohol.": "pt-t-240-ex2",
    "Sasakay kayo ng LRT papuntang Bicol.": "pt-t-241-ex1",
    "Sasakay kayo ng bangka papuntang Bicol.": "pt-t-241-ex2",
    "Sasakay sila ng jeepney papuntang Maynila.": "pt-t-242-ex1",
    "Sasakay sila ng bus papuntang Maynila.": "pt-t-242-ex2",
    "Sasakay sila ng tricycle papuntang Cebu.": "pt-t-243-ex1",
    "Sasakay sila ng taxi papuntang Cebu.": "pt-t-243-ex2",
    "Sasakay sila ng Grab papuntang Davao.": "pt-t-244-ex1",
    "Sasakay sila ng MRT papuntang Davao.": "pt-t-244-ex2",
    "Sasakay sila ng LRT papuntang Baguio.": "pt-t-245-ex1",
    "Sasakay sila ng bangka papuntang Baguio.": "pt-t-245-ex2",
    "Sasakay sila ng jeepney papuntang Boracay.": "pt-t-246-ex1",
    "Sasakay sila ng bus papuntang Boracay.": "pt-t-246-ex2",
    "Sasakay sila ng tricycle papuntang Palawan.": "pt-t-247-ex1",
    "Sasakay sila ng taxi papuntang Palawan.": "pt-t-247-ex2",
    "Sasakay sila ng Grab papuntang Batangas.": "pt-t-248-ex1",
    "Sasakay sila ng MRT papuntang Batangas.": "pt-t-248-ex2",
    "Sasakay sila ng LRT papuntang Tagaytay.": "pt-t-249-ex1",
    "Sasakay sila ng bangka papuntang Tagaytay.": "pt-t-249-ex2",
    "Sasakay sila ng jeepney papuntang Vigan.": "pt-t-250-ex1",
    "Sasakay sila ng bus papuntang Vigan.": "pt-t-250-ex2",
    "Sasakay sila ng tricycle papuntang Iloilo.": "pt-t-251-ex1",
    "Sasakay sila ng taxi papuntang Iloilo.": "pt-t-251-ex2",
    "Sasakay sila ng Grab papuntang Bohol.": "pt-t-252-ex1",
    "Sasakay sila ng MRT papuntang Bohol.": "pt-t-252-ex2",
    "Sasakay sila ng LRT papuntang Bicol.": "pt-t-253-ex1",
    "Sasakay sila ng bangka papuntang Bicol.": "pt-t-253-ex2",
    "Paano pumunta sa lungsod po?": "pt-t-254-ex1",
    "Paano pumunta sa bayan po?": "pt-t-254-ex2",
    "Paano pumunta sa bahay po nga?": "pt-t-255-ex1",
    "Paano pumunta sa paaralan po nga?": "pt-t-255-ex2",
    "Paano pumunta sa opisina naman po?": "pt-t-256-ex1",
    "Paano pumunta sa tindahan naman po?": "pt-t-256-ex2",
    "Magkano ang jeepney papuntang Maynila?": "pt-t-257-ex1",
    "Magkano ang bus papuntang Maynila?": "pt-t-257-ex2",
    "Magkano ang tricycle papuntang Cebu?": "pt-t-258-ex1",
    "Magkano ang taxi papuntang Cebu?": "pt-t-258-ex2",
    "Magkano ang Grab papuntang Davao?": "pt-t-259-ex1",
    "Magkano ang MRT papuntang Davao?": "pt-t-259-ex2",
    "Magkano ang LRT papuntang Baguio?": "pt-t-260-ex1",
    "Magkano ang bangka papuntang Baguio?": "pt-t-260-ex2",
    "Magkano ang jeepney papuntang Boracay?": "pt-t-261-ex1",
    "Magkano ang bus papuntang Boracay?": "pt-t-261-ex2",
    "Magkano ang tricycle papuntang Palawan?": "pt-t-262-ex1",
    "Magkano ang taxi papuntang Palawan?": "pt-t-262-ex2",
    "Magkano ang Grab papuntang Batangas?": "pt-t-263-ex1",
    "Magkano ang MRT papuntang Batangas?": "pt-t-263-ex2",
    "Magkano ang LRT papuntang Tagaytay?": "pt-t-264-ex1",
    "Magkano ang bangka papuntang Tagaytay?": "pt-t-264-ex2",
    "Magkano ang jeepney papuntang Vigan?": "pt-t-265-ex1",
    "Magkano ang bus papuntang Vigan?": "pt-t-265-ex2",
    "Magkano ang tricycle papuntang Iloilo?": "pt-t-266-ex1",
    "Magkano ang taxi papuntang Iloilo?": "pt-t-266-ex2",
    "Magkano ang Grab papuntang Bohol?": "pt-t-267-ex1",
    "Magkano ang MRT papuntang Bohol?": "pt-t-267-ex2",
    "Magkano ang LRT papuntang Bicol?": "pt-t-268-ex1",
    "Magkano ang bangka papuntang Bicol?": "pt-t-268-ex2",
    "May jeepney ba papuntang Maynila bukas?": "pt-t-269-ex1",
    "May bus ba papuntang Maynila bukas?": "pt-t-269-ex2",
    "May tricycle ba papuntang Maynila mamaya?": "pt-t-270-ex1",
    "May taxi ba papuntang Maynila mamaya?": "pt-t-270-ex2",
    "May Grab ba papuntang Maynila ngayong umaga?": "pt-t-271-ex1",
    "May MRT ba papuntang Maynila ngayong umaga?": "pt-t-271-ex2",
    "May LRT ba papuntang Maynila ngayong hapon?": "pt-t-272-ex1",
    "May bangka ba papuntang Maynila ngayong hapon?": "pt-t-272-ex2",
    "May jeepney ba papuntang Cebu bukas?": "pt-t-273-ex1",
    "May bus ba papuntang Cebu bukas?": "pt-t-273-ex2",
    "May tricycle ba papuntang Cebu mamaya?": "pt-t-274-ex1",
    "May taxi ba papuntang Cebu mamaya?": "pt-t-274-ex2",
    "May Grab ba papuntang Cebu ngayong umaga?": "pt-t-275-ex1",
    "May MRT ba papuntang Cebu ngayong umaga?": "pt-t-275-ex2",
    "May LRT ba papuntang Cebu ngayong hapon?": "pt-t-276-ex1",
    "May bangka ba papuntang Cebu ngayong hapon?": "pt-t-276-ex2",
    "May jeepney ba papuntang Davao bukas?": "pt-t-277-ex1",
    "May bus ba papuntang Davao bukas?": "pt-t-277-ex2",
    "May tricycle ba papuntang Davao mamaya?": "pt-t-278-ex1",
    "May taxi ba papuntang Davao mamaya?": "pt-t-278-ex2",
    "May Grab ba papuntang Davao ngayong umaga?": "pt-t-279-ex1",
    "May MRT ba papuntang Davao ngayong umaga?": "pt-t-279-ex2",
    "May LRT ba papuntang Davao ngayong hapon?": "pt-t-280-ex1",
    "May bangka ba papuntang Davao ngayong hapon?": "pt-t-280-ex2",
    "May jeepney ba papuntang Baguio bukas?": "pt-t-281-ex1",
    "May bus ba papuntang Baguio bukas?": "pt-t-281-ex2",
    "May tricycle ba papuntang Baguio mamaya?": "pt-t-282-ex1",
    "May taxi ba papuntang Baguio mamaya?": "pt-t-282-ex2",
    "May Grab ba papuntang Baguio ngayong umaga?": "pt-t-283-ex1",
    "May MRT ba papuntang Baguio ngayong umaga?": "pt-t-283-ex2",
    "May LRT ba papuntang Baguio ngayong hapon?": "pt-t-284-ex1",
    "May bangka ba papuntang Baguio ngayong hapon?": "pt-t-284-ex2",
    "May jeepney ba papuntang Boracay bukas?": "pt-t-285-ex1",
    "May bus ba papuntang Boracay bukas?": "pt-t-285-ex2",
    "May tricycle ba papuntang Boracay mamaya?": "pt-t-286-ex1",
    "May taxi ba papuntang Boracay mamaya?": "pt-t-286-ex2",
    "May Grab ba papuntang Boracay ngayong umaga?": "pt-t-287-ex1",
    "May MRT ba papuntang Boracay ngayong umaga?": "pt-t-287-ex2",
    "May LRT ba papuntang Boracay ngayong hapon?": "pt-t-288-ex1",
    "May bangka ba papuntang Boracay ngayong hapon?": "pt-t-288-ex2",
    "May jeepney ba papuntang Palawan bukas?": "pt-t-289-ex1",
    "May bus ba papuntang Palawan bukas?": "pt-t-289-ex2",
    "May tricycle ba papuntang Palawan mamaya?": "pt-t-290-ex1",
    "May taxi ba papuntang Palawan mamaya?": "pt-t-290-ex2",
    "May Grab ba papuntang Palawan ngayong umaga?": "pt-t-291-ex1",
    "May MRT ba papuntang Palawan ngayong umaga?": "pt-t-291-ex2",
    "May LRT ba papuntang Palawan ngayong hapon?": "pt-t-292-ex1",
    "May bangka ba papuntang Palawan ngayong hapon?": "pt-t-292-ex2",
    "May jeepney ba papuntang Batangas bukas?": "pt-t-293-ex1",
    "May bus ba papuntang Batangas bukas?": "pt-t-293-ex2",
    "May tricycle ba papuntang Batangas mamaya?": "pt-t-294-ex1",
    "May taxi ba papuntang Batangas mamaya?": "pt-t-294-ex2",
    "May Grab ba papuntang Batangas ngayong umaga?": "pt-t-295-ex1",
    "May MRT ba papuntang Batangas ngayong umaga?": "pt-t-295-ex2",
    "May LRT ba papuntang Batangas ngayong hapon?": "pt-t-296-ex1",
    "May bangka ba papuntang Batangas ngayong hapon?": "pt-t-296-ex2",
    "May jeepney ba papuntang Tagaytay bukas?": "pt-t-297-ex1",
    "May bus ba papuntang Tagaytay bukas?": "pt-t-297-ex2",
    "May tricycle ba papuntang Tagaytay mamaya?": "pt-t-298-ex1",
    "May taxi ba papuntang Tagaytay mamaya?": "pt-t-298-ex2",
    "May Grab ba papuntang Tagaytay ngayong umaga?": "pt-t-299-ex1",
    "May MRT ba papuntang Tagaytay ngayong umaga?": "pt-t-299-ex2",
    "May LRT ba papuntang Tagaytay ngayong hapon?": "pt-t-300-ex1",
    "May bangka ba papuntang Tagaytay ngayong hapon?": "pt-t-300-ex2",
    "May jeepney ba papuntang Vigan bukas?": "pt-t-301-ex1",
    "May bus ba papuntang Vigan bukas?": "pt-t-301-ex2",
    "May tricycle ba papuntang Vigan mamaya?": "pt-t-302-ex1",
    "May taxi ba papuntang Vigan mamaya?": "pt-t-302-ex2",
    "May Grab ba papuntang Vigan ngayong umaga?": "pt-t-303-ex1",
    "May MRT ba papuntang Vigan ngayong umaga?": "pt-t-303-ex2",
    "May LRT ba papuntang Vigan ngayong hapon?": "pt-t-304-ex1",
    "May bangka ba papuntang Vigan ngayong hapon?": "pt-t-304-ex2",
    "May jeepney ba papuntang Iloilo bukas?": "pt-t-305-ex1",
    "May bus ba papuntang Iloilo bukas?": "pt-t-305-ex2",
    "May tricycle ba papuntang Iloilo mamaya?": "pt-t-306-ex1",
    "May taxi ba papuntang Iloilo mamaya?": "pt-t-306-ex2",
    "May Grab ba papuntang Iloilo ngayong umaga?": "pt-t-307-ex1",
    "May MRT ba papuntang Iloilo ngayong umaga?": "pt-t-307-ex2",
    "May LRT ba papuntang Iloilo ngayong hapon?": "pt-t-308-ex1",
    "May bangka ba papuntang Iloilo ngayong hapon?": "pt-t-308-ex2",
    "May jeepney ba papuntang Bohol bukas?": "pt-t-309-ex1",
    "May bus ba papuntang Bohol bukas?": "pt-t-309-ex2",
    "May tricycle ba papuntang Bohol mamaya?": "pt-t-310-ex1",
    "May taxi ba papuntang Bohol mamaya?": "pt-t-310-ex2",
    "May Grab ba papuntang Bohol ngayong umaga?": "pt-t-311-ex1",
    "May MRT ba papuntang Bohol ngayong umaga?": "pt-t-311-ex2",
    "May LRT ba papuntang Bohol ngayong hapon?": "pt-t-312-ex1",
    "May bangka ba papuntang Bohol ngayong hapon?": "pt-t-312-ex2",
    "May jeepney ba papuntang Bicol bukas?": "pt-t-313-ex1",
    "May bus ba papuntang Bicol bukas?": "pt-t-313-ex2",
    "May tricycle ba papuntang Bicol mamaya?": "pt-t-314-ex1",
    "May taxi ba papuntang Bicol mamaya?": "pt-t-314-ex2",
    "May Grab ba papuntang Bicol ngayong umaga?": "pt-t-315-ex1",
    "May MRT ba papuntang Bicol ngayong umaga?": "pt-t-315-ex2",
    "May LRT ba papuntang Bicol ngayong hapon?": "pt-t-316-ex1",
    "May bangka ba papuntang Bicol ngayong hapon?": "pt-t-316-ex2",
    "Anong oras ang jeepney papuntang Maynila?": "pt-t-317-ex1",
    "Anong oras ang bus papuntang Maynila?": "pt-t-317-ex2",
    "Anong oras ang tricycle papuntang Cebu?": "pt-t-318-ex1",
    "Anong oras ang taxi papuntang Cebu?": "pt-t-318-ex2",
    "Anong oras ang Grab papuntang Davao?": "pt-t-319-ex1",
    "Anong oras ang MRT papuntang Davao?": "pt-t-319-ex2",
    "Anong oras ang LRT papuntang Baguio?": "pt-t-320-ex1",
    "Anong oras ang bangka papuntang Baguio?": "pt-t-320-ex2",
    "Anong oras ang jeepney papuntang Boracay?": "pt-t-321-ex1",
    "Anong oras ang bus papuntang Boracay?": "pt-t-321-ex2",
    "Anong oras ang tricycle papuntang Palawan?": "pt-t-322-ex1",
    "Anong oras ang taxi papuntang Palawan?": "pt-t-322-ex2",
    "Anong oras ang Grab papuntang Batangas?": "pt-t-323-ex1",
    "Anong oras ang MRT papuntang Batangas?": "pt-t-323-ex2",
    "Anong oras ang LRT papuntang Tagaytay?": "pt-t-324-ex1",
    "Anong oras ang bangka papuntang Tagaytay?": "pt-t-324-ex2",
    "Anong oras ang jeepney papuntang Vigan?": "pt-t-325-ex1",
    "Anong oras ang bus papuntang Vigan?": "pt-t-325-ex2",
    "Anong oras ang tricycle papuntang Iloilo?": "pt-t-326-ex1",
    "Anong oras ang taxi papuntang Iloilo?": "pt-t-326-ex2",
    "Anong oras ang Grab papuntang Bohol?": "pt-t-327-ex1",
    "Anong oras ang MRT papuntang Bohol?": "pt-t-327-ex2",
    "Anong oras ang LRT papuntang Bicol?": "pt-t-328-ex1",
    "Anong oras ang bangka papuntang Bicol?": "pt-t-328-ex2",
    "Kumain ako sa palengke kahapon.": "pt-t-329-ex1",
    "Kumain ako sa paliparan kahapon.": "pt-t-329-ex2",
    "Kumain ako sa istasyon kanina.": "pt-t-330-ex1",
    "Kumain ako sa ospital kanina.": "pt-t-330-ex2",
    "Kumain ako sa simbahan kagabi.": "pt-t-331-ex1",
    "Kumain ako sa parke kagabi.": "pt-t-331-ex2",
    "Kumain ako sa hardin kaninang umaga.": "pt-t-332-ex1",
    "Kumain ako sa kusina kaninang umaga.": "pt-t-332-ex2",
    "Uminom ako sa kuwarto kahapon.": "pt-t-333-ex1",
    "Uminom ako sa restawran kahapon.": "pt-t-333-ex2",
    "Uminom ako sa kapehan kanina.": "pt-t-334-ex1",
    "Uminom ako sa mall kanina.": "pt-t-334-ex2",
    "Uminom ako sa dagat kagabi.": "pt-t-335-ex1",
    "Uminom ako sa bundok kagabi.": "pt-t-335-ex2",
    "Uminom ako sa lungsod kaninang umaga.": "pt-t-336-ex1",
    "Uminom ako sa bayan kaninang umaga.": "pt-t-336-ex2",
    "Natulog ako sa bahay kahapon.": "pt-t-337-ex1",
    "Natulog ako sa paaralan kahapon.": "pt-t-337-ex2",
    "Natulog ako sa opisina kanina.": "pt-t-338-ex1",
    "Natulog ako sa tindahan kanina.": "pt-t-338-ex2",
    "Natulog ako sa palengke kagabi.": "pt-t-339-ex1",
    "Natulog ako sa paliparan kagabi.": "pt-t-339-ex2",
    "Natulog ako sa istasyon kaninang umaga.": "pt-t-340-ex1",
    "Natulog ako sa ospital kaninang umaga.": "pt-t-340-ex2",
    "Bumangon ako sa simbahan kahapon.": "pt-t-341-ex1",
    "Bumangon ako sa parke kahapon.": "pt-t-341-ex2",
    "Bumangon ako sa hardin kanina.": "pt-t-342-ex1",
    "Bumangon ako sa kusina kanina.": "pt-t-342-ex2",
    "Bumangon ako sa kuwarto kagabi.": "pt-t-343-ex1",
    "Bumangon ako sa restawran kagabi.": "pt-t-343-ex2",
    "Bumangon ako sa kapehan kaninang umaga.": "pt-t-344-ex1",
    "Bumangon ako sa mall kaninang umaga.": "pt-t-344-ex2",
    "Tumakbo ako sa dagat kahapon.": "pt-t-345-ex1",
    "Tumakbo ako sa bundok kahapon.": "pt-t-345-ex2",
    "Tumakbo ako sa lungsod kanina.": "pt-t-346-ex1",
    "Tumakbo ako sa bayan kanina.": "pt-t-346-ex2",
    "Tumakbo ako sa bahay kagabi.": "pt-t-347-ex1",
    "Tumakbo ako sa paaralan kagabi.": "pt-t-347-ex2",
    "Tumakbo ako sa opisina kaninang umaga.": "pt-t-348-ex1",
    "Tumakbo ako sa tindahan kaninang umaga.": "pt-t-348-ex2",
    "Naglakad ako sa palengke kahapon.": "pt-t-349-ex1",
    "Naglakad ako sa paliparan kahapon.": "pt-t-349-ex2",
    "Naglakad ako sa istasyon kanina.": "pt-t-350-ex1",
    "Naglakad ako sa ospital kanina.": "pt-t-350-ex2",
    "Naglakad ako sa simbahan kagabi.": "pt-t-351-ex1",
    "Naglakad ako sa parke kagabi.": "pt-t-351-ex2",
    "Naglakad ako sa hardin kaninang umaga.": "pt-t-352-ex1",
    "Naglakad ako sa kusina kaninang umaga.": "pt-t-352-ex2",
    "Sumakay ako sa kuwarto kahapon.": "pt-t-353-ex1",
    "Sumakay ako sa restawran kahapon.": "pt-t-353-ex2",
    "Sumakay ako sa kapehan kanina.": "pt-t-354-ex1",
    "Sumakay ako sa mall kanina.": "pt-t-354-ex2",
    "Sumakay ako sa dagat kagabi.": "pt-t-355-ex1",
    "Sumakay ako sa bundok kagabi.": "pt-t-355-ex2",
    "Sumakay ako sa lungsod kaninang umaga.": "pt-t-356-ex1",
    "Sumakay ako sa bayan kaninang umaga.": "pt-t-356-ex2",
    "Pumasok ako sa bahay kahapon.": "pt-t-357-ex1",
    "Pumasok ako sa paaralan kahapon.": "pt-t-357-ex2",
    "Pumasok ako sa opisina kanina.": "pt-t-358-ex1",
    "Pumasok ako sa tindahan kanina.": "pt-t-358-ex2",
    "Pumasok ako sa palengke kagabi.": "pt-t-359-ex1",
    "Pumasok ako sa paliparan kagabi.": "pt-t-359-ex2",
    "Pumasok ako sa istasyon kaninang umaga.": "pt-t-360-ex1",
    "Pumasok ako sa ospital kaninang umaga.": "pt-t-360-ex2",
    "Lumabas ako sa simbahan kahapon.": "pt-t-361-ex1",
    "Lumabas ako sa parke kahapon.": "pt-t-361-ex2",
    "Lumabas ako sa hardin kanina.": "pt-t-362-ex1",
    "Lumabas ako sa kusina kanina.": "pt-t-362-ex2",
    "Lumabas ako sa kuwarto kagabi.": "pt-t-363-ex1",
    "Lumabas ako sa restawran kagabi.": "pt-t-363-ex2",
    "Lumabas ako sa kapehan kaninang umaga.": "pt-t-364-ex1",
    "Lumabas ako sa mall kaninang umaga.": "pt-t-364-ex2",
    "Tumawag ako sa dagat kahapon.": "pt-t-365-ex1",
    "Tumawag ako sa bundok kahapon.": "pt-t-365-ex2",
    "Tumawag ako sa lungsod kanina.": "pt-t-366-ex1",
    "Tumawag ako sa bayan kanina.": "pt-t-366-ex2",
    "Tumawag ako sa bahay kagabi.": "pt-t-367-ex1",
    "Tumawag ako sa paaralan kagabi.": "pt-t-367-ex2",
    "Tumawag ako sa opisina kaninang umaga.": "pt-t-368-ex1",
    "Tumawag ako sa tindahan kaninang umaga.": "pt-t-368-ex2",
    "Nagbasa ako sa palengke kahapon.": "pt-t-369-ex1",
    "Nagbasa ako sa paliparan kahapon.": "pt-t-369-ex2",
    "Nagbasa ako sa istasyon kanina.": "pt-t-370-ex1",
    "Nagbasa ako sa ospital kanina.": "pt-t-370-ex2",
    "Nagbasa ako sa simbahan kagabi.": "pt-t-371-ex1",
    "Nagbasa ako sa parke kagabi.": "pt-t-371-ex2",
    "Nagbasa ako sa hardin kaninang umaga.": "pt-t-372-ex1",
    "Nagbasa ako sa kusina kaninang umaga.": "pt-t-372-ex2",
    "Nagsulat ako sa kuwarto kahapon.": "pt-t-373-ex1",
    "Nagsulat ako sa restawran kahapon.": "pt-t-373-ex2",
    "Nagsulat ako sa kapehan kanina.": "pt-t-374-ex1",
    "Nagsulat ako sa mall kanina.": "pt-t-374-ex2",
    "Nagsulat ako sa dagat kagabi.": "pt-t-375-ex1",
    "Nagsulat ako sa bundok kagabi.": "pt-t-375-ex2",
    "Nagsulat ako sa lungsod kaninang umaga.": "pt-t-376-ex1",
    "Nagsulat ako sa bayan kaninang umaga.": "pt-t-376-ex2",
    "Nag-aral ako sa bahay kahapon.": "pt-t-377-ex1",
    "Nag-aral ako sa paaralan kahapon.": "pt-t-377-ex2",
    "Nag-aral ako sa opisina kanina.": "pt-t-378-ex1",
    "Nag-aral ako sa tindahan kanina.": "pt-t-378-ex2",
    "Nag-aral ako sa palengke kagabi.": "pt-t-379-ex1",
    "Nag-aral ako sa paliparan kagabi.": "pt-t-379-ex2",
    "Nag-aral ako sa istasyon kaninang umaga.": "pt-t-380-ex1",
    "Nag-aral ako sa ospital kaninang umaga.": "pt-t-380-ex2",
    "Nagtrabaho ako sa simbahan kahapon.": "pt-t-381-ex1",
    "Nagtrabaho ako sa parke kahapon.": "pt-t-381-ex2",
    "Nagtrabaho ako sa hardin kanina.": "pt-t-382-ex1",
    "Nagtrabaho ako sa kusina kanina.": "pt-t-382-ex2",
    "Nagtrabaho ako sa kuwarto kagabi.": "pt-t-383-ex1",
    "Nagtrabaho ako sa restawran kagabi.": "pt-t-383-ex2",
    "Nagtrabaho ako sa kapehan kaninang umaga.": "pt-t-384-ex1",
    "Nagtrabaho ako sa mall kaninang umaga.": "pt-t-384-ex2",
    "Naglaro ako sa dagat kahapon.": "pt-t-385-ex1",
    "Naglaro ako sa bundok kahapon.": "pt-t-385-ex2",
    "Naglaro ako sa lungsod kanina.": "pt-t-386-ex1",
    "Naglaro ako sa bayan kanina.": "pt-t-386-ex2",
    "Naglaro ako sa bahay kagabi.": "pt-t-387-ex1",
    "Naglaro ako sa paaralan kagabi.": "pt-t-387-ex2",
    "Naglaro ako sa opisina kaninang umaga.": "pt-t-388-ex1",
    "Naglaro ako sa tindahan kaninang umaga.": "pt-t-388-ex2",
    "Kumanta ako sa palengke kahapon.": "pt-t-389-ex1",
    "Kumanta ako sa paliparan kahapon.": "pt-t-389-ex2",
    "Kumanta ako sa istasyon kanina.": "pt-t-390-ex1",
    "Kumanta ako sa ospital kanina.": "pt-t-390-ex2",
    "Kumanta ako sa simbahan kagabi.": "pt-t-391-ex1",
    "Kumanta ako sa parke kagabi.": "pt-t-391-ex2",
    "Kumanta ako sa hardin kaninang umaga.": "pt-t-392-ex1",
    "Kumanta ako sa kusina kaninang umaga.": "pt-t-392-ex2",
    "Sumayaw ako sa kuwarto kahapon.": "pt-t-393-ex1",
    "Sumayaw ako sa restawran kahapon.": "pt-t-393-ex2",
    "Sumayaw ako sa kapehan kanina.": "pt-t-394-ex1",
    "Sumayaw ako sa mall kanina.": "pt-t-394-ex2",
    "Sumayaw ako sa dagat kagabi.": "pt-t-395-ex1",
    "Sumayaw ako sa bundok kagabi.": "pt-t-395-ex2",
    "Sumayaw ako sa lungsod kaninang umaga.": "pt-t-396-ex1",
    "Sumayaw ako sa bayan kaninang umaga.": "pt-t-396-ex2",
    "Nagluto ako sa bahay kahapon.": "pt-t-397-ex1",
    "Nagluto ako sa paaralan kahapon.": "pt-t-397-ex2",
    "Nagluto ako sa opisina kanina.": "pt-t-398-ex1",
    "Nagluto ako sa tindahan kanina.": "pt-t-398-ex2",
    "Nagluto ako sa palengke kagabi.": "pt-t-399-ex1",
    "Nagluto ako sa paliparan kagabi.": "pt-t-399-ex2",
    "Nagluto ako sa istasyon kaninang umaga.": "pt-t-400-ex1",
    "Nagluto ako sa ospital kaninang umaga.": "pt-t-400-ex2",
    "Naglinis ako sa simbahan kahapon.": "pt-t-401-ex1",
    "Naglinis ako sa parke kahapon.": "pt-t-401-ex2",
    "Naglinis ako sa hardin kanina.": "pt-t-402-ex1",
    "Naglinis ako sa kusina kanina.": "pt-t-402-ex2",
    "Naglinis ako sa kuwarto kagabi.": "pt-t-403-ex1",
    "Naglinis ako sa restawran kagabi.": "pt-t-403-ex2",
    "Naglinis ako sa kapehan kaninang umaga.": "pt-t-404-ex1",
    "Naglinis ako sa mall kaninang umaga.": "pt-t-404-ex2",
    "Bumili ako sa dagat kahapon.": "pt-t-405-ex1",
    "Bumili ako sa bundok kahapon.": "pt-t-405-ex2",
    "Bumili ako sa lungsod kanina.": "pt-t-406-ex1",
    "Bumili ako sa bayan kanina.": "pt-t-406-ex2",
    "Bumili ako sa bahay kagabi.": "pt-t-407-ex1",
    "Bumili ako sa paaralan kagabi.": "pt-t-407-ex2",
    "Bumili ako sa opisina kaninang umaga.": "pt-t-408-ex1",
    "Bumili ako sa tindahan kaninang umaga.": "pt-t-408-ex2",
    "Nagbayad ako sa palengke kahapon.": "pt-t-409-ex1",
    "Nagbayad ako sa paliparan kahapon.": "pt-t-409-ex2",
    "Nagbayad ako sa istasyon kanina.": "pt-t-410-ex1",
    "Nagbayad ako sa ospital kanina.": "pt-t-410-ex2",
    "Nagbayad ako sa simbahan kagabi.": "pt-t-411-ex1",
    "Nagbayad ako sa parke kagabi.": "pt-t-411-ex2",
    "Nagbayad ako sa hardin kaninang umaga.": "pt-t-412-ex1",
    "Nagbayad ako sa kusina kaninang umaga.": "pt-t-412-ex2",
    "Naghintay ako sa kuwarto kahapon.": "pt-t-413-ex1",
    "Naghintay ako sa restawran kahapon.": "pt-t-413-ex2",
    "Naghintay ako sa kapehan kanina.": "pt-t-414-ex1",
    "Naghintay ako sa mall kanina.": "pt-t-414-ex2",
    "Naghintay ako sa dagat kagabi.": "pt-t-415-ex1",
    "Naghintay ako sa bundok kagabi.": "pt-t-415-ex2",
    "Naghintay ako sa lungsod kaninang umaga.": "pt-t-416-ex1",
    "Naghintay ako sa bayan kaninang umaga.": "pt-t-416-ex2",
    "Nagpahinga ako sa bahay kahapon.": "pt-t-417-ex1",
    "Nagpahinga ako sa paaralan kahapon.": "pt-t-417-ex2",
    "Nagpahinga ako sa opisina kanina.": "pt-t-418-ex1",
    "Nagpahinga ako sa tindahan kanina.": "pt-t-418-ex2",
    "Nagpahinga ako sa palengke kagabi.": "pt-t-419-ex1",
    "Nagpahinga ako sa paliparan kagabi.": "pt-t-419-ex2",
    "Nagpahinga ako sa istasyon kaninang umaga.": "pt-t-420-ex1",
    "Nagpahinga ako sa ospital kaninang umaga.": "pt-t-420-ex2",
    "Tumulong ako sa simbahan kahapon.": "pt-t-421-ex1",
    "Tumulong ako sa parke kahapon.": "pt-t-421-ex2",
    "Tumulong ako sa hardin kanina.": "pt-t-422-ex1",
    "Tumulong ako sa kusina kanina.": "pt-t-422-ex2",
    "Tumulong ako sa kuwarto kagabi.": "pt-t-423-ex1",
    "Tumulong ako sa restawran kagabi.": "pt-t-423-ex2",
    "Tumulong ako sa kapehan kaninang umaga.": "pt-t-424-ex1",
    "Tumulong ako sa mall kaninang umaga.": "pt-t-424-ex2",
    "Binili ko ang libro kahapon.": "pt-t-425-ex1",
    "Binili ko ang telepono kahapon.": "pt-t-425-ex2",
    "Binili ko ang bag kanina.": "pt-t-426-ex1",
    "Binili ko ang susi kanina.": "pt-t-426-ex2",
    "Binili ko ang pera kagabi.": "pt-t-427-ex1",
    "Binili ko ang tiket kagabi.": "pt-t-427-ex2",
    "Binili ko ang payong kaninang umaga.": "pt-t-428-ex1",
    "Binili ko ang larawan kaninang umaga.": "pt-t-428-ex2",
    "Kinain ko ang regalo kahapon.": "pt-t-429-ex1",
    "Kinain ko ang sulat kahapon.": "pt-t-429-ex2",
    "Kinain ko ang listahan kanina.": "pt-t-430-ex1",
    "Kinain ko ang resibo kanina.": "pt-t-430-ex2",
    "Kinain ko ang mapa kagabi.": "pt-t-431-ex1",
    "Kinain ko ang lapis kagabi.": "pt-t-431-ex2",
    "Kinain ko ang papel kaninang umaga.": "pt-t-432-ex1",
    "Kinain ko ang libro kaninang umaga.": "pt-t-432-ex2",
    "Ininom ko ang telepono kahapon.": "pt-t-433-ex1",
    "Ininom ko ang bag kahapon.": "pt-t-433-ex2",
    "Ininom ko ang susi kanina.": "pt-t-434-ex1",
    "Ininom ko ang pera kanina.": "pt-t-434-ex2",
    "Ininom ko ang tiket kagabi.": "pt-t-435-ex1",
    "Ininom ko ang payong kagabi.": "pt-t-435-ex2",
    "Ininom ko ang larawan kaninang umaga.": "pt-t-436-ex1",
    "Ininom ko ang regalo kaninang umaga.": "pt-t-436-ex2",
    "Binasa ko ang sulat kahapon.": "pt-t-437-ex1",
    "Binasa ko ang listahan kahapon.": "pt-t-437-ex2",
    "Binasa ko ang resibo kanina.": "pt-t-438-ex1",
    "Binasa ko ang mapa kanina.": "pt-t-438-ex2",
    "Binasa ko ang lapis kagabi.": "pt-t-439-ex1",
    "Binasa ko ang papel kagabi.": "pt-t-439-ex2",
    "Binasa ko ang libro kaninang umaga.": "pt-t-440-ex1",
    "Binasa ko ang telepono kaninang umaga.": "pt-t-440-ex2",
    "Isinulat ko ang bag kahapon.": "pt-t-441-ex1",
    "Isinulat ko ang susi kahapon.": "pt-t-441-ex2",
    "Isinulat ko ang pera kanina.": "pt-t-442-ex1",
    "Isinulat ko ang tiket kanina.": "pt-t-442-ex2",
    "Isinulat ko ang payong kagabi.": "pt-t-443-ex1",
    "Isinulat ko ang larawan kagabi.": "pt-t-443-ex2",
    "Isinulat ko ang regalo kaninang umaga.": "pt-t-444-ex1",
    "Isinulat ko ang sulat kaninang umaga.": "pt-t-444-ex2",
    "Niluto ko ang listahan kahapon.": "pt-t-445-ex1",
    "Niluto ko ang resibo kahapon.": "pt-t-445-ex2",
    "Niluto ko ang mapa kanina.": "pt-t-446-ex1",
    "Niluto ko ang lapis kanina.": "pt-t-446-ex2",
    "Niluto ko ang papel kagabi.": "pt-t-447-ex1",
    "Niluto ko ang libro kagabi.": "pt-t-447-ex2",
    "Niluto ko ang telepono kaninang umaga.": "pt-t-448-ex1",
    "Niluto ko ang bag kaninang umaga.": "pt-t-448-ex2",
    "Nilinis ko ang susi kahapon.": "pt-t-449-ex1",
    "Nilinis ko ang pera kahapon.": "pt-t-449-ex2",
    "Nilinis ko ang tiket kanina.": "pt-t-450-ex1",
    "Nilinis ko ang payong kanina.": "pt-t-450-ex2",
    "Nilinis ko ang larawan kagabi.": "pt-t-451-ex1",
    "Nilinis ko ang regalo kagabi.": "pt-t-451-ex2",
    "Nilinis ko ang sulat kaninang umaga.": "pt-t-452-ex1",
    "Nilinis ko ang listahan kaninang umaga.": "pt-t-452-ex2",
    "Binuksan ko ang resibo kahapon.": "pt-t-453-ex1",
    "Binuksan ko ang mapa kahapon.": "pt-t-453-ex2",
    "Binuksan ko ang lapis kanina.": "pt-t-454-ex1",
    "Binuksan ko ang papel kanina.": "pt-t-454-ex2",
    "Binuksan ko ang libro kagabi.": "pt-t-455-ex1",
    "Binuksan ko ang telepono kagabi.": "pt-t-455-ex2",
    "Binuksan ko ang bag kaninang umaga.": "pt-t-456-ex1",
    "Binuksan ko ang susi kaninang umaga.": "pt-t-456-ex2",
    "Isinara ko ang pera kahapon.": "pt-t-457-ex1",
    "Isinara ko ang tiket kahapon.": "pt-t-457-ex2",
    "Isinara ko ang payong kanina.": "pt-t-458-ex1",
    "Isinara ko ang larawan kanina.": "pt-t-458-ex2",
    "Isinara ko ang regalo kagabi.": "pt-t-459-ex1",
    "Isinara ko ang sulat kagabi.": "pt-t-459-ex2",
    "Isinara ko ang listahan kaninang umaga.": "pt-t-460-ex1",
    "Isinara ko ang resibo kaninang umaga.": "pt-t-460-ex2",
    "Kinuha ko ang mapa kahapon.": "pt-t-461-ex1",
    "Kinuha ko ang lapis kahapon.": "pt-t-461-ex2",
    "Kinuha ko ang papel kanina.": "pt-t-462-ex1",
    "Kinuha ko ang libro kanina.": "pt-t-462-ex2",
    "Kinuha ko ang telepono kagabi.": "pt-t-463-ex1",
    "Kinuha ko ang bag kagabi.": "pt-t-463-ex2",
    "Kinuha ko ang susi kaninang umaga.": "pt-t-464-ex1",
    "Kinuha ko ang pera kaninang umaga.": "pt-t-464-ex2",
    "Dinala ko ang tiket kahapon.": "pt-t-465-ex1",
    "Dinala ko ang payong kahapon.": "pt-t-465-ex2",
    "Dinala ko ang larawan kanina.": "pt-t-466-ex1",
    "Dinala ko ang regalo kanina.": "pt-t-466-ex2",
    "Dinala ko ang sulat kagabi.": "pt-t-467-ex1",
    "Dinala ko ang listahan kagabi.": "pt-t-467-ex2",
    "Dinala ko ang resibo kaninang umaga.": "pt-t-468-ex1",
    "Dinala ko ang mapa kaninang umaga.": "pt-t-468-ex2",
    "Hinanap ko ang lapis kahapon.": "pt-t-469-ex1",
    "Hinanap ko ang papel kahapon.": "pt-t-469-ex2",
    "Hinanap ko ang libro kanina.": "pt-t-470-ex1",
    "Hinanap ko ang telepono kanina.": "pt-t-470-ex2",
    "Hinanap ko ang bag kagabi.": "pt-t-471-ex1",
    "Hinanap ko ang susi kagabi.": "pt-t-471-ex2",
    "Hinanap ko ang pera kaninang umaga.": "pt-t-472-ex1",
    "Hinanap ko ang tiket kaninang umaga.": "pt-t-472-ex2",
    "Tinawagan ko ang payong kahapon.": "pt-t-473-ex1",
    "Tinawagan ko ang larawan kahapon.": "pt-t-473-ex2",
    "Tinawagan ko ang regalo kanina.": "pt-t-474-ex1",
    "Tinawagan ko ang sulat kanina.": "pt-t-474-ex2",
    "Tinawagan ko ang listahan kagabi.": "pt-t-475-ex1",
    "Tinawagan ko ang resibo kagabi.": "pt-t-475-ex2",
    "Tinawagan ko ang mapa kaninang umaga.": "pt-t-476-ex1",
    "Tinawagan ko ang lapis kaninang umaga.": "pt-t-476-ex2",
    "Tinulungan ko ang papel kahapon.": "pt-t-477-ex1",
    "Tinulungan ko ang libro kahapon.": "pt-t-477-ex2",
    "Tinulungan ko ang telepono kanina.": "pt-t-478-ex1",
    "Tinulungan ko ang bag kanina.": "pt-t-478-ex2",
    "Tinulungan ko ang susi kagabi.": "pt-t-479-ex1",
    "Tinulungan ko ang pera kagabi.": "pt-t-479-ex2",
    "Tinulungan ko ang tiket kaninang umaga.": "pt-t-480-ex1",
    "Tinulungan ko ang payong kaninang umaga.": "pt-t-480-ex2",
    "Tiningnan ko ang larawan kahapon.": "pt-t-481-ex1",
    "Tiningnan ko ang regalo kahapon.": "pt-t-481-ex2",
    "Tiningnan ko ang sulat kanina.": "pt-t-482-ex1",
    "Tiningnan ko ang listahan kanina.": "pt-t-482-ex2",
    "Tiningnan ko ang resibo kagabi.": "pt-t-483-ex1",
    "Tiningnan ko ang mapa kagabi.": "pt-t-483-ex2",
    "Tiningnan ko ang lapis kaninang umaga.": "pt-t-484-ex1",
    "Tiningnan ko ang papel kaninang umaga.": "pt-t-484-ex2",
    "Pinakinggan ko ang libro kahapon.": "pt-t-485-ex1",
    "Pinakinggan ko ang telepono kahapon.": "pt-t-485-ex2",
    "Pinakinggan ko ang bag kanina.": "pt-t-486-ex1",
    "Pinakinggan ko ang susi kanina.": "pt-t-486-ex2",
    "Pinakinggan ko ang pera kagabi.": "pt-t-487-ex1",
    "Pinakinggan ko ang tiket kagabi.": "pt-t-487-ex2",
    "Pinakinggan ko ang payong kaninang umaga.": "pt-t-488-ex1",
    "Pinakinggan ko ang larawan kaninang umaga.": "pt-t-488-ex2",
    "Pinanood ko ang regalo kahapon.": "pt-t-489-ex1",
    "Pinanood ko ang sulat kahapon.": "pt-t-489-ex2",
    "Pinanood ko ang listahan kanina.": "pt-t-490-ex1",
    "Pinanood ko ang resibo kanina.": "pt-t-490-ex2",
    "Pinanood ko ang mapa kagabi.": "pt-t-491-ex1",
    "Pinanood ko ang lapis kagabi.": "pt-t-491-ex2",
    "Pinanood ko ang papel kaninang umaga.": "pt-t-492-ex1",
    "Pinanood ko ang libro kaninang umaga.": "pt-t-492-ex2",
    "Tinapos ko ang telepono kahapon.": "pt-t-493-ex1",
    "Tinapos ko ang bag kahapon.": "pt-t-493-ex2",
    "Tinapos ko ang susi kanina.": "pt-t-494-ex1",
    "Tinapos ko ang pera kanina.": "pt-t-494-ex2",
    "Tinapos ko ang tiket kagabi.": "pt-t-495-ex1",
    "Tinapos ko ang payong kagabi.": "pt-t-495-ex2",
    "Tinapos ko ang larawan kaninang umaga.": "pt-t-496-ex1",
    "Tinapos ko ang regalo kaninang umaga.": "pt-t-496-ex2",
    "Binayaran ko ang sulat kahapon.": "pt-t-497-ex1",
    "Binayaran ko ang listahan kahapon.": "pt-t-497-ex2",
    "Binayaran ko ang resibo kanina.": "pt-t-498-ex1",
    "Binayaran ko ang mapa kanina.": "pt-t-498-ex2",
    "Binayaran ko ang lapis kagabi.": "pt-t-499-ex1",
    "Binayaran ko ang papel kagabi.": "pt-t-499-ex2",
    "Binayaran ko ang libro kaninang umaga.": "pt-t-500-ex1",
    "Binayaran ko ang telepono kaninang umaga.": "pt-t-500-ex2",
    "Inayos ko ang bag kahapon.": "pt-t-501-ex1",
    "Inayos ko ang susi kahapon.": "pt-t-501-ex2",
    "Inayos ko ang pera kanina.": "pt-t-502-ex1",
    "Inayos ko ang tiket kanina.": "pt-t-502-ex2",
    "Inayos ko ang payong kagabi.": "pt-t-503-ex1",
    "Inayos ko ang larawan kagabi.": "pt-t-503-ex2",
    "Inayos ko ang regalo kaninang umaga.": "pt-t-504-ex1",
    "Inayos ko ang sulat kaninang umaga.": "pt-t-504-ex2",
    "Gusto kong kumain sa dagat bukas.": "pt-t-505-ex1",
    "Gusto kong kumain sa bundok mamaya.": "pt-t-505-ex2",
    "Gusto kong uminom sa lungsod bukas.": "pt-t-506-ex1",
    "Gusto kong uminom sa bayan mamaya.": "pt-t-506-ex2",
    "Gusto kong matulog sa bahay bukas.": "pt-t-507-ex1",
    "Gusto kong matulog sa paaralan mamaya.": "pt-t-507-ex2",
    "Gusto kong bumangon sa opisina bukas.": "pt-t-508-ex1",
    "Gusto kong bumangon sa tindahan mamaya.": "pt-t-508-ex2",
    "Gusto kong tumakbo sa palengke bukas.": "pt-t-509-ex1",
    "Gusto kong tumakbo sa paliparan mamaya.": "pt-t-509-ex2",
    "Gusto kong maglakad sa istasyon bukas.": "pt-t-510-ex1",
    "Gusto kong maglakad sa ospital mamaya.": "pt-t-510-ex2",
    "Gusto kong sumakay sa simbahan bukas.": "pt-t-511-ex1",
    "Gusto kong sumakay sa parke mamaya.": "pt-t-511-ex2",
    "Gusto kong umuwi sa hardin bukas.": "pt-t-512-ex1",
    "Gusto kong umuwi sa kusina mamaya.": "pt-t-512-ex2",
    "Gusto kong pumasok sa kuwarto bukas.": "pt-t-513-ex1",
    "Gusto kong pumasok sa restawran mamaya.": "pt-t-513-ex2",
    "Gusto kong lumabas sa kapehan bukas.": "pt-t-514-ex1",
    "Gusto kong lumabas sa mall mamaya.": "pt-t-514-ex2",
    "Gusto kong tumawag sa dagat bukas.": "pt-t-515-ex1",
    "Gusto kong tumawag sa bundok mamaya.": "pt-t-515-ex2",
    "Gusto kong magbasa sa lungsod bukas.": "pt-t-516-ex1",
    "Gusto kong magbasa sa bayan mamaya.": "pt-t-516-ex2",
    "Gusto kong magsulat sa bahay bukas.": "pt-t-517-ex1",
    "Gusto kong magsulat sa paaralan mamaya.": "pt-t-517-ex2",
    "Gusto kong mag-aral sa opisina bukas.": "pt-t-518-ex1",
    "Gusto kong mag-aral sa tindahan mamaya.": "pt-t-518-ex2",
    "Gusto kong magtrabaho sa palengke bukas.": "pt-t-519-ex1",
    "Gusto kong magtrabaho sa paliparan mamaya.": "pt-t-519-ex2",
    "Gusto kong maglaro sa istasyon bukas.": "pt-t-520-ex1",
    "Gusto kong maglaro sa ospital mamaya.": "pt-t-520-ex2",
    "Gusto kong kumanta sa simbahan bukas.": "pt-t-521-ex1",
    "Gusto kong kumanta sa parke mamaya.": "pt-t-521-ex2",
    "Gusto kong sumayaw sa hardin bukas.": "pt-t-522-ex1",
    "Gusto kong sumayaw sa kusina mamaya.": "pt-t-522-ex2",
    "Gusto kong magluto sa kuwarto bukas.": "pt-t-523-ex1",
    "Gusto kong magluto sa restawran mamaya.": "pt-t-523-ex2",
    "Gusto kong maglinis sa kapehan bukas.": "pt-t-524-ex1",
    "Gusto kong maglinis sa mall mamaya.": "pt-t-524-ex2",
    "Gusto kong maglaba sa dagat bukas.": "pt-t-525-ex1",
    "Gusto kong maglaba sa bundok mamaya.": "pt-t-525-ex2",
    "Gusto kong bumili sa lungsod bukas.": "pt-t-526-ex1",
    "Gusto kong bumili sa bayan mamaya.": "pt-t-526-ex2",
    "Gusto kong magbayad sa bahay bukas.": "pt-t-527-ex1",
    "Gusto kong magbayad sa paaralan mamaya.": "pt-t-527-ex2",
    "Gusto kong maghintay sa opisina bukas.": "pt-t-528-ex1",
    "Gusto kong maghintay sa tindahan mamaya.": "pt-t-528-ex2",
    "Gusto kong magpahinga sa palengke bukas.": "pt-t-529-ex1",
    "Gusto kong magpahinga sa paliparan mamaya.": "pt-t-529-ex2",
    "Gusto kong tumulong sa istasyon bukas.": "pt-t-530-ex1",
    "Gusto kong tumulong sa ospital mamaya.": "pt-t-530-ex2",
    "Gusto kong magtanong sa simbahan bukas.": "pt-t-531-ex1",
    "Gusto kong magtanong sa parke mamaya.": "pt-t-531-ex2",
    "Gusto kong sumagot sa hardin bukas.": "pt-t-532-ex1",
    "Gusto kong sumagot sa kusina mamaya.": "pt-t-532-ex2",
    "Gusto mong kumain sa kuwarto bukas.": "pt-t-533-ex1",
    "Gusto mong kumain sa restawran mamaya.": "pt-t-533-ex2",
    "Gusto mong uminom sa kapehan bukas.": "pt-t-534-ex1",
    "Gusto mong uminom sa mall mamaya.": "pt-t-534-ex2",
    "Gusto mong matulog sa dagat bukas.": "pt-t-535-ex1",
    "Gusto mong matulog sa bundok mamaya.": "pt-t-535-ex2",
    "Gusto mong bumangon sa lungsod bukas.": "pt-t-536-ex1",
    "Gusto mong bumangon sa bayan mamaya.": "pt-t-536-ex2",
    "Gusto mong tumakbo sa bahay bukas.": "pt-t-537-ex1",
    "Gusto mong tumakbo sa paaralan mamaya.": "pt-t-537-ex2",
    "Gusto mong maglakad sa opisina bukas.": "pt-t-538-ex1",
    "Gusto mong maglakad sa tindahan mamaya.": "pt-t-538-ex2",
    "Gusto mong sumakay sa palengke bukas.": "pt-t-539-ex1",
    "Gusto mong sumakay sa paliparan mamaya.": "pt-t-539-ex2",
    "Gusto mong umuwi sa istasyon bukas.": "pt-t-540-ex1",
    "Gusto mong umuwi sa ospital mamaya.": "pt-t-540-ex2",
    "Gusto mong pumasok sa simbahan bukas.": "pt-t-541-ex1",
    "Gusto mong pumasok sa parke mamaya.": "pt-t-541-ex2",
    "Gusto mong lumabas sa hardin bukas.": "pt-t-542-ex1",
    "Gusto mong lumabas sa kusina mamaya.": "pt-t-542-ex2",
    "Gusto mong tumawag sa kuwarto bukas.": "pt-t-543-ex1",
    "Gusto mong tumawag sa restawran mamaya.": "pt-t-543-ex2",
    "Gusto mong magbasa sa kapehan bukas.": "pt-t-544-ex1",
    "Gusto mong magbasa sa mall mamaya.": "pt-t-544-ex2",
    "Gusto mong magsulat sa dagat bukas.": "pt-t-545-ex1",
    "Gusto mong magsulat sa bundok mamaya.": "pt-t-545-ex2",
    "Gusto mong mag-aral sa lungsod bukas.": "pt-t-546-ex1",
    "Gusto mong mag-aral sa bayan mamaya.": "pt-t-546-ex2",
    "Gusto mong magtrabaho sa bahay bukas.": "pt-t-547-ex1",
    "Gusto mong magtrabaho sa paaralan mamaya.": "pt-t-547-ex2",
    "Gusto mong maglaro sa opisina bukas.": "pt-t-548-ex1",
    "Gusto mong maglaro sa tindahan mamaya.": "pt-t-548-ex2",
    "Gusto mong kumanta sa palengke bukas.": "pt-t-549-ex1",
    "Gusto mong kumanta sa paliparan mamaya.": "pt-t-549-ex2",
    "Gusto mong sumayaw sa istasyon bukas.": "pt-t-550-ex1",
    "Gusto mong sumayaw sa ospital mamaya.": "pt-t-550-ex2",
    "Gusto mong magluto sa simbahan bukas.": "pt-t-551-ex1",
    "Gusto mong magluto sa parke mamaya.": "pt-t-551-ex2",
    "Gusto mong maglinis sa hardin bukas.": "pt-t-552-ex1",
    "Gusto mong maglinis sa kusina mamaya.": "pt-t-552-ex2",
    "Gusto mong maglaba sa kuwarto bukas.": "pt-t-553-ex1",
    "Gusto mong maglaba sa restawran mamaya.": "pt-t-553-ex2",
    "Gusto mong bumili sa kapehan bukas.": "pt-t-554-ex1",
    "Gusto mong bumili sa mall mamaya.": "pt-t-554-ex2",
    "Gusto mong magbayad sa dagat bukas.": "pt-t-555-ex1",
    "Gusto mong magbayad sa bundok mamaya.": "pt-t-555-ex2",
    "Gusto mong maghintay sa lungsod bukas.": "pt-t-556-ex1",
    "Gusto mong maghintay sa bayan mamaya.": "pt-t-556-ex2",
    "Gusto mong magpahinga sa bahay bukas.": "pt-t-557-ex1",
    "Gusto mong magpahinga sa paaralan mamaya.": "pt-t-557-ex2",
    "Gusto mong tumulong sa opisina bukas.": "pt-t-558-ex1",
    "Gusto mong tumulong sa tindahan mamaya.": "pt-t-558-ex2",
    "Gusto mong magtanong sa palengke bukas.": "pt-t-559-ex1",
    "Gusto mong magtanong sa paliparan mamaya.": "pt-t-559-ex2",
    "Gusto mong sumagot sa istasyon bukas.": "pt-t-560-ex1",
    "Gusto mong sumagot sa ospital mamaya.": "pt-t-560-ex2",
    "Gusto niyang kumain sa simbahan bukas.": "pt-t-561-ex1",
    "Gusto niyang kumain sa parke mamaya.": "pt-t-561-ex2",
    "Gusto niyang uminom sa hardin bukas.": "pt-t-562-ex1",
    "Gusto niyang uminom sa kusina mamaya.": "pt-t-562-ex2",
    "Gusto niyang matulog sa kuwarto bukas.": "pt-t-563-ex1",
    "Gusto niyang matulog sa restawran mamaya.": "pt-t-563-ex2",
    "Gusto niyang bumangon sa kapehan bukas.": "pt-t-564-ex1",
    "Gusto niyang bumangon sa mall mamaya.": "pt-t-564-ex2",
    "Gusto niyang tumakbo sa dagat bukas.": "pt-t-565-ex1",
    "Gusto niyang tumakbo sa bundok mamaya.": "pt-t-565-ex2",
    "Gusto niyang maglakad sa lungsod bukas.": "pt-t-566-ex1",
    "Gusto niyang maglakad sa bayan mamaya.": "pt-t-566-ex2",
    "Gusto niyang sumakay sa bahay bukas.": "pt-t-567-ex1",
    "Gusto niyang sumakay sa paaralan mamaya.": "pt-t-567-ex2",
    "Gusto niyang umuwi sa opisina bukas.": "pt-t-568-ex1",
    "Gusto niyang umuwi sa tindahan mamaya.": "pt-t-568-ex2",
    "Gusto niyang pumasok sa palengke bukas.": "pt-t-569-ex1",
    "Gusto niyang pumasok sa paliparan mamaya.": "pt-t-569-ex2",
    "Gusto niyang lumabas sa istasyon bukas.": "pt-t-570-ex1",
    "Gusto niyang lumabas sa ospital mamaya.": "pt-t-570-ex2",
    "Gusto niyang tumawag sa simbahan bukas.": "pt-t-571-ex1",
    "Gusto niyang tumawag sa parke mamaya.": "pt-t-571-ex2",
    "Gusto niyang magbasa sa hardin bukas.": "pt-t-572-ex1",
    "Gusto niyang magbasa sa kusina mamaya.": "pt-t-572-ex2",
    "Gusto niyang magsulat sa kuwarto bukas.": "pt-t-573-ex1",
    "Gusto niyang magsulat sa restawran mamaya.": "pt-t-573-ex2",
    "Gusto niyang mag-aral sa kapehan bukas.": "pt-t-574-ex1",
    "Gusto niyang mag-aral sa mall mamaya.": "pt-t-574-ex2",
    "Gusto niyang magtrabaho sa dagat bukas.": "pt-t-575-ex1",
    "Gusto niyang magtrabaho sa bundok mamaya.": "pt-t-575-ex2",
    "Gusto niyang maglaro sa lungsod bukas.": "pt-t-576-ex1",
    "Gusto niyang maglaro sa bayan mamaya.": "pt-t-576-ex2",
    "Gusto niyang kumanta sa bahay bukas.": "pt-t-577-ex1",
    "Gusto niyang kumanta sa paaralan mamaya.": "pt-t-577-ex2",
    "Gusto niyang sumayaw sa opisina bukas.": "pt-t-578-ex1",
    "Gusto niyang sumayaw sa tindahan mamaya.": "pt-t-578-ex2",
    "Gusto niyang magluto sa palengke bukas.": "pt-t-579-ex1",
    "Gusto niyang magluto sa paliparan mamaya.": "pt-t-579-ex2",
    "Gusto niyang maglinis sa istasyon bukas.": "pt-t-580-ex1",
    "Gusto niyang maglinis sa ospital mamaya.": "pt-t-580-ex2",
    "Gusto niyang maglaba sa simbahan bukas.": "pt-t-581-ex1",
    "Gusto niyang maglaba sa parke mamaya.": "pt-t-581-ex2",
    "Gusto niyang bumili sa hardin bukas.": "pt-t-582-ex1",
    "Gusto niyang bumili sa kusina mamaya.": "pt-t-582-ex2",
    "Gusto niyang magbayad sa kuwarto bukas.": "pt-t-583-ex1",
    "Gusto niyang magbayad sa restawran mamaya.": "pt-t-583-ex2",
    "Gusto niyang maghintay sa kapehan bukas.": "pt-t-584-ex1",
    "Gusto niyang maghintay sa mall mamaya.": "pt-t-584-ex2",
    "Gusto niyang magpahinga sa dagat bukas.": "pt-t-585-ex1",
    "Gusto niyang magpahinga sa bundok mamaya.": "pt-t-585-ex2",
    "Gusto niyang tumulong sa lungsod bukas.": "pt-t-586-ex1",
    "Gusto niyang tumulong sa bayan mamaya.": "pt-t-586-ex2",
    "Gusto niyang magtanong sa bahay bukas.": "pt-t-587-ex1",
    "Gusto niyang magtanong sa paaralan mamaya.": "pt-t-587-ex2",
    "Gusto niyang sumagot sa opisina bukas.": "pt-t-588-ex1",
    "Gusto niyang sumagot sa tindahan mamaya.": "pt-t-588-ex2",
    "Gusto naming kumain sa palengke bukas.": "pt-t-589-ex1",
    "Gusto naming kumain sa paliparan mamaya.": "pt-t-589-ex2",
    "Gusto naming uminom sa istasyon bukas.": "pt-t-590-ex1",
    "Gusto naming uminom sa ospital mamaya.": "pt-t-590-ex2",
    "Gusto naming matulog sa simbahan bukas.": "pt-t-591-ex1",
    "Gusto naming matulog sa parke mamaya.": "pt-t-591-ex2",
    "Gusto naming bumangon sa hardin bukas.": "pt-t-592-ex1",
    "Gusto naming bumangon sa kusina mamaya.": "pt-t-592-ex2",
    "Gusto naming tumakbo sa kuwarto bukas.": "pt-t-593-ex1",
    "Gusto naming tumakbo sa restawran mamaya.": "pt-t-593-ex2",
    "Gusto naming maglakad sa kapehan bukas.": "pt-t-594-ex1",
    "Gusto naming maglakad sa mall mamaya.": "pt-t-594-ex2",
    "Gusto naming sumakay sa dagat bukas.": "pt-t-595-ex1",
    "Gusto naming sumakay sa bundok mamaya.": "pt-t-595-ex2",
    "Gusto naming umuwi sa lungsod bukas.": "pt-t-596-ex1",
    "Gusto naming umuwi sa bayan mamaya.": "pt-t-596-ex2",
    "Gusto naming pumasok sa bahay bukas.": "pt-t-597-ex1",
    "Gusto naming pumasok sa paaralan mamaya.": "pt-t-597-ex2",
    "Gusto naming lumabas sa opisina bukas.": "pt-t-598-ex1",
    "Gusto naming lumabas sa tindahan mamaya.": "pt-t-598-ex2",
    "Gusto naming tumawag sa palengke bukas.": "pt-t-599-ex1",
    "Gusto naming tumawag sa paliparan mamaya.": "pt-t-599-ex2",
    "Gusto naming magbasa sa istasyon bukas.": "pt-t-600-ex1",
    "Gusto naming magbasa sa ospital mamaya.": "pt-t-600-ex2",
    "Gusto naming magsulat sa simbahan bukas.": "pt-t-601-ex1",
    "Gusto naming magsulat sa parke mamaya.": "pt-t-601-ex2",
    "Gusto naming mag-aral sa hardin bukas.": "pt-t-602-ex1",
    "Gusto naming mag-aral sa kusina mamaya.": "pt-t-602-ex2",
    "Gusto naming magtrabaho sa kuwarto bukas.": "pt-t-603-ex1",
    "Gusto naming magtrabaho sa restawran mamaya.": "pt-t-603-ex2",
    "Gusto naming maglaro sa kapehan bukas.": "pt-t-604-ex1",
    "Gusto naming maglaro sa mall mamaya.": "pt-t-604-ex2",
    "Gusto naming kumanta sa dagat bukas.": "pt-t-605-ex1",
    "Gusto naming kumanta sa bundok mamaya.": "pt-t-605-ex2",
    "Gusto naming sumayaw sa lungsod bukas.": "pt-t-606-ex1",
    "Gusto naming sumayaw sa bayan mamaya.": "pt-t-606-ex2",
    "Gusto naming magluto sa bahay bukas.": "pt-t-607-ex1",
    "Gusto naming magluto sa paaralan mamaya.": "pt-t-607-ex2",
    "Gusto naming maglinis sa opisina bukas.": "pt-t-608-ex1",
    "Gusto naming maglinis sa tindahan mamaya.": "pt-t-608-ex2",
    "Gusto naming maglaba sa palengke bukas.": "pt-t-609-ex1",
    "Gusto naming maglaba sa paliparan mamaya.": "pt-t-609-ex2",
    "Gusto naming bumili sa istasyon bukas.": "pt-t-610-ex1",
    "Gusto naming bumili sa ospital mamaya.": "pt-t-610-ex2",
    "Gusto naming magbayad sa simbahan bukas.": "pt-t-611-ex1",
    "Gusto naming magbayad sa parke mamaya.": "pt-t-611-ex2",
    "Gusto naming maghintay sa hardin bukas.": "pt-t-612-ex1",
    "Gusto naming maghintay sa kusina mamaya.": "pt-t-612-ex2",
    "Gusto naming magpahinga sa kuwarto bukas.": "pt-t-613-ex1",
    "Gusto naming magpahinga sa restawran mamaya.": "pt-t-613-ex2",
    "Gusto naming tumulong sa kapehan bukas.": "pt-t-614-ex1",
    "Gusto naming tumulong sa mall mamaya.": "pt-t-614-ex2",
    "Gusto naming magtanong sa dagat bukas.": "pt-t-615-ex1",
    "Gusto naming magtanong sa bundok mamaya.": "pt-t-615-ex2",
    "Gusto naming sumagot sa lungsod bukas.": "pt-t-616-ex1",
    "Gusto naming sumagot sa bayan mamaya.": "pt-t-616-ex2",
    "Gusto nating kumain sa bahay bukas.": "pt-t-617-ex1",
    "Gusto nating kumain sa paaralan mamaya.": "pt-t-617-ex2",
    "Gusto nating uminom sa opisina bukas.": "pt-t-618-ex1",
    "Gusto nating uminom sa tindahan mamaya.": "pt-t-618-ex2",
    "Gusto nating matulog sa palengke bukas.": "pt-t-619-ex1",
    "Gusto nating matulog sa paliparan mamaya.": "pt-t-619-ex2",
    "Gusto nating bumangon sa istasyon bukas.": "pt-t-620-ex1",
    "Gusto nating bumangon sa ospital mamaya.": "pt-t-620-ex2",
    "Gusto nating tumakbo sa simbahan bukas.": "pt-t-621-ex1",
    "Gusto nating tumakbo sa parke mamaya.": "pt-t-621-ex2",
    "Gusto nating maglakad sa hardin bukas.": "pt-t-622-ex1",
    "Gusto nating maglakad sa kusina mamaya.": "pt-t-622-ex2",
    "Gusto nating sumakay sa kuwarto bukas.": "pt-t-623-ex1",
    "Gusto nating sumakay sa restawran mamaya.": "pt-t-623-ex2",
    "Gusto nating umuwi sa kapehan bukas.": "pt-t-624-ex1",
    "Gusto nating umuwi sa mall mamaya.": "pt-t-624-ex2",
    "Gusto nating pumasok sa dagat bukas.": "pt-t-625-ex1",
    "Gusto nating pumasok sa bundok mamaya.": "pt-t-625-ex2",
    "Gusto nating lumabas sa lungsod bukas.": "pt-t-626-ex1",
    "Gusto nating lumabas sa bayan mamaya.": "pt-t-626-ex2",
    "Gusto nating tumawag sa bahay bukas.": "pt-t-627-ex1",
    "Gusto nating tumawag sa paaralan mamaya.": "pt-t-627-ex2",
    "Gusto nating magbasa sa opisina bukas.": "pt-t-628-ex1",
    "Gusto nating magbasa sa tindahan mamaya.": "pt-t-628-ex2",
    "Gusto nating magsulat sa palengke bukas.": "pt-t-629-ex1",
    "Gusto nating magsulat sa paliparan mamaya.": "pt-t-629-ex2",
    "Gusto nating mag-aral sa istasyon bukas.": "pt-t-630-ex1",
    "Gusto nating mag-aral sa ospital mamaya.": "pt-t-630-ex2",
    "Gusto nating magtrabaho sa simbahan bukas.": "pt-t-631-ex1",
    "Gusto nating magtrabaho sa parke mamaya.": "pt-t-631-ex2",
    "Gusto nating maglaro sa hardin bukas.": "pt-t-632-ex1",
    "Gusto nating maglaro sa kusina mamaya.": "pt-t-632-ex2",
    "Gusto nating kumanta sa kuwarto bukas.": "pt-t-633-ex1",
    "Gusto nating kumanta sa restawran mamaya.": "pt-t-633-ex2",
    "Gusto nating sumayaw sa kapehan bukas.": "pt-t-634-ex1",
    "Gusto nating sumayaw sa mall mamaya.": "pt-t-634-ex2",
    "Gusto nating magluto sa dagat bukas.": "pt-t-635-ex1",
    "Gusto nating magluto sa bundok mamaya.": "pt-t-635-ex2",
    "Gusto nating maglinis sa lungsod bukas.": "pt-t-636-ex1",
    "Gusto nating maglinis sa bayan mamaya.": "pt-t-636-ex2",
    "Gusto nating maglaba sa bahay bukas.": "pt-t-637-ex1",
    "Gusto nating maglaba sa paaralan mamaya.": "pt-t-637-ex2",
    "Gusto nating bumili sa opisina bukas.": "pt-t-638-ex1",
    "Gusto nating bumili sa tindahan mamaya.": "pt-t-638-ex2",
    "Gusto nating magbayad sa palengke bukas.": "pt-t-639-ex1",
    "Gusto nating magbayad sa paliparan mamaya.": "pt-t-639-ex2",
    "Gusto nating maghintay sa istasyon bukas.": "pt-t-640-ex1",
    "Gusto nating maghintay sa ospital mamaya.": "pt-t-640-ex2",
    "Gusto nating magpahinga sa simbahan bukas.": "pt-t-641-ex1",
    "Gusto nating magpahinga sa parke mamaya.": "pt-t-641-ex2",
    "Gusto nating tumulong sa hardin bukas.": "pt-t-642-ex1",
    "Gusto nating tumulong sa kusina mamaya.": "pt-t-642-ex2",
    "Gusto nating magtanong sa kuwarto bukas.": "pt-t-643-ex1",
    "Gusto nating magtanong sa restawran mamaya.": "pt-t-643-ex2",
    "Gusto nating sumagot sa kapehan bukas.": "pt-t-644-ex1",
    "Gusto nating sumagot sa mall mamaya.": "pt-t-644-ex2",
    "Gusto ninyong kumain sa dagat bukas.": "pt-t-645-ex1",
    "Gusto ninyong kumain sa bundok mamaya.": "pt-t-645-ex2",
    "Gusto ninyong uminom sa lungsod bukas.": "pt-t-646-ex1",
    "Gusto ninyong uminom sa bayan mamaya.": "pt-t-646-ex2",
    "Gusto ninyong matulog sa bahay bukas.": "pt-t-647-ex1",
    "Gusto ninyong matulog sa paaralan mamaya.": "pt-t-647-ex2",
    "Gusto ninyong bumangon sa opisina bukas.": "pt-t-648-ex1",
    "Gusto ninyong bumangon sa tindahan mamaya.": "pt-t-648-ex2",
    "Gusto ninyong tumakbo sa palengke bukas.": "pt-t-649-ex1",
    "Gusto ninyong tumakbo sa paliparan mamaya.": "pt-t-649-ex2",
    "Gusto ninyong maglakad sa istasyon bukas.": "pt-t-650-ex1",
    "Gusto ninyong maglakad sa ospital mamaya.": "pt-t-650-ex2",
    "Gusto ninyong sumakay sa simbahan bukas.": "pt-t-651-ex1",
    "Gusto ninyong sumakay sa parke mamaya.": "pt-t-651-ex2",
    "Gusto ninyong umuwi sa hardin bukas.": "pt-t-652-ex1",
    "Gusto ninyong umuwi sa kusina mamaya.": "pt-t-652-ex2",
    "Gusto ninyong pumasok sa kuwarto bukas.": "pt-t-653-ex1",
    "Gusto ninyong pumasok sa restawran mamaya.": "pt-t-653-ex2",
    "Gusto ninyong lumabas sa kapehan bukas.": "pt-t-654-ex1",
    "Gusto ninyong lumabas sa mall mamaya.": "pt-t-654-ex2",
    "Gusto ninyong tumawag sa dagat bukas.": "pt-t-655-ex1",
    "Gusto ninyong tumawag sa bundok mamaya.": "pt-t-655-ex2",
    "Gusto ninyong magbasa sa lungsod bukas.": "pt-t-656-ex1",
    "Gusto ninyong magbasa sa bayan mamaya.": "pt-t-656-ex2",
    "Gusto ninyong magsulat sa bahay bukas.": "pt-t-657-ex1",
    "Gusto ninyong magsulat sa paaralan mamaya.": "pt-t-657-ex2",
    "Gusto ninyong mag-aral sa opisina bukas.": "pt-t-658-ex1",
    "Gusto ninyong mag-aral sa tindahan mamaya.": "pt-t-658-ex2",
    "Gusto ninyong magtrabaho sa palengke bukas.": "pt-t-659-ex1",
    "Gusto ninyong magtrabaho sa paliparan mamaya.": "pt-t-659-ex2",
    "Gusto ninyong maglaro sa istasyon bukas.": "pt-t-660-ex1",
    "Gusto ninyong maglaro sa ospital mamaya.": "pt-t-660-ex2",
    "Gusto ninyong kumanta sa simbahan bukas.": "pt-t-661-ex1",
    "Gusto ninyong kumanta sa parke mamaya.": "pt-t-661-ex2",
    "Gusto ninyong sumayaw sa hardin bukas.": "pt-t-662-ex1",
    "Gusto ninyong sumayaw sa kusina mamaya.": "pt-t-662-ex2",
    "Gusto ninyong magluto sa kuwarto bukas.": "pt-t-663-ex1",
    "Gusto ninyong magluto sa restawran mamaya.": "pt-t-663-ex2",
    "Gusto ninyong maglinis sa kapehan bukas.": "pt-t-664-ex1",
    "Gusto ninyong maglinis sa mall mamaya.": "pt-t-664-ex2",
    "Gusto ninyong maglaba sa dagat bukas.": "pt-t-665-ex1",
    "Gusto ninyong maglaba sa bundok mamaya.": "pt-t-665-ex2",
    "Gusto ninyong bumili sa lungsod bukas.": "pt-t-666-ex1",
    "Gusto ninyong bumili sa bayan mamaya.": "pt-t-666-ex2",
    "Gusto ninyong magbayad sa bahay bukas.": "pt-t-667-ex1",
    "Gusto ninyong magbayad sa paaralan mamaya.": "pt-t-667-ex2",
    "Gusto ninyong maghintay sa opisina bukas.": "pt-t-668-ex1",
    "Gusto ninyong maghintay sa tindahan mamaya.": "pt-t-668-ex2",
    "Gusto ninyong magpahinga sa palengke bukas.": "pt-t-669-ex1",
    "Gusto ninyong magpahinga sa paliparan mamaya.": "pt-t-669-ex2",
    "Gusto ninyong tumulong sa istasyon bukas.": "pt-t-670-ex1",
    "Gusto ninyong tumulong sa ospital mamaya.": "pt-t-670-ex2",
    "Gusto ninyong magtanong sa simbahan bukas.": "pt-t-671-ex1",
    "Gusto ninyong magtanong sa parke mamaya.": "pt-t-671-ex2",
    "Gusto ninyong sumagot sa hardin bukas.": "pt-t-672-ex1",
    "Gusto ninyong sumagot sa kusina mamaya.": "pt-t-672-ex2",
    "Gusto nilang kumain sa kuwarto bukas.": "pt-t-673-ex1",
    "Gusto nilang kumain sa restawran mamaya.": "pt-t-673-ex2",
    "Gusto nilang uminom sa kapehan bukas.": "pt-t-674-ex1",
    "Gusto nilang uminom sa mall mamaya.": "pt-t-674-ex2",
    "Gusto nilang matulog sa dagat bukas.": "pt-t-675-ex1",
    "Gusto nilang matulog sa bundok mamaya.": "pt-t-675-ex2",
    "Gusto nilang bumangon sa lungsod bukas.": "pt-t-676-ex1",
    "Gusto nilang bumangon sa bayan mamaya.": "pt-t-676-ex2",
    "Gusto nilang tumakbo sa bahay bukas.": "pt-t-677-ex1",
    "Gusto nilang tumakbo sa paaralan mamaya.": "pt-t-677-ex2",
    "Gusto nilang maglakad sa opisina bukas.": "pt-t-678-ex1",
    "Gusto nilang maglakad sa tindahan mamaya.": "pt-t-678-ex2",
    "Gusto nilang sumakay sa palengke bukas.": "pt-t-679-ex1",
    "Gusto nilang sumakay sa paliparan mamaya.": "pt-t-679-ex2",
    "Gusto nilang umuwi sa istasyon bukas.": "pt-t-680-ex1",
    "Gusto nilang umuwi sa ospital mamaya.": "pt-t-680-ex2",
    "Gusto nilang pumasok sa simbahan bukas.": "pt-t-681-ex1",
    "Gusto nilang pumasok sa parke mamaya.": "pt-t-681-ex2",
    "Gusto nilang lumabas sa hardin bukas.": "pt-t-682-ex1",
    "Gusto nilang lumabas sa kusina mamaya.": "pt-t-682-ex2",
    "Gusto nilang tumawag sa kuwarto bukas.": "pt-t-683-ex1",
    "Gusto nilang tumawag sa restawran mamaya.": "pt-t-683-ex2",
    "Gusto nilang magbasa sa kapehan bukas.": "pt-t-684-ex1",
    "Gusto nilang magbasa sa mall mamaya.": "pt-t-684-ex2",
    "Gusto nilang magsulat sa dagat bukas.": "pt-t-685-ex1",
    "Gusto nilang magsulat sa bundok mamaya.": "pt-t-685-ex2",
    "Gusto nilang mag-aral sa lungsod bukas.": "pt-t-686-ex1",
    "Gusto nilang mag-aral sa bayan mamaya.": "pt-t-686-ex2",
    "Gusto nilang magtrabaho sa bahay bukas.": "pt-t-687-ex1",
    "Gusto nilang magtrabaho sa paaralan mamaya.": "pt-t-687-ex2",
    "Gusto nilang maglaro sa opisina bukas.": "pt-t-688-ex1",
    "Gusto nilang maglaro sa tindahan mamaya.": "pt-t-688-ex2",
    "Gusto nilang kumanta sa palengke bukas.": "pt-t-689-ex1",
    "Gusto nilang kumanta sa paliparan mamaya.": "pt-t-689-ex2",
    "Gusto nilang sumayaw sa istasyon bukas.": "pt-t-690-ex1",
    "Gusto nilang sumayaw sa ospital mamaya.": "pt-t-690-ex2",
    "Gusto nilang magluto sa simbahan bukas.": "pt-t-691-ex1",
    "Gusto nilang magluto sa parke mamaya.": "pt-t-691-ex2",
    "Gusto nilang maglinis sa hardin bukas.": "pt-t-692-ex1",
    "Gusto nilang maglinis sa kusina mamaya.": "pt-t-692-ex2",
    "Gusto nilang maglaba sa kuwarto bukas.": "pt-t-693-ex1",
    "Gusto nilang maglaba sa restawran mamaya.": "pt-t-693-ex2",
    "Gusto nilang bumili sa kapehan bukas.": "pt-t-694-ex1",
    "Gusto nilang bumili sa mall mamaya.": "pt-t-694-ex2",
    "Gusto nilang magbayad sa dagat bukas.": "pt-t-695-ex1",
    "Gusto nilang magbayad sa bundok mamaya.": "pt-t-695-ex2",
    "Gusto nilang maghintay sa lungsod bukas.": "pt-t-696-ex1",
    "Gusto nilang maghintay sa bayan mamaya.": "pt-t-696-ex2",
    "Gusto nilang magpahinga sa bahay bukas.": "pt-t-697-ex1",
    "Gusto nilang magpahinga sa paaralan mamaya.": "pt-t-697-ex2",
    "Gusto nilang tumulong sa opisina bukas.": "pt-t-698-ex1",
    "Gusto nilang tumulong sa tindahan mamaya.": "pt-t-698-ex2",
    "Gusto nilang magtanong sa palengke bukas.": "pt-t-699-ex1",
    "Gusto nilang magtanong sa paliparan mamaya.": "pt-t-699-ex2",
    "Gusto nilang sumagot sa istasyon bukas.": "pt-t-700-ex1",
    "Gusto nilang sumagot sa ospital mamaya.": "pt-t-700-ex2",
    "Puwede ba akong kumain sa simbahan?": "pt-t-701-ex1",
    "Puwede ba akong kumain sa parke?": "pt-t-701-ex2",
    "Puwede ba akong uminom sa hardin?": "pt-t-702-ex1",
    "Puwede ba akong uminom sa kusina?": "pt-t-702-ex2",
    "Puwede ba akong matulog sa kuwarto?": "pt-t-703-ex1",
    "Puwede ba akong matulog sa restawran?": "pt-t-703-ex2",
    "Puwede ba akong bumangon sa kapehan?": "pt-t-704-ex1",
    "Puwede ba akong bumangon sa mall?": "pt-t-704-ex2",
    "Puwede ba akong tumakbo sa dagat?": "pt-t-705-ex1",
    "Puwede ba akong tumakbo sa bundok?": "pt-t-705-ex2",
    "Puwede ba akong maglakad sa lungsod?": "pt-t-706-ex1",
    "Puwede ba akong maglakad sa bayan?": "pt-t-706-ex2",
    "Puwede ba akong sumakay sa bahay?": "pt-t-707-ex1",
    "Puwede ba akong sumakay sa paaralan?": "pt-t-707-ex2",
    "Puwede ba akong umuwi sa opisina?": "pt-t-708-ex1",
    "Puwede ba akong umuwi sa tindahan?": "pt-t-708-ex2",
    "Puwede ba akong pumasok sa palengke?": "pt-t-709-ex1",
    "Puwede ba akong pumasok sa paliparan?": "pt-t-709-ex2",
    "Puwede ba akong lumabas sa istasyon?": "pt-t-710-ex1",
    "Puwede ba akong lumabas sa ospital?": "pt-t-710-ex2",
    "Puwede ba akong tumawag sa simbahan?": "pt-t-711-ex1",
    "Puwede ba akong tumawag sa parke?": "pt-t-711-ex2",
    "Puwede ba akong magbasa sa hardin?": "pt-t-712-ex1",
    "Puwede ba akong magbasa sa kusina?": "pt-t-712-ex2",
    "Puwede ba akong magsulat sa kuwarto?": "pt-t-713-ex1",
    "Puwede ba akong magsulat sa restawran?": "pt-t-713-ex2",
    "Puwede ba akong mag-aral sa kapehan?": "pt-t-714-ex1",
    "Puwede ba akong mag-aral sa mall?": "pt-t-714-ex2",
    "Puwede ba akong magtrabaho sa dagat?": "pt-t-715-ex1",
    "Puwede ba akong magtrabaho sa bundok?": "pt-t-715-ex2",
    "Puwede ba akong maglaro sa lungsod?": "pt-t-716-ex1",
    "Puwede ba akong maglaro sa bayan?": "pt-t-716-ex2",
    "Puwede ba akong kumanta sa bahay?": "pt-t-717-ex1",
    "Puwede ba akong kumanta sa paaralan?": "pt-t-717-ex2",
    "Puwede ba akong sumayaw sa opisina?": "pt-t-718-ex1",
    "Puwede ba akong sumayaw sa tindahan?": "pt-t-718-ex2",
    "Puwede ba akong magluto sa palengke?": "pt-t-719-ex1",
    "Puwede ba akong magluto sa paliparan?": "pt-t-719-ex2",
    "Puwede ba akong maglinis sa istasyon?": "pt-t-720-ex1",
    "Puwede ba akong maglinis sa ospital?": "pt-t-720-ex2",
    "Puwede ba akong maglaba sa simbahan?": "pt-t-721-ex1",
    "Puwede ba akong maglaba sa parke?": "pt-t-721-ex2",
    "Puwede ba akong bumili sa hardin?": "pt-t-722-ex1",
    "Puwede ba akong bumili sa kusina?": "pt-t-722-ex2",
    "Puwede ba akong magbayad sa kuwarto?": "pt-t-723-ex1",
    "Puwede ba akong magbayad sa restawran?": "pt-t-723-ex2",
    "Puwede ba akong maghintay sa kapehan?": "pt-t-724-ex1",
    "Puwede ba akong maghintay sa mall?": "pt-t-724-ex2",
    "Puwede ba akong magpahinga sa dagat?": "pt-t-725-ex1",
    "Puwede ba akong magpahinga sa bundok?": "pt-t-725-ex2",
    "Puwede ba akong tumulong sa lungsod?": "pt-t-726-ex1",
    "Puwede ba akong tumulong sa bayan?": "pt-t-726-ex2",
    "Puwede ba akong magtanong sa bahay?": "pt-t-727-ex1",
    "Puwede ba akong magtanong sa paaralan?": "pt-t-727-ex2",
    "Puwede ba akong sumagot sa opisina?": "pt-t-728-ex1",
    "Puwede ba akong sumagot sa tindahan?": "pt-t-728-ex2",
    "Puwede ba kang kumain sa palengke?": "pt-t-729-ex1",
    "Puwede ba kang kumain sa paliparan?": "pt-t-729-ex2",
    "Puwede ba kang uminom sa istasyon?": "pt-t-730-ex1",
    "Puwede ba kang uminom sa ospital?": "pt-t-730-ex2",
    "Puwede ba kang matulog sa simbahan?": "pt-t-731-ex1",
    "Puwede ba kang matulog sa parke?": "pt-t-731-ex2",
    "Puwede ba kang bumangon sa hardin?": "pt-t-732-ex1",
    "Puwede ba kang bumangon sa kusina?": "pt-t-732-ex2",
    "Puwede ba kang tumakbo sa kuwarto?": "pt-t-733-ex1",
    "Puwede ba kang tumakbo sa restawran?": "pt-t-733-ex2",
    "Puwede ba kang maglakad sa kapehan?": "pt-t-734-ex1",
    "Puwede ba kang maglakad sa mall?": "pt-t-734-ex2",
    "Puwede ba kang sumakay sa dagat?": "pt-t-735-ex1",
    "Puwede ba kang sumakay sa bundok?": "pt-t-735-ex2",
    "Puwede ba kang umuwi sa lungsod?": "pt-t-736-ex1",
    "Puwede ba kang umuwi sa bayan?": "pt-t-736-ex2",
    "Puwede ba kang pumasok sa bahay?": "pt-t-737-ex1",
    "Puwede ba kang pumasok sa paaralan?": "pt-t-737-ex2",
    "Puwede ba kang lumabas sa opisina?": "pt-t-738-ex1",
    "Puwede ba kang lumabas sa tindahan?": "pt-t-738-ex2",
    "Puwede ba kang tumawag sa palengke?": "pt-t-739-ex1",
    "Puwede ba kang tumawag sa paliparan?": "pt-t-739-ex2",
    "Puwede ba kang magbasa sa istasyon?": "pt-t-740-ex1",
    "Puwede ba kang magbasa sa ospital?": "pt-t-740-ex2",
    "Puwede ba kang magsulat sa simbahan?": "pt-t-741-ex1",
    "Puwede ba kang magsulat sa parke?": "pt-t-741-ex2",
    "Puwede ba kang mag-aral sa hardin?": "pt-t-742-ex1",
    "Puwede ba kang mag-aral sa kusina?": "pt-t-742-ex2",
    "Puwede ba kang magtrabaho sa kuwarto?": "pt-t-743-ex1",
    "Puwede ba kang magtrabaho sa restawran?": "pt-t-743-ex2",
    "Puwede ba kang maglaro sa kapehan?": "pt-t-744-ex1",
    "Puwede ba kang maglaro sa mall?": "pt-t-744-ex2",
    "Puwede ba kang kumanta sa dagat?": "pt-t-745-ex1",
    "Puwede ba kang kumanta sa bundok?": "pt-t-745-ex2",
    "Puwede ba kang sumayaw sa lungsod?": "pt-t-746-ex1",
    "Puwede ba kang sumayaw sa bayan?": "pt-t-746-ex2",
    "Puwede ba kang magluto sa bahay?": "pt-t-747-ex1",
    "Puwede ba kang magluto sa paaralan?": "pt-t-747-ex2",
    "Puwede ba kang maglinis sa opisina?": "pt-t-748-ex1",
    "Puwede ba kang maglinis sa tindahan?": "pt-t-748-ex2",
    "Puwede ba kang maglaba sa palengke?": "pt-t-749-ex1",
    "Puwede ba kang maglaba sa paliparan?": "pt-t-749-ex2",
    "Puwede ba kang bumili sa istasyon?": "pt-t-750-ex1",
    "Puwede ba kang bumili sa ospital?": "pt-t-750-ex2",
    "Puwede ba kang magbayad sa simbahan?": "pt-t-751-ex1",
    "Puwede ba kang magbayad sa parke?": "pt-t-751-ex2",
    "Puwede ba kang maghintay sa hardin?": "pt-t-752-ex1",
    "Puwede ba kang maghintay sa kusina?": "pt-t-752-ex2",
    "Puwede ba kang magpahinga sa kuwarto?": "pt-t-753-ex1",
    "Puwede ba kang magpahinga sa restawran?": "pt-t-753-ex2",
    "Puwede ba kang tumulong sa kapehan?": "pt-t-754-ex1",
    "Puwede ba kang tumulong sa mall?": "pt-t-754-ex2",
    "Puwede ba kang magtanong sa dagat?": "pt-t-755-ex1",
    "Puwede ba kang magtanong sa bundok?": "pt-t-755-ex2",
    "Puwede ba kang sumagot sa lungsod?": "pt-t-756-ex1",
    "Puwede ba kang sumagot sa bayan?": "pt-t-756-ex2",
    "Puwede ba siyang kumain sa bahay?": "pt-t-757-ex1",
    "Puwede ba siyang kumain sa paaralan?": "pt-t-757-ex2",
    "Puwede ba siyang uminom sa opisina?": "pt-t-758-ex1",
    "Puwede ba siyang uminom sa tindahan?": "pt-t-758-ex2",
    "Puwede ba siyang matulog sa palengke?": "pt-t-759-ex1",
    "Puwede ba siyang matulog sa paliparan?": "pt-t-759-ex2",
    "Puwede ba siyang bumangon sa istasyon?": "pt-t-760-ex1",
    "Puwede ba siyang bumangon sa ospital?": "pt-t-760-ex2",
    "Puwede ba siyang tumakbo sa simbahan?": "pt-t-761-ex1",
    "Puwede ba siyang tumakbo sa parke?": "pt-t-761-ex2",
    "Puwede ba siyang maglakad sa hardin?": "pt-t-762-ex1",
    "Puwede ba siyang maglakad sa kusina?": "pt-t-762-ex2",
    "Puwede ba siyang sumakay sa kuwarto?": "pt-t-763-ex1",
    "Puwede ba siyang sumakay sa restawran?": "pt-t-763-ex2",
    "Puwede ba siyang umuwi sa kapehan?": "pt-t-764-ex1",
    "Puwede ba siyang umuwi sa mall?": "pt-t-764-ex2",
    "Puwede ba siyang pumasok sa dagat?": "pt-t-765-ex1",
    "Puwede ba siyang pumasok sa bundok?": "pt-t-765-ex2",
    "Puwede ba siyang lumabas sa lungsod?": "pt-t-766-ex1",
    "Puwede ba siyang lumabas sa bayan?": "pt-t-766-ex2",
    "Puwede ba siyang tumawag sa bahay?": "pt-t-767-ex1",
    "Puwede ba siyang tumawag sa paaralan?": "pt-t-767-ex2",
    "Puwede ba siyang magbasa sa opisina?": "pt-t-768-ex1",
    "Puwede ba siyang magbasa sa tindahan?": "pt-t-768-ex2",
    "Puwede ba siyang magsulat sa palengke?": "pt-t-769-ex1",
    "Puwede ba siyang magsulat sa paliparan?": "pt-t-769-ex2",
    "Puwede ba siyang mag-aral sa istasyon?": "pt-t-770-ex1",
    "Puwede ba siyang mag-aral sa ospital?": "pt-t-770-ex2",
    "Puwede ba siyang magtrabaho sa simbahan?": "pt-t-771-ex1",
    "Puwede ba siyang magtrabaho sa parke?": "pt-t-771-ex2",
    "Puwede ba siyang maglaro sa hardin?": "pt-t-772-ex1",
    "Puwede ba siyang maglaro sa kusina?": "pt-t-772-ex2",
    "Puwede ba siyang kumanta sa kuwarto?": "pt-t-773-ex1",
    "Puwede ba siyang kumanta sa restawran?": "pt-t-773-ex2",
    "Puwede ba siyang sumayaw sa kapehan?": "pt-t-774-ex1",
    "Puwede ba siyang sumayaw sa mall?": "pt-t-774-ex2",
    "Puwede ba siyang magluto sa dagat?": "pt-t-775-ex1",
    "Puwede ba siyang magluto sa bundok?": "pt-t-775-ex2",
    "Puwede ba siyang maglinis sa lungsod?": "pt-t-776-ex1",
    "Puwede ba siyang maglinis sa bayan?": "pt-t-776-ex2",
    "Puwede ba siyang maglaba sa bahay?": "pt-t-777-ex1",
    "Puwede ba siyang maglaba sa paaralan?": "pt-t-777-ex2",
    "Puwede ba siyang bumili sa opisina?": "pt-t-778-ex1",
    "Puwede ba siyang bumili sa tindahan?": "pt-t-778-ex2",
    "Puwede ba siyang magbayad sa palengke?": "pt-t-779-ex1",
    "Puwede ba siyang magbayad sa paliparan?": "pt-t-779-ex2",
    "Puwede ba siyang maghintay sa istasyon?": "pt-t-780-ex1",
    "Puwede ba siyang maghintay sa ospital?": "pt-t-780-ex2",
    "Puwede ba siyang magpahinga sa simbahan?": "pt-t-781-ex1",
    "Puwede ba siyang magpahinga sa parke?": "pt-t-781-ex2",
    "Puwede ba siyang tumulong sa hardin?": "pt-t-782-ex1",
    "Puwede ba siyang tumulong sa kusina?": "pt-t-782-ex2",
    "Puwede ba siyang magtanong sa kuwarto?": "pt-t-783-ex1",
    "Puwede ba siyang magtanong sa restawran?": "pt-t-783-ex2",
    "Puwede ba siyang sumagot sa kapehan?": "pt-t-784-ex1",
    "Puwede ba siyang sumagot sa mall?": "pt-t-784-ex2",
    "Puwede ba kaming kumain sa dagat?": "pt-t-785-ex1",
    "Puwede ba kaming kumain sa bundok?": "pt-t-785-ex2",
    "Puwede ba kaming uminom sa lungsod?": "pt-t-786-ex1",
    "Puwede ba kaming uminom sa bayan?": "pt-t-786-ex2",
    "Puwede ba kaming matulog sa bahay?": "pt-t-787-ex1",
    "Puwede ba kaming matulog sa paaralan?": "pt-t-787-ex2",
    "Puwede ba kaming bumangon sa opisina?": "pt-t-788-ex1",
    "Puwede ba kaming bumangon sa tindahan?": "pt-t-788-ex2",
    "Puwede ba kaming tumakbo sa palengke?": "pt-t-789-ex1",
    "Puwede ba kaming tumakbo sa paliparan?": "pt-t-789-ex2",
    "Puwede ba kaming maglakad sa istasyon?": "pt-t-790-ex1",
    "Puwede ba kaming maglakad sa ospital?": "pt-t-790-ex2",
    "Puwede ba kaming sumakay sa simbahan?": "pt-t-791-ex1",
    "Puwede ba kaming sumakay sa parke?": "pt-t-791-ex2",
    "Puwede ba kaming umuwi sa hardin?": "pt-t-792-ex1",
    "Puwede ba kaming umuwi sa kusina?": "pt-t-792-ex2",
    "Puwede ba kaming pumasok sa kuwarto?": "pt-t-793-ex1",
    "Puwede ba kaming pumasok sa restawran?": "pt-t-793-ex2",
    "Puwede ba kaming lumabas sa kapehan?": "pt-t-794-ex1",
    "Puwede ba kaming lumabas sa mall?": "pt-t-794-ex2",
    "Puwede ba kaming tumawag sa dagat?": "pt-t-795-ex1",
    "Puwede ba kaming tumawag sa bundok?": "pt-t-795-ex2",
    "Puwede ba kaming magbasa sa lungsod?": "pt-t-796-ex1",
    "Puwede ba kaming magbasa sa bayan?": "pt-t-796-ex2",
    "Puwede ba kaming magsulat sa bahay?": "pt-t-797-ex1",
    "Puwede ba kaming magsulat sa paaralan?": "pt-t-797-ex2",
    "Puwede ba kaming mag-aral sa opisina?": "pt-t-798-ex1",
    "Puwede ba kaming mag-aral sa tindahan?": "pt-t-798-ex2",
    "Puwede ba kaming magtrabaho sa palengke?": "pt-t-799-ex1",
    "Puwede ba kaming magtrabaho sa paliparan?": "pt-t-799-ex2",
    "Puwede ba kaming maglaro sa istasyon?": "pt-t-800-ex1",
    "Puwede ba kaming maglaro sa ospital?": "pt-t-800-ex2",
    "Puwede ba kaming kumanta sa simbahan?": "pt-t-801-ex1",
    "Puwede ba kaming kumanta sa parke?": "pt-t-801-ex2",
    "Puwede ba kaming sumayaw sa hardin?": "pt-t-802-ex1",
    "Puwede ba kaming sumayaw sa kusina?": "pt-t-802-ex2",
    "Puwede ba kaming magluto sa kuwarto?": "pt-t-803-ex1",
    "Puwede ba kaming magluto sa restawran?": "pt-t-803-ex2",
    "Puwede ba kaming maglinis sa kapehan?": "pt-t-804-ex1",
    "Puwede ba kaming maglinis sa mall?": "pt-t-804-ex2",
    "Puwede ba kaming maglaba sa dagat?": "pt-t-805-ex1",
    "Puwede ba kaming maglaba sa bundok?": "pt-t-805-ex2",
    "Puwede ba kaming bumili sa lungsod?": "pt-t-806-ex1",
    "Puwede ba kaming bumili sa bayan?": "pt-t-806-ex2",
    "Puwede ba kaming magbayad sa bahay?": "pt-t-807-ex1",
    "Puwede ba kaming magbayad sa paaralan?": "pt-t-807-ex2",
    "Puwede ba kaming maghintay sa opisina?": "pt-t-808-ex1",
    "Puwede ba kaming maghintay sa tindahan?": "pt-t-808-ex2",
    "Puwede ba kaming magpahinga sa palengke?": "pt-t-809-ex1",
    "Puwede ba kaming magpahinga sa paliparan?": "pt-t-809-ex2",
    "Puwede ba kaming tumulong sa istasyon?": "pt-t-810-ex1",
    "Puwede ba kaming tumulong sa ospital?": "pt-t-810-ex2",
    "Puwede ba kaming magtanong sa simbahan?": "pt-t-811-ex1",
    "Puwede ba kaming magtanong sa parke?": "pt-t-811-ex2",
    "Puwede ba kaming sumagot sa hardin?": "pt-t-812-ex1",
    "Puwede ba kaming sumagot sa kusina?": "pt-t-812-ex2",
    "Puwede ba tayong kumain sa kuwarto?": "pt-t-813-ex1",
    "Puwede ba tayong kumain sa restawran?": "pt-t-813-ex2",
    "Puwede ba tayong uminom sa kapehan?": "pt-t-814-ex1",
    "Puwede ba tayong uminom sa mall?": "pt-t-814-ex2",
    "Puwede ba tayong matulog sa dagat?": "pt-t-815-ex1",
    "Puwede ba tayong matulog sa bundok?": "pt-t-815-ex2",
    "Puwede ba tayong bumangon sa lungsod?": "pt-t-816-ex1",
    "Puwede ba tayong bumangon sa bayan?": "pt-t-816-ex2",
    "Puwede ba tayong tumakbo sa bahay?": "pt-t-817-ex1",
    "Puwede ba tayong tumakbo sa paaralan?": "pt-t-817-ex2",
    "Puwede ba tayong maglakad sa opisina?": "pt-t-818-ex1",
    "Puwede ba tayong maglakad sa tindahan?": "pt-t-818-ex2",
    "Puwede ba tayong sumakay sa palengke?": "pt-t-819-ex1",
    "Puwede ba tayong sumakay sa paliparan?": "pt-t-819-ex2",
    "Puwede ba tayong umuwi sa istasyon?": "pt-t-820-ex1",
    "Puwede ba tayong umuwi sa ospital?": "pt-t-820-ex2",
    "Puwede ba tayong pumasok sa simbahan?": "pt-t-821-ex1",
    "Puwede ba tayong pumasok sa parke?": "pt-t-821-ex2",
    "Puwede ba tayong lumabas sa hardin?": "pt-t-822-ex1",
    "Puwede ba tayong lumabas sa kusina?": "pt-t-822-ex2",
    "Puwede ba tayong tumawag sa kuwarto?": "pt-t-823-ex1",
    "Puwede ba tayong tumawag sa restawran?": "pt-t-823-ex2",
    "Puwede ba tayong magbasa sa kapehan?": "pt-t-824-ex1",
    "Puwede ba tayong magbasa sa mall?": "pt-t-824-ex2",
    "Puwede ba tayong magsulat sa dagat?": "pt-t-825-ex1",
    "Puwede ba tayong magsulat sa bundok?": "pt-t-825-ex2",
    "Puwede ba tayong mag-aral sa lungsod?": "pt-t-826-ex1",
    "Puwede ba tayong mag-aral sa bayan?": "pt-t-826-ex2",
    "Puwede ba tayong magtrabaho sa bahay?": "pt-t-827-ex1",
    "Puwede ba tayong magtrabaho sa paaralan?": "pt-t-827-ex2",
    "Puwede ba tayong maglaro sa opisina?": "pt-t-828-ex1",
    "Puwede ba tayong maglaro sa tindahan?": "pt-t-828-ex2",
    "Puwede ba tayong kumanta sa palengke?": "pt-t-829-ex1",
    "Puwede ba tayong kumanta sa paliparan?": "pt-t-829-ex2",
    "Puwede ba tayong sumayaw sa istasyon?": "pt-t-830-ex1",
    "Puwede ba tayong sumayaw sa ospital?": "pt-t-830-ex2",
    "Puwede ba tayong magluto sa simbahan?": "pt-t-831-ex1",
    "Puwede ba tayong magluto sa parke?": "pt-t-831-ex2",
    "Puwede ba tayong maglinis sa hardin?": "pt-t-832-ex1",
    "Puwede ba tayong maglinis sa kusina?": "pt-t-832-ex2",
    "Puwede ba tayong maglaba sa kuwarto?": "pt-t-833-ex1",
    "Puwede ba tayong maglaba sa restawran?": "pt-t-833-ex2",
    "Puwede ba tayong bumili sa kapehan?": "pt-t-834-ex1",
    "Puwede ba tayong bumili sa mall?": "pt-t-834-ex2",
    "Puwede ba tayong magbayad sa dagat?": "pt-t-835-ex1",
    "Puwede ba tayong magbayad sa bundok?": "pt-t-835-ex2",
    "Puwede ba tayong maghintay sa lungsod?": "pt-t-836-ex1",
    "Puwede ba tayong maghintay sa bayan?": "pt-t-836-ex2",
    "Puwede ba tayong magpahinga sa bahay?": "pt-t-837-ex1",
    "Puwede ba tayong magpahinga sa paaralan?": "pt-t-837-ex2",
    "Puwede ba tayong tumulong sa opisina?": "pt-t-838-ex1",
    "Puwede ba tayong tumulong sa tindahan?": "pt-t-838-ex2",
    "Puwede ba tayong magtanong sa palengke?": "pt-t-839-ex1",
    "Puwede ba tayong magtanong sa paliparan?": "pt-t-839-ex2",
    "Puwede ba tayong sumagot sa istasyon?": "pt-t-840-ex1",
    "Puwede ba tayong sumagot sa ospital?": "pt-t-840-ex2",
    "Puwede ba kayong kumain sa simbahan?": "pt-t-841-ex1",
    "Puwede ba kayong kumain sa parke?": "pt-t-841-ex2",
    "Puwede ba kayong uminom sa hardin?": "pt-t-842-ex1",
    "Puwede ba kayong uminom sa kusina?": "pt-t-842-ex2",
    "Puwede ba kayong matulog sa kuwarto?": "pt-t-843-ex1",
    "Puwede ba kayong matulog sa restawran?": "pt-t-843-ex2",
    "Puwede ba kayong bumangon sa kapehan?": "pt-t-844-ex1",
    "Puwede ba kayong bumangon sa mall?": "pt-t-844-ex2",
    "Puwede ba kayong tumakbo sa dagat?": "pt-t-845-ex1",
    "Puwede ba kayong tumakbo sa bundok?": "pt-t-845-ex2",
    "Puwede ba kayong maglakad sa lungsod?": "pt-t-846-ex1",
    "Puwede ba kayong maglakad sa bayan?": "pt-t-846-ex2",
    "Puwede ba kayong sumakay sa bahay?": "pt-t-847-ex1",
    "Puwede ba kayong sumakay sa paaralan?": "pt-t-847-ex2",
    "Puwede ba kayong umuwi sa opisina?": "pt-t-848-ex1",
    "Puwede ba kayong umuwi sa tindahan?": "pt-t-848-ex2",
    "Puwede ba kayong pumasok sa palengke?": "pt-t-849-ex1",
    "Puwede ba kayong pumasok sa paliparan?": "pt-t-849-ex2",
    "Puwede ba kayong lumabas sa istasyon?": "pt-t-850-ex1",
    "Puwede ba kayong lumabas sa ospital?": "pt-t-850-ex2",
    "Puwede ba kayong tumawag sa simbahan?": "pt-t-851-ex1",
    "Puwede ba kayong tumawag sa parke?": "pt-t-851-ex2",
    "Puwede ba kayong magbasa sa hardin?": "pt-t-852-ex1",
    "Puwede ba kayong magbasa sa kusina?": "pt-t-852-ex2",
    "Puwede ba kayong magsulat sa kuwarto?": "pt-t-853-ex1",
    "Puwede ba kayong magsulat sa restawran?": "pt-t-853-ex2",
    "Puwede ba kayong mag-aral sa kapehan?": "pt-t-854-ex1",
    "Puwede ba kayong mag-aral sa mall?": "pt-t-854-ex2",
    "Puwede ba kayong magtrabaho sa dagat?": "pt-t-855-ex1",
    "Puwede ba kayong magtrabaho sa bundok?": "pt-t-855-ex2",
    "Puwede ba kayong maglaro sa lungsod?": "pt-t-856-ex1",
    "Puwede ba kayong maglaro sa bayan?": "pt-t-856-ex2",
    "Puwede ba kayong kumanta sa bahay?": "pt-t-857-ex1",
    "Puwede ba kayong kumanta sa paaralan?": "pt-t-857-ex2",
    "Puwede ba kayong sumayaw sa opisina?": "pt-t-858-ex1",
    "Puwede ba kayong sumayaw sa tindahan?": "pt-t-858-ex2",
    "Puwede ba kayong magluto sa palengke?": "pt-t-859-ex1",
    "Puwede ba kayong magluto sa paliparan?": "pt-t-859-ex2",
    "Puwede ba kayong maglinis sa istasyon?": "pt-t-860-ex1",
    "Puwede ba kayong maglinis sa ospital?": "pt-t-860-ex2",
    "Puwede ba kayong maglaba sa simbahan?": "pt-t-861-ex1",
    "Puwede ba kayong maglaba sa parke?": "pt-t-861-ex2",
    "Puwede ba kayong bumili sa hardin?": "pt-t-862-ex1",
    "Puwede ba kayong bumili sa kusina?": "pt-t-862-ex2",
    "Puwede ba kayong magbayad sa kuwarto?": "pt-t-863-ex1",
    "Puwede ba kayong magbayad sa restawran?": "pt-t-863-ex2",
    "Puwede ba kayong maghintay sa kapehan?": "pt-t-864-ex1",
    "Puwede ba kayong maghintay sa mall?": "pt-t-864-ex2",
    "Puwede ba kayong magpahinga sa dagat?": "pt-t-865-ex1",
    "Puwede ba kayong magpahinga sa bundok?": "pt-t-865-ex2",
    "Puwede ba kayong tumulong sa lungsod?": "pt-t-866-ex1",
    "Puwede ba kayong tumulong sa bayan?": "pt-t-866-ex2",
    "Puwede ba kayong magtanong sa bahay?": "pt-t-867-ex1",
    "Puwede ba kayong magtanong sa paaralan?": "pt-t-867-ex2",
    "Puwede ba kayong sumagot sa opisina?": "pt-t-868-ex1",
    "Puwede ba kayong sumagot sa tindahan?": "pt-t-868-ex2",
    "Puwede ba silang kumain sa palengke?": "pt-t-869-ex1",
    "Puwede ba silang kumain sa paliparan?": "pt-t-869-ex2",
    "Puwede ba silang uminom sa istasyon?": "pt-t-870-ex1",
    "Puwede ba silang uminom sa ospital?": "pt-t-870-ex2",
    "Puwede ba silang matulog sa simbahan?": "pt-t-871-ex1",
    "Puwede ba silang matulog sa parke?": "pt-t-871-ex2",
    "Puwede ba silang bumangon sa hardin?": "pt-t-872-ex1",
    "Puwede ba silang bumangon sa kusina?": "pt-t-872-ex2",
    "Puwede ba silang tumakbo sa kuwarto?": "pt-t-873-ex1",
    "Puwede ba silang tumakbo sa restawran?": "pt-t-873-ex2",
    "Puwede ba silang maglakad sa kapehan?": "pt-t-874-ex1",
    "Puwede ba silang maglakad sa mall?": "pt-t-874-ex2",
    "Puwede ba silang sumakay sa dagat?": "pt-t-875-ex1",
    "Puwede ba silang sumakay sa bundok?": "pt-t-875-ex2",
    "Puwede ba silang umuwi sa lungsod?": "pt-t-876-ex1",
    "Puwede ba silang umuwi sa bayan?": "pt-t-876-ex2",
    "Puwede ba silang pumasok sa bahay?": "pt-t-877-ex1",
    "Puwede ba silang pumasok sa paaralan?": "pt-t-877-ex2",
    "Puwede ba silang lumabas sa opisina?": "pt-t-878-ex1",
    "Puwede ba silang lumabas sa tindahan?": "pt-t-878-ex2",
    "Puwede ba silang tumawag sa palengke?": "pt-t-879-ex1",
    "Puwede ba silang tumawag sa paliparan?": "pt-t-879-ex2",
    "Puwede ba silang magbasa sa istasyon?": "pt-t-880-ex1",
    "Puwede ba silang magbasa sa ospital?": "pt-t-880-ex2",
    "Puwede ba silang magsulat sa simbahan?": "pt-t-881-ex1",
    "Puwede ba silang magsulat sa parke?": "pt-t-881-ex2",
    "Puwede ba silang mag-aral sa hardin?": "pt-t-882-ex1",
    "Puwede ba silang mag-aral sa kusina?": "pt-t-882-ex2",
    "Puwede ba silang magtrabaho sa kuwarto?": "pt-t-883-ex1",
    "Puwede ba silang magtrabaho sa restawran?": "pt-t-883-ex2",
    "Puwede ba silang maglaro sa kapehan?": "pt-t-884-ex1",
    "Puwede ba silang maglaro sa mall?": "pt-t-884-ex2",
    "Puwede ba silang kumanta sa dagat?": "pt-t-885-ex1",
    "Puwede ba silang kumanta sa bundok?": "pt-t-885-ex2",
    "Puwede ba silang sumayaw sa lungsod?": "pt-t-886-ex1",
    "Puwede ba silang sumayaw sa bayan?": "pt-t-886-ex2",
    "Puwede ba silang magluto sa bahay?": "pt-t-887-ex1",
    "Puwede ba silang magluto sa paaralan?": "pt-t-887-ex2",
    "Puwede ba silang maglinis sa opisina?": "pt-t-888-ex1",
    "Puwede ba silang maglinis sa tindahan?": "pt-t-888-ex2",
    "Puwede ba silang maglaba sa palengke?": "pt-t-889-ex1",
    "Puwede ba silang maglaba sa paliparan?": "pt-t-889-ex2",
    "Puwede ba silang bumili sa istasyon?": "pt-t-890-ex1",
    "Puwede ba silang bumili sa ospital?": "pt-t-890-ex2",
    "Puwede ba silang magbayad sa simbahan?": "pt-t-891-ex1",
    "Puwede ba silang magbayad sa parke?": "pt-t-891-ex2",
    "Puwede ba silang maghintay sa hardin?": "pt-t-892-ex1",
    "Puwede ba silang maghintay sa kusina?": "pt-t-892-ex2",
    "Puwede ba silang magpahinga sa kuwarto?": "pt-t-893-ex1",
    "Puwede ba silang magpahinga sa restawran?": "pt-t-893-ex2",
    "Puwede ba silang tumulong sa kapehan?": "pt-t-894-ex1",
    "Puwede ba silang tumulong sa mall?": "pt-t-894-ex2",
    "Puwede ba silang magtanong sa dagat?": "pt-t-895-ex1",
    "Puwede ba silang magtanong sa bundok?": "pt-t-895-ex2",
    "Puwede ba silang sumagot sa lungsod?": "pt-t-896-ex1",
    "Puwede ba silang sumagot sa bayan?": "pt-t-896-ex2",
    "Kailangan kong kumain sa bahay.": "pt-t-897-ex1",
    "Kailangan kong kumain sa paaralan.": "pt-t-897-ex2",
    "Kailangan kong uminom sa opisina.": "pt-t-898-ex1",
    "Kailangan kong uminom sa tindahan.": "pt-t-898-ex2",
    "Kailangan kong matulog sa palengke.": "pt-t-899-ex1",
    "Kailangan kong matulog sa paliparan.": "pt-t-899-ex2",
    "Kailangan kong bumangon sa istasyon.": "pt-t-900-ex1",
    "Kailangan kong bumangon sa ospital.": "pt-t-900-ex2",
    "Kailangan kong tumakbo sa simbahan.": "pt-t-901-ex1",
    "Kailangan kong tumakbo sa parke.": "pt-t-901-ex2",
    "Kailangan kong maglakad sa hardin.": "pt-t-902-ex1",
    "Kailangan kong maglakad sa kusina.": "pt-t-902-ex2",
    "Kailangan kong sumakay sa kuwarto.": "pt-t-903-ex1",
    "Kailangan kong sumakay sa restawran.": "pt-t-903-ex2",
    "Kailangan kong umuwi sa kapehan.": "pt-t-904-ex1",
    "Kailangan kong umuwi sa mall.": "pt-t-904-ex2",
    "Kailangan kong pumasok sa dagat.": "pt-t-905-ex1",
    "Kailangan kong pumasok sa bundok.": "pt-t-905-ex2",
    "Kailangan kong lumabas sa lungsod.": "pt-t-906-ex1",
    "Kailangan kong lumabas sa bayan.": "pt-t-906-ex2",
    "Kailangan kong tumawag sa bahay.": "pt-t-907-ex1",
    "Kailangan kong tumawag sa paaralan.": "pt-t-907-ex2",
    "Kailangan kong magbasa sa opisina.": "pt-t-908-ex1",
    "Kailangan kong magbasa sa tindahan.": "pt-t-908-ex2",
    "Kailangan kong magsulat sa palengke.": "pt-t-909-ex1",
    "Kailangan kong magsulat sa paliparan.": "pt-t-909-ex2",
    "Kailangan kong mag-aral sa istasyon.": "pt-t-910-ex1",
    "Kailangan kong mag-aral sa ospital.": "pt-t-910-ex2",
    "Kailangan kong magtrabaho sa simbahan.": "pt-t-911-ex1",
    "Kailangan kong magtrabaho sa parke.": "pt-t-911-ex2",
    "Kailangan kong maglaro sa hardin.": "pt-t-912-ex1",
    "Kailangan kong maglaro sa kusina.": "pt-t-912-ex2",
    "Kailangan kong kumanta sa kuwarto.": "pt-t-913-ex1",
    "Kailangan kong kumanta sa restawran.": "pt-t-913-ex2",
    "Kailangan kong sumayaw sa kapehan.": "pt-t-914-ex1",
    "Kailangan kong sumayaw sa mall.": "pt-t-914-ex2",
    "Kailangan kong magluto sa dagat.": "pt-t-915-ex1",
    "Kailangan kong magluto sa bundok.": "pt-t-915-ex2",
    "Kailangan kong maglinis sa lungsod.": "pt-t-916-ex1",
    "Kailangan kong maglinis sa bayan.": "pt-t-916-ex2",
    "Kailangan kong maglaba sa bahay.": "pt-t-917-ex1",
    "Kailangan kong maglaba sa paaralan.": "pt-t-917-ex2",
    "Kailangan kong bumili sa opisina.": "pt-t-918-ex1",
    "Kailangan kong bumili sa tindahan.": "pt-t-918-ex2",
    "Kailangan kong magbayad sa palengke.": "pt-t-919-ex1",
    "Kailangan kong magbayad sa paliparan.": "pt-t-919-ex2",
    "Kailangan kong maghintay sa istasyon.": "pt-t-920-ex1",
    "Kailangan kong maghintay sa ospital.": "pt-t-920-ex2",
    "Kailangan kong magpahinga sa simbahan.": "pt-t-921-ex1",
    "Kailangan kong magpahinga sa parke.": "pt-t-921-ex2",
    "Kailangan kong tumulong sa hardin.": "pt-t-922-ex1",
    "Kailangan kong tumulong sa kusina.": "pt-t-922-ex2",
    "Kailangan kong magtanong sa kuwarto.": "pt-t-923-ex1",
    "Kailangan kong magtanong sa restawran.": "pt-t-923-ex2",
    "Kailangan kong sumagot sa kapehan.": "pt-t-924-ex1",
    "Kailangan kong sumagot sa mall.": "pt-t-924-ex2",
    "Kailangan mong kumain sa dagat.": "pt-t-925-ex1",
    "Kailangan mong kumain sa bundok.": "pt-t-925-ex2",
    "Kailangan mong uminom sa lungsod.": "pt-t-926-ex1",
    "Kailangan mong uminom sa bayan.": "pt-t-926-ex2",
    "Kailangan mong matulog sa bahay.": "pt-t-927-ex1",
    "Kailangan mong matulog sa paaralan.": "pt-t-927-ex2",
    "Kailangan mong bumangon sa opisina.": "pt-t-928-ex1",
    "Kailangan mong bumangon sa tindahan.": "pt-t-928-ex2",
    "Kailangan mong tumakbo sa palengke.": "pt-t-929-ex1",
    "Kailangan mong tumakbo sa paliparan.": "pt-t-929-ex2",
    "Kailangan mong maglakad sa istasyon.": "pt-t-930-ex1",
    "Kailangan mong maglakad sa ospital.": "pt-t-930-ex2",
    "Kailangan mong sumakay sa simbahan.": "pt-t-931-ex1",
    "Kailangan mong sumakay sa parke.": "pt-t-931-ex2",
    "Kailangan mong umuwi sa hardin.": "pt-t-932-ex1",
    "Kailangan mong umuwi sa kusina.": "pt-t-932-ex2",
    "Kailangan mong pumasok sa kuwarto.": "pt-t-933-ex1",
    "Kailangan mong pumasok sa restawran.": "pt-t-933-ex2",
    "Kailangan mong lumabas sa kapehan.": "pt-t-934-ex1",
    "Kailangan mong lumabas sa mall.": "pt-t-934-ex2",
    "Kailangan mong tumawag sa dagat.": "pt-t-935-ex1",
    "Kailangan mong tumawag sa bundok.": "pt-t-935-ex2",
    "Kailangan mong magbasa sa lungsod.": "pt-t-936-ex1",
    "Kailangan mong magbasa sa bayan.": "pt-t-936-ex2",
    "Kailangan mong magsulat sa bahay.": "pt-t-937-ex1",
    "Kailangan mong magsulat sa paaralan.": "pt-t-937-ex2",
    "Kailangan mong mag-aral sa opisina.": "pt-t-938-ex1",
    "Kailangan mong mag-aral sa tindahan.": "pt-t-938-ex2",
    "Kailangan mong magtrabaho sa palengke.": "pt-t-939-ex1",
    "Kailangan mong magtrabaho sa paliparan.": "pt-t-939-ex2",
    "Kailangan mong maglaro sa istasyon.": "pt-t-940-ex1",
    "Kailangan mong maglaro sa ospital.": "pt-t-940-ex2",
    "Kailangan mong kumanta sa simbahan.": "pt-t-941-ex1",
    "Kailangan mong kumanta sa parke.": "pt-t-941-ex2",
    "Kailangan mong sumayaw sa hardin.": "pt-t-942-ex1",
    "Kailangan mong sumayaw sa kusina.": "pt-t-942-ex2",
    "Kailangan mong magluto sa kuwarto.": "pt-t-943-ex1",
    "Kailangan mong magluto sa restawran.": "pt-t-943-ex2",
    "Kailangan mong maglinis sa kapehan.": "pt-t-944-ex1",
    "Kailangan mong maglinis sa mall.": "pt-t-944-ex2",
    "Kailangan mong maglaba sa dagat.": "pt-t-945-ex1",
    "Kailangan mong maglaba sa bundok.": "pt-t-945-ex2",
    "Kailangan mong bumili sa lungsod.": "pt-t-946-ex1",
    "Kailangan mong bumili sa bayan.": "pt-t-946-ex2",
    "Kailangan mong magbayad sa bahay.": "pt-t-947-ex1",
    "Kailangan mong magbayad sa paaralan.": "pt-t-947-ex2",
    "Kailangan mong maghintay sa opisina.": "pt-t-948-ex1",
    "Kailangan mong maghintay sa tindahan.": "pt-t-948-ex2",
    "Kailangan mong magpahinga sa palengke.": "pt-t-949-ex1",
    "Kailangan mong magpahinga sa paliparan.": "pt-t-949-ex2",
    "Kailangan mong tumulong sa istasyon.": "pt-t-950-ex1",
    "Kailangan mong tumulong sa ospital.": "pt-t-950-ex2",
    "Kailangan mong magtanong sa simbahan.": "pt-t-951-ex1",
    "Kailangan mong magtanong sa parke.": "pt-t-951-ex2",
    "Kailangan mong sumagot sa hardin.": "pt-t-952-ex1",
    "Kailangan mong sumagot sa kusina.": "pt-t-952-ex2",
    "Kailangan niyang kumain sa kuwarto.": "pt-t-953-ex1",
    "Kailangan niyang kumain sa restawran.": "pt-t-953-ex2",
    "Kailangan niyang uminom sa kapehan.": "pt-t-954-ex1",
    "Kailangan niyang uminom sa mall.": "pt-t-954-ex2",
    "Kailangan niyang matulog sa dagat.": "pt-t-955-ex1",
    "Kailangan niyang matulog sa bundok.": "pt-t-955-ex2",
    "Kailangan niyang bumangon sa lungsod.": "pt-t-956-ex1",
    "Kailangan niyang bumangon sa bayan.": "pt-t-956-ex2",
    "Kailangan niyang tumakbo sa bahay.": "pt-t-957-ex1",
    "Kailangan niyang tumakbo sa paaralan.": "pt-t-957-ex2",
    "Kailangan niyang maglakad sa opisina.": "pt-t-958-ex1",
    "Kailangan niyang maglakad sa tindahan.": "pt-t-958-ex2",
    "Kailangan niyang sumakay sa palengke.": "pt-t-959-ex1",
    "Kailangan niyang sumakay sa paliparan.": "pt-t-959-ex2",
    "Kailangan niyang umuwi sa istasyon.": "pt-t-960-ex1",
    "Kailangan niyang umuwi sa ospital.": "pt-t-960-ex2",
    "Kailangan niyang pumasok sa simbahan.": "pt-t-961-ex1",
    "Kailangan niyang pumasok sa parke.": "pt-t-961-ex2",
    "Kailangan niyang lumabas sa hardin.": "pt-t-962-ex1",
    "Kailangan niyang lumabas sa kusina.": "pt-t-962-ex2",
    "Kailangan niyang tumawag sa kuwarto.": "pt-t-963-ex1",
    "Kailangan niyang tumawag sa restawran.": "pt-t-963-ex2",
    "Kailangan niyang magbasa sa kapehan.": "pt-t-964-ex1",
    "Kailangan niyang magbasa sa mall.": "pt-t-964-ex2",
    "Kailangan niyang magsulat sa dagat.": "pt-t-965-ex1",
    "Kailangan niyang magsulat sa bundok.": "pt-t-965-ex2",
    "Kailangan niyang mag-aral sa lungsod.": "pt-t-966-ex1",
    "Kailangan niyang mag-aral sa bayan.": "pt-t-966-ex2",
    "Kailangan niyang magtrabaho sa bahay.": "pt-t-967-ex1",
    "Kailangan niyang magtrabaho sa paaralan.": "pt-t-967-ex2",
    "Kailangan niyang maglaro sa opisina.": "pt-t-968-ex1",
    "Kailangan niyang maglaro sa tindahan.": "pt-t-968-ex2",
    "Kailangan niyang kumanta sa palengke.": "pt-t-969-ex1",
    "Kailangan niyang kumanta sa paliparan.": "pt-t-969-ex2",
    "Kailangan niyang sumayaw sa istasyon.": "pt-t-970-ex1",
    "Kailangan niyang sumayaw sa ospital.": "pt-t-970-ex2",
    "Kailangan niyang magluto sa simbahan.": "pt-t-971-ex1",
    "Kailangan niyang magluto sa parke.": "pt-t-971-ex2",
    "Kailangan niyang maglinis sa hardin.": "pt-t-972-ex1",
    "Kailangan niyang maglinis sa kusina.": "pt-t-972-ex2",
    "Kailangan niyang maglaba sa kuwarto.": "pt-t-973-ex1",
    "Kailangan niyang maglaba sa restawran.": "pt-t-973-ex2",
    "Kailangan niyang bumili sa kapehan.": "pt-t-974-ex1",
    "Kailangan niyang bumili sa mall.": "pt-t-974-ex2",
    "Kailangan niyang magbayad sa dagat.": "pt-t-975-ex1",
    "Kailangan niyang magbayad sa bundok.": "pt-t-975-ex2",
    "Kailangan niyang maghintay sa lungsod.": "pt-t-976-ex1",
    "Kailangan niyang maghintay sa bayan.": "pt-t-976-ex2",
    "Kailangan niyang magpahinga sa bahay.": "pt-t-977-ex1",
    "Kailangan niyang magpahinga sa paaralan.": "pt-t-977-ex2",
    "Kailangan niyang tumulong sa opisina.": "pt-t-978-ex1",
    "Kailangan niyang tumulong sa tindahan.": "pt-t-978-ex2",
    "Kailangan niyang magtanong sa palengke.": "pt-t-979-ex1",
    "Kailangan niyang magtanong sa paliparan.": "pt-t-979-ex2",
    "Kailangan niyang sumagot sa istasyon.": "pt-t-980-ex1",
    "Kailangan niyang sumagot sa ospital.": "pt-t-980-ex2",
    "Kailangan naming kumain sa simbahan.": "pt-t-981-ex1",
    "Kailangan naming kumain sa parke.": "pt-t-981-ex2",
    "Kailangan naming uminom sa hardin.": "pt-t-982-ex1",
    "Kailangan naming uminom sa kusina.": "pt-t-982-ex2",
    "Kailangan naming matulog sa kuwarto.": "pt-t-983-ex1",
    "Kailangan naming matulog sa restawran.": "pt-t-983-ex2",
    "Kailangan naming bumangon sa kapehan.": "pt-t-984-ex1",
    "Kailangan naming bumangon sa mall.": "pt-t-984-ex2",
    "Kailangan naming tumakbo sa dagat.": "pt-t-985-ex1",
    "Kailangan naming tumakbo sa bundok.": "pt-t-985-ex2",
    "Kailangan naming maglakad sa lungsod.": "pt-t-986-ex1",
    "Kailangan naming maglakad sa bayan.": "pt-t-986-ex2",
    "Kailangan naming sumakay sa bahay.": "pt-t-987-ex1",
    "Kailangan naming sumakay sa paaralan.": "pt-t-987-ex2",
    "Kailangan naming umuwi sa opisina.": "pt-t-988-ex1",
    "Kailangan naming umuwi sa tindahan.": "pt-t-988-ex2",
    "Kailangan naming pumasok sa palengke.": "pt-t-989-ex1",
    "Kailangan naming pumasok sa paliparan.": "pt-t-989-ex2",
    "Kailangan naming lumabas sa istasyon.": "pt-t-990-ex1",
    "Kailangan naming lumabas sa ospital.": "pt-t-990-ex2",
    "Kailangan naming tumawag sa simbahan.": "pt-t-991-ex1",
    "Kailangan naming tumawag sa parke.": "pt-t-991-ex2",
    "Kailangan naming magbasa sa hardin.": "pt-t-992-ex1",
    "Kailangan naming magbasa sa kusina.": "pt-t-992-ex2",
    "Kailangan naming magsulat sa kuwarto.": "pt-t-993-ex1",
    "Kailangan naming magsulat sa restawran.": "pt-t-993-ex2",
    "Kailangan naming mag-aral sa kapehan.": "pt-t-994-ex1",
    "Kailangan naming mag-aral sa mall.": "pt-t-994-ex2",
    "Kailangan naming magtrabaho sa dagat.": "pt-t-995-ex1",
    "Kailangan naming magtrabaho sa bundok.": "pt-t-995-ex2",
    "Kailangan naming maglaro sa lungsod.": "pt-t-996-ex1",
    "Kailangan naming maglaro sa bayan.": "pt-t-996-ex2",
    "Kailangan naming kumanta sa bahay.": "pt-t-997-ex1",
    "Kailangan naming kumanta sa paaralan.": "pt-t-997-ex2",
    "Kailangan naming sumayaw sa opisina.": "pt-t-998-ex1",
    "Kailangan naming sumayaw sa tindahan.": "pt-t-998-ex2",
    "Kailangan naming magluto sa palengke.": "pt-t-999-ex1",
    "Kailangan naming magluto sa paliparan.": "pt-t-999-ex2",
    "Kailangan naming maglinis sa istasyon.": "pt-t-1000-ex1",
    "Kailangan naming maglinis sa ospital.": "pt-t-1000-ex2",
    "Kailangan naming maglaba sa simbahan.": "pt-t-1001-ex1",
    "Kailangan naming maglaba sa parke.": "pt-t-1001-ex2",
    "Kailangan naming bumili sa hardin.": "pt-t-1002-ex1",
    "Kailangan naming bumili sa kusina.": "pt-t-1002-ex2",
    "Kailangan naming magbayad sa kuwarto.": "pt-t-1003-ex1",
    "Kailangan naming magbayad sa restawran.": "pt-t-1003-ex2",
    "Kailangan naming maghintay sa kapehan.": "pt-t-1004-ex1",
    "Kailangan naming maghintay sa mall.": "pt-t-1004-ex2",
    "Kailangan naming magpahinga sa dagat.": "pt-t-1005-ex1",
    "Kailangan naming magpahinga sa bundok.": "pt-t-1005-ex2",
    "Kailangan naming tumulong sa lungsod.": "pt-t-1006-ex1",
    "Kailangan naming tumulong sa bayan.": "pt-t-1006-ex2",
    "Kailangan naming magtanong sa bahay.": "pt-t-1007-ex1",
    "Kailangan naming magtanong sa paaralan.": "pt-t-1007-ex2",
    "Kailangan naming sumagot sa opisina.": "pt-t-1008-ex1",
    "Kailangan naming sumagot sa tindahan.": "pt-t-1008-ex2",
    "Kailangan nating kumain sa palengke.": "pt-t-1009-ex1",
    "Kailangan nating kumain sa paliparan.": "pt-t-1009-ex2",
    "Kailangan nating uminom sa istasyon.": "pt-t-1010-ex1",
    "Kailangan nating uminom sa ospital.": "pt-t-1010-ex2",
    "Kailangan nating matulog sa simbahan.": "pt-t-1011-ex1",
    "Kailangan nating matulog sa parke.": "pt-t-1011-ex2",
    "Kailangan nating bumangon sa hardin.": "pt-t-1012-ex1",
    "Kailangan nating bumangon sa kusina.": "pt-t-1012-ex2",
    "Kailangan nating tumakbo sa kuwarto.": "pt-t-1013-ex1",
    "Kailangan nating tumakbo sa restawran.": "pt-t-1013-ex2",
    "Kailangan nating maglakad sa kapehan.": "pt-t-1014-ex1",
    "Kailangan nating maglakad sa mall.": "pt-t-1014-ex2",
    "Kailangan nating sumakay sa dagat.": "pt-t-1015-ex1",
    "Kailangan nating sumakay sa bundok.": "pt-t-1015-ex2",
    "Kailangan nating umuwi sa lungsod.": "pt-t-1016-ex1",
    "Kailangan nating umuwi sa bayan.": "pt-t-1016-ex2",
    "Kailangan nating pumasok sa bahay.": "pt-t-1017-ex1",
    "Kailangan nating pumasok sa paaralan.": "pt-t-1017-ex2",
    "Kailangan nating lumabas sa opisina.": "pt-t-1018-ex1",
    "Kailangan nating lumabas sa tindahan.": "pt-t-1018-ex2",
    "Kailangan nating tumawag sa palengke.": "pt-t-1019-ex1",
    "Kailangan nating tumawag sa paliparan.": "pt-t-1019-ex2",
    "Kailangan nating magbasa sa istasyon.": "pt-t-1020-ex1",
    "Kailangan nating magbasa sa ospital.": "pt-t-1020-ex2",
    "Kailangan nating magsulat sa simbahan.": "pt-t-1021-ex1",
    "Kailangan nating magsulat sa parke.": "pt-t-1021-ex2",
    "Kailangan nating mag-aral sa hardin.": "pt-t-1022-ex1",
    "Kailangan nating mag-aral sa kusina.": "pt-t-1022-ex2",
    "Kailangan nating magtrabaho sa kuwarto.": "pt-t-1023-ex1",
    "Kailangan nating magtrabaho sa restawran.": "pt-t-1023-ex2",
    "Kailangan nating maglaro sa kapehan.": "pt-t-1024-ex1",
    "Kailangan nating maglaro sa mall.": "pt-t-1024-ex2",
    "Kailangan nating kumanta sa dagat.": "pt-t-1025-ex1",
    "Kailangan nating kumanta sa bundok.": "pt-t-1025-ex2",
    "Kailangan nating sumayaw sa lungsod.": "pt-t-1026-ex1",
    "Kailangan nating sumayaw sa bayan.": "pt-t-1026-ex2",
    "Kailangan nating magluto sa bahay.": "pt-t-1027-ex1",
    "Kailangan nating magluto sa paaralan.": "pt-t-1027-ex2",
    "Kailangan nating maglinis sa opisina.": "pt-t-1028-ex1",
    "Kailangan nating maglinis sa tindahan.": "pt-t-1028-ex2",
    "Kailangan nating maglaba sa palengke.": "pt-t-1029-ex1",
    "Kailangan nating maglaba sa paliparan.": "pt-t-1029-ex2",
    "Kailangan nating bumili sa istasyon.": "pt-t-1030-ex1",
    "Kailangan nating bumili sa ospital.": "pt-t-1030-ex2",
    "Kailangan nating magbayad sa simbahan.": "pt-t-1031-ex1",
    "Kailangan nating magbayad sa parke.": "pt-t-1031-ex2",
    "Kailangan nating maghintay sa hardin.": "pt-t-1032-ex1",
    "Kailangan nating maghintay sa kusina.": "pt-t-1032-ex2",
    "Kailangan nating magpahinga sa kuwarto.": "pt-t-1033-ex1",
    "Kailangan nating magpahinga sa restawran.": "pt-t-1033-ex2",
    "Kailangan nating tumulong sa kapehan.": "pt-t-1034-ex1",
    "Kailangan nating tumulong sa mall.": "pt-t-1034-ex2",
    "Kailangan nating magtanong sa dagat.": "pt-t-1035-ex1",
    "Kailangan nating magtanong sa bundok.": "pt-t-1035-ex2",
    "Kailangan nating sumagot sa lungsod.": "pt-t-1036-ex1",
    "Kailangan nating sumagot sa bayan.": "pt-t-1036-ex2",
    "Kailangan ninyong kumain sa bahay.": "pt-t-1037-ex1",
    "Kailangan ninyong kumain sa paaralan.": "pt-t-1037-ex2",
    "Kailangan ninyong uminom sa opisina.": "pt-t-1038-ex1",
    "Kailangan ninyong uminom sa tindahan.": "pt-t-1038-ex2",
    "Kailangan ninyong matulog sa palengke.": "pt-t-1039-ex1",
    "Kailangan ninyong matulog sa paliparan.": "pt-t-1039-ex2",
    "Kailangan ninyong bumangon sa istasyon.": "pt-t-1040-ex1",
    "Kailangan ninyong bumangon sa ospital.": "pt-t-1040-ex2",
    "Kailangan ninyong tumakbo sa simbahan.": "pt-t-1041-ex1",
    "Kailangan ninyong tumakbo sa parke.": "pt-t-1041-ex2",
    "Kailangan ninyong maglakad sa hardin.": "pt-t-1042-ex1",
    "Kailangan ninyong maglakad sa kusina.": "pt-t-1042-ex2",
    "Kailangan ninyong sumakay sa kuwarto.": "pt-t-1043-ex1",
    "Kailangan ninyong sumakay sa restawran.": "pt-t-1043-ex2",
    "Kailangan ninyong umuwi sa kapehan.": "pt-t-1044-ex1",
    "Kailangan ninyong umuwi sa mall.": "pt-t-1044-ex2",
    "Kailangan ninyong pumasok sa dagat.": "pt-t-1045-ex1",
    "Kailangan ninyong pumasok sa bundok.": "pt-t-1045-ex2",
    "Kailangan ninyong lumabas sa lungsod.": "pt-t-1046-ex1",
    "Kailangan ninyong lumabas sa bayan.": "pt-t-1046-ex2",
    "Kailangan ninyong tumawag sa bahay.": "pt-t-1047-ex1",
    "Kailangan ninyong tumawag sa paaralan.": "pt-t-1047-ex2",
    "Kailangan ninyong magbasa sa opisina.": "pt-t-1048-ex1",
    "Kailangan ninyong magbasa sa tindahan.": "pt-t-1048-ex2",
    "Kailangan ninyong magsulat sa palengke.": "pt-t-1049-ex1",
    "Kailangan ninyong magsulat sa paliparan.": "pt-t-1049-ex2",
    "Kailangan ninyong mag-aral sa istasyon.": "pt-t-1050-ex1",
    "Kailangan ninyong mag-aral sa ospital.": "pt-t-1050-ex2",
    "Kailangan ninyong magtrabaho sa simbahan.": "pt-t-1051-ex1",
    "Kailangan ninyong magtrabaho sa parke.": "pt-t-1051-ex2",
    "Kailangan ninyong maglaro sa hardin.": "pt-t-1052-ex1",
    "Kailangan ninyong maglaro sa kusina.": "pt-t-1052-ex2",
    "Kailangan ninyong kumanta sa kuwarto.": "pt-t-1053-ex1",
    "Kailangan ninyong kumanta sa restawran.": "pt-t-1053-ex2",
    "Kailangan ninyong sumayaw sa kapehan.": "pt-t-1054-ex1",
    "Kailangan ninyong sumayaw sa mall.": "pt-t-1054-ex2",
    "Kailangan ninyong magluto sa dagat.": "pt-t-1055-ex1",
    "Kailangan ninyong magluto sa bundok.": "pt-t-1055-ex2",
    "Kailangan ninyong maglinis sa lungsod.": "pt-t-1056-ex1",
    "Kailangan ninyong maglinis sa bayan.": "pt-t-1056-ex2",
    "Kailangan ninyong maglaba sa bahay.": "pt-t-1057-ex1",
    "Kailangan ninyong maglaba sa paaralan.": "pt-t-1057-ex2",
    "Kailangan ninyong bumili sa opisina.": "pt-t-1058-ex1",
    "Kailangan ninyong bumili sa tindahan.": "pt-t-1058-ex2",
    "Kailangan ninyong magbayad sa palengke.": "pt-t-1059-ex1",
    "Kailangan ninyong magbayad sa paliparan.": "pt-t-1059-ex2",
    "Kailangan ninyong maghintay sa istasyon.": "pt-t-1060-ex1",
    "Kailangan ninyong maghintay sa ospital.": "pt-t-1060-ex2",
    "Kailangan ninyong magpahinga sa simbahan.": "pt-t-1061-ex1",
    "Kailangan ninyong magpahinga sa parke.": "pt-t-1061-ex2",
    "Kailangan ninyong tumulong sa hardin.": "pt-t-1062-ex1",
    "Kailangan ninyong tumulong sa kusina.": "pt-t-1062-ex2",
    "Kailangan ninyong magtanong sa kuwarto.": "pt-t-1063-ex1",
    "Kailangan ninyong magtanong sa restawran.": "pt-t-1063-ex2",
    "Kailangan ninyong sumagot sa kapehan.": "pt-t-1064-ex1",
    "Kailangan ninyong sumagot sa mall.": "pt-t-1064-ex2",
    "Kailangan nilang kumain sa dagat.": "pt-t-1065-ex1",
    "Kailangan nilang kumain sa bundok.": "pt-t-1065-ex2",
    "Kailangan nilang uminom sa lungsod.": "pt-t-1066-ex1",
    "Kailangan nilang uminom sa bayan.": "pt-t-1066-ex2",
    "Kailangan nilang matulog sa bahay.": "pt-t-1067-ex1",
    "Kailangan nilang matulog sa paaralan.": "pt-t-1067-ex2",
    "Kailangan nilang bumangon sa opisina.": "pt-t-1068-ex1",
    "Kailangan nilang bumangon sa tindahan.": "pt-t-1068-ex2",
    "Kailangan nilang tumakbo sa palengke.": "pt-t-1069-ex1",
    "Kailangan nilang tumakbo sa paliparan.": "pt-t-1069-ex2",
    "Kailangan nilang maglakad sa istasyon.": "pt-t-1070-ex1",
    "Kailangan nilang maglakad sa ospital.": "pt-t-1070-ex2",
    "Kailangan nilang sumakay sa simbahan.": "pt-t-1071-ex1",
    "Kailangan nilang sumakay sa parke.": "pt-t-1071-ex2",
    "Kailangan nilang umuwi sa hardin.": "pt-t-1072-ex1",
    "Kailangan nilang umuwi sa kusina.": "pt-t-1072-ex2",
    "Kailangan nilang pumasok sa kuwarto.": "pt-t-1073-ex1",
    "Kailangan nilang pumasok sa restawran.": "pt-t-1073-ex2",
    "Kailangan nilang lumabas sa kapehan.": "pt-t-1074-ex1",
    "Kailangan nilang lumabas sa mall.": "pt-t-1074-ex2",
    "Kailangan nilang tumawag sa dagat.": "pt-t-1075-ex1",
    "Kailangan nilang tumawag sa bundok.": "pt-t-1075-ex2",
    "Kailangan nilang magbasa sa lungsod.": "pt-t-1076-ex1",
    "Kailangan nilang magbasa sa bayan.": "pt-t-1076-ex2",
    "Kailangan nilang magsulat sa bahay.": "pt-t-1077-ex1",
    "Kailangan nilang magsulat sa paaralan.": "pt-t-1077-ex2",
    "Kailangan nilang mag-aral sa opisina.": "pt-t-1078-ex1",
    "Kailangan nilang mag-aral sa tindahan.": "pt-t-1078-ex2",
    "Kailangan nilang magtrabaho sa palengke.": "pt-t-1079-ex1",
    "Kailangan nilang magtrabaho sa paliparan.": "pt-t-1079-ex2",
    "Kailangan nilang maglaro sa istasyon.": "pt-t-1080-ex1",
    "Kailangan nilang maglaro sa ospital.": "pt-t-1080-ex2",
    "Kailangan nilang kumanta sa simbahan.": "pt-t-1081-ex1",
    "Kailangan nilang kumanta sa parke.": "pt-t-1081-ex2",
    "Kailangan nilang sumayaw sa hardin.": "pt-t-1082-ex1",
    "Kailangan nilang sumayaw sa kusina.": "pt-t-1082-ex2",
    "Kailangan nilang magluto sa kuwarto.": "pt-t-1083-ex1",
    "Kailangan nilang magluto sa restawran.": "pt-t-1083-ex2",
    "Kailangan nilang maglinis sa kapehan.": "pt-t-1084-ex1",
    "Kailangan nilang maglinis sa mall.": "pt-t-1084-ex2",
    "Kailangan nilang maglaba sa dagat.": "pt-t-1085-ex1",
    "Kailangan nilang maglaba sa bundok.": "pt-t-1085-ex2",
    "Kailangan nilang bumili sa lungsod.": "pt-t-1086-ex1",
    "Kailangan nilang bumili sa bayan.": "pt-t-1086-ex2",
    "Kailangan nilang magbayad sa bahay.": "pt-t-1087-ex1",
    "Kailangan nilang magbayad sa paaralan.": "pt-t-1087-ex2",
    "Kailangan nilang maghintay sa opisina.": "pt-t-1088-ex1",
    "Kailangan nilang maghintay sa tindahan.": "pt-t-1088-ex2",
    "Kailangan nilang magpahinga sa palengke.": "pt-t-1089-ex1",
    "Kailangan nilang magpahinga sa paliparan.": "pt-t-1089-ex2",
    "Kailangan nilang tumulong sa istasyon.": "pt-t-1090-ex1",
    "Kailangan nilang tumulong sa ospital.": "pt-t-1090-ex2",
    "Kailangan nilang magtanong sa simbahan.": "pt-t-1091-ex1",
    "Kailangan nilang magtanong sa parke.": "pt-t-1091-ex2",
    "Kailangan nilang sumagot sa hardin.": "pt-t-1092-ex1",
    "Kailangan nilang sumagot sa kusina.": "pt-t-1092-ex2",
    "Ayaw kong kumain sa kuwarto.": "pt-t-1093-ex1",
    "Ayaw kong kumain sa restawran.": "pt-t-1093-ex2",
    "Ayaw kong uminom sa kapehan.": "pt-t-1094-ex1",
    "Ayaw kong uminom sa mall.": "pt-t-1094-ex2",
    "Ayaw kong matulog sa dagat.": "pt-t-1095-ex1",
    "Ayaw kong matulog sa bundok.": "pt-t-1095-ex2",
    "Ayaw kong bumangon sa lungsod.": "pt-t-1096-ex1",
    "Ayaw kong bumangon sa bayan.": "pt-t-1096-ex2",
    "Ayaw kong tumakbo sa bahay.": "pt-t-1097-ex1",
    "Ayaw kong tumakbo sa paaralan.": "pt-t-1097-ex2",
    "Ayaw kong maglakad sa opisina.": "pt-t-1098-ex1",
    "Ayaw kong maglakad sa tindahan.": "pt-t-1098-ex2",
    "Ayaw kong sumakay sa palengke.": "pt-t-1099-ex1",
    "Ayaw kong sumakay sa paliparan.": "pt-t-1099-ex2",
    "Ayaw kong umuwi sa istasyon.": "pt-t-1100-ex1",
    "Ayaw kong umuwi sa ospital.": "pt-t-1100-ex2",
    "Ayaw kong pumasok sa simbahan.": "pt-t-1101-ex1",
    "Ayaw kong pumasok sa parke.": "pt-t-1101-ex2",
    "Ayaw kong lumabas sa hardin.": "pt-t-1102-ex1",
    "Ayaw kong lumabas sa kusina.": "pt-t-1102-ex2",
    "Ayaw kong tumawag sa kuwarto.": "pt-t-1103-ex1",
    "Ayaw kong tumawag sa restawran.": "pt-t-1103-ex2",
    "Ayaw kong magbasa sa kapehan.": "pt-t-1104-ex1",
    "Ayaw kong magbasa sa mall.": "pt-t-1104-ex2",
    "Ayaw kong magsulat sa dagat.": "pt-t-1105-ex1",
    "Ayaw kong magsulat sa bundok.": "pt-t-1105-ex2",
    "Ayaw kong mag-aral sa lungsod.": "pt-t-1106-ex1",
    "Ayaw kong mag-aral sa bayan.": "pt-t-1106-ex2",
    "Ayaw kong magtrabaho sa bahay.": "pt-t-1107-ex1",
    "Ayaw kong magtrabaho sa paaralan.": "pt-t-1107-ex2",
    "Ayaw kong maglaro sa opisina.": "pt-t-1108-ex1",
    "Ayaw kong maglaro sa tindahan.": "pt-t-1108-ex2",
    "Ayaw kong kumanta sa palengke.": "pt-t-1109-ex1",
    "Ayaw kong kumanta sa paliparan.": "pt-t-1109-ex2",
    "Ayaw kong sumayaw sa istasyon.": "pt-t-1110-ex1",
    "Ayaw kong sumayaw sa ospital.": "pt-t-1110-ex2",
    "Ayaw kong magluto sa simbahan.": "pt-t-1111-ex1",
    "Ayaw kong magluto sa parke.": "pt-t-1111-ex2",
    "Ayaw kong maglinis sa hardin.": "pt-t-1112-ex1",
    "Ayaw kong maglinis sa kusina.": "pt-t-1112-ex2",
    "Ayaw kong maglaba sa kuwarto.": "pt-t-1113-ex1",
    "Ayaw kong maglaba sa restawran.": "pt-t-1113-ex2",
    "Ayaw kong bumili sa kapehan.": "pt-t-1114-ex1",
    "Ayaw kong bumili sa mall.": "pt-t-1114-ex2",
    "Ayaw kong magbayad sa dagat.": "pt-t-1115-ex1",
    "Ayaw kong magbayad sa bundok.": "pt-t-1115-ex2",
    "Ayaw kong maghintay sa lungsod.": "pt-t-1116-ex1",
    "Ayaw kong maghintay sa bayan.": "pt-t-1116-ex2",
    "Ayaw kong magpahinga sa bahay.": "pt-t-1117-ex1",
    "Ayaw kong magpahinga sa paaralan.": "pt-t-1117-ex2",
    "Ayaw kong tumulong sa opisina.": "pt-t-1118-ex1",
    "Ayaw kong tumulong sa tindahan.": "pt-t-1118-ex2",
    "Ayaw kong magtanong sa palengke.": "pt-t-1119-ex1",
    "Ayaw kong magtanong sa paliparan.": "pt-t-1119-ex2",
    "Ayaw kong sumagot sa istasyon.": "pt-t-1120-ex1",
    "Ayaw kong sumagot sa ospital.": "pt-t-1120-ex2",
    "Ayaw mong kumain sa simbahan.": "pt-t-1121-ex1",
    "Ayaw mong kumain sa parke.": "pt-t-1121-ex2",
    "Ayaw mong uminom sa hardin.": "pt-t-1122-ex1",
    "Ayaw mong uminom sa kusina.": "pt-t-1122-ex2",
    "Ayaw mong matulog sa kuwarto.": "pt-t-1123-ex1",
    "Ayaw mong matulog sa restawran.": "pt-t-1123-ex2",
    "Ayaw mong bumangon sa kapehan.": "pt-t-1124-ex1",
    "Ayaw mong bumangon sa mall.": "pt-t-1124-ex2",
    "Ayaw mong tumakbo sa dagat.": "pt-t-1125-ex1",
    "Ayaw mong tumakbo sa bundok.": "pt-t-1125-ex2",
    "Ayaw mong maglakad sa lungsod.": "pt-t-1126-ex1",
    "Ayaw mong maglakad sa bayan.": "pt-t-1126-ex2",
    "Ayaw mong sumakay sa bahay.": "pt-t-1127-ex1",
    "Ayaw mong sumakay sa paaralan.": "pt-t-1127-ex2",
    "Ayaw mong umuwi sa opisina.": "pt-t-1128-ex1",
    "Ayaw mong umuwi sa tindahan.": "pt-t-1128-ex2",
    "Ayaw mong pumasok sa palengke.": "pt-t-1129-ex1",
    "Ayaw mong pumasok sa paliparan.": "pt-t-1129-ex2",
    "Ayaw mong lumabas sa istasyon.": "pt-t-1130-ex1",
    "Ayaw mong lumabas sa ospital.": "pt-t-1130-ex2",
    "Ayaw mong tumawag sa simbahan.": "pt-t-1131-ex1",
    "Ayaw mong tumawag sa parke.": "pt-t-1131-ex2",
    "Ayaw mong magbasa sa hardin.": "pt-t-1132-ex1",
    "Ayaw mong magbasa sa kusina.": "pt-t-1132-ex2",
    "Ayaw mong magsulat sa kuwarto.": "pt-t-1133-ex1",
    "Ayaw mong magsulat sa restawran.": "pt-t-1133-ex2",
    "Ayaw mong mag-aral sa kapehan.": "pt-t-1134-ex1",
    "Ayaw mong mag-aral sa mall.": "pt-t-1134-ex2",
    "Ayaw mong magtrabaho sa dagat.": "pt-t-1135-ex1",
    "Ayaw mong magtrabaho sa bundok.": "pt-t-1135-ex2",
    "Ayaw mong maglaro sa lungsod.": "pt-t-1136-ex1",
    "Ayaw mong maglaro sa bayan.": "pt-t-1136-ex2",
    "Ayaw mong kumanta sa bahay.": "pt-t-1137-ex1",
    "Ayaw mong kumanta sa paaralan.": "pt-t-1137-ex2",
    "Ayaw mong sumayaw sa opisina.": "pt-t-1138-ex1",
    "Ayaw mong sumayaw sa tindahan.": "pt-t-1138-ex2",
    "Ayaw mong magluto sa palengke.": "pt-t-1139-ex1",
    "Ayaw mong magluto sa paliparan.": "pt-t-1139-ex2",
    "Ayaw mong maglinis sa istasyon.": "pt-t-1140-ex1",
    "Ayaw mong maglinis sa ospital.": "pt-t-1140-ex2",
    "Ayaw mong maglaba sa simbahan.": "pt-t-1141-ex1",
    "Ayaw mong maglaba sa parke.": "pt-t-1141-ex2",
    "Ayaw mong bumili sa hardin.": "pt-t-1142-ex1",
    "Ayaw mong bumili sa kusina.": "pt-t-1142-ex2",
    "Ayaw mong magbayad sa kuwarto.": "pt-t-1143-ex1",
    "Ayaw mong magbayad sa restawran.": "pt-t-1143-ex2",
    "Ayaw mong maghintay sa kapehan.": "pt-t-1144-ex1",
    "Ayaw mong maghintay sa mall.": "pt-t-1144-ex2",
    "Ayaw mong magpahinga sa dagat.": "pt-t-1145-ex1",
    "Ayaw mong magpahinga sa bundok.": "pt-t-1145-ex2",
    "Ayaw mong tumulong sa lungsod.": "pt-t-1146-ex1",
    "Ayaw mong tumulong sa bayan.": "pt-t-1146-ex2",
    "Ayaw mong magtanong sa bahay.": "pt-t-1147-ex1",
    "Ayaw mong magtanong sa paaralan.": "pt-t-1147-ex2",
    "Ayaw mong sumagot sa opisina.": "pt-t-1148-ex1",
    "Ayaw mong sumagot sa tindahan.": "pt-t-1148-ex2",
    "Ayaw niyang kumain sa palengke.": "pt-t-1149-ex1",
    "Ayaw niyang kumain sa paliparan.": "pt-t-1149-ex2",
    "Ayaw niyang uminom sa istasyon.": "pt-t-1150-ex1",
    "Ayaw niyang uminom sa ospital.": "pt-t-1150-ex2",
    "Ayaw niyang matulog sa simbahan.": "pt-t-1151-ex1",
    "Ayaw niyang matulog sa parke.": "pt-t-1151-ex2",
    "Ayaw niyang bumangon sa hardin.": "pt-t-1152-ex1",
    "Ayaw niyang bumangon sa kusina.": "pt-t-1152-ex2",
    "Ayaw niyang tumakbo sa kuwarto.": "pt-t-1153-ex1",
    "Ayaw niyang tumakbo sa restawran.": "pt-t-1153-ex2",
    "Ayaw niyang maglakad sa kapehan.": "pt-t-1154-ex1",
    "Ayaw niyang maglakad sa mall.": "pt-t-1154-ex2",
    "Ayaw niyang sumakay sa dagat.": "pt-t-1155-ex1",
    "Ayaw niyang sumakay sa bundok.": "pt-t-1155-ex2",
    "Ayaw niyang umuwi sa lungsod.": "pt-t-1156-ex1",
    "Ayaw niyang umuwi sa bayan.": "pt-t-1156-ex2",
    "Ayaw niyang pumasok sa bahay.": "pt-t-1157-ex1",
    "Ayaw niyang pumasok sa paaralan.": "pt-t-1157-ex2",
    "Ayaw niyang lumabas sa opisina.": "pt-t-1158-ex1",
    "Ayaw niyang lumabas sa tindahan.": "pt-t-1158-ex2",
    "Ayaw niyang tumawag sa palengke.": "pt-t-1159-ex1",
    "Ayaw niyang tumawag sa paliparan.": "pt-t-1159-ex2",
    "Ayaw niyang magbasa sa istasyon.": "pt-t-1160-ex1",
    "Ayaw niyang magbasa sa ospital.": "pt-t-1160-ex2",
    "Ayaw niyang magsulat sa simbahan.": "pt-t-1161-ex1",
    "Ayaw niyang magsulat sa parke.": "pt-t-1161-ex2",
    "Ayaw niyang mag-aral sa hardin.": "pt-t-1162-ex1",
    "Ayaw niyang mag-aral sa kusina.": "pt-t-1162-ex2",
    "Ayaw niyang magtrabaho sa kuwarto.": "pt-t-1163-ex1",
    "Ayaw niyang magtrabaho sa restawran.": "pt-t-1163-ex2",
    "Ayaw niyang maglaro sa kapehan.": "pt-t-1164-ex1",
    "Ayaw niyang maglaro sa mall.": "pt-t-1164-ex2",
    "Ayaw niyang kumanta sa dagat.": "pt-t-1165-ex1",
    "Ayaw niyang kumanta sa bundok.": "pt-t-1165-ex2",
    "Ayaw niyang sumayaw sa lungsod.": "pt-t-1166-ex1",
    "Ayaw niyang sumayaw sa bayan.": "pt-t-1166-ex2",
    "Ayaw niyang magluto sa bahay.": "pt-t-1167-ex1",
    "Ayaw niyang magluto sa paaralan.": "pt-t-1167-ex2",
    "Ayaw niyang maglinis sa opisina.": "pt-t-1168-ex1",
    "Ayaw niyang maglinis sa tindahan.": "pt-t-1168-ex2",
    "Ayaw niyang maglaba sa palengke.": "pt-t-1169-ex1",
    "Ayaw niyang maglaba sa paliparan.": "pt-t-1169-ex2",
    "Ayaw niyang bumili sa istasyon.": "pt-t-1170-ex1",
    "Ayaw niyang bumili sa ospital.": "pt-t-1170-ex2",
    "Ayaw niyang magbayad sa simbahan.": "pt-t-1171-ex1",
    "Ayaw niyang magbayad sa parke.": "pt-t-1171-ex2",
    "Ayaw niyang maghintay sa hardin.": "pt-t-1172-ex1",
    "Ayaw niyang maghintay sa kusina.": "pt-t-1172-ex2",
    "Ayaw niyang magpahinga sa kuwarto.": "pt-t-1173-ex1",
    "Ayaw niyang magpahinga sa restawran.": "pt-t-1173-ex2",
    "Ayaw niyang tumulong sa kapehan.": "pt-t-1174-ex1",
    "Ayaw niyang tumulong sa mall.": "pt-t-1174-ex2",
    "Ayaw niyang magtanong sa dagat.": "pt-t-1175-ex1",
    "Ayaw niyang magtanong sa bundok.": "pt-t-1175-ex2",
    "Ayaw niyang sumagot sa lungsod.": "pt-t-1176-ex1",
    "Ayaw niyang sumagot sa bayan.": "pt-t-1176-ex2",
    "Ayaw naming kumain sa bahay.": "pt-t-1177-ex1",
    "Ayaw naming kumain sa paaralan.": "pt-t-1177-ex2",
    "Ayaw naming uminom sa opisina.": "pt-t-1178-ex1",
    "Ayaw naming uminom sa tindahan.": "pt-t-1178-ex2",
    "Ayaw naming matulog sa palengke.": "pt-t-1179-ex1",
    "Ayaw naming matulog sa paliparan.": "pt-t-1179-ex2",
    "Ayaw naming bumangon sa istasyon.": "pt-t-1180-ex1",
    "Ayaw naming bumangon sa ospital.": "pt-t-1180-ex2",
    "Ayaw naming tumakbo sa simbahan.": "pt-t-1181-ex1",
    "Ayaw naming tumakbo sa parke.": "pt-t-1181-ex2",
    "Ayaw naming maglakad sa hardin.": "pt-t-1182-ex1",
    "Ayaw naming maglakad sa kusina.": "pt-t-1182-ex2",
    "Ayaw naming sumakay sa kuwarto.": "pt-t-1183-ex1",
    "Ayaw naming sumakay sa restawran.": "pt-t-1183-ex2",
    "Ayaw naming umuwi sa kapehan.": "pt-t-1184-ex1",
    "Ayaw naming umuwi sa mall.": "pt-t-1184-ex2",
    "Ayaw naming pumasok sa dagat.": "pt-t-1185-ex1",
    "Ayaw naming pumasok sa bundok.": "pt-t-1185-ex2",
    "Ayaw naming lumabas sa lungsod.": "pt-t-1186-ex1",
    "Ayaw naming lumabas sa bayan.": "pt-t-1186-ex2",
    "Ayaw naming tumawag sa bahay.": "pt-t-1187-ex1",
    "Ayaw naming tumawag sa paaralan.": "pt-t-1187-ex2",
    "Ayaw naming magbasa sa opisina.": "pt-t-1188-ex1",
    "Ayaw naming magbasa sa tindahan.": "pt-t-1188-ex2",
    "Ayaw naming magsulat sa palengke.": "pt-t-1189-ex1",
    "Ayaw naming magsulat sa paliparan.": "pt-t-1189-ex2",
    "Ayaw naming mag-aral sa istasyon.": "pt-t-1190-ex1",
    "Ayaw naming mag-aral sa ospital.": "pt-t-1190-ex2",
    "Ayaw naming magtrabaho sa simbahan.": "pt-t-1191-ex1",
    "Ayaw naming magtrabaho sa parke.": "pt-t-1191-ex2",
    "Ayaw naming maglaro sa hardin.": "pt-t-1192-ex1",
    "Ayaw naming maglaro sa kusina.": "pt-t-1192-ex2",
    "Ayaw naming kumanta sa kuwarto.": "pt-t-1193-ex1",
    "Ayaw naming kumanta sa restawran.": "pt-t-1193-ex2",
    "Ayaw naming sumayaw sa kapehan.": "pt-t-1194-ex1",
    "Ayaw naming sumayaw sa mall.": "pt-t-1194-ex2",
    "Ayaw naming magluto sa dagat.": "pt-t-1195-ex1",
    "Ayaw naming magluto sa bundok.": "pt-t-1195-ex2",
    "Ayaw naming maglinis sa lungsod.": "pt-t-1196-ex1",
    "Ayaw naming maglinis sa bayan.": "pt-t-1196-ex2",
    "Ayaw naming maglaba sa bahay.": "pt-t-1197-ex1",
    "Ayaw naming maglaba sa paaralan.": "pt-t-1197-ex2",
    "Ayaw naming bumili sa opisina.": "pt-t-1198-ex1",
    "Ayaw naming bumili sa tindahan.": "pt-t-1198-ex2",
    "Ayaw naming magbayad sa palengke.": "pt-t-1199-ex1",
    "Ayaw naming magbayad sa paliparan.": "pt-t-1199-ex2",
    "Ayaw naming maghintay sa istasyon.": "pt-t-1200-ex1",
    "Ayaw naming maghintay sa ospital.": "pt-t-1200-ex2",
    "Ayaw naming magpahinga sa simbahan.": "pt-t-1201-ex1",
    "Ayaw naming magpahinga sa parke.": "pt-t-1201-ex2",
    "Ayaw naming tumulong sa hardin.": "pt-t-1202-ex1",
    "Ayaw naming tumulong sa kusina.": "pt-t-1202-ex2",
    "Ayaw naming magtanong sa kuwarto.": "pt-t-1203-ex1",
    "Ayaw naming magtanong sa restawran.": "pt-t-1203-ex2",
    "Ayaw naming sumagot sa kapehan.": "pt-t-1204-ex1",
    "Ayaw naming sumagot sa mall.": "pt-t-1204-ex2",
    "Ayaw nating kumain sa dagat.": "pt-t-1205-ex1",
    "Ayaw nating kumain sa bundok.": "pt-t-1205-ex2",
    "Ayaw nating uminom sa lungsod.": "pt-t-1206-ex1",
    "Ayaw nating uminom sa bayan.": "pt-t-1206-ex2",
    "Ayaw nating matulog sa bahay.": "pt-t-1207-ex1",
    "Ayaw nating matulog sa paaralan.": "pt-t-1207-ex2",
    "Ayaw nating bumangon sa opisina.": "pt-t-1208-ex1",
    "Ayaw nating bumangon sa tindahan.": "pt-t-1208-ex2",
    "Ayaw nating tumakbo sa palengke.": "pt-t-1209-ex1",
    "Ayaw nating tumakbo sa paliparan.": "pt-t-1209-ex2",
    "Ayaw nating maglakad sa istasyon.": "pt-t-1210-ex1",
    "Ayaw nating maglakad sa ospital.": "pt-t-1210-ex2",
    "Ayaw nating sumakay sa simbahan.": "pt-t-1211-ex1",
    "Ayaw nating sumakay sa parke.": "pt-t-1211-ex2",
    "Ayaw nating umuwi sa hardin.": "pt-t-1212-ex1",
    "Ayaw nating umuwi sa kusina.": "pt-t-1212-ex2",
    "Ayaw nating pumasok sa kuwarto.": "pt-t-1213-ex1",
    "Ayaw nating pumasok sa restawran.": "pt-t-1213-ex2",
    "Ayaw nating lumabas sa kapehan.": "pt-t-1214-ex1",
    "Ayaw nating lumabas sa mall.": "pt-t-1214-ex2",
    "Ayaw nating tumawag sa dagat.": "pt-t-1215-ex1",
    "Ayaw nating tumawag sa bundok.": "pt-t-1215-ex2",
    "Ayaw nating magbasa sa lungsod.": "pt-t-1216-ex1",
    "Ayaw nating magbasa sa bayan.": "pt-t-1216-ex2",
    "Ayaw nating magsulat sa bahay.": "pt-t-1217-ex1",
    "Ayaw nating magsulat sa paaralan.": "pt-t-1217-ex2",
    "Ayaw nating mag-aral sa opisina.": "pt-t-1218-ex1",
    "Ayaw nating mag-aral sa tindahan.": "pt-t-1218-ex2",
    "Ayaw nating magtrabaho sa palengke.": "pt-t-1219-ex1",
    "Ayaw nating magtrabaho sa paliparan.": "pt-t-1219-ex2",
    "Ayaw nating maglaro sa istasyon.": "pt-t-1220-ex1",
    "Ayaw nating maglaro sa ospital.": "pt-t-1220-ex2",
    "Ayaw nating kumanta sa simbahan.": "pt-t-1221-ex1",
    "Ayaw nating kumanta sa parke.": "pt-t-1221-ex2",
    "Ayaw nating sumayaw sa hardin.": "pt-t-1222-ex1",
    "Ayaw nating sumayaw sa kusina.": "pt-t-1222-ex2",
    "Ayaw nating magluto sa kuwarto.": "pt-t-1223-ex1",
    "Ayaw nating magluto sa restawran.": "pt-t-1223-ex2",
    "Ayaw nating maglinis sa kapehan.": "pt-t-1224-ex1",
    "Ayaw nating maglinis sa mall.": "pt-t-1224-ex2",
    "Ayaw nating maglaba sa dagat.": "pt-t-1225-ex1",
    "Ayaw nating maglaba sa bundok.": "pt-t-1225-ex2",
    "Ayaw nating bumili sa lungsod.": "pt-t-1226-ex1",
    "Ayaw nating bumili sa bayan.": "pt-t-1226-ex2",
    "Ayaw nating magbayad sa bahay.": "pt-t-1227-ex1",
    "Ayaw nating magbayad sa paaralan.": "pt-t-1227-ex2",
    "Ayaw nating maghintay sa opisina.": "pt-t-1228-ex1",
    "Ayaw nating maghintay sa tindahan.": "pt-t-1228-ex2",
    "Ayaw nating magpahinga sa palengke.": "pt-t-1229-ex1",
    "Ayaw nating magpahinga sa paliparan.": "pt-t-1229-ex2",
    "Ayaw nating tumulong sa istasyon.": "pt-t-1230-ex1",
    "Ayaw nating tumulong sa ospital.": "pt-t-1230-ex2",
    "Ayaw nating magtanong sa simbahan.": "pt-t-1231-ex1",
    "Ayaw nating magtanong sa parke.": "pt-t-1231-ex2",
    "Ayaw nating sumagot sa hardin.": "pt-t-1232-ex1",
    "Ayaw nating sumagot sa kusina.": "pt-t-1232-ex2",
    "Ayaw ninyong kumain sa kuwarto.": "pt-t-1233-ex1",
    "Ayaw ninyong kumain sa restawran.": "pt-t-1233-ex2",
    "Ayaw ninyong uminom sa kapehan.": "pt-t-1234-ex1",
    "Ayaw ninyong uminom sa mall.": "pt-t-1234-ex2",
    "Ayaw ninyong matulog sa dagat.": "pt-t-1235-ex1",
    "Ayaw ninyong matulog sa bundok.": "pt-t-1235-ex2",
    "Ayaw ninyong bumangon sa lungsod.": "pt-t-1236-ex1",
    "Ayaw ninyong bumangon sa bayan.": "pt-t-1236-ex2",
    "Ayaw ninyong tumakbo sa bahay.": "pt-t-1237-ex1",
    "Ayaw ninyong tumakbo sa paaralan.": "pt-t-1237-ex2",
    "Ayaw ninyong maglakad sa opisina.": "pt-t-1238-ex1",
    "Ayaw ninyong maglakad sa tindahan.": "pt-t-1238-ex2",
    "Ayaw ninyong sumakay sa palengke.": "pt-t-1239-ex1",
    "Ayaw ninyong sumakay sa paliparan.": "pt-t-1239-ex2",
    "Ayaw ninyong umuwi sa istasyon.": "pt-t-1240-ex1",
    "Ayaw ninyong umuwi sa ospital.": "pt-t-1240-ex2",
    "Ayaw ninyong pumasok sa simbahan.": "pt-t-1241-ex1",
    "Ayaw ninyong pumasok sa parke.": "pt-t-1241-ex2",
    "Ayaw ninyong lumabas sa hardin.": "pt-t-1242-ex1",
    "Ayaw ninyong lumabas sa kusina.": "pt-t-1242-ex2",
    "Ayaw ninyong tumawag sa kuwarto.": "pt-t-1243-ex1",
    "Ayaw ninyong tumawag sa restawran.": "pt-t-1243-ex2",
    "Ayaw ninyong magbasa sa kapehan.": "pt-t-1244-ex1",
    "Ayaw ninyong magbasa sa mall.": "pt-t-1244-ex2",
    "Ayaw ninyong magsulat sa dagat.": "pt-t-1245-ex1",
    "Ayaw ninyong magsulat sa bundok.": "pt-t-1245-ex2",
    "Ayaw ninyong mag-aral sa lungsod.": "pt-t-1246-ex1",
    "Ayaw ninyong mag-aral sa bayan.": "pt-t-1246-ex2",
    "Ayaw ninyong magtrabaho sa bahay.": "pt-t-1247-ex1",
    "Ayaw ninyong magtrabaho sa paaralan.": "pt-t-1247-ex2",
    "Ayaw ninyong maglaro sa opisina.": "pt-t-1248-ex1",
    "Ayaw ninyong maglaro sa tindahan.": "pt-t-1248-ex2",
    "Ayaw ninyong kumanta sa palengke.": "pt-t-1249-ex1",
    "Ayaw ninyong kumanta sa paliparan.": "pt-t-1249-ex2",
    "Ayaw ninyong sumayaw sa istasyon.": "pt-t-1250-ex1",
    "Ayaw ninyong sumayaw sa ospital.": "pt-t-1250-ex2",
    "Ayaw ninyong magluto sa simbahan.": "pt-t-1251-ex1",
    "Ayaw ninyong magluto sa parke.": "pt-t-1251-ex2",
    "Ayaw ninyong maglinis sa hardin.": "pt-t-1252-ex1",
    "Ayaw ninyong maglinis sa kusina.": "pt-t-1252-ex2",
    "Ayaw ninyong maglaba sa kuwarto.": "pt-t-1253-ex1",
    "Ayaw ninyong maglaba sa restawran.": "pt-t-1253-ex2",
    "Ayaw ninyong bumili sa kapehan.": "pt-t-1254-ex1",
    "Ayaw ninyong bumili sa mall.": "pt-t-1254-ex2",
    "Ayaw ninyong magbayad sa dagat.": "pt-t-1255-ex1",
    "Ayaw ninyong magbayad sa bundok.": "pt-t-1255-ex2",
    "Ayaw ninyong maghintay sa lungsod.": "pt-t-1256-ex1",
    "Ayaw ninyong maghintay sa bayan.": "pt-t-1256-ex2",
    "Ayaw ninyong magpahinga sa bahay.": "pt-t-1257-ex1",
    "Ayaw ninyong magpahinga sa paaralan.": "pt-t-1257-ex2",
    "Ayaw ninyong tumulong sa opisina.": "pt-t-1258-ex1",
    "Ayaw ninyong tumulong sa tindahan.": "pt-t-1258-ex2",
    "Ayaw ninyong magtanong sa palengke.": "pt-t-1259-ex1",
    "Ayaw ninyong magtanong sa paliparan.": "pt-t-1259-ex2",
    "Ayaw ninyong sumagot sa istasyon.": "pt-t-1260-ex1",
    "Ayaw ninyong sumagot sa ospital.": "pt-t-1260-ex2",
    "Ayaw nilang kumain sa simbahan.": "pt-t-1261-ex1",
    "Ayaw nilang kumain sa parke.": "pt-t-1261-ex2",
    "Ayaw nilang uminom sa hardin.": "pt-t-1262-ex1",
    "Ayaw nilang uminom sa kusina.": "pt-t-1262-ex2",
    "Ayaw nilang matulog sa kuwarto.": "pt-t-1263-ex1",
    "Ayaw nilang matulog sa restawran.": "pt-t-1263-ex2",
    "Ayaw nilang bumangon sa kapehan.": "pt-t-1264-ex1",
    "Ayaw nilang bumangon sa mall.": "pt-t-1264-ex2",
    "Ayaw nilang tumakbo sa dagat.": "pt-t-1265-ex1",
    "Ayaw nilang tumakbo sa bundok.": "pt-t-1265-ex2",
    "Ayaw nilang maglakad sa lungsod.": "pt-t-1266-ex1",
    "Ayaw nilang maglakad sa bayan.": "pt-t-1266-ex2",
    "Ayaw nilang sumakay sa bahay.": "pt-t-1267-ex1",
    "Ayaw nilang sumakay sa paaralan.": "pt-t-1267-ex2",
    "Ayaw nilang umuwi sa opisina.": "pt-t-1268-ex1",
    "Ayaw nilang umuwi sa tindahan.": "pt-t-1268-ex2",
    "Ayaw nilang pumasok sa palengke.": "pt-t-1269-ex1",
    "Ayaw nilang pumasok sa paliparan.": "pt-t-1269-ex2",
    "Ayaw nilang lumabas sa istasyon.": "pt-t-1270-ex1",
    "Ayaw nilang lumabas sa ospital.": "pt-t-1270-ex2",
    "Ayaw nilang tumawag sa simbahan.": "pt-t-1271-ex1",
    "Ayaw nilang tumawag sa parke.": "pt-t-1271-ex2",
    "Ayaw nilang magbasa sa hardin.": "pt-t-1272-ex1",
    "Ayaw nilang magbasa sa kusina.": "pt-t-1272-ex2",
    "Ayaw nilang magsulat sa kuwarto.": "pt-t-1273-ex1",
    "Ayaw nilang magsulat sa restawran.": "pt-t-1273-ex2",
    "Ayaw nilang mag-aral sa kapehan.": "pt-t-1274-ex1",
    "Ayaw nilang mag-aral sa mall.": "pt-t-1274-ex2",
    "Ayaw nilang magtrabaho sa dagat.": "pt-t-1275-ex1",
    "Ayaw nilang magtrabaho sa bundok.": "pt-t-1275-ex2",
    "Ayaw nilang maglaro sa lungsod.": "pt-t-1276-ex1",
    "Ayaw nilang maglaro sa bayan.": "pt-t-1276-ex2",
    "Ayaw nilang kumanta sa bahay.": "pt-t-1277-ex1",
    "Ayaw nilang kumanta sa paaralan.": "pt-t-1277-ex2",
    "Ayaw nilang sumayaw sa opisina.": "pt-t-1278-ex1",
    "Ayaw nilang sumayaw sa tindahan.": "pt-t-1278-ex2",
    "Ayaw nilang magluto sa palengke.": "pt-t-1279-ex1",
    "Ayaw nilang magluto sa paliparan.": "pt-t-1279-ex2",
    "Ayaw nilang maglinis sa istasyon.": "pt-t-1280-ex1",
    "Ayaw nilang maglinis sa ospital.": "pt-t-1280-ex2",
    "Ayaw nilang maglaba sa simbahan.": "pt-t-1281-ex1",
    "Ayaw nilang maglaba sa parke.": "pt-t-1281-ex2",
    "Ayaw nilang bumili sa hardin.": "pt-t-1282-ex1",
    "Ayaw nilang bumili sa kusina.": "pt-t-1282-ex2",
    "Ayaw nilang magbayad sa kuwarto.": "pt-t-1283-ex1",
    "Ayaw nilang magbayad sa restawran.": "pt-t-1283-ex2",
    "Ayaw nilang maghintay sa kapehan.": "pt-t-1284-ex1",
    "Ayaw nilang maghintay sa mall.": "pt-t-1284-ex2",
    "Ayaw nilang magpahinga sa dagat.": "pt-t-1285-ex1",
    "Ayaw nilang magpahinga sa bundok.": "pt-t-1285-ex2",
    "Ayaw nilang tumulong sa lungsod.": "pt-t-1286-ex1",
    "Ayaw nilang tumulong sa bayan.": "pt-t-1286-ex2",
    "Ayaw nilang magtanong sa bahay.": "pt-t-1287-ex1",
    "Ayaw nilang magtanong sa paaralan.": "pt-t-1287-ex2",
    "Ayaw nilang sumagot sa opisina.": "pt-t-1288-ex1",
    "Ayaw nilang sumagot sa tindahan.": "pt-t-1288-ex2",
    "Huwag kang kumain sa palengke.": "pt-t-1289-ex1",
    "Huwag kang kumain sa paliparan.": "pt-t-1289-ex2",
    "Huwag kang uminom sa istasyon.": "pt-t-1290-ex1",
    "Huwag kang uminom sa ospital.": "pt-t-1290-ex2",
    "Huwag kang matulog sa simbahan.": "pt-t-1291-ex1",
    "Huwag kang matulog sa parke.": "pt-t-1291-ex2",
    "Huwag kang bumangon sa hardin.": "pt-t-1292-ex1",
    "Huwag kang bumangon sa kusina.": "pt-t-1292-ex2",
    "Huwag kang tumakbo sa kuwarto.": "pt-t-1293-ex1",
    "Huwag kang tumakbo sa restawran.": "pt-t-1293-ex2",
    "Huwag kang maglakad sa kapehan.": "pt-t-1294-ex1",
    "Huwag kang maglakad sa mall.": "pt-t-1294-ex2",
    "Huwag kang sumakay sa dagat.": "pt-t-1295-ex1",
    "Huwag kang sumakay sa bundok.": "pt-t-1295-ex2",
    "Huwag kang umuwi sa lungsod.": "pt-t-1296-ex1",
    "Huwag kang umuwi sa bayan.": "pt-t-1296-ex2",
    "Huwag kang pumasok sa bahay.": "pt-t-1297-ex1",
    "Huwag kang pumasok sa paaralan.": "pt-t-1297-ex2",
    "Huwag kang lumabas sa opisina.": "pt-t-1298-ex1",
    "Huwag kang lumabas sa tindahan.": "pt-t-1298-ex2",
    "Huwag kang tumawag sa palengke.": "pt-t-1299-ex1",
    "Huwag kang tumawag sa paliparan.": "pt-t-1299-ex2",
    "Huwag kang magbasa sa istasyon.": "pt-t-1300-ex1",
    "Huwag kang magbasa sa ospital.": "pt-t-1300-ex2",
    "Magandang tanghali po, Ginoong Santos.": "pt-p-101-ex1",
    "Magandang tanghali po, Ginang Cruz.": "pt-p-101-ex2",
    "Magandang hapon po, Ginoong Reyes.": "pt-p-102-ex1",
    "Magandang hapon po, Ginang Garcia.": "pt-p-102-ex2",
    "Magandang gabi po, Sir.": "pt-p-103-ex1",
    "Magandang gabi po, Ma'am.": "pt-p-103-ex2",
    "Maraming salamat po sa inyong pagdating.": "pt-p-104-ex1",
    "Maraming salamat po sa inyong pagdating. Salamat po.": "pt-p-104-ex2",
    "Maraming salamat po sa inyong pagkain.": "pt-p-105-ex1",
    "Maraming salamat po sa inyong pagkain. Salamat po.": "pt-p-105-ex2",
    "Maraming salamat po sa inyong tawag.": "pt-p-106-ex1",
    "Maraming salamat po sa inyong tawag. Salamat po.": "pt-p-106-ex2",
    "Maraming salamat po sa inyong regalo.": "pt-p-107-ex1",
    "Maraming salamat po sa inyong regalo. Salamat po.": "pt-p-107-ex2",
    "Maraming salamat po sa inyong mensahe.": "pt-p-108-ex1",
    "Maraming salamat po sa inyong mensahe. Salamat po.": "pt-p-108-ex2",
    "Maraming salamat po sa inyong impormasyon.": "pt-p-109-ex1",
    "Maraming salamat po sa inyong impormasyon. Salamat po.": "pt-p-109-ex2",
    "Maraming salamat po sa inyong suporta.": "pt-p-110-ex1",
    "Maraming salamat po sa inyong suporta. Salamat po.": "pt-p-110-ex2",
    "Maraming salamat po sa inyong pagbisita.": "pt-p-111-ex1",
    "Maraming salamat po sa inyong pagbisita. Salamat po.": "pt-p-111-ex2",
    "Maraming salamat po sa inyong oras.": "pt-p-112-ex1",
    "Maraming salamat po sa inyong oras. Salamat po.": "pt-p-112-ex2",
    "Maraming salamat po sa inyong kooperasyon.": "pt-p-113-ex1",
    "Maraming salamat po sa inyong kooperasyon. Salamat po.": "pt-p-113-ex2",
    "Paumanhin po sa kalituhan.": "pt-p-114-ex1",
    "Paumanhin po sa kalituhan. Salamat po.": "pt-p-114-ex2",
    "Paumanhin po sa pagkakamali.": "pt-p-115-ex1",
    "Paumanhin po sa pagkakamali. Salamat po.": "pt-p-115-ex2",
    "Paumanhin po sa paghihintay.": "pt-p-116-ex1",
    "Paumanhin po sa paghihintay. Salamat po.": "pt-p-116-ex2",
    "Paumanhin po sa ingay.": "pt-p-117-ex1",
    "Paumanhin po sa ingay. Salamat po.": "pt-p-117-ex2",
    "Paumanhin po sa kawalan.": "pt-p-118-ex1",
    "Paumanhin po sa kawalan. Salamat po.": "pt-p-118-ex2",
    "Paumanhin po sa problema.": "pt-p-119-ex1",
    "Paumanhin po sa problema. Salamat po.": "pt-p-119-ex2",
    "Paumanhin po sa pagbabago.": "pt-p-120-ex1",
    "Paumanhin po sa pagbabago. Salamat po.": "pt-p-120-ex2",
    "Paumanhin po sa hindi pagkakaintindihan.": "pt-p-121-ex1",
    "Paumanhin po sa hindi pagkakaintindihan. Salamat po.": "pt-p-121-ex2",
    "Paumanhin po sa pagkakagulo.": "pt-p-122-ex1",
    "Paumanhin po sa pagkakagulo. Salamat po.": "pt-p-122-ex2",
    "Paumanhin po sa mahabang pagpila.": "pt-p-123-ex1",
    "Paumanhin po sa mahabang pagpila. Salamat po.": "pt-p-123-ex2",
    "Puwede po ba akong kumain?": "pt-p-124-ex1",
    "Pasensya na, puwede po ba akong kumain?": "pt-p-124-ex2",
    "Puwede po ba akong uminom?": "pt-p-125-ex1",
    "Pasensya na, puwede po ba akong uminom?": "pt-p-125-ex2",
    "Puwede po ba akong matulog?": "pt-p-126-ex1",
    "Pasensya na, puwede po ba akong matulog?": "pt-p-126-ex2",
    "Puwede po ba akong bumangon?": "pt-p-127-ex1",
    "Pasensya na, puwede po ba akong bumangon?": "pt-p-127-ex2",
    "Puwede po ba akong tumakbo?": "pt-p-128-ex1",
    "Pasensya na, puwede po ba akong tumakbo?": "pt-p-128-ex2",
    "Puwede po ba akong maglakad?": "pt-p-129-ex1",
    "Pasensya na, puwede po ba akong maglakad?": "pt-p-129-ex2",
    "Puwede po ba akong sumakay?": "pt-p-130-ex1",
    "Pasensya na, puwede po ba akong sumakay?": "pt-p-130-ex2",
    "Puwede po ba akong umuwi?": "pt-p-131-ex1",
    "Pasensya na, puwede po ba akong umuwi?": "pt-p-131-ex2",
    "Puwede po ba akong pumasok?": "pt-p-132-ex1",
    "Pasensya na, puwede po ba akong pumasok?": "pt-p-132-ex2",
    "Puwede po ba akong lumabas?": "pt-p-133-ex1",
    "Pasensya na, puwede po ba akong lumabas?": "pt-p-133-ex2",
    "Puwede po ba akong tumawag?": "pt-p-134-ex1",
    "Pasensya na, puwede po ba akong tumawag?": "pt-p-134-ex2",
    "Puwede po ba akong magbasa?": "pt-p-135-ex1",
    "Pasensya na, puwede po ba akong magbasa?": "pt-p-135-ex2",
    "Puwede po ba akong magsulat?": "pt-p-136-ex1",
    "Pasensya na, puwede po ba akong magsulat?": "pt-p-136-ex2",
    "Puwede po ba akong mag-aral?": "pt-p-137-ex1",
    "Pasensya na, puwede po ba akong mag-aral?": "pt-p-137-ex2",
    "Puwede po ba akong magtrabaho?": "pt-p-138-ex1",
    "Pasensya na, puwede po ba akong magtrabaho?": "pt-p-138-ex2",
    "Puwede po ba akong maglaro?": "pt-p-139-ex1",
    "Pasensya na, puwede po ba akong maglaro?": "pt-p-139-ex2",
    "Puwede po ba akong kumanta?": "pt-p-140-ex1",
    "Pasensya na, puwede po ba akong kumanta?": "pt-p-140-ex2",
    "Puwede po ba akong sumayaw?": "pt-p-141-ex1",
    "Pasensya na, puwede po ba akong sumayaw?": "pt-p-141-ex2",
    "Puwede po ba akong magluto?": "pt-p-142-ex1",
    "Pasensya na, puwede po ba akong magluto?": "pt-p-142-ex2",
    "Puwede po ba akong maglinis?": "pt-p-143-ex1",
    "Pasensya na, puwede po ba akong maglinis?": "pt-p-143-ex2",
    "Puwede po ba akong maglaba?": "pt-p-144-ex1",
    "Pasensya na, puwede po ba akong maglaba?": "pt-p-144-ex2",
    "Puwede po ba akong bumili?": "pt-p-145-ex1",
    "Pasensya na, puwede po ba akong bumili?": "pt-p-145-ex2",
    "Puwede po ba akong magbayad?": "pt-p-146-ex1",
    "Pasensya na, puwede po ba akong magbayad?": "pt-p-146-ex2",
    "Puwede po ba akong maghintay?": "pt-p-147-ex1",
    "Pasensya na, puwede po ba akong maghintay?": "pt-p-147-ex2",
    "Puwede po ba akong tumulong?": "pt-p-149-ex1",
    "Pasensya na, puwede po ba akong tumulong?": "pt-p-149-ex2",
    "Puwede po ba akong magtanong?": "pt-p-150-ex1",
    "Pasensya na, puwede po ba akong magtanong?": "pt-p-150-ex2",
    "Puwede po ba akong sumagot?": "pt-p-151-ex1",
    "Pasensya na, puwede po ba akong sumagot?": "pt-p-151-ex2",
    "Puwede po ba kang kumain?": "pt-p-152-ex1",
    "Pasensya na, puwede po ba kang kumain?": "pt-p-152-ex2",
    "Puwede po ba kang uminom?": "pt-p-153-ex1",
    "Pasensya na, puwede po ba kang uminom?": "pt-p-153-ex2",
    "Puwede po ba kang matulog?": "pt-p-154-ex1",
    "Pasensya na, puwede po ba kang matulog?": "pt-p-154-ex2",
    "Puwede po ba kang bumangon?": "pt-p-155-ex1",
    "Pasensya na, puwede po ba kang bumangon?": "pt-p-155-ex2",
    "Puwede po ba kang tumakbo?": "pt-p-156-ex1",
    "Pasensya na, puwede po ba kang tumakbo?": "pt-p-156-ex2",
    "Puwede po ba kang maglakad?": "pt-p-157-ex1",
    "Pasensya na, puwede po ba kang maglakad?": "pt-p-157-ex2",
    "Puwede po ba kang sumakay?": "pt-p-158-ex1",
    "Pasensya na, puwede po ba kang sumakay?": "pt-p-158-ex2",
    "Puwede po ba kang umuwi?": "pt-p-159-ex1",
    "Pasensya na, puwede po ba kang umuwi?": "pt-p-159-ex2",
    "Puwede po ba kang pumasok?": "pt-p-160-ex1",
    "Pasensya na, puwede po ba kang pumasok?": "pt-p-160-ex2",
    "Puwede po ba kang lumabas?": "pt-p-161-ex1",
    "Pasensya na, puwede po ba kang lumabas?": "pt-p-161-ex2",
    "Puwede po ba kang tumawag?": "pt-p-162-ex1",
    "Pasensya na, puwede po ba kang tumawag?": "pt-p-162-ex2",
    "Puwede po ba kang magbasa?": "pt-p-163-ex1",
    "Pasensya na, puwede po ba kang magbasa?": "pt-p-163-ex2",
    "Puwede po ba kang magsulat?": "pt-p-164-ex1",
    "Pasensya na, puwede po ba kang magsulat?": "pt-p-164-ex2",
    "Puwede po ba kang mag-aral?": "pt-p-165-ex1",
    "Pasensya na, puwede po ba kang mag-aral?": "pt-p-165-ex2",
    "Puwede po ba kang magtrabaho?": "pt-p-166-ex1",
    "Pasensya na, puwede po ba kang magtrabaho?": "pt-p-166-ex2",
    "Puwede po ba kang maglaro?": "pt-p-167-ex1",
    "Pasensya na, puwede po ba kang maglaro?": "pt-p-167-ex2",
    "Puwede po ba kang kumanta?": "pt-p-168-ex1",
    "Pasensya na, puwede po ba kang kumanta?": "pt-p-168-ex2",
    "Puwede po ba kang sumayaw?": "pt-p-169-ex1",
    "Pasensya na, puwede po ba kang sumayaw?": "pt-p-169-ex2",
    "Puwede po ba kang magluto?": "pt-p-170-ex1",
    "Pasensya na, puwede po ba kang magluto?": "pt-p-170-ex2",
    "Puwede po ba kang maglinis?": "pt-p-171-ex1",
    "Pasensya na, puwede po ba kang maglinis?": "pt-p-171-ex2",
    "Puwede po ba kang maglaba?": "pt-p-172-ex1",
    "Pasensya na, puwede po ba kang maglaba?": "pt-p-172-ex2",
    "Puwede po ba kang bumili?": "pt-p-173-ex1",
    "Pasensya na, puwede po ba kang bumili?": "pt-p-173-ex2",
    "Puwede po ba kang magbayad?": "pt-p-174-ex1",
    "Pasensya na, puwede po ba kang magbayad?": "pt-p-174-ex2",
    "Puwede po ba kang maghintay?": "pt-p-175-ex1",
    "Pasensya na, puwede po ba kang maghintay?": "pt-p-175-ex2",
    "Puwede po ba kang magpahinga?": "pt-p-176-ex1",
    "Pasensya na, puwede po ba kang magpahinga?": "pt-p-176-ex2",
    "Puwede po ba kang tumulong?": "pt-p-177-ex1",
    "Pasensya na, puwede po ba kang tumulong?": "pt-p-177-ex2",
    "Puwede po ba kang magtanong?": "pt-p-178-ex1",
    "Pasensya na, puwede po ba kang magtanong?": "pt-p-178-ex2",
    "Puwede po ba kang sumagot?": "pt-p-179-ex1",
    "Pasensya na, puwede po ba kang sumagot?": "pt-p-179-ex2",
    "Puwede po ba siyang kumain?": "pt-p-180-ex1",
    "Pasensya na, puwede po ba siyang kumain?": "pt-p-180-ex2",
    "Puwede po ba siyang uminom?": "pt-p-181-ex1",
    "Pasensya na, puwede po ba siyang uminom?": "pt-p-181-ex2",
    "Puwede po ba siyang matulog?": "pt-p-182-ex1",
    "Pasensya na, puwede po ba siyang matulog?": "pt-p-182-ex2",
    "Puwede po ba siyang bumangon?": "pt-p-183-ex1",
    "Pasensya na, puwede po ba siyang bumangon?": "pt-p-183-ex2",
    "Puwede po ba siyang tumakbo?": "pt-p-184-ex1",
    "Pasensya na, puwede po ba siyang tumakbo?": "pt-p-184-ex2",
    "Puwede po ba siyang maglakad?": "pt-p-185-ex1",
    "Pasensya na, puwede po ba siyang maglakad?": "pt-p-185-ex2",
    "Puwede po ba siyang sumakay?": "pt-p-186-ex1",
    "Pasensya na, puwede po ba siyang sumakay?": "pt-p-186-ex2",
    "Puwede po ba siyang umuwi?": "pt-p-187-ex1",
    "Pasensya na, puwede po ba siyang umuwi?": "pt-p-187-ex2",
    "Puwede po ba siyang pumasok?": "pt-p-188-ex1",
    "Pasensya na, puwede po ba siyang pumasok?": "pt-p-188-ex2",
    "Puwede po ba siyang lumabas?": "pt-p-189-ex1",
    "Pasensya na, puwede po ba siyang lumabas?": "pt-p-189-ex2",
    "Puwede po ba siyang tumawag?": "pt-p-190-ex1",
    "Pasensya na, puwede po ba siyang tumawag?": "pt-p-190-ex2",
    "Puwede po ba siyang magbasa?": "pt-p-191-ex1",
    "Pasensya na, puwede po ba siyang magbasa?": "pt-p-191-ex2",
    "Puwede po ba siyang magsulat?": "pt-p-192-ex1",
    "Pasensya na, puwede po ba siyang magsulat?": "pt-p-192-ex2",
    "Puwede po ba siyang mag-aral?": "pt-p-193-ex1",
    "Pasensya na, puwede po ba siyang mag-aral?": "pt-p-193-ex2",
    "Puwede po ba siyang magtrabaho?": "pt-p-194-ex1",
    "Pasensya na, puwede po ba siyang magtrabaho?": "pt-p-194-ex2",
    "Puwede po ba siyang maglaro?": "pt-p-195-ex1",
    "Pasensya na, puwede po ba siyang maglaro?": "pt-p-195-ex2",
    "Puwede po ba siyang kumanta?": "pt-p-196-ex1",
    "Pasensya na, puwede po ba siyang kumanta?": "pt-p-196-ex2",
    "Puwede po ba siyang sumayaw?": "pt-p-197-ex1",
    "Pasensya na, puwede po ba siyang sumayaw?": "pt-p-197-ex2",
    "Puwede po ba siyang magluto?": "pt-p-198-ex1",
    "Pasensya na, puwede po ba siyang magluto?": "pt-p-198-ex2",
    "Puwede po ba siyang maglinis?": "pt-p-199-ex1",
    "Pasensya na, puwede po ba siyang maglinis?": "pt-p-199-ex2",
    "Puwede po ba siyang maglaba?": "pt-p-200-ex1",
    "Pasensya na, puwede po ba siyang maglaba?": "pt-p-200-ex2",
    "Puwede po ba siyang bumili?": "pt-p-201-ex1",
    "Pasensya na, puwede po ba siyang bumili?": "pt-p-201-ex2",
    "Puwede po ba siyang magbayad?": "pt-p-202-ex1",
    "Pasensya na, puwede po ba siyang magbayad?": "pt-p-202-ex2",
    "Puwede po ba siyang maghintay?": "pt-p-203-ex1",
    "Pasensya na, puwede po ba siyang maghintay?": "pt-p-203-ex2",
    "Puwede po ba siyang magpahinga?": "pt-p-204-ex1",
    "Pasensya na, puwede po ba siyang magpahinga?": "pt-p-204-ex2",
    "Puwede po ba siyang tumulong?": "pt-p-205-ex1",
    "Pasensya na, puwede po ba siyang tumulong?": "pt-p-205-ex2",
    "Puwede po ba siyang magtanong?": "pt-p-206-ex1",
    "Pasensya na, puwede po ba siyang magtanong?": "pt-p-206-ex2",
    "Puwede po ba siyang sumagot?": "pt-p-207-ex1",
    "Pasensya na, puwede po ba siyang sumagot?": "pt-p-207-ex2",
    "Puwede po ba kaming kumain?": "pt-p-208-ex1",
    "Pasensya na, puwede po ba kaming kumain?": "pt-p-208-ex2",
    "Puwede po ba kaming uminom?": "pt-p-209-ex1",
    "Pasensya na, puwede po ba kaming uminom?": "pt-p-209-ex2",
    "Puwede po ba kaming matulog?": "pt-p-210-ex1",
    "Pasensya na, puwede po ba kaming matulog?": "pt-p-210-ex2",
    "Puwede po ba kaming bumangon?": "pt-p-211-ex1",
    "Pasensya na, puwede po ba kaming bumangon?": "pt-p-211-ex2",
    "Puwede po ba kaming tumakbo?": "pt-p-212-ex1",
    "Pasensya na, puwede po ba kaming tumakbo?": "pt-p-212-ex2",
    "Puwede po ba kaming maglakad?": "pt-p-213-ex1",
    "Pasensya na, puwede po ba kaming maglakad?": "pt-p-213-ex2",
    "Puwede po ba kaming sumakay?": "pt-p-214-ex1",
    "Pasensya na, puwede po ba kaming sumakay?": "pt-p-214-ex2",
    "Puwede po ba kaming umuwi?": "pt-p-215-ex1",
    "Pasensya na, puwede po ba kaming umuwi?": "pt-p-215-ex2",
    "Puwede po ba kaming pumasok?": "pt-p-216-ex1",
    "Pasensya na, puwede po ba kaming pumasok?": "pt-p-216-ex2",
    "Puwede po ba kaming lumabas?": "pt-p-217-ex1",
    "Pasensya na, puwede po ba kaming lumabas?": "pt-p-217-ex2",
    "Puwede po ba kaming tumawag?": "pt-p-218-ex1",
    "Pasensya na, puwede po ba kaming tumawag?": "pt-p-218-ex2",
    "Puwede po ba kaming magbasa?": "pt-p-219-ex1",
    "Pasensya na, puwede po ba kaming magbasa?": "pt-p-219-ex2",
    "Puwede po ba kaming magsulat?": "pt-p-220-ex1",
    "Pasensya na, puwede po ba kaming magsulat?": "pt-p-220-ex2",
    "Puwede po ba kaming mag-aral?": "pt-p-221-ex1",
    "Pasensya na, puwede po ba kaming mag-aral?": "pt-p-221-ex2",
    "Puwede po ba kaming magtrabaho?": "pt-p-222-ex1",
    "Pasensya na, puwede po ba kaming magtrabaho?": "pt-p-222-ex2",
    "Puwede po ba kaming maglaro?": "pt-p-223-ex1",
    "Pasensya na, puwede po ba kaming maglaro?": "pt-p-223-ex2",
    "Puwede po ba kaming kumanta?": "pt-p-224-ex1",
    "Pasensya na, puwede po ba kaming kumanta?": "pt-p-224-ex2",
    "Puwede po ba kaming sumayaw?": "pt-p-225-ex1",
    "Pasensya na, puwede po ba kaming sumayaw?": "pt-p-225-ex2",
    "Puwede po ba kaming magluto?": "pt-p-226-ex1",
    "Pasensya na, puwede po ba kaming magluto?": "pt-p-226-ex2",
    "Puwede po ba kaming maglinis?": "pt-p-227-ex1",
    "Pasensya na, puwede po ba kaming maglinis?": "pt-p-227-ex2",
    "Puwede po ba kaming maglaba?": "pt-p-228-ex1",
    "Pasensya na, puwede po ba kaming maglaba?": "pt-p-228-ex2",
    "Puwede po ba kaming bumili?": "pt-p-229-ex1",
    "Pasensya na, puwede po ba kaming bumili?": "pt-p-229-ex2",
    "Puwede po ba kaming magbayad?": "pt-p-230-ex1",
    "Pasensya na, puwede po ba kaming magbayad?": "pt-p-230-ex2",
    "Puwede po ba kaming maghintay?": "pt-p-231-ex1",
    "Pasensya na, puwede po ba kaming maghintay?": "pt-p-231-ex2",
    "Puwede po ba kaming magpahinga?": "pt-p-232-ex1",
    "Pasensya na, puwede po ba kaming magpahinga?": "pt-p-232-ex2",
    "Puwede po ba kaming tumulong?": "pt-p-233-ex1",
    "Pasensya na, puwede po ba kaming tumulong?": "pt-p-233-ex2",
    "Puwede po ba kaming magtanong?": "pt-p-234-ex1",
    "Pasensya na, puwede po ba kaming magtanong?": "pt-p-234-ex2",
    "Puwede po ba kaming sumagot?": "pt-p-235-ex1",
    "Pasensya na, puwede po ba kaming sumagot?": "pt-p-235-ex2",
    "Puwede po ba tayong kumain?": "pt-p-236-ex1",
    "Pasensya na, puwede po ba tayong kumain?": "pt-p-236-ex2",
    "Puwede po ba tayong uminom?": "pt-p-237-ex1",
    "Pasensya na, puwede po ba tayong uminom?": "pt-p-237-ex2",
    "Puwede po ba tayong matulog?": "pt-p-238-ex1",
    "Pasensya na, puwede po ba tayong matulog?": "pt-p-238-ex2",
    "Puwede po ba tayong bumangon?": "pt-p-239-ex1",
    "Pasensya na, puwede po ba tayong bumangon?": "pt-p-239-ex2",
    "Puwede po ba tayong tumakbo?": "pt-p-240-ex1",
    "Pasensya na, puwede po ba tayong tumakbo?": "pt-p-240-ex2",
    "Puwede po ba tayong maglakad?": "pt-p-241-ex1",
    "Pasensya na, puwede po ba tayong maglakad?": "pt-p-241-ex2",
    "Puwede po ba tayong sumakay?": "pt-p-242-ex1",
    "Pasensya na, puwede po ba tayong sumakay?": "pt-p-242-ex2",
    "Puwede po ba tayong umuwi?": "pt-p-243-ex1",
    "Pasensya na, puwede po ba tayong umuwi?": "pt-p-243-ex2",
    "Puwede po ba tayong pumasok?": "pt-p-244-ex1",
    "Pasensya na, puwede po ba tayong pumasok?": "pt-p-244-ex2",
    "Puwede po ba tayong lumabas?": "pt-p-245-ex1",
    "Pasensya na, puwede po ba tayong lumabas?": "pt-p-245-ex2",
    "Puwede po ba tayong tumawag?": "pt-p-246-ex1",
    "Pasensya na, puwede po ba tayong tumawag?": "pt-p-246-ex2",
    "Puwede po ba tayong magbasa?": "pt-p-247-ex1",
    "Pasensya na, puwede po ba tayong magbasa?": "pt-p-247-ex2",
    "Puwede po ba tayong magsulat?": "pt-p-248-ex1",
    "Pasensya na, puwede po ba tayong magsulat?": "pt-p-248-ex2",
    "Puwede po ba tayong mag-aral?": "pt-p-249-ex1",
    "Pasensya na, puwede po ba tayong mag-aral?": "pt-p-249-ex2",
    "Puwede po ba tayong magtrabaho?": "pt-p-250-ex1",
    "Pasensya na, puwede po ba tayong magtrabaho?": "pt-p-250-ex2",
    "Puwede po ba tayong maglaro?": "pt-p-251-ex1",
    "Pasensya na, puwede po ba tayong maglaro?": "pt-p-251-ex2",
    "Puwede po ba tayong kumanta?": "pt-p-252-ex1",
    "Pasensya na, puwede po ba tayong kumanta?": "pt-p-252-ex2",
    "Puwede po ba tayong sumayaw?": "pt-p-253-ex1",
    "Pasensya na, puwede po ba tayong sumayaw?": "pt-p-253-ex2",
    "Puwede po ba tayong magluto?": "pt-p-254-ex1",
    "Pasensya na, puwede po ba tayong magluto?": "pt-p-254-ex2",
    "Puwede po ba tayong maglinis?": "pt-p-255-ex1",
    "Pasensya na, puwede po ba tayong maglinis?": "pt-p-255-ex2",
    "Puwede po ba tayong maglaba?": "pt-p-256-ex1",
    "Pasensya na, puwede po ba tayong maglaba?": "pt-p-256-ex2",
    "Puwede po ba tayong bumili?": "pt-p-257-ex1",
    "Pasensya na, puwede po ba tayong bumili?": "pt-p-257-ex2",
    "Puwede po ba tayong magbayad?": "pt-p-258-ex1",
    "Pasensya na, puwede po ba tayong magbayad?": "pt-p-258-ex2",
    "Puwede po ba tayong maghintay?": "pt-p-259-ex1",
    "Pasensya na, puwede po ba tayong maghintay?": "pt-p-259-ex2",
    "Puwede po ba tayong magpahinga?": "pt-p-260-ex1",
    "Pasensya na, puwede po ba tayong magpahinga?": "pt-p-260-ex2",
    "Puwede po ba tayong tumulong?": "pt-p-261-ex1",
    "Pasensya na, puwede po ba tayong tumulong?": "pt-p-261-ex2",
    "Puwede po ba tayong magtanong?": "pt-p-262-ex1",
    "Pasensya na, puwede po ba tayong magtanong?": "pt-p-262-ex2",
    "Puwede po ba tayong sumagot?": "pt-p-263-ex1",
    "Pasensya na, puwede po ba tayong sumagot?": "pt-p-263-ex2",
    "Puwede po ba silang kumain?": "pt-p-264-ex1",
    "Pasensya na, puwede po ba silang kumain?": "pt-p-264-ex2",
    "Puwede po ba silang uminom?": "pt-p-265-ex1",
    "Pasensya na, puwede po ba silang uminom?": "pt-p-265-ex2",
    "Puwede po ba silang matulog?": "pt-p-266-ex1",
    "Pasensya na, puwede po ba silang matulog?": "pt-p-266-ex2",
    "Puwede po ba silang bumangon?": "pt-p-267-ex1",
    "Pasensya na, puwede po ba silang bumangon?": "pt-p-267-ex2",
    "Puwede po ba silang tumakbo?": "pt-p-268-ex1",
    "Pasensya na, puwede po ba silang tumakbo?": "pt-p-268-ex2",
    "Puwede po ba silang maglakad?": "pt-p-269-ex1",
    "Pasensya na, puwede po ba silang maglakad?": "pt-p-269-ex2",
    "Puwede po ba silang sumakay?": "pt-p-270-ex1",
    "Pasensya na, puwede po ba silang sumakay?": "pt-p-270-ex2",
    "Puwede po ba silang umuwi?": "pt-p-271-ex1",
    "Pasensya na, puwede po ba silang umuwi?": "pt-p-271-ex2",
    "Puwede po ba silang pumasok?": "pt-p-272-ex1",
    "Pasensya na, puwede po ba silang pumasok?": "pt-p-272-ex2",
    "Puwede po ba silang lumabas?": "pt-p-273-ex1",
    "Pasensya na, puwede po ba silang lumabas?": "pt-p-273-ex2",
    "Puwede po ba silang tumawag?": "pt-p-274-ex1",
    "Pasensya na, puwede po ba silang tumawag?": "pt-p-274-ex2",
    "Puwede po ba silang magbasa?": "pt-p-275-ex1",
    "Pasensya na, puwede po ba silang magbasa?": "pt-p-275-ex2",
    "Puwede po ba silang magsulat?": "pt-p-276-ex1",
    "Pasensya na, puwede po ba silang magsulat?": "pt-p-276-ex2",
    "Puwede po ba silang mag-aral?": "pt-p-277-ex1",
    "Pasensya na, puwede po ba silang mag-aral?": "pt-p-277-ex2",
    "Puwede po ba silang magtrabaho?": "pt-p-278-ex1",
    "Pasensya na, puwede po ba silang magtrabaho?": "pt-p-278-ex2",
    "Puwede po ba silang maglaro?": "pt-p-279-ex1",
    "Pasensya na, puwede po ba silang maglaro?": "pt-p-279-ex2",
    "Puwede po ba silang kumanta?": "pt-p-280-ex1",
    "Pasensya na, puwede po ba silang kumanta?": "pt-p-280-ex2",
    "Puwede po ba silang sumayaw?": "pt-p-281-ex1",
    "Pasensya na, puwede po ba silang sumayaw?": "pt-p-281-ex2",
    "Puwede po ba silang magluto?": "pt-p-282-ex1",
    "Pasensya na, puwede po ba silang magluto?": "pt-p-282-ex2",
    "Puwede po ba silang maglinis?": "pt-p-283-ex1",
    "Pasensya na, puwede po ba silang maglinis?": "pt-p-283-ex2",
    "Puwede po ba silang maglaba?": "pt-p-284-ex1",
    "Pasensya na, puwede po ba silang maglaba?": "pt-p-284-ex2",
    "Puwede po ba silang bumili?": "pt-p-285-ex1",
    "Pasensya na, puwede po ba silang bumili?": "pt-p-285-ex2",
    "Puwede po ba silang magbayad?": "pt-p-286-ex1",
    "Pasensya na, puwede po ba silang magbayad?": "pt-p-286-ex2",
    "Puwede po ba silang maghintay?": "pt-p-287-ex1",
    "Pasensya na, puwede po ba silang maghintay?": "pt-p-287-ex2",
    "Puwede po ba silang magpahinga?": "pt-p-288-ex1",
    "Pasensya na, puwede po ba silang magpahinga?": "pt-p-288-ex2",
    "Puwede po ba silang tumulong?": "pt-p-289-ex1",
    "Pasensya na, puwede po ba silang tumulong?": "pt-p-289-ex2",
    "Puwede po ba silang magtanong?": "pt-p-290-ex1",
    "Pasensya na, puwede po ba silang magtanong?": "pt-p-290-ex2",
    "Puwede po ba silang sumagot?": "pt-p-291-ex1",
    "Pasensya na, puwede po ba silang sumagot?": "pt-p-291-ex2",
    "Kailangan po ba akong kumain?": "pt-p-292-ex1",
    "Pasensya na, kailangan po ba akong kumain?": "pt-p-292-ex2",
    "Kailangan po ba akong uminom?": "pt-p-293-ex1",
    "Pasensya na, kailangan po ba akong uminom?": "pt-p-293-ex2",
    "Kailangan po ba akong matulog?": "pt-p-294-ex1",
    "Pasensya na, kailangan po ba akong matulog?": "pt-p-294-ex2",
    "Kailangan po ba akong bumangon?": "pt-p-295-ex1",
    "Pasensya na, kailangan po ba akong bumangon?": "pt-p-295-ex2",
    "Kailangan po ba akong tumakbo?": "pt-p-296-ex1",
    "Pasensya na, kailangan po ba akong tumakbo?": "pt-p-296-ex2",
    "Kailangan po ba akong maglakad?": "pt-p-297-ex1",
    "Pasensya na, kailangan po ba akong maglakad?": "pt-p-297-ex2",
    "Kailangan po ba akong sumakay?": "pt-p-298-ex1",
    "Pasensya na, kailangan po ba akong sumakay?": "pt-p-298-ex2",
    "Kailangan po ba akong umuwi?": "pt-p-299-ex1",
    "Pasensya na, kailangan po ba akong umuwi?": "pt-p-299-ex2",
    "Kailangan po ba akong pumasok?": "pt-p-300-ex1",
    "Pasensya na, kailangan po ba akong pumasok?": "pt-p-300-ex2",
    "Kailangan po ba akong lumabas?": "pt-p-301-ex1",
    "Pasensya na, kailangan po ba akong lumabas?": "pt-p-301-ex2",
    "Kailangan po ba akong tumawag?": "pt-p-302-ex1",
    "Pasensya na, kailangan po ba akong tumawag?": "pt-p-302-ex2",
    "Kailangan po ba akong magbasa?": "pt-p-303-ex1",
    "Pasensya na, kailangan po ba akong magbasa?": "pt-p-303-ex2",
    "Kailangan po ba akong magsulat?": "pt-p-304-ex1",
    "Pasensya na, kailangan po ba akong magsulat?": "pt-p-304-ex2",
    "Kailangan po ba akong mag-aral?": "pt-p-305-ex1",
    "Pasensya na, kailangan po ba akong mag-aral?": "pt-p-305-ex2",
    "Kailangan po ba akong magtrabaho?": "pt-p-306-ex1",
    "Pasensya na, kailangan po ba akong magtrabaho?": "pt-p-306-ex2",
    "Kailangan po ba akong maglaro?": "pt-p-307-ex1",
    "Pasensya na, kailangan po ba akong maglaro?": "pt-p-307-ex2",
    "Kailangan po ba akong kumanta?": "pt-p-308-ex1",
    "Pasensya na, kailangan po ba akong kumanta?": "pt-p-308-ex2",
    "Kailangan po ba akong sumayaw?": "pt-p-309-ex1",
    "Pasensya na, kailangan po ba akong sumayaw?": "pt-p-309-ex2",
    "Kailangan po ba akong magluto?": "pt-p-310-ex1",
    "Pasensya na, kailangan po ba akong magluto?": "pt-p-310-ex2",
    "Kailangan po ba akong maglinis?": "pt-p-311-ex1",
    "Pasensya na, kailangan po ba akong maglinis?": "pt-p-311-ex2",
    "Kailangan po ba akong maglaba?": "pt-p-312-ex1",
    "Pasensya na, kailangan po ba akong maglaba?": "pt-p-312-ex2",
    "Kailangan po ba akong bumili?": "pt-p-313-ex1",
    "Pasensya na, kailangan po ba akong bumili?": "pt-p-313-ex2",
    "Kailangan po ba akong magbayad?": "pt-p-314-ex1",
    "Pasensya na, kailangan po ba akong magbayad?": "pt-p-314-ex2",
    "Kailangan po ba akong maghintay?": "pt-p-315-ex1",
    "Pasensya na, kailangan po ba akong maghintay?": "pt-p-315-ex2",
    "Kailangan po ba akong magpahinga?": "pt-p-316-ex1",
    "Pasensya na, kailangan po ba akong magpahinga?": "pt-p-316-ex2",
    "Kailangan po ba akong tumulong?": "pt-p-317-ex1",
    "Pasensya na, kailangan po ba akong tumulong?": "pt-p-317-ex2",
    "Kailangan po ba akong magtanong?": "pt-p-318-ex1",
    "Pasensya na, kailangan po ba akong magtanong?": "pt-p-318-ex2",
    "Kailangan po ba akong sumagot?": "pt-p-319-ex1",
    "Pasensya na, kailangan po ba akong sumagot?": "pt-p-319-ex2",
    "Kailangan po ba kang kumain?": "pt-p-320-ex1",
    "Pasensya na, kailangan po ba kang kumain?": "pt-p-320-ex2",
    "Kailangan po ba kang uminom?": "pt-p-321-ex1",
    "Pasensya na, kailangan po ba kang uminom?": "pt-p-321-ex2",
    "Kailangan po ba kang matulog?": "pt-p-322-ex1",
    "Pasensya na, kailangan po ba kang matulog?": "pt-p-322-ex2",
    "Kailangan po ba kang bumangon?": "pt-p-323-ex1",
    "Pasensya na, kailangan po ba kang bumangon?": "pt-p-323-ex2",
    "Kailangan po ba kang tumakbo?": "pt-p-324-ex1",
    "Pasensya na, kailangan po ba kang tumakbo?": "pt-p-324-ex2",
    "Kailangan po ba kang maglakad?": "pt-p-325-ex1",
    "Pasensya na, kailangan po ba kang maglakad?": "pt-p-325-ex2",
    "Kailangan po ba kang sumakay?": "pt-p-326-ex1",
    "Pasensya na, kailangan po ba kang sumakay?": "pt-p-326-ex2",
    "Kailangan po ba kang umuwi?": "pt-p-327-ex1",
    "Pasensya na, kailangan po ba kang umuwi?": "pt-p-327-ex2",
    "Kailangan po ba kang pumasok?": "pt-p-328-ex1",
    "Pasensya na, kailangan po ba kang pumasok?": "pt-p-328-ex2",
    "Kailangan po ba kang lumabas?": "pt-p-329-ex1",
    "Pasensya na, kailangan po ba kang lumabas?": "pt-p-329-ex2",
    "Kailangan po ba kang tumawag?": "pt-p-330-ex1",
    "Pasensya na, kailangan po ba kang tumawag?": "pt-p-330-ex2",
    "Kailangan po ba kang magbasa?": "pt-p-331-ex1",
    "Pasensya na, kailangan po ba kang magbasa?": "pt-p-331-ex2",
    "Kailangan po ba kang magsulat?": "pt-p-332-ex1",
    "Pasensya na, kailangan po ba kang magsulat?": "pt-p-332-ex2",
    "Kailangan po ba kang mag-aral?": "pt-p-333-ex1",
    "Pasensya na, kailangan po ba kang mag-aral?": "pt-p-333-ex2",
    "Kailangan po ba kang magtrabaho?": "pt-p-334-ex1",
    "Pasensya na, kailangan po ba kang magtrabaho?": "pt-p-334-ex2",
    "Kailangan po ba kang maglaro?": "pt-p-335-ex1",
    "Pasensya na, kailangan po ba kang maglaro?": "pt-p-335-ex2",
    "Kailangan po ba kang kumanta?": "pt-p-336-ex1",
    "Pasensya na, kailangan po ba kang kumanta?": "pt-p-336-ex2",
    "Kailangan po ba kang sumayaw?": "pt-p-337-ex1",
    "Pasensya na, kailangan po ba kang sumayaw?": "pt-p-337-ex2",
    "Kailangan po ba kang magluto?": "pt-p-338-ex1",
    "Pasensya na, kailangan po ba kang magluto?": "pt-p-338-ex2",
    "Kailangan po ba kang maglinis?": "pt-p-339-ex1",
    "Pasensya na, kailangan po ba kang maglinis?": "pt-p-339-ex2",
    "Kailangan po ba kang maglaba?": "pt-p-340-ex1",
    "Pasensya na, kailangan po ba kang maglaba?": "pt-p-340-ex2",
    "Kailangan po ba kang bumili?": "pt-p-341-ex1",
    "Pasensya na, kailangan po ba kang bumili?": "pt-p-341-ex2",
    "Kailangan po ba kang magbayad?": "pt-p-342-ex1",
    "Pasensya na, kailangan po ba kang magbayad?": "pt-p-342-ex2",
    "Kailangan po ba kang maghintay?": "pt-p-343-ex1",
    "Pasensya na, kailangan po ba kang maghintay?": "pt-p-343-ex2",
    "Kailangan po ba kang magpahinga?": "pt-p-344-ex1",
    "Pasensya na, kailangan po ba kang magpahinga?": "pt-p-344-ex2",
    "Kailangan po ba kang tumulong?": "pt-p-345-ex1",
    "Pasensya na, kailangan po ba kang tumulong?": "pt-p-345-ex2",
    "Kailangan po ba kang magtanong?": "pt-p-346-ex1",
    "Pasensya na, kailangan po ba kang magtanong?": "pt-p-346-ex2",
    "Kailangan po ba kang sumagot?": "pt-p-347-ex1",
    "Pasensya na, kailangan po ba kang sumagot?": "pt-p-347-ex2",
    "Kailangan po ba siyang kumain?": "pt-p-348-ex1",
    "Pasensya na, kailangan po ba siyang kumain?": "pt-p-348-ex2",
    "Kailangan po ba siyang uminom?": "pt-p-349-ex1",
    "Pasensya na, kailangan po ba siyang uminom?": "pt-p-349-ex2",
    "Kailangan po ba siyang matulog?": "pt-p-350-ex1",
    "Pasensya na, kailangan po ba siyang matulog?": "pt-p-350-ex2",
    "Kailangan po ba siyang bumangon?": "pt-p-351-ex1",
    "Pasensya na, kailangan po ba siyang bumangon?": "pt-p-351-ex2",
    "Kailangan po ba siyang tumakbo?": "pt-p-352-ex1",
    "Pasensya na, kailangan po ba siyang tumakbo?": "pt-p-352-ex2",
    "Kailangan po ba siyang maglakad?": "pt-p-353-ex1",
    "Pasensya na, kailangan po ba siyang maglakad?": "pt-p-353-ex2",
    "Kailangan po ba siyang sumakay?": "pt-p-354-ex1",
    "Pasensya na, kailangan po ba siyang sumakay?": "pt-p-354-ex2",
    "Kailangan po ba siyang umuwi?": "pt-p-355-ex1",
    "Pasensya na, kailangan po ba siyang umuwi?": "pt-p-355-ex2",
    "Kailangan po ba siyang pumasok?": "pt-p-356-ex1",
    "Pasensya na, kailangan po ba siyang pumasok?": "pt-p-356-ex2",
    "Kailangan po ba siyang lumabas?": "pt-p-357-ex1",
    "Pasensya na, kailangan po ba siyang lumabas?": "pt-p-357-ex2",
    "Kailangan po ba siyang tumawag?": "pt-p-358-ex1",
    "Pasensya na, kailangan po ba siyang tumawag?": "pt-p-358-ex2",
    "Kailangan po ba siyang magbasa?": "pt-p-359-ex1",
    "Pasensya na, kailangan po ba siyang magbasa?": "pt-p-359-ex2",
    "Kailangan po ba siyang magsulat?": "pt-p-360-ex1",
    "Pasensya na, kailangan po ba siyang magsulat?": "pt-p-360-ex2",
    "Kailangan po ba siyang mag-aral?": "pt-p-361-ex1",
    "Pasensya na, kailangan po ba siyang mag-aral?": "pt-p-361-ex2",
    "Kailangan po ba siyang magtrabaho?": "pt-p-362-ex1",
    "Pasensya na, kailangan po ba siyang magtrabaho?": "pt-p-362-ex2",
    "Kailangan po ba siyang maglaro?": "pt-p-363-ex1",
    "Pasensya na, kailangan po ba siyang maglaro?": "pt-p-363-ex2",
    "Kailangan po ba siyang kumanta?": "pt-p-364-ex1",
    "Pasensya na, kailangan po ba siyang kumanta?": "pt-p-364-ex2",
    "Kailangan po ba siyang sumayaw?": "pt-p-365-ex1",
    "Pasensya na, kailangan po ba siyang sumayaw?": "pt-p-365-ex2",
    "Kailangan po ba siyang magluto?": "pt-p-366-ex1",
    "Pasensya na, kailangan po ba siyang magluto?": "pt-p-366-ex2",
    "Kailangan po ba siyang maglinis?": "pt-p-367-ex1",
    "Pasensya na, kailangan po ba siyang maglinis?": "pt-p-367-ex2",
    "Kailangan po ba siyang maglaba?": "pt-p-368-ex1",
    "Pasensya na, kailangan po ba siyang maglaba?": "pt-p-368-ex2",
    "Kailangan po ba siyang bumili?": "pt-p-369-ex1",
    "Pasensya na, kailangan po ba siyang bumili?": "pt-p-369-ex2",
    "Kailangan po ba siyang magbayad?": "pt-p-370-ex1",
    "Pasensya na, kailangan po ba siyang magbayad?": "pt-p-370-ex2",
    "Kailangan po ba siyang maghintay?": "pt-p-371-ex1",
    "Pasensya na, kailangan po ba siyang maghintay?": "pt-p-371-ex2",
    "Kailangan po ba siyang magpahinga?": "pt-p-372-ex1",
    "Pasensya na, kailangan po ba siyang magpahinga?": "pt-p-372-ex2",
    "Kailangan po ba siyang tumulong?": "pt-p-373-ex1",
    "Pasensya na, kailangan po ba siyang tumulong?": "pt-p-373-ex2",
    "Kailangan po ba siyang magtanong?": "pt-p-374-ex1",
    "Pasensya na, kailangan po ba siyang magtanong?": "pt-p-374-ex2",
    "Kailangan po ba siyang sumagot?": "pt-p-375-ex1",
    "Pasensya na, kailangan po ba siyang sumagot?": "pt-p-375-ex2",
    "Kailangan po ba kaming kumain?": "pt-p-376-ex1",
    "Pasensya na, kailangan po ba kaming kumain?": "pt-p-376-ex2",
    "Kailangan po ba kaming uminom?": "pt-p-377-ex1",
    "Pasensya na, kailangan po ba kaming uminom?": "pt-p-377-ex2",
    "Kailangan po ba kaming matulog?": "pt-p-378-ex1",
    "Pasensya na, kailangan po ba kaming matulog?": "pt-p-378-ex2",
    "Kailangan po ba kaming bumangon?": "pt-p-379-ex1",
    "Pasensya na, kailangan po ba kaming bumangon?": "pt-p-379-ex2",
    "Kailangan po ba kaming tumakbo?": "pt-p-380-ex1",
    "Pasensya na, kailangan po ba kaming tumakbo?": "pt-p-380-ex2",
    "Kailangan po ba kaming maglakad?": "pt-p-381-ex1",
    "Pasensya na, kailangan po ba kaming maglakad?": "pt-p-381-ex2",
    "Kailangan po ba kaming sumakay?": "pt-p-382-ex1",
    "Pasensya na, kailangan po ba kaming sumakay?": "pt-p-382-ex2",
    "Kailangan po ba kaming umuwi?": "pt-p-383-ex1",
    "Pasensya na, kailangan po ba kaming umuwi?": "pt-p-383-ex2",
    "Kailangan po ba kaming pumasok?": "pt-p-384-ex1",
    "Pasensya na, kailangan po ba kaming pumasok?": "pt-p-384-ex2",
    "Kailangan po ba kaming lumabas?": "pt-p-385-ex1",
    "Pasensya na, kailangan po ba kaming lumabas?": "pt-p-385-ex2",
    "Kailangan po ba kaming tumawag?": "pt-p-386-ex1",
    "Pasensya na, kailangan po ba kaming tumawag?": "pt-p-386-ex2",
    "Kailangan po ba kaming magbasa?": "pt-p-387-ex1",
    "Pasensya na, kailangan po ba kaming magbasa?": "pt-p-387-ex2",
    "Kailangan po ba kaming magsulat?": "pt-p-388-ex1",
    "Pasensya na, kailangan po ba kaming magsulat?": "pt-p-388-ex2",
    "Kailangan po ba kaming mag-aral?": "pt-p-389-ex1",
    "Pasensya na, kailangan po ba kaming mag-aral?": "pt-p-389-ex2",
    "Kailangan po ba kaming magtrabaho?": "pt-p-390-ex1",
    "Pasensya na, kailangan po ba kaming magtrabaho?": "pt-p-390-ex2",
    "Kailangan po ba kaming maglaro?": "pt-p-391-ex1",
    "Pasensya na, kailangan po ba kaming maglaro?": "pt-p-391-ex2",
    "Kailangan po ba kaming kumanta?": "pt-p-392-ex1",
    "Pasensya na, kailangan po ba kaming kumanta?": "pt-p-392-ex2",
    "Kailangan po ba kaming sumayaw?": "pt-p-393-ex1",
    "Pasensya na, kailangan po ba kaming sumayaw?": "pt-p-393-ex2",
    "Kailangan po ba kaming magluto?": "pt-p-394-ex1",
    "Pasensya na, kailangan po ba kaming magluto?": "pt-p-394-ex2",
    "Kailangan po ba kaming maglinis?": "pt-p-395-ex1",
    "Pasensya na, kailangan po ba kaming maglinis?": "pt-p-395-ex2",
    "Kailangan po ba kaming maglaba?": "pt-p-396-ex1",
    "Pasensya na, kailangan po ba kaming maglaba?": "pt-p-396-ex2",
    "Kailangan po ba kaming bumili?": "pt-p-397-ex1",
    "Pasensya na, kailangan po ba kaming bumili?": "pt-p-397-ex2",
    "Kailangan po ba kaming magbayad?": "pt-p-398-ex1",
    "Pasensya na, kailangan po ba kaming magbayad?": "pt-p-398-ex2",
    "Kailangan po ba kaming maghintay?": "pt-p-399-ex1",
    "Pasensya na, kailangan po ba kaming maghintay?": "pt-p-399-ex2",
    "Kailangan po ba kaming magpahinga?": "pt-p-400-ex1",
    "Pasensya na, kailangan po ba kaming magpahinga?": "pt-p-400-ex2",
    "Kailangan po ba kaming tumulong?": "pt-p-401-ex1",
    "Pasensya na, kailangan po ba kaming tumulong?": "pt-p-401-ex2",
    "Kailangan po ba kaming magtanong?": "pt-p-402-ex1",
    "Pasensya na, kailangan po ba kaming magtanong?": "pt-p-402-ex2",
    "Kailangan po ba kaming sumagot?": "pt-p-403-ex1",
    "Pasensya na, kailangan po ba kaming sumagot?": "pt-p-403-ex2",
    "Kailangan po ba tayong kumain?": "pt-p-404-ex1",
    "Pasensya na, kailangan po ba tayong kumain?": "pt-p-404-ex2",
    "Kailangan po ba tayong uminom?": "pt-p-405-ex1",
    "Pasensya na, kailangan po ba tayong uminom?": "pt-p-405-ex2",
    "Kailangan po ba tayong matulog?": "pt-p-406-ex1",
    "Pasensya na, kailangan po ba tayong matulog?": "pt-p-406-ex2",
    "Kailangan po ba tayong bumangon?": "pt-p-407-ex1",
    "Pasensya na, kailangan po ba tayong bumangon?": "pt-p-407-ex2",
    "Kailangan po ba tayong tumakbo?": "pt-p-408-ex1",
    "Pasensya na, kailangan po ba tayong tumakbo?": "pt-p-408-ex2",
    "Kailangan po ba tayong maglakad?": "pt-p-409-ex1",
    "Pasensya na, kailangan po ba tayong maglakad?": "pt-p-409-ex2",
    "Kailangan po ba tayong sumakay?": "pt-p-410-ex1",
    "Pasensya na, kailangan po ba tayong sumakay?": "pt-p-410-ex2",
    "Kailangan po ba tayong umuwi?": "pt-p-411-ex1",
    "Pasensya na, kailangan po ba tayong umuwi?": "pt-p-411-ex2",
    "Kailangan po ba tayong pumasok?": "pt-p-412-ex1",
    "Pasensya na, kailangan po ba tayong pumasok?": "pt-p-412-ex2",
    "Kailangan po ba tayong lumabas?": "pt-p-413-ex1",
    "Pasensya na, kailangan po ba tayong lumabas?": "pt-p-413-ex2",
    "Kailangan po ba tayong tumawag?": "pt-p-414-ex1",
    "Pasensya na, kailangan po ba tayong tumawag?": "pt-p-414-ex2",
    "Kailangan po ba tayong magbasa?": "pt-p-415-ex1",
    "Pasensya na, kailangan po ba tayong magbasa?": "pt-p-415-ex2",
    "Kailangan po ba tayong magsulat?": "pt-p-416-ex1",
    "Pasensya na, kailangan po ba tayong magsulat?": "pt-p-416-ex2",
    "Kailangan po ba tayong mag-aral?": "pt-p-417-ex1",
    "Pasensya na, kailangan po ba tayong mag-aral?": "pt-p-417-ex2",
    "Kailangan po ba tayong magtrabaho?": "pt-p-418-ex1",
    "Pasensya na, kailangan po ba tayong magtrabaho?": "pt-p-418-ex2",
    "Kailangan po ba tayong maglaro?": "pt-p-419-ex1",
    "Pasensya na, kailangan po ba tayong maglaro?": "pt-p-419-ex2",
    "Kailangan po ba tayong kumanta?": "pt-p-420-ex1",
    "Pasensya na, kailangan po ba tayong kumanta?": "pt-p-420-ex2",
    "Kailangan po ba tayong sumayaw?": "pt-p-421-ex1",
    "Pasensya na, kailangan po ba tayong sumayaw?": "pt-p-421-ex2",
    "Kailangan po ba tayong magluto?": "pt-p-422-ex1",
    "Pasensya na, kailangan po ba tayong magluto?": "pt-p-422-ex2",
    "Kailangan po ba tayong maglinis?": "pt-p-423-ex1",
    "Pasensya na, kailangan po ba tayong maglinis?": "pt-p-423-ex2",
    "Kailangan po ba tayong maglaba?": "pt-p-424-ex1",
    "Pasensya na, kailangan po ba tayong maglaba?": "pt-p-424-ex2",
    "Kailangan po ba tayong bumili?": "pt-p-425-ex1",
    "Pasensya na, kailangan po ba tayong bumili?": "pt-p-425-ex2",
    "Kailangan po ba tayong magbayad?": "pt-p-426-ex1",
    "Pasensya na, kailangan po ba tayong magbayad?": "pt-p-426-ex2",
    "Kailangan po ba tayong maghintay?": "pt-p-427-ex1",
    "Pasensya na, kailangan po ba tayong maghintay?": "pt-p-427-ex2",
    "Kailangan po ba tayong magpahinga?": "pt-p-428-ex1",
    "Pasensya na, kailangan po ba tayong magpahinga?": "pt-p-428-ex2",
    "Kailangan po ba tayong tumulong?": "pt-p-429-ex1",
    "Pasensya na, kailangan po ba tayong tumulong?": "pt-p-429-ex2",
    "Kailangan po ba tayong magtanong?": "pt-p-430-ex1",
    "Pasensya na, kailangan po ba tayong magtanong?": "pt-p-430-ex2",
    "Kailangan po ba tayong sumagot?": "pt-p-431-ex1",
    "Pasensya na, kailangan po ba tayong sumagot?": "pt-p-431-ex2",
    "Kailangan po ba silang kumain?": "pt-p-432-ex1",
    "Pasensya na, kailangan po ba silang kumain?": "pt-p-432-ex2",
    "Kailangan po ba silang uminom?": "pt-p-433-ex1",
    "Pasensya na, kailangan po ba silang uminom?": "pt-p-433-ex2",
    "Kailangan po ba silang matulog?": "pt-p-434-ex1",
    "Pasensya na, kailangan po ba silang matulog?": "pt-p-434-ex2",
    "Kailangan po ba silang bumangon?": "pt-p-435-ex1",
    "Pasensya na, kailangan po ba silang bumangon?": "pt-p-435-ex2",
    "Kailangan po ba silang tumakbo?": "pt-p-436-ex1",
    "Pasensya na, kailangan po ba silang tumakbo?": "pt-p-436-ex2",
    "Kailangan po ba silang maglakad?": "pt-p-437-ex1",
    "Pasensya na, kailangan po ba silang maglakad?": "pt-p-437-ex2",
    "Kailangan po ba silang sumakay?": "pt-p-438-ex1",
    "Pasensya na, kailangan po ba silang sumakay?": "pt-p-438-ex2",
    "Kailangan po ba silang umuwi?": "pt-p-439-ex1",
    "Pasensya na, kailangan po ba silang umuwi?": "pt-p-439-ex2",
    "Kailangan po ba silang pumasok?": "pt-p-440-ex1",
    "Pasensya na, kailangan po ba silang pumasok?": "pt-p-440-ex2",
    "Kailangan po ba silang lumabas?": "pt-p-441-ex1",
    "Pasensya na, kailangan po ba silang lumabas?": "pt-p-441-ex2",
    "Kailangan po ba silang tumawag?": "pt-p-442-ex1",
    "Pasensya na, kailangan po ba silang tumawag?": "pt-p-442-ex2",
    "Kailangan po ba silang magbasa?": "pt-p-443-ex1",
    "Pasensya na, kailangan po ba silang magbasa?": "pt-p-443-ex2",
    "Kailangan po ba silang magsulat?": "pt-p-444-ex1",
    "Pasensya na, kailangan po ba silang magsulat?": "pt-p-444-ex2",
    "Kailangan po ba silang mag-aral?": "pt-p-445-ex1",
    "Pasensya na, kailangan po ba silang mag-aral?": "pt-p-445-ex2",
    "Kailangan po ba silang magtrabaho?": "pt-p-446-ex1",
    "Pasensya na, kailangan po ba silang magtrabaho?": "pt-p-446-ex2",
    "Kailangan po ba silang maglaro?": "pt-p-447-ex1",
    "Pasensya na, kailangan po ba silang maglaro?": "pt-p-447-ex2",
    "Kailangan po ba silang kumanta?": "pt-p-448-ex1",
    "Pasensya na, kailangan po ba silang kumanta?": "pt-p-448-ex2",
    "Kailangan po ba silang sumayaw?": "pt-p-449-ex1",
    "Pasensya na, kailangan po ba silang sumayaw?": "pt-p-449-ex2",
    "Kailangan po ba silang magluto?": "pt-p-450-ex1",
    "Pasensya na, kailangan po ba silang magluto?": "pt-p-450-ex2",
    "Kailangan po ba silang maglinis?": "pt-p-451-ex1",
    "Pasensya na, kailangan po ba silang maglinis?": "pt-p-451-ex2",
    "Kailangan po ba silang maglaba?": "pt-p-452-ex1",
    "Pasensya na, kailangan po ba silang maglaba?": "pt-p-452-ex2",
    "Kailangan po ba silang bumili?": "pt-p-453-ex1",
    "Pasensya na, kailangan po ba silang bumili?": "pt-p-453-ex2",
    "Kailangan po ba silang magbayad?": "pt-p-454-ex1",
    "Pasensya na, kailangan po ba silang magbayad?": "pt-p-454-ex2",
    "Kailangan po ba silang maghintay?": "pt-p-455-ex1",
    "Pasensya na, kailangan po ba silang maghintay?": "pt-p-455-ex2",
    "Kailangan po ba silang magpahinga?": "pt-p-456-ex1",
    "Pasensya na, kailangan po ba silang magpahinga?": "pt-p-456-ex2",
    "Kailangan po ba silang tumulong?": "pt-p-457-ex1",
    "Pasensya na, kailangan po ba silang tumulong?": "pt-p-457-ex2",
    "Kailangan po ba silang magtanong?": "pt-p-458-ex1",
    "Pasensya na, kailangan po ba silang magtanong?": "pt-p-458-ex2",
    "Kailangan po ba silang sumagot?": "pt-p-459-ex1",
    "Pasensya na, kailangan po ba silang sumagot?": "pt-p-459-ex2",
    "Dapat po ba akong kumain?": "pt-p-460-ex1",
    "Pasensya na, dapat po ba akong kumain?": "pt-p-460-ex2",
    "Dapat po ba akong uminom?": "pt-p-461-ex1",
    "Pasensya na, dapat po ba akong uminom?": "pt-p-461-ex2",
    "Dapat po ba akong matulog?": "pt-p-462-ex1",
    "Pasensya na, dapat po ba akong matulog?": "pt-p-462-ex2",
    "Dapat po ba akong bumangon?": "pt-p-463-ex1",
    "Pasensya na, dapat po ba akong bumangon?": "pt-p-463-ex2",
    "Dapat po ba akong tumakbo?": "pt-p-464-ex1",
    "Pasensya na, dapat po ba akong tumakbo?": "pt-p-464-ex2",
    "Dapat po ba akong maglakad?": "pt-p-465-ex1",
    "Pasensya na, dapat po ba akong maglakad?": "pt-p-465-ex2",
    "Dapat po ba akong sumakay?": "pt-p-466-ex1",
    "Pasensya na, dapat po ba akong sumakay?": "pt-p-466-ex2",
    "Dapat po ba akong umuwi?": "pt-p-467-ex1",
    "Pasensya na, dapat po ba akong umuwi?": "pt-p-467-ex2",
    "Dapat po ba akong pumasok?": "pt-p-468-ex1",
    "Pasensya na, dapat po ba akong pumasok?": "pt-p-468-ex2",
    "Dapat po ba akong lumabas?": "pt-p-469-ex1",
    "Pasensya na, dapat po ba akong lumabas?": "pt-p-469-ex2",
    "Dapat po ba akong tumawag?": "pt-p-470-ex1",
    "Pasensya na, dapat po ba akong tumawag?": "pt-p-470-ex2",
    "Dapat po ba akong magbasa?": "pt-p-471-ex1",
    "Pasensya na, dapat po ba akong magbasa?": "pt-p-471-ex2",
    "Dapat po ba akong magsulat?": "pt-p-472-ex1",
    "Pasensya na, dapat po ba akong magsulat?": "pt-p-472-ex2",
    "Dapat po ba akong mag-aral?": "pt-p-473-ex1",
    "Pasensya na, dapat po ba akong mag-aral?": "pt-p-473-ex2",
    "Dapat po ba akong magtrabaho?": "pt-p-474-ex1",
    "Pasensya na, dapat po ba akong magtrabaho?": "pt-p-474-ex2",
    "Dapat po ba akong maglaro?": "pt-p-475-ex1",
    "Pasensya na, dapat po ba akong maglaro?": "pt-p-475-ex2",
    "Dapat po ba akong kumanta?": "pt-p-476-ex1",
    "Pasensya na, dapat po ba akong kumanta?": "pt-p-476-ex2",
    "Dapat po ba akong sumayaw?": "pt-p-477-ex1",
    "Pasensya na, dapat po ba akong sumayaw?": "pt-p-477-ex2",
    "Dapat po ba akong magluto?": "pt-p-478-ex1",
    "Pasensya na, dapat po ba akong magluto?": "pt-p-478-ex2",
    "Dapat po ba akong maglinis?": "pt-p-479-ex1",
    "Pasensya na, dapat po ba akong maglinis?": "pt-p-479-ex2",
    "Dapat po ba akong maglaba?": "pt-p-480-ex1",
    "Pasensya na, dapat po ba akong maglaba?": "pt-p-480-ex2",
    "Dapat po ba akong bumili?": "pt-p-481-ex1",
    "Pasensya na, dapat po ba akong bumili?": "pt-p-481-ex2",
    "Dapat po ba akong magbayad?": "pt-p-482-ex1",
    "Pasensya na, dapat po ba akong magbayad?": "pt-p-482-ex2",
    "Dapat po ba akong maghintay?": "pt-p-483-ex1",
    "Pasensya na, dapat po ba akong maghintay?": "pt-p-483-ex2",
    "Dapat po ba akong magpahinga?": "pt-p-484-ex1",
    "Pasensya na, dapat po ba akong magpahinga?": "pt-p-484-ex2",
    "Dapat po ba akong tumulong?": "pt-p-485-ex1",
    "Pasensya na, dapat po ba akong tumulong?": "pt-p-485-ex2",
    "Dapat po ba akong magtanong?": "pt-p-486-ex1",
    "Pasensya na, dapat po ba akong magtanong?": "pt-p-486-ex2",
    "Dapat po ba akong sumagot?": "pt-p-487-ex1",
    "Pasensya na, dapat po ba akong sumagot?": "pt-p-487-ex2",
    "Dapat po ba kang kumain?": "pt-p-488-ex1",
    "Pasensya na, dapat po ba kang kumain?": "pt-p-488-ex2",
    "Dapat po ba kang uminom?": "pt-p-489-ex1",
    "Pasensya na, dapat po ba kang uminom?": "pt-p-489-ex2",
    "Dapat po ba kang matulog?": "pt-p-490-ex1",
    "Pasensya na, dapat po ba kang matulog?": "pt-p-490-ex2",
    "Dapat po ba kang bumangon?": "pt-p-491-ex1",
    "Pasensya na, dapat po ba kang bumangon?": "pt-p-491-ex2",
    "Dapat po ba kang tumakbo?": "pt-p-492-ex1",
    "Pasensya na, dapat po ba kang tumakbo?": "pt-p-492-ex2",
    "Dapat po ba kang maglakad?": "pt-p-493-ex1",
    "Pasensya na, dapat po ba kang maglakad?": "pt-p-493-ex2",
    "Dapat po ba kang sumakay?": "pt-p-494-ex1",
    "Pasensya na, dapat po ba kang sumakay?": "pt-p-494-ex2",
    "Dapat po ba kang umuwi?": "pt-p-495-ex1",
    "Pasensya na, dapat po ba kang umuwi?": "pt-p-495-ex2",
    "Dapat po ba kang pumasok?": "pt-p-496-ex1",
    "Pasensya na, dapat po ba kang pumasok?": "pt-p-496-ex2",
    "Dapat po ba kang lumabas?": "pt-p-497-ex1",
    "Pasensya na, dapat po ba kang lumabas?": "pt-p-497-ex2",
    "Dapat po ba kang tumawag?": "pt-p-498-ex1",
    "Pasensya na, dapat po ba kang tumawag?": "pt-p-498-ex2",
    "Dapat po ba kang magbasa?": "pt-p-499-ex1",
    "Pasensya na, dapat po ba kang magbasa?": "pt-p-499-ex2",
    "Dapat po ba kang magsulat?": "pt-p-500-ex1",
    "Pasensya na, dapat po ba kang magsulat?": "pt-p-500-ex2",
    "Dapat po ba kang mag-aral?": "pt-p-501-ex1",
    "Pasensya na, dapat po ba kang mag-aral?": "pt-p-501-ex2",
    "Dapat po ba kang magtrabaho?": "pt-p-502-ex1",
    "Pasensya na, dapat po ba kang magtrabaho?": "pt-p-502-ex2",
    "Dapat po ba kang maglaro?": "pt-p-503-ex1",
    "Pasensya na, dapat po ba kang maglaro?": "pt-p-503-ex2",
    "Dapat po ba kang kumanta?": "pt-p-504-ex1",
    "Pasensya na, dapat po ba kang kumanta?": "pt-p-504-ex2",
    "Dapat po ba kang sumayaw?": "pt-p-505-ex1",
    "Pasensya na, dapat po ba kang sumayaw?": "pt-p-505-ex2",
    "Dapat po ba kang magluto?": "pt-p-506-ex1",
    "Pasensya na, dapat po ba kang magluto?": "pt-p-506-ex2",
    "Dapat po ba kang maglinis?": "pt-p-507-ex1",
    "Pasensya na, dapat po ba kang maglinis?": "pt-p-507-ex2",
    "Dapat po ba kang maglaba?": "pt-p-508-ex1",
    "Pasensya na, dapat po ba kang maglaba?": "pt-p-508-ex2",
    "Dapat po ba kang bumili?": "pt-p-509-ex1",
    "Pasensya na, dapat po ba kang bumili?": "pt-p-509-ex2",
    "Dapat po ba kang magbayad?": "pt-p-510-ex1",
    "Pasensya na, dapat po ba kang magbayad?": "pt-p-510-ex2",
    "Dapat po ba kang maghintay?": "pt-p-511-ex1",
    "Pasensya na, dapat po ba kang maghintay?": "pt-p-511-ex2",
    "Dapat po ba kang magpahinga?": "pt-p-512-ex1",
    "Pasensya na, dapat po ba kang magpahinga?": "pt-p-512-ex2",
    "Dapat po ba kang tumulong?": "pt-p-513-ex1",
    "Pasensya na, dapat po ba kang tumulong?": "pt-p-513-ex2",
    "Dapat po ba kang magtanong?": "pt-p-514-ex1",
    "Pasensya na, dapat po ba kang magtanong?": "pt-p-514-ex2",
    "Dapat po ba kang sumagot?": "pt-p-515-ex1",
    "Pasensya na, dapat po ba kang sumagot?": "pt-p-515-ex2",
    "Dapat po ba siyang kumain?": "pt-p-516-ex1",
    "Pasensya na, dapat po ba siyang kumain?": "pt-p-516-ex2",
    "Dapat po ba siyang uminom?": "pt-p-517-ex1",
    "Pasensya na, dapat po ba siyang uminom?": "pt-p-517-ex2",
    "Dapat po ba siyang matulog?": "pt-p-518-ex1",
    "Pasensya na, dapat po ba siyang matulog?": "pt-p-518-ex2",
    "Dapat po ba siyang bumangon?": "pt-p-519-ex1",
    "Pasensya na, dapat po ba siyang bumangon?": "pt-p-519-ex2",
    "Dapat po ba siyang tumakbo?": "pt-p-520-ex1",
    "Pasensya na, dapat po ba siyang tumakbo?": "pt-p-520-ex2",
    "Dapat po ba siyang maglakad?": "pt-p-521-ex1",
    "Pasensya na, dapat po ba siyang maglakad?": "pt-p-521-ex2",
    "Dapat po ba siyang sumakay?": "pt-p-522-ex1",
    "Pasensya na, dapat po ba siyang sumakay?": "pt-p-522-ex2",
    "Dapat po ba siyang umuwi?": "pt-p-523-ex1",
    "Pasensya na, dapat po ba siyang umuwi?": "pt-p-523-ex2",
    "Dapat po ba siyang pumasok?": "pt-p-524-ex1",
    "Pasensya na, dapat po ba siyang pumasok?": "pt-p-524-ex2",
    "Dapat po ba siyang lumabas?": "pt-p-525-ex1",
    "Pasensya na, dapat po ba siyang lumabas?": "pt-p-525-ex2",
    "Dapat po ba siyang tumawag?": "pt-p-526-ex1",
    "Pasensya na, dapat po ba siyang tumawag?": "pt-p-526-ex2",
    "Dapat po ba siyang magbasa?": "pt-p-527-ex1",
    "Pasensya na, dapat po ba siyang magbasa?": "pt-p-527-ex2",
    "Dapat po ba siyang magsulat?": "pt-p-528-ex1",
    "Pasensya na, dapat po ba siyang magsulat?": "pt-p-528-ex2",
    "Dapat po ba siyang mag-aral?": "pt-p-529-ex1",
    "Pasensya na, dapat po ba siyang mag-aral?": "pt-p-529-ex2",
    "Dapat po ba siyang magtrabaho?": "pt-p-530-ex1",
    "Pasensya na, dapat po ba siyang magtrabaho?": "pt-p-530-ex2",
    "Dapat po ba siyang maglaro?": "pt-p-531-ex1",
    "Pasensya na, dapat po ba siyang maglaro?": "pt-p-531-ex2",
    "Dapat po ba siyang kumanta?": "pt-p-532-ex1",
    "Pasensya na, dapat po ba siyang kumanta?": "pt-p-532-ex2",
    "Dapat po ba siyang sumayaw?": "pt-p-533-ex1",
    "Pasensya na, dapat po ba siyang sumayaw?": "pt-p-533-ex2",
    "Dapat po ba siyang magluto?": "pt-p-534-ex1",
    "Pasensya na, dapat po ba siyang magluto?": "pt-p-534-ex2",
    "Dapat po ba siyang maglinis?": "pt-p-535-ex1",
    "Pasensya na, dapat po ba siyang maglinis?": "pt-p-535-ex2",
    "Dapat po ba siyang maglaba?": "pt-p-536-ex1",
    "Pasensya na, dapat po ba siyang maglaba?": "pt-p-536-ex2",
    "Dapat po ba siyang bumili?": "pt-p-537-ex1",
    "Pasensya na, dapat po ba siyang bumili?": "pt-p-537-ex2",
    "Dapat po ba siyang magbayad?": "pt-p-538-ex1",
    "Pasensya na, dapat po ba siyang magbayad?": "pt-p-538-ex2",
    "Dapat po ba siyang maghintay?": "pt-p-539-ex1",
    "Pasensya na, dapat po ba siyang maghintay?": "pt-p-539-ex2",
    "Dapat po ba siyang magpahinga?": "pt-p-540-ex1",
    "Pasensya na, dapat po ba siyang magpahinga?": "pt-p-540-ex2",
    "Dapat po ba siyang tumulong?": "pt-p-541-ex1",
    "Pasensya na, dapat po ba siyang tumulong?": "pt-p-541-ex2",
    "Dapat po ba siyang magtanong?": "pt-p-542-ex1",
    "Pasensya na, dapat po ba siyang magtanong?": "pt-p-542-ex2",
    "Dapat po ba siyang sumagot?": "pt-p-543-ex1",
    "Pasensya na, dapat po ba siyang sumagot?": "pt-p-543-ex2",
    "Dapat po ba kaming kumain?": "pt-p-544-ex1",
    "Pasensya na, dapat po ba kaming kumain?": "pt-p-544-ex2",
    "Dapat po ba kaming uminom?": "pt-p-545-ex1",
    "Pasensya na, dapat po ba kaming uminom?": "pt-p-545-ex2",
    "Dapat po ba kaming matulog?": "pt-p-546-ex1",
    "Pasensya na, dapat po ba kaming matulog?": "pt-p-546-ex2",
    "Dapat po ba kaming bumangon?": "pt-p-547-ex1",
    "Pasensya na, dapat po ba kaming bumangon?": "pt-p-547-ex2",
    "Dapat po ba kaming tumakbo?": "pt-p-548-ex1",
    "Pasensya na, dapat po ba kaming tumakbo?": "pt-p-548-ex2",
    "Dapat po ba kaming maglakad?": "pt-p-549-ex1",
    "Pasensya na, dapat po ba kaming maglakad?": "pt-p-549-ex2",
    "Dapat po ba kaming sumakay?": "pt-p-550-ex1",
    "Pasensya na, dapat po ba kaming sumakay?": "pt-p-550-ex2",
    "Dapat po ba kaming umuwi?": "pt-p-551-ex1",
    "Pasensya na, dapat po ba kaming umuwi?": "pt-p-551-ex2",
    "Dapat po ba kaming pumasok?": "pt-p-552-ex1",
    "Pasensya na, dapat po ba kaming pumasok?": "pt-p-552-ex2",
    "Dapat po ba kaming lumabas?": "pt-p-553-ex1",
    "Pasensya na, dapat po ba kaming lumabas?": "pt-p-553-ex2",
    "Dapat po ba kaming tumawag?": "pt-p-554-ex1",
    "Pasensya na, dapat po ba kaming tumawag?": "pt-p-554-ex2",
    "Dapat po ba kaming magbasa?": "pt-p-555-ex1",
    "Pasensya na, dapat po ba kaming magbasa?": "pt-p-555-ex2",
    "Dapat po ba kaming magsulat?": "pt-p-556-ex1",
    "Pasensya na, dapat po ba kaming magsulat?": "pt-p-556-ex2",
    "Dapat po ba kaming mag-aral?": "pt-p-557-ex1",
    "Pasensya na, dapat po ba kaming mag-aral?": "pt-p-557-ex2",
    "Dapat po ba kaming magtrabaho?": "pt-p-558-ex1",
    "Pasensya na, dapat po ba kaming magtrabaho?": "pt-p-558-ex2",
    "Dapat po ba kaming maglaro?": "pt-p-559-ex1",
    "Pasensya na, dapat po ba kaming maglaro?": "pt-p-559-ex2",
    "Dapat po ba kaming kumanta?": "pt-p-560-ex1",
    "Pasensya na, dapat po ba kaming kumanta?": "pt-p-560-ex2",
    "Dapat po ba kaming sumayaw?": "pt-p-561-ex1",
    "Pasensya na, dapat po ba kaming sumayaw?": "pt-p-561-ex2",
    "Dapat po ba kaming magluto?": "pt-p-562-ex1",
    "Pasensya na, dapat po ba kaming magluto?": "pt-p-562-ex2",
    "Dapat po ba kaming maglinis?": "pt-p-563-ex1",
    "Pasensya na, dapat po ba kaming maglinis?": "pt-p-563-ex2",
    "Dapat po ba kaming maglaba?": "pt-p-564-ex1",
    "Pasensya na, dapat po ba kaming maglaba?": "pt-p-564-ex2",
    "Dapat po ba kaming bumili?": "pt-p-565-ex1",
    "Pasensya na, dapat po ba kaming bumili?": "pt-p-565-ex2",
    "Dapat po ba kaming magbayad?": "pt-p-566-ex1",
    "Pasensya na, dapat po ba kaming magbayad?": "pt-p-566-ex2",
    "Dapat po ba kaming maghintay?": "pt-p-567-ex1",
    "Pasensya na, dapat po ba kaming maghintay?": "pt-p-567-ex2",
    "Dapat po ba kaming magpahinga?": "pt-p-568-ex1",
    "Pasensya na, dapat po ba kaming magpahinga?": "pt-p-568-ex2",
    "Dapat po ba kaming tumulong?": "pt-p-569-ex1",
    "Pasensya na, dapat po ba kaming tumulong?": "pt-p-569-ex2",
    "Dapat po ba kaming magtanong?": "pt-p-570-ex1",
    "Pasensya na, dapat po ba kaming magtanong?": "pt-p-570-ex2",
    "Dapat po ba kaming sumagot?": "pt-p-571-ex1",
    "Pasensya na, dapat po ba kaming sumagot?": "pt-p-571-ex2",
    "Dapat po ba tayong kumain?": "pt-p-572-ex1",
    "Pasensya na, dapat po ba tayong kumain?": "pt-p-572-ex2",
    "Dapat po ba tayong uminom?": "pt-p-573-ex1",
    "Pasensya na, dapat po ba tayong uminom?": "pt-p-573-ex2",
    "Dapat po ba tayong matulog?": "pt-p-574-ex1",
    "Pasensya na, dapat po ba tayong matulog?": "pt-p-574-ex2",
    "Dapat po ba tayong bumangon?": "pt-p-575-ex1",
    "Pasensya na, dapat po ba tayong bumangon?": "pt-p-575-ex2",
    "Dapat po ba tayong tumakbo?": "pt-p-576-ex1",
    "Pasensya na, dapat po ba tayong tumakbo?": "pt-p-576-ex2",
    "Dapat po ba tayong maglakad?": "pt-p-577-ex1",
    "Pasensya na, dapat po ba tayong maglakad?": "pt-p-577-ex2",
    "Dapat po ba tayong sumakay?": "pt-p-578-ex1",
    "Pasensya na, dapat po ba tayong sumakay?": "pt-p-578-ex2",
    "Dapat po ba tayong umuwi?": "pt-p-579-ex1",
    "Pasensya na, dapat po ba tayong umuwi?": "pt-p-579-ex2",
    "Dapat po ba tayong pumasok?": "pt-p-580-ex1",
    "Pasensya na, dapat po ba tayong pumasok?": "pt-p-580-ex2",
    "Dapat po ba tayong lumabas?": "pt-p-581-ex1",
    "Pasensya na, dapat po ba tayong lumabas?": "pt-p-581-ex2",
    "Dapat po ba tayong tumawag?": "pt-p-582-ex1",
    "Pasensya na, dapat po ba tayong tumawag?": "pt-p-582-ex2",
    "Dapat po ba tayong magbasa?": "pt-p-583-ex1",
    "Pasensya na, dapat po ba tayong magbasa?": "pt-p-583-ex2",
    "Dapat po ba tayong magsulat?": "pt-p-584-ex1",
    "Pasensya na, dapat po ba tayong magsulat?": "pt-p-584-ex2",
    "Dapat po ba tayong mag-aral?": "pt-p-585-ex1",
    "Pasensya na, dapat po ba tayong mag-aral?": "pt-p-585-ex2",
    "Dapat po ba tayong magtrabaho?": "pt-p-586-ex1",
    "Pasensya na, dapat po ba tayong magtrabaho?": "pt-p-586-ex2",
    "Dapat po ba tayong maglaro?": "pt-p-587-ex1",
    "Pasensya na, dapat po ba tayong maglaro?": "pt-p-587-ex2",
    "Dapat po ba tayong kumanta?": "pt-p-588-ex1",
    "Pasensya na, dapat po ba tayong kumanta?": "pt-p-588-ex2",
    "Dapat po ba tayong sumayaw?": "pt-p-589-ex1",
    "Pasensya na, dapat po ba tayong sumayaw?": "pt-p-589-ex2",
    "Dapat po ba tayong magluto?": "pt-p-590-ex1",
    "Pasensya na, dapat po ba tayong magluto?": "pt-p-590-ex2",
    "Dapat po ba tayong maglinis?": "pt-p-591-ex1",
    "Pasensya na, dapat po ba tayong maglinis?": "pt-p-591-ex2",
    "Dapat po ba tayong maglaba?": "pt-p-592-ex1",
    "Pasensya na, dapat po ba tayong maglaba?": "pt-p-592-ex2",
    "Dapat po ba tayong bumili?": "pt-p-593-ex1",
    "Pasensya na, dapat po ba tayong bumili?": "pt-p-593-ex2",
    "Dapat po ba tayong magbayad?": "pt-p-594-ex1",
    "Pasensya na, dapat po ba tayong magbayad?": "pt-p-594-ex2",
    "Dapat po ba tayong maghintay?": "pt-p-595-ex1",
    "Pasensya na, dapat po ba tayong maghintay?": "pt-p-595-ex2",
    "Dapat po ba tayong magpahinga?": "pt-p-596-ex1",
    "Pasensya na, dapat po ba tayong magpahinga?": "pt-p-596-ex2",
    "Dapat po ba tayong tumulong?": "pt-p-597-ex1",
    "Pasensya na, dapat po ba tayong tumulong?": "pt-p-597-ex2",
    "Dapat po ba tayong magtanong?": "pt-p-598-ex1",
    "Pasensya na, dapat po ba tayong magtanong?": "pt-p-598-ex2",
    "Dapat po ba tayong sumagot?": "pt-p-599-ex1",
    "Pasensya na, dapat po ba tayong sumagot?": "pt-p-599-ex2",
    "Dapat po ba silang kumain?": "pt-p-600-ex1",
    "Pasensya na, dapat po ba silang kumain?": "pt-p-600-ex2",
    "Dapat po ba silang uminom?": "pt-p-601-ex1",
    "Pasensya na, dapat po ba silang uminom?": "pt-p-601-ex2",
    "Dapat po ba silang matulog?": "pt-p-602-ex1",
    "Pasensya na, dapat po ba silang matulog?": "pt-p-602-ex2",
    "Dapat po ba silang bumangon?": "pt-p-603-ex1",
    "Pasensya na, dapat po ba silang bumangon?": "pt-p-603-ex2",
    "Dapat po ba silang tumakbo?": "pt-p-604-ex1",
    "Pasensya na, dapat po ba silang tumakbo?": "pt-p-604-ex2",
    "Dapat po ba silang maglakad?": "pt-p-605-ex1",
    "Pasensya na, dapat po ba silang maglakad?": "pt-p-605-ex2",
    "Dapat po ba silang sumakay?": "pt-p-606-ex1",
    "Pasensya na, dapat po ba silang sumakay?": "pt-p-606-ex2",
    "Dapat po ba silang umuwi?": "pt-p-607-ex1",
    "Pasensya na, dapat po ba silang umuwi?": "pt-p-607-ex2",
    "Dapat po ba silang pumasok?": "pt-p-608-ex1",
    "Pasensya na, dapat po ba silang pumasok?": "pt-p-608-ex2",
    "Dapat po ba silang lumabas?": "pt-p-609-ex1",
    "Pasensya na, dapat po ba silang lumabas?": "pt-p-609-ex2",
    "Dapat po ba silang tumawag?": "pt-p-610-ex1",
    "Pasensya na, dapat po ba silang tumawag?": "pt-p-610-ex2",
    "Dapat po ba silang magbasa?": "pt-p-611-ex1",
    "Pasensya na, dapat po ba silang magbasa?": "pt-p-611-ex2",
    "Dapat po ba silang magsulat?": "pt-p-612-ex1",
    "Pasensya na, dapat po ba silang magsulat?": "pt-p-612-ex2",
    "Dapat po ba silang mag-aral?": "pt-p-613-ex1",
    "Pasensya na, dapat po ba silang mag-aral?": "pt-p-613-ex2",
    "Dapat po ba silang magtrabaho?": "pt-p-614-ex1",
    "Pasensya na, dapat po ba silang magtrabaho?": "pt-p-614-ex2",
    "Dapat po ba silang maglaro?": "pt-p-615-ex1",
    "Pasensya na, dapat po ba silang maglaro?": "pt-p-615-ex2",
    "Dapat po ba silang kumanta?": "pt-p-616-ex1",
    "Pasensya na, dapat po ba silang kumanta?": "pt-p-616-ex2",
    "Dapat po ba silang sumayaw?": "pt-p-617-ex1",
    "Pasensya na, dapat po ba silang sumayaw?": "pt-p-617-ex2",
    "Dapat po ba silang magluto?": "pt-p-618-ex1",
    "Pasensya na, dapat po ba silang magluto?": "pt-p-618-ex2",
    "Dapat po ba silang maglinis?": "pt-p-619-ex1",
    "Pasensya na, dapat po ba silang maglinis?": "pt-p-619-ex2",
    "Dapat po ba silang maglaba?": "pt-p-620-ex1",
    "Pasensya na, dapat po ba silang maglaba?": "pt-p-620-ex2",
    "Dapat po ba silang bumili?": "pt-p-621-ex1",
    "Pasensya na, dapat po ba silang bumili?": "pt-p-621-ex2",
    "Dapat po ba silang magbayad?": "pt-p-622-ex1",
    "Pasensya na, dapat po ba silang magbayad?": "pt-p-622-ex2",
    "Dapat po ba silang maghintay?": "pt-p-623-ex1",
    "Pasensya na, dapat po ba silang maghintay?": "pt-p-623-ex2",
    "Dapat po ba silang magpahinga?": "pt-p-624-ex1",
    "Pasensya na, dapat po ba silang magpahinga?": "pt-p-624-ex2",
    "Dapat po ba silang tumulong?": "pt-p-625-ex1",
    "Pasensya na, dapat po ba silang tumulong?": "pt-p-625-ex2",
    "Dapat po ba silang magtanong?": "pt-p-626-ex1",
    "Pasensya na, dapat po ba silang magtanong?": "pt-p-626-ex2",
    "Dapat po ba silang sumagot?": "pt-p-627-ex1",
    "Pasensya na, dapat po ba silang sumagot?": "pt-p-627-ex2",
    "Puwede po ba ninyong magpaliwanag?": "pt-p-628-ex1",
    "Pasensya na, puwede po ba ninyong magpaliwanag?": "pt-p-628-ex2",
    "Puwede po ba ninyong magpadala?": "pt-p-629-ex1",
    "Pasensya na, puwede po ba ninyong magpadala?": "pt-p-629-ex2",
    "Puwede po ba ninyong magbigay?": "pt-p-630-ex1",
    "Pasensya na, puwede po ba ninyong magbigay?": "pt-p-630-ex2",
    "Puwede po ba ninyong magbayad?": "pt-p-631-ex1",
    "Pasensya na, puwede po ba ninyong magbayad?": "pt-p-631-ex2",
    "Puwede po ba ninyong mag-order?": "pt-p-632-ex1",
    "Pasensya na, puwede po ba ninyong mag-order?": "pt-p-632-ex2",
    "Puwede po ba ninyong mag-book?": "pt-p-633-ex1",
    "Pasensya na, puwede po ba ninyong mag-book?": "pt-p-633-ex2",
    "Puwede po ba ninyong mag-reserba?": "pt-p-634-ex1",
    "Pasensya na, puwede po ba ninyong mag-reserba?": "pt-p-634-ex2",
    "Puwede po ba ninyong magreklamo?": "pt-p-635-ex1",
    "Pasensya na, puwede po ba ninyong magreklamo?": "pt-p-635-ex2",
    "Puwede po ba ninyong mag-sign?": "pt-p-636-ex1",
    "Pasensya na, puwede po ba ninyong mag-sign?": "pt-p-636-ex2",
    "Puwede po ba ninyong mag-confirm?": "pt-p-637-ex1",
    "Pasensya na, puwede po ba ninyong mag-confirm?": "pt-p-637-ex2",
    "Puwede po ba ninyong mag-cancel?": "pt-p-638-ex1",
    "Pasensya na, puwede po ba ninyong mag-cancel?": "pt-p-638-ex2",
    "Puwede po ba ninyong mag-reschedule?": "pt-p-639-ex1",
    "Pasensya na, puwede po ba ninyong mag-reschedule?": "pt-p-639-ex2",
    "Puwede po ba ninyong mag-email?": "pt-p-640-ex1",
    "Pasensya na, puwede po ba ninyong mag-email?": "pt-p-640-ex2",
    "Puwede po ba ninyong mag-report?": "pt-p-641-ex1",
    "Pasensya na, puwede po ba ninyong mag-report?": "pt-p-641-ex2",
    "Puwede po ba ninyong mag-check?": "pt-p-642-ex1",
    "Pasensya na, puwede po ba ninyong mag-check?": "pt-p-642-ex2",
    "Puwede po ba ninyong mag-review?": "pt-p-643-ex1",
    "Pasensya na, puwede po ba ninyong mag-review?": "pt-p-643-ex2",
    "Puwede po ba ninyong mag-usap?": "pt-p-644-ex1",
    "Pasensya na, puwede po ba ninyong mag-usap?": "pt-p-644-ex2",
    "Puwede po ba ninyong makipagkita?": "pt-p-645-ex1",
    "Pasensya na, puwede po ba ninyong makipagkita?": "pt-p-645-ex2",
    "Puwede po ba ninyong tumawag?": "pt-p-646-ex1",
    "Pasensya na, puwede po ba ninyong tumawag?": "pt-p-646-ex2",
    "Puwede po ba ninyong maghintay?": "pt-p-647-ex1",
    "Pasensya na, puwede po ba ninyong maghintay?": "pt-p-647-ex2",
    "Kailan po ang kontrata?": "pt-p-648-ex1",
    "Pasensya na, kailan po ang kontrata?": "pt-p-648-ex2",
    "Kailan po ang resibo?": "pt-p-649-ex1",
    "Pasensya na, kailan po ang resibo?": "pt-p-649-ex2",
    "Kailan po ang invoice?": "pt-p-650-ex1",
    "Pasensya na, kailan po ang invoice?": "pt-p-650-ex2",
    "Kailan po ang order?": "pt-p-651-ex1",
    "Pasensya na, kailan po ang order?": "pt-p-651-ex2",
    "Kailan po ang delivery?": "pt-p-652-ex1",
    "Pasensya na, kailan po ang delivery?": "pt-p-652-ex2",
    "Kailan po ang refund?": "pt-p-653-ex1",
    "Pasensya na, kailan po ang refund?": "pt-p-653-ex2",
    "Kailan po ang diskawnt?": "pt-p-654-ex1",
    "Pasensya na, kailan po ang diskawnt?": "pt-p-654-ex2",
    "Kailan po ang presyo?": "pt-p-655-ex1",
    "Pasensya na, kailan po ang presyo?": "pt-p-655-ex2",
    "Kailan po ang bayad?": "pt-p-656-ex1",
    "Pasensya na, kailan po ang bayad?": "pt-p-656-ex2",
    "Kailan po ang reserbasyon?": "pt-p-657-ex1",
    "Pasensya na, kailan po ang reserbasyon?": "pt-p-657-ex2",
    "Kailan po ang iskedyul?": "pt-p-658-ex1",
    "Pasensya na, kailan po ang iskedyul?": "pt-p-658-ex2",
    "Kailan po ang appointment?": "pt-p-659-ex1",
    "Pasensya na, kailan po ang appointment?": "pt-p-659-ex2",
    "Kailan po ang rekisito?": "pt-p-660-ex1",
    "Pasensya na, kailan po ang rekisito?": "pt-p-660-ex2",
    "Kailan po ang dokumento?": "pt-p-661-ex1",
    "Pasensya na, kailan po ang dokumento?": "pt-p-661-ex2",
    "Kailan po ang porma?": "pt-p-662-ex1",
    "Pasensya na, kailan po ang porma?": "pt-p-662-ex2",
    "Kailan po ang sulat?": "pt-p-663-ex1",
    "Pasensya na, kailan po ang sulat?": "pt-p-663-ex2",
    "Kailan po ang email?": "pt-p-664-ex1",
    "Pasensya na, kailan po ang email?": "pt-p-664-ex2",
    "Kailan po ang numero?": "pt-p-665-ex1",
    "Pasensya na, kailan po ang numero?": "pt-p-665-ex2",
    "Kailan po ang address?": "pt-p-666-ex1",
    "Pasensya na, kailan po ang address?": "pt-p-666-ex2",
    "Kailan po ang pangalan?": "pt-p-667-ex1",
    "Pasensya na, kailan po ang pangalan?": "pt-p-667-ex2",
    "Kailan po ang account?": "pt-p-668-ex1",
    "Pasensya na, kailan po ang account?": "pt-p-668-ex2",
    "Kailan po ang password?": "pt-p-669-ex1",
    "Pasensya na, kailan po ang password?": "pt-p-669-ex2",
    "Kailan po ang tiket?": "pt-p-670-ex1",
    "Pasensya na, kailan po ang tiket?": "pt-p-670-ex2",
    "Kailan po ang kuwenta?": "pt-p-671-ex1",
    "Pasensya na, kailan po ang kuwenta?": "pt-p-671-ex2",
    "Nasaan po ang kontrata?": "pt-p-672-ex1",
    "Pasensya na, nasaan po ang kontrata?": "pt-p-672-ex2",
    "Nasaan po ang resibo?": "pt-p-673-ex1",
    "Pasensya na, nasaan po ang resibo?": "pt-p-673-ex2",
    "Nasaan po ang invoice?": "pt-p-674-ex1",
    "Pasensya na, nasaan po ang invoice?": "pt-p-674-ex2",
    "Nasaan po ang order?": "pt-p-675-ex1",
    "Pasensya na, nasaan po ang order?": "pt-p-675-ex2",
    "Nasaan po ang delivery?": "pt-p-676-ex1",
    "Pasensya na, nasaan po ang delivery?": "pt-p-676-ex2",
    "Nasaan po ang refund?": "pt-p-677-ex1",
    "Pasensya na, nasaan po ang refund?": "pt-p-677-ex2",
    "Nasaan po ang diskawnt?": "pt-p-678-ex1",
    "Pasensya na, nasaan po ang diskawnt?": "pt-p-678-ex2",
    "Nasaan po ang presyo?": "pt-p-679-ex1",
    "Pasensya na, nasaan po ang presyo?": "pt-p-679-ex2",
    "Nasaan po ang bayad?": "pt-p-680-ex1",
    "Pasensya na, nasaan po ang bayad?": "pt-p-680-ex2",
    "Nasaan po ang reserbasyon?": "pt-p-681-ex1",
    "Pasensya na, nasaan po ang reserbasyon?": "pt-p-681-ex2",
    "Nasaan po ang iskedyul?": "pt-p-682-ex1",
    "Pasensya na, nasaan po ang iskedyul?": "pt-p-682-ex2",
    "Nasaan po ang appointment?": "pt-p-683-ex1",
    "Pasensya na, nasaan po ang appointment?": "pt-p-683-ex2",
    "Nasaan po ang rekisito?": "pt-p-684-ex1",
    "Pasensya na, nasaan po ang rekisito?": "pt-p-684-ex2",
    "Nasaan po ang dokumento?": "pt-p-685-ex1",
    "Pasensya na, nasaan po ang dokumento?": "pt-p-685-ex2",
    "Nasaan po ang porma?": "pt-p-686-ex1",
    "Pasensya na, nasaan po ang porma?": "pt-p-686-ex2",
    "Nasaan po ang sulat?": "pt-p-687-ex1",
    "Pasensya na, nasaan po ang sulat?": "pt-p-687-ex2",
    "Nasaan po ang email?": "pt-p-688-ex1",
    "Pasensya na, nasaan po ang email?": "pt-p-688-ex2",
    "Nasaan po ang numero?": "pt-p-689-ex1",
    "Pasensya na, nasaan po ang numero?": "pt-p-689-ex2",
    "Nasaan po ang address?": "pt-p-690-ex1",
    "Pasensya na, nasaan po ang address?": "pt-p-690-ex2",
    "Nasaan po ang pangalan?": "pt-p-691-ex1"
  };
  function b2AudioFor(text) {
    var k = String(text == null ? '' : text).trim();
    return B2_AUDIO_MAP[k] ? B2_AUDIO_BASE + B2_AUDIO_DIR + B2_AUDIO_MAP[k] + '.mp3' : null;
  }
  /* 1) repo-local audio/sample/*.mp3 (SAMPLE_AUDIO_MAP) → 2) Backblaze B2 stream (B2_AUDIO_MAP) → 3) null = fil-PH TTS */
  function sampleAudioFor(text) {
    var k = String(text == null ? '' : text).trim();
    if (SAMPLE_AUDIO_MAP[k]) return SAMPLE_AUDIO_DIR + SAMPLE_AUDIO_MAP[k] + '.mp3';
    if (B2_AUDIO_MAP[k]) return B2_AUDIO_BASE + B2_AUDIO_DIR + B2_AUDIO_MAP[k] + '.mp3';
    return null;
  }

  /* ═══════════════ TTS (Web Speech API — smart Filipino voice picker · MP3-first elsewhere)
     점수 = 로케일 일치(fil-PH 정확 1000 > tl-PH 900 > fil 300 > tl 250 > fil-XX/tl-XX 200/180) + 품질 가산점
     (Natural · Neural · Premium · Enhanced · Siri · Google · Online +40, Online 권장) − 로봇 보이스(eSpeak · compact −80).
     voiceschanged 안전 바인딩으로 목록이 늦게 와도 다음 클릭에 다시 고른다. 필리핀어 보이스가 아예 없으면 세션당 1회만 조용히 안내. ═══════════════ */
  var voiceCache = {};
  var VOICE_BOOST_RE = /(natural|neural|premium|enhanced)/i;
  var VOICE_GOOGLE_RE = /(siri|google|online)/i;
  var VOICE_PENALTY_RE = /(espeak|compact)/i;
  function getVoices() {
    try { return window.speechSynthesis.getVoices() || []; } catch (e) { return []; }
  }
  function isFilLang(lang) { return /^(fil|tl)(-|$)/i.test(String(lang || '')); }
  function isFilVoice(v) {
    if (!v) return false;
    var vl = String(v.lang || '').toLowerCase().replace('_', '-');
    var vn = String(v.name || '').toLowerCase();
    return /^(fil|tl)(-|$)/.test(vl) || /filipino|tagalog/.test(vn);
  }
  function hasFilVoice() {
    var vs = getVoices();
    for (var i = 0; i < vs.length; i++) if (isFilVoice(vs[i])) return true;
    return false;
  }
  /* Smart voice score: exact locale first, then quality, then the robot-voice penalty. -1 = not usable for this language. */
  function voiceScore(v, want, base) {
    if (!v) return -1;
    var vl = String(v.lang || v.language || '').toLowerCase().replace('_', '-');
    var nm = String(v.name || '') + ' ' + String(v.voiceURI || '');
    var score;
    if (base === 'fil' || base === 'tl') {
      if (vl === 'fil-ph') score = 1000;
      else if (vl === 'tl-ph') score = 900;
      else if (vl === 'fil') score = 300;
      else if (vl === 'tl') score = 250;
      else if (/^fil-/.test(vl) || /filipino/i.test(nm)) score = 200;
      else if (/^tl-/.test(vl) || /tagalog/i.test(nm)) score = 180;
      else return -1;
    } else {
      if (vl === want) score = 1000;
      else if (base && (vl === base || vl.indexOf(base + '-') === 0)) score = 300;
      else return -1;
    }
    if (VOICE_BOOST_RE.test(nm)) score += 55;
    else if (VOICE_GOOGLE_RE.test(nm)) score += 40;
    if (VOICE_PENALTY_RE.test(nm)) score -= 80;
    if (v.localService === false) score += 6;
    return score + 2;
  }
  function resetVoiceCache() { voiceCache = {}; }
  function voiceFor(lang) {
    var want = String(lang || 'fil-PH').toLowerCase().replace(/_/g, '-');
    if (want.indexOf('-') === -1) want = (want === 'tl' || want === 'fil') ? 'fil-ph' : want;
    var base = want.split('-')[0];
    var vs = getVoices();
    if (!vs.length) return null;
    var hit = voiceCache[lang];
    if (hit && hit.n === vs.length) return hit.v;
    var best = null, bestScore = -1e9;
    for (var i = 0; i < vs.length; i++) {
      var sc = voiceScore(vs[i], want, base);
      if (sc >= 0 && sc > bestScore) { bestScore = sc; best = vs[i]; }
    }
    if (best) voiceCache[lang] = { n: vs.length, v: best };
    return best;
  }
  var voiceEvBound = false;
  function bindVoiceEvents() {
    if (voiceEvBound || !('speechSynthesis' in window)) return;
    voiceEvBound = true;
    var onV = function () { voiceCache = {}; };
    try {
      if (typeof window.speechSynthesis.addEventListener === 'function') window.speechSynthesis.addEventListener('voiceschanged', onV);
      else window.speechSynthesis.onvoiceschanged = onV;
    } catch (e) {
      try { window.speechSynthesis.onvoiceschanged = onV; } catch (e2) {}
    }
  }
  try { bindVoiceEvents(); } catch (e) {}
  /* No Filipino voice on this device → one quiet toast per session (never for MP3-plays). */
  var NOVOICE_KEY = 'malpop_tl_tts_novoice_v2';
  var noVoiceShown = false;
  function notifyNoVoice() {
    if (noVoiceShown) return;
    noVoiceShown = true;
    try {
      if (window.sessionStorage && window.sessionStorage.getItem(NOVOICE_KEY)) return;
      if (window.sessionStorage) window.sessionStorage.setItem(NOVOICE_KEY, '1');
    } catch (e) {}
    try { showToast(t('ttsNoVoice')); } catch (e) {}
  }
  function applyVoice(u, lang) {
    var v = voiceFor(lang);
    if (v) { u.voice = v; return v; }
    notifyNoVoice();
    return null;
  }
  var FIL_VOICE_NOTE = {};
  LANGS.forEach(function (l) { FIL_VOICE_NOTE[l] = (I18N[l] && I18N[l].ttsNoVoice) || (I18N.en && I18N.en.ttsNoVoice) || ''; });
  function maybeNoFilVoiceNote(lang) { if (isFilLang(lang)) notifyNoVoice(); }
  function speak(text, rate, lang) {
    rate = rate || 1;
    lang = lang || 'fil-PH';
    if (isFilLang(lang)) lang = 'fil-PH';
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') {
      showToast(t('ttsUnsupported'));
      return false;
    }
    try {
      if (loop.active) stopLoop(true);
      stopMp3();
      window.speechSynthesis.cancel();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang;
      u.rate = rate;
      u.pitch = 1;
      applyVoice(u, lang);
      u.onerror = function () {};
      window.speechSynthesis.speak(u);
      questStep('listen');
      return true;
    } catch (e) { return false; }
  }

  function pulse(btn) {
    if (!btn) return;
    btn.classList.add('is-playing');
    window.setTimeout(function () { btn.classList.remove('is-playing'); }, 650);
  }

  /* ═══════════════ 🔊 Native MP3 player (Sounds tab · audio/pron/<id>.mp3 · <id>-ex1/-ex2.mp3) ═══════════════ */
  var mp3 = { el: null, token: 0 };
  function mp3El() {
    if (!mp3.el) { try { mp3.el = new window.Audio(); mp3.el.preload = 'auto'; } catch (e) { mp3.el = null; } }
    return mp3.el;
  }
  function stopMp3() {
    mp3.token++;
    if (mp3.el) {
      try { mp3.el.onended = null; mp3.el.onerror = null; mp3.el.pause(); } catch (e) {}
    }
  }
  function playMp3(url, rate, onEnd, onFail) {
    var el = mp3El();
    if (!el || !url) { if (onFail) onFail(); return false; }
    var my = ++mp3.token, done = false;
    function fail() {
      if (done || my !== mp3.token) return;
      done = true;
      el.onended = null; el.onerror = null;
      try { el.pause(); } catch (e) {}
      if (onFail) onFail();
    }
    function end() {
      if (done || my !== mp3.token) return;
      done = true;
      el.onended = null; el.onerror = null;
      if (onEnd) onEnd();
    }
    el.onended = end;
    el.onerror = fail;
    try {
      el.pause();
      el.src = url;
      el.playbackRate = rate || 1;
      var p = el.play();
      if (p && p.then) p.then(function () {
        if (my === mp3.token) { try { el.playbackRate = rate || 1; } catch (e) {} }
      }, fail);
      else { try { el.playbackRate = rate || 1; } catch (e) {} }
    } catch (e) { fail(); return false; }
    return true;
  }
  /* MP3 first, speechSynthesis fallback (missing file / decode error / autoplay refusal). */
  function playPronSound(url, text, rate, lang) {
    if (loop.active) stopLoop(true);
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    var ok = playMp3(url, rate, null, function () { speak(text, rate, lang || 'fil-PH'); });
    if (ok) { questStep('listen'); return; }
    speak(text, rate, lang || 'fil-PH');
  }
  function speakFrom(el, text, rate, lang) {
    var url = el && el.getAttribute ? el.getAttribute('data-pron-src') : null;
    if (!url) url = sampleAudioFor(text);   // free-sample native MP3 (audio/sample/*.mp3) → audio first, TTS fallback inside playPronSound
    if (url) { playPronSound(url, text, rate, lang); return; }
    speak(text, rate, lang);
  }

  /* ═══════════════ 🔁 3x loop (1.0x → 0.8x → 1.0x) ═══════════════ */
  var loop = { active: false, btn: null, timers: [], token: 0, lang: 'fil-PH' };
  function loopSupported() {
    return ('speechSynthesis' in window) && typeof window.SpeechSynthesisUtterance === 'function';
  }
  function clearLoopTimers() {
    for (var i = 0; i < loop.timers.length; i++) window.clearTimeout(loop.timers[i]);
    loop.timers = [];
  }
  function resetLoopBtn() {
    if (!loop.btn) return;
    loop.btn.classList.remove('is-looping');
    loop.btn.classList.remove('is-playing');
    loop.btn.setAttribute('aria-label', t('loop3Aria'));
    loop.btn = null;
  }
  function stopLoop(silent) {
    loop.token++;
    loop.active = false;
    clearLoopTimers();
    resetLoopBtn();
    stopMp3();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
  }
  function speakRaw(text, rate, lang, onEnd) {
    var u = new window.SpeechSynthesisUtterance(String(text));
    u.lang = lang || 'fil-PH'; u.rate = rate; u.pitch = 1;
    applyVoice(u, u.lang);
    var done = false;
    function fin() { if (done) return; done = true; if (onEnd) onEnd(); }
    u.onend = fin;
    u.onerror = fin;
    try { window.speechSynthesis.speak(u); } catch (e) { window.setTimeout(fin, 60); }
  }
  function speakLoop3(text, btn) {
    if (loop.active && loop.btn === btn) { stopLoop(); return; }
    stopLoop(true);
    if (!loopSupported()) { showToast(t('ttsUnsupported')); return; }
    var my = ++loop.token;
    loop.active = true; loop.btn = btn;
    btn.classList.add('is-looping');
    btn.setAttribute('aria-label', t('loopStopAria'));
    questStep('listen');
    var rates = [1, 0.8, 1], i = 0;
    function step() {
      if (loop.token !== my) return;
      if (i >= rates.length) {
        loop.active = false;
        btn.classList.remove('is-looping');
        btn.classList.remove('is-playing');
        btn.setAttribute('aria-label', t('loop3Aria'));
        if (loop.btn === btn) loop.btn = null;
        return;
      }
      var rate = rates[i++];
      btn.classList.add('is-playing');
      var adv = false, fb = null;
      function next() {
        if (adv || loop.token !== my) return;
        adv = true;
        if (fb) window.clearTimeout(fb);
        btn.classList.remove('is-playing');
        var wait = window.setTimeout(function () { if (loop.token === my) step(); }, 280);
        loop.timers.push(wait);
      }
      speakRaw(text, rate, 'fil-PH', next);
      var est = Math.min(12000, 900 + String(text).length * 230 / rate);
      fb = window.setTimeout(next, est);
      loop.timers.push(fb);
    }
    try { window.speechSynthesis.cancel(); } catch (e) {}
    step();
  }
  /* 🔁 3x loop (1.0x → 0.8x → 1.0x) with the native MP3; falls back to the TTS loop if the file fails. */
  function speakLoop3Mp3(text, btn, url) {
    if (loop.active && loop.btn === btn) { stopLoop(); return; }
    stopLoop(true);
    var my = ++loop.token;
    loop.active = true; loop.btn = btn;
    btn.classList.add('is-looping');
    btn.setAttribute('aria-label', t('loopStopAria'));
    questStep('listen');
    var rates = [1, 0.8, 1], i = 0;
    function step() {
      if (loop.token !== my) return;
      if (i >= rates.length) {
        loop.active = false;
        btn.classList.remove('is-looping');
        btn.classList.remove('is-playing');
        btn.setAttribute('aria-label', t('loop3Aria'));
        if (loop.btn === btn) loop.btn = null;
        return;
      }
      var rate = rates[i++];
      btn.classList.add('is-playing');
      var adv = false, fb = null;
      function next() {
        if (adv || loop.token !== my) return;
        adv = true;
        if (fb) window.clearTimeout(fb);
        btn.classList.remove('is-playing');
        var wait = window.setTimeout(function () { if (loop.token === my) step(); }, 280);
        loop.timers.push(wait);
      }
      var ok = playMp3(url, rate, next, function () {
        if (loop.token !== my) return;
        // MP3 failed → switch to the speechSynthesis loop from the top
        loop.active = false; loop.btn = null;
        btn.classList.remove('is-looping'); btn.classList.remove('is-playing');
        btn.setAttribute('aria-label', t('loop3Aria'));
        loop.token++;
        speakLoop3(text, btn);
      });
      if (ok) {
        var est = Math.min(30000, 4000 + 20000 / rate);
        fb = window.setTimeout(next, est);
        loop.timers.push(fb);
      }
    }
    step();
  }

  /* ═══════════════ dates ═══════════════ */
  function dayStr(d) {
    var y = d.getFullYear(), m = ('0' + (d.getMonth() + 1)).slice(-2), dd = ('0' + d.getDate()).slice(-2);
    return y + '-' + m + '-' + dd;
  }
  function todayStr() { return dayStr(new Date()); }

  /* ═══════════════ Streak ═══════════════ */
  function updateStreakBadge() {
    var q = questState || questLoad();
    var badge = $('#streakBadge');
    if (badge) badge.textContent = q.streak > 0 ? fmt('streakMany', { n: q.streak }) : t('streakOne');
  }
  function updateStreak() { updateStreakBadge(); }

  /* ═══════════════ Pro entitlement ═══════════════ */
  function isPro() {
    try { var p = JSON.parse(store.get(LS.pro) || 'null'); return !!(p && p.pro); } catch (e) { return false; }
  }
  function updateProPill() {
    var on = isPro();
    var pill = $('#proTopBtn');
    if (pill) { pill.classList.toggle('is-on', on); pill.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    var qa = $('#qaToggleBtn');
    if (qa) qa.textContent = on ? t('qaLock') : t('qaUnlock');
  }
  function setPro(on) {
    if (on) store.set(LS.pro, JSON.stringify({ pro: true, plan: 'qa', checkedAt: Date.now() }));
    else store.remove(LS.pro);
    updateProPill();
    renderPron();
    renderPatterns();
    renderSurv();
    renderRegional();
    renderTextbook();
    renderVocab();
    renderVibe();
    if (!$('#proModal').hidden) updateProView();
    refreshSrsButtons();
    updateMicUI();
  }

  /* ═══════════════ Static i18n ═══════════════ */
  function applyStaticI18n() {
    $$('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
    $$('[data-i18n-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph'))); });
    $$('[data-i18n-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria'))); });
    $$('[data-i18n-title]').forEach(function (el) { el.setAttribute('title', t(el.getAttribute('data-i18n-title'))); });
    $$('[data-i18n-alt]').forEach(function (el) { el.setAttribute('alt', t(el.getAttribute('data-i18n-alt'))); });
  }
  function setLang(l) {
    if (LANGS.indexOf(l) === -1) l = 'en';
    state.lang = l;
    store.set(LS.lang, l);
    document.documentElement.lang = l;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === l;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    updateStreakBadge();
    updateMicUI();
    if (hf.active) hfUpdateBar();
    if (state.quiz.view !== 'levels') { state.quiz.view = 'levels'; state.quiz.level = null; }
    renderTab(state.tab);
    renderQuiz();
    renderQuest();
    if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender();
    if ($('#srsModal') && !$('#srsModal').hidden && srsSession) renderSrs();
    if ($('#vibeLabModal') && !$('#vibeLabModal').hidden && tqState) renderTq();
  }

  /* ═══════════════ Tabs ═══════════════ */
  var TAB_IDS = ['pron', 'vocab', 'vibe', 'patterns', 'survival', 'regional', 'textbook', 'connectors', 'quiz'];
  function renderTab(tab) {
    if (tab === 'pron') renderPron();
    else if (tab === 'vocab') renderVocab();
    else if (tab === 'vibe') renderVibe();
    else if (tab === 'patterns') { ensureData('patx', function () { if (state.tab === 'patterns') renderPatterns(); }); renderPatterns(); }
    else if (tab === 'survival') { ensureData('surv', function () { if (state.tab === 'survival') renderSurv(); }); renderSurv(); }
    else if (tab === 'regional') renderRegional();
    else if (tab === 'textbook') renderTextbook();
    else if (tab === 'connectors') { ensureData('con', function () { if (state.tab === 'connectors') renderConnectors(); }); renderConnectors(); }
    else if (tab === 'quiz') renderQuiz();
  }
  function selectTab(tab) {
    if (TAB_IDS.indexOf(tab) === -1) tab = 'pron';
    state.tab = tab;
    $$('.mode-tab').forEach(function (b) {
      var on = b.getAttribute('data-tab') === tab;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    TAB_IDS.forEach(function (id) {
      var p = document.getElementById('panel-' + id);
      if (p) p.hidden = (id !== tab);
    });
    renderTab(tab);
  }

  /* ═══════════════ PRONUNCIATION CHEAT SHEET (45) ═══════════════ */
  function prFiltered() {
    var items = pronData().items;
    if (state.prFilter === 'all') return items;
    return items.filter(function (x) { return x.g === state.prFilter; });
  }
  function renderPron() {
    if (!$('#panel-pron')) return;
    var pills = $('#prPills');
    if (pills) {
      var items = pronData().items;
      var html = '<button class="pill' + (state.prFilter === 'all' ? ' is-active' : '') + '" type="button" data-pr-filter="all">' + esc(fmt('pronAll', { n: items.length })) + '</button>';
      pronData().groups.forEach(function (g) {
        var n = items.filter(function (x) { return x.g === g.id; }).length;
        html += '<button class="pill pr-g-' + esc(g.id) + (state.prFilter === g.id ? ' is-active' : '') + '" type="button" data-pr-filter="' + esc(g.id) + '">' + esc(g.icon + ' ' + pickL(g, 'name')) + ' · ' + n + '</button>';
      });
      pills.innerHTML = html;
    }
    var list = prFiltered();
    if (!list.some(function (x) { return x.id === state.prSel; })) state.prSel = list.length ? list[0].id : null;
    renderPrDetail();
    var grid = $('#prGrid');
    if (grid) {
      grid.innerHTML = list.map(function (it) {
        var on = state.prSel === it.id;
        var g = pronGroup(it.g);
        return '<button class="py-tile pr-tile' + (on ? ' is-sel' : '') + '" type="button" data-pr="' + esc(it.id) + '" aria-pressed="' + on + '">' +
          '<span class="pt-char pr-tile-head notranslate" lang="tl" translate="no">' + esc(it.head.split(' · ')[0]) + '</span>' +
          '<span class="pt-rom notranslate" translate="no">' + esc(g ? g.icon : '') + ' ' + esc(it.say.split(' · ')[0]) + '</span></button>';
      }).join('');
    }
    var count = $('#prCount');
    if (count) count.textContent = list.length === 1 ? t('pronCountOne') : fmt('pronCount', { n: list.length });
  }
  function renderPrDetail() {
    var box = $('#prDetail');
    if (!box) return;
    var it = pronById(state.prSel);
    if (!it) { box.innerHTML = ''; return; }
    var g = pronGroup(it.g);
    var ex = it.ex || [];
    box.innerHTML =
      '<div class="kd-main">' +
        '<div class="kd-char kd-pr-ico" aria-hidden="true">' + esc(g ? g.icon : '🔤') + '</div>' +
        '<div class="kd-info">' +
          '<span class="kd-script">' + esc(g ? pickL(g, 'name') : '') + '</span>' +
          '<div class="kd-rom notranslate" lang="tl" translate="no">' + esc(it.head) + '</div>' +
          '<div class="kd-pr-ipa notranslate" translate="no"><span class="kd-word-lbl">' + esc(t('pronIpa')) + '</span> ' + esc(it.ipa) + '</div>' +
          '<div class="kd-word"><span class="kd-word-lbl">' + esc(t('pronSay')) + '</span> <b class="notranslate" translate="no">' + esc(it.say) + '</b></div>' +
          '<div class="kd-acts">' +
            '<button class="act act-primary" type="button" data-speak="' + esc(it.head.split(' · ')[0]) + '" data-pron-src="audio/pron/' + esc(it.id) + '.mp3" data-lang="fil-PH" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
            '<button class="act act-soft" type="button" data-speak="' + esc(it.head.split(' · ')[0]) + '" data-pron-src="audio/pron/' + esc(it.id) + '.mp3" data-lang="fil-PH" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
            '<button class="act act-loop" type="button" data-loop3="' + esc(it.head.split(' · ')[0]) + '" data-pron-src="audio/pron/' + esc(it.id) + '.mp3" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('pronTip')) + '</span><p class="notranslate" lang="tl" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="pr-ex-wrap"><div class="voc-ex-lbl">' + esc(t('pronEx')) + '</div>' +
        ex.map(function (s, ix) {
          var exSrc = 'audio/pron/' + it.id + '-ex' + (ix + 1) + '.mp3';
          return '<div class="pr-ex-row">' +
            '<span class="pr-ex-t notranslate" lang="tl" translate="no">' + esc(s) + '</span>' +
            '<button class="act act-primary pr-ex-act" type="button" data-speak="' + esc(s) + '" data-pron-src="' + esc(exSrc) + '" data-lang="fil-PH" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
            '<button class="act act-soft pr-ex-act" type="button" data-speak="' + esc(s) + '" data-pron-src="' + esc(exSrc) + '" data-lang="fil-PH" data-rate="0.8" data-pulse="1" aria-label="' + esc(t('slow')) + '">🐢</button>' +
          '</div>';
        }).join('') +
      '</div>';
  }

  /* ═══════════════ Text normalization for search ═══════════════ */
  function norm(s) {
    s = String(s || '').toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    var out = '';
    for (var i = 0; i < s.length; i++) {
      var ch = s.charAt(i);
      if (/[\s、。・，,.!?！？「」『』（）()\-—–~〜:：;；"'“”‘’…·]/.test(ch)) continue;
      out += ch;
    }
    return out;
  }

  /* ═══════════════ SURVIVAL (240) ═══════════════ */
  function loadSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.saved) || '[]') || []; } catch (e) {}
    state.saved = {};
    arr.forEach(function (id) { state.saved[id] = true; });
  }
  function saveSaved() {
    var arr = [];
    for (var k in state.saved) if (state.saved[k]) arr.push(k);
    store.set(LS.saved, JSON.stringify(arr));
  }
  function savedCount() { var n = 0; for (var k in state.saved) if (state.saved[k]) n++; return n; }

  function survFiltered() {
    var items = survival().items;
    var q = norm(state.survQuery);
    return items.filter(function (it) {
      if (state.survCat === 'saved') { if (!state.saved[it.id]) return false; }
      else if (state.survCat !== 'all' && it.cat !== state.survCat) return false;
      if (!q) return true;
      var c = survCat(it.cat);
      var hay = [it.en, it.tip, c ? pickL(c, 'name') : ''].join(' ');
      return norm(hay).indexOf(q) !== -1 || norm(it.en).indexOf(q) !== -1;
    });
  }
  function renderSurvPills() {
    var box = $('#survPills');
    if (!box) return;
    var items = survival().items;
    var html = '<button class="pill' + (state.survCat === 'all' ? ' is-active' : '') + '" type="button" data-surv-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    survival().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.survCat === c.id ? ' is-active' : '') + '" type="button" data-surv-cat="' + esc(c.id) + '">' + esc(c.icon) + ' ' + esc(pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.survCat === 'saved' ? ' is-active' : '') + '" type="button" data-surv-cat="saved">' + esc(fmt('survSaved', { n: savedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderSurvBanner() {
    var el = $('#survBanner');
    if (!el) return;
    if (state.survCat === 'all' || state.survCat === 'saved') {
      var txt = state.survCat === 'all' ? t('catAllDesc') : t('catSavedDesc');
      el.hidden = false;
      el.innerHTML = '<span class="cat-ico tint-sky">' + (state.survCat === 'all' ? '🧳' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.survCat === 'all' ? t('survTitle') : fmt('survSaved', { n: savedCount() })) + '</b><small>' + esc(txt) + '</small></div>';
      el.className = 'cat-banner';
      return;
    }
    var c = survCat(state.survCat);
    if (!c) { el.hidden = true; return; }
    var rows = survival().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false;
    el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span>' +
      '<div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div>' +
      '<span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function survCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = survCat(it.cat);
    var on = !!state.saved[it.id];
    return '<article class="card surv-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big notranslate" lang="tl" translate="no">' + esc(it.en) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.en) + '" data-lang="fil-PH" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p class="notranslate" lang="tl" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="fil-PH" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="fil-PH" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('s:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="survival">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderSurv() {
    if (!$('#survList')) return;
    renderSurvPills();
    renderSurvBanner();
    var list = survFiltered();
    var box = $('#survList');
    var empty = $('#survEmpty');
    var more = $('#survMore');
    var count = $('#survCount');
    var hint = $('#survHint');
    var all = survival().items;
    var sCount = all.filter(function (x) { return x.tier === 'sample'; }).length;
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var inp = $('#survSearch');
    if (inp && inp.value !== state.survQuery) inp.value = state.survQuery;
    var clr = $('#survSearchClear');
    if (clr) clr.hidden = !state.survQuery;
    var show = list.slice(0, state.survPage * PAGE);
    box.innerHTML = show.map(survCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.survCat === 'saved' && !state.survQuery.trim() ? t('survEmptySaved') : (state.survQuery.trim() ? t('survEmptySearch') : t('survEmptyCat'));
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ TAGALOG vs TAGLISH · REGIONAL (400) ═══════════════ */
  function dialFiltered() {
    var items = regionalData().items;
    if (state.dialRegion === 'all') return items;
    return items.filter(function (it) { return it.region === state.dialRegion; });
  }
  function regionShort(id) {
    var r = regionalRegion(id);
    if (!r) return id;
    return pickL(r, 'name');
  }
  function renderDialPills() {
    var box = $('#dialPills');
    if (!box) return;
    var items = regionalData().items;
    var html = '<button class="pill' + (state.dialRegion === 'all' ? ' is-active' : '') + '" type="button" data-dial-region="all">' + esc(fmt('dialAll', { n: items.length })) + '</button>';
    regionalData().regions.forEach(function (r) {
      var n = items.filter(function (it) { return it.region === r.id; }).length;
      html += '<button class="pill reg r-' + esc(r.id) + (state.dialRegion === r.id ? ' is-active' : '') + '" type="button" data-dial-region="' + esc(r.id) + '">' + esc(r.flag) + ' ' + esc(regionShort(r.id)) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderDialBanner() {
    var el = $('#dialBanner');
    if (!el) return;
    if (state.dialRegion === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🌍</span><div class="cat-txt"><b>' + esc(t('dialTitle')) + '</b><small>' + esc(t('dialSub')) + '</small></div>';
      return;
    }
    var r = regionalRegion(state.dialRegion);
    if (!r) { el.hidden = true; return; }
    var n = regionalData().items.filter(function (it) { return it.region === r.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(r.tint || 'coral') + '">' + esc(r.flag) + '</span><div class="cat-txt"><b>' + esc(pickL(r, 'name')) + '</b><small>' + esc(r.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function dialCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var open = state.dialOpen === it.id;
    var reg = regionalRegion(it.region);
    var rname = reg ? regionShort(it.region) : it.region;
    var flag = reg ? reg.flag : '';
    var la = '🇵🇭 Tagalog';
    var lb = flag + ' ' + (reg ? pickL(reg, 'name') : rname);
    var num = it.id.split('-').pop();
    var lang = regionLang(it.region);
    return '<article class="cmp-card dl-' + esc(it.region) + (open ? ' is-open' : '') + (locked ? ' is-locked' : '') + '" data-dial="' + esc(it.id) + '">' +
      '<button class="cmp-head" type="button" data-dial-toggle="' + esc(it.id) + '" aria-expanded="' + open + '">' +
        '<span class="cmp-head-main">' +
          '<span class="cmp-tags"><span class="chip region-chip">' + esc(flag + ' ' + rname) + '</span><span class="cmp-num">#' + esc(num) + '</span>' +
          (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') + '</span>' +
          '<span class="cmp-title">' + esc(it.scene) + '</span>' +
          '<span class="cmp-preview notranslate" lang="tl" translate="no">' + esc(it.other) + '</span>' +
        '</span>' +
        '<span class="cmp-chev" aria-hidden="true">▾</span>' +
      '</button>' +
      '<div class="cmp-body"' + (open ? '' : ' hidden') + '>' +
        '<div class="cmp-row cmpr-a">' +
          '<span class="cmp-region">' + esc(la) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp notranslate" lang="tl" translate="no">' + esc(it.us) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.us) + '" data-lang="fil-PH" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
        '</div>' +
        '<div class="cmp-row cmpr-dial">' +
          '<span class="cmp-region">' + esc(lb) + '</span>' +
          '<span class="cmp-phrase"><span class="cmp-jp notranslate" lang="tl" translate="no">' + esc(it.other) + '</span></span>' +
          '<button class="cmp-listen" type="button" data-speak="' + esc(it.other) + '" data-lang="' + esc(lang) + '" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
        '</div>' +
        '<div class="cmp-meaning"><span class="cmp-mean-lbl">' + esc(t('dialMeaning')) + '</span> <span class="notranslate" lang="tl" translate="no">' + esc(it.note) + '</span></div>' +
        '<div class="actions cmp-acts">' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.us) + '" data-lang="fil-PH" data-rate="0.8" data-pulse="1">🐢 🇵🇭 Tagalog 0.8x</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.other) + '" data-lang="' + esc(lang) + '" data-rate="0.8" data-pulse="1">🐢 ' + esc(flag) + ' 0.8x</button>' +
          srsBtnHTML('rg:' + it.id) +
        '</div>' +
        (locked ? '<button class="lock-row cmp-lock" type="button" data-pro="regional">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
      '</div>' +
    '</article>';
  }
  function renderRegional() {
    if (!$('#dialList')) return;
    renderDialPills();
    renderDialBanner();
    var list = dialFiltered();
    if (!state.dialOpen || !list.some(function (x) { return x.id === state.dialOpen; })) {
      state.dialOpen = list.length ? list[0].id : null;
    }
    $('#dialList').innerHTML = list.map(dialCard).join('');
    var empty = $('#dialEmpty');
    if (empty) empty.hidden = list.length > 0;
    var all = regionalData().items;
    var s = all.filter(function (x) { return x.tier === 'sample'; }).length;
    var count = $('#dialCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
    var hint = $('#dialHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: all.length - s });
  }

  /* ═══════════════ TEXTBOOK VS REAL (60) ═══════════════ */
  function tbCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    return '<article class="card tb-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip tb-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        '<span class="chip tb-scene">' + esc(it.scene) + '</span>' +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="tb-row tb-textbook">' +
        '<span class="tb-tag">📖 ' + esc(t('textbookTextbook')) + '</span>' +
        '<div class="tb-phrase"><div class="tb-jp notranslate" lang="tl" translate="no">' + esc(it.textbook) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.textbook) + '" data-lang="fil-PH" data-rate="1" data-pulse="1" aria-label="Listen textbook line">🔊</button>' +
      '</div>' +
      '<div class="tb-row tb-real">' +
        '<span class="tb-tag">🧑 ' + esc(t('textbookReal')) + '</span>' +
        '<div class="tb-phrase"><div class="tb-jp notranslate" lang="tl" translate="no">' + esc(it.real) + '</div></div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.real) + '" data-lang="fil-PH" data-rate="1" data-pulse="1" aria-label="Listen real line">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('noteTag')) + '</span><p class="notranslate" lang="tl" translate="no">' + esc(it.note) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.real) + '" data-lang="fil-PH" data-rate="0.8" data-pulse="1">🐢 0.8x</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.real) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('tb:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="textbook">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderTextbook() {
    if (!$('#textbookList')) return;
    var list = textbookData().items;
    $('#textbookList').innerHTML = list.map(tbCard).join('');
    var s = list.filter(function (x) { return x.tier === 'sample'; }).length;
    var hint = $('#textbookHint');
    if (hint) hint.textContent = fmt('metaHint', { s: s, p: list.length - s });
    var count = $('#textbookCount');
    if (count) count.textContent = fmt('survCount', { n: list.length });
  }

  /* ═══════════════ CORE PATTERNS (300) ═══════════════ */
  function formulaHtml(f) {
    return esc(f).replace(/\[([^\]]+)\]/g, '<span class="slot">[$1]</span>');
  }
  function patFiltered() {
    var items = patternsData().items;
    var q = norm(state.patQuery);
    return items.filter(function (it) {
      if (state.patLevel !== 'all' && it.level !== state.patLevel) return false;
      if (!q) return true;
      var lv = patLevel(it.level);
      var parts = [it.formula, it.slot, it.nuance, lv ? pickL(lv, 'name') : ''];
      (it.ex || []).forEach(function (e) { parts.push(e.h, e.n); });
      return norm(parts.join(' ')).indexOf(q) !== -1;
    });
  }
  function renderPatPills() {
    var box = $('#patPills');
    if (!box) return;
    var items = patternsData().items;
    var html = '<button class="pill' + (state.patLevel === 'all' ? ' is-active' : '') + '" type="button" data-pat-level="all">' + esc(fmt('patPillAll', { n: items.length })) + '</button>';
    patternsData().levels.forEach(function (lv) {
      var n = items.filter(function (it) { return it.level === lv.id; }).length;
      html += '<button class="pill' + (state.patLevel === lv.id ? ' is-active' : '') + '" type="button" data-pat-level="' + esc(lv.id) + '">' + esc(lv.icon) + ' ' + esc(pickL(lv, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderPatBanner() {
    var el = $('#patBanner');
    if (!el) return;
    if (state.patLevel === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🧩</span><div class="cat-txt"><b>' + esc(t('patTitle')) + '</b><small>' + esc(t('patAllDesc')) + '</small></div>';
      return;
    }
    var lv = patLevel(state.patLevel);
    if (!lv) { el.hidden = true; return; }
    var rows = patternsData().items.filter(function (it) { return it.level === lv.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(lv.tint || 'sand') + '">' + esc(lv.icon) + '</span>' +
      '<div class="cat-txt"><b>' + esc(pickL(lv, 'name')) + '</b><small>' + esc(lv.desc_en || '') + '</small></div>' +
      '<span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function patExHtml(ex, idx, pid) {
    return '<div class="pat-ex">' +
      '<div class="pat-ex-h notranslate" lang="tl" translate="no">' + esc(ex.h) + '</div>' +
      '<div class="pat-ex-t"><span class="notranslate" lang="tl" translate="no">' + esc(ex.n) + '</span></div>' +
      '<div class="pat-ex-acts">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(ex.h) + '" data-lang="fil-PH" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(ex.h) + '" data-lang="fil-PH" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(ex.h) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('p:' + pid + ':' + idx) +
      '</div>' +
    '</div>';
  }
  function patCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var lv = patLevel(it.level);
    var num = it.id.split('-').pop();
    return '<article class="card pat-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="pat-top">' +
        '<span class="chip pat-lv">' + esc(lv ? lv.icon + ' ' + pickL(lv, 'name') : it.level) + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
      '</div>' +
      '<div class="pat-formula notranslate" lang="tl" translate="no">' + formulaHtml(it.formula) + '</div>' +
      '<div class="pat-slot"><span class="pat-slot-lbl">' + esc(t('patSlotTag')) + '</span><p class="notranslate" lang="tl" translate="no">' + esc(it.slot) + '</p></div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('patNuanceTag')) + '</span><p class="notranslate" lang="tl" translate="no">' + esc(it.nuance) + '</p></div>' +
      '<div class="pat-exs">' + (it.ex || []).map(function (e, i) { return patExHtml(e, i, it.id); }).join('') + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="patterns">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderPatterns() {
    if (!$('#patList')) return;
    renderPatPills();
    renderPatBanner();
    var list = patFiltered();
    var all = patternsData().items;
    var sCount = all.filter(function (x) { return x.tier === 'sample'; }).length;
    var count = $('#patCount');
    if (count) count.textContent = list.length === 1 ? t('patCountOne') : fmt('patCount', { n: list.length });
    var hint = $('#patHint');
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    var inp = $('#patSearch');
    if (inp && inp.value !== state.patQuery) inp.value = state.patQuery;
    var clr = $('#patSearchClear');
    if (clr) clr.hidden = !state.patQuery;
    var show = list.slice(0, state.patPage * PAT_PAGE);
    $('#patList').innerHTML = show.map(patCard).join('');
    var pm = $('#patMore');
    if (pm) {
      var left = list.length - show.length;
      if (left > 0) { pm.hidden = false; pm.textContent = fmt('survMore', { n: left }); }
      else pm.hidden = true;
    }
    var empty = $('#patEmpty');
    if (empty) { empty.hidden = list.length > 0; empty.textContent = t('patEmptySearch'); }
  }

  /* ═══════════════ v2.0 — 💼 Business 140 · 😂 Humor 300 · 🔄 Literal vs Natural 200 · 🔗 Glue Words 100 ═══════════════ */
  function packBadge(it) {
    return it.tier === 'sample' ? '<span class="sample-badge">' + esc(t('sample')) + '</span>' : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>';
  }
  function packMore(list, show, btn, page) {
    if (!btn) return;
    var left = list.length - show.length;
    if (left > 0) { btn.hidden = false; btn.textContent = fmt('survMore', { n: left }); }
    else btn.hidden = true;
  }
  /* ── 💼 Business Tagalog ── */
  function bizFiltered() {
    var items = businessData().items;
    if (state.bzCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.bzCat; });
  }
  function renderBizPills() {
    var box = $('#bizPills'); if (!box) return;
    var items = businessData().items;
    var html = '<button class="pill' + (state.bzCat === 'all' ? ' is-active' : '') + '" type="button" data-bz-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    businessData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.bzCat === c.id ? ' is-active' : '') + '" type="button" data-bz-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderBizBanner() {
    var el = $('#bizBanner'); if (!el) return;
    if (state.bzCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">💼</span><div class="cat-txt"><b>' + esc(t('bizTitle')) + '</b><small>' + esc(t('bizSub')) + '</small></div>';
      return;
    }
    var c = bizCat(state.bzCat);
    if (!c) { el.hidden = true; return; }
    var n = businessData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sky') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function bizCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = bizCat(it.cat);
    return '<article class="card bz-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip bz-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip bz-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="bz-en notranslate" lang="tl" translate="no">' + esc(it.en) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('bizTipTag')) + '</span><p class="notranslate" lang="tl" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="fil-PH" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="fil-PH" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('bz:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="business">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderBusiness() {
    if (!$('#bizList')) return;
    renderBizPills(); renderBizBanner();
    var list = bizFiltered(), all = businessData().items;
    var c = $('#bizCount'); if (c) c.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var h = $('#bizHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.bzPage * BZ_PAGE);
    $('#bizList').innerHTML = show.map(bizCard).join('');
    packMore(list, show, $('#bizMore'));
    var e = $('#bizEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 😂 Humor & Hidden Meaning ── */
  function humFiltered() {
    var items = humorData().items;
    if (state.hmCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.hmCat; });
  }
  function renderHumPills() {
    var box = $('#humPills'); if (!box) return;
    var items = humorData().items;
    var html = '<button class="pill' + (state.hmCat === 'all' ? ' is-active' : '') + '" type="button" data-hm-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    humorData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.hmCat === c.id ? ' is-active' : '') + '" type="button" data-hm-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderHumBanner() {
    var el = $('#humBanner'); if (!el) return;
    if (state.hmCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-violet">😂</span><div class="cat-txt"><b>' + esc(t('humTitle')) + '</b><small>' + esc(t('humSub')) + '</small></div>';
      return;
    }
    var c = humCat(state.hmCat);
    if (!c) { el.hidden = true; return; }
    var n = humorData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'violet') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function humCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = humCat(it.cat);
    return '<article class="card hm-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip hm-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip hm-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="hm-said-row">' +
        '<div class="hm-said notranslate" lang="tl" translate="no">' + esc(it.en) + '</div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.en) + '" data-lang="fil-PH" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
      '</div>' +
      '<div class="hm-rows">' +
        '<div class="hm-row hm-literal"><span class="hm-lbl">' + esc(t('humLiteral')) + '</span><p class="notranslate" lang="tl" translate="no">' + esc(it.literal) + '</p></div>' +
        '<div class="hm-row hm-real"><span class="hm-lbl">' + esc(t('humReal')) + '</span><p class="notranslate" lang="tl" translate="no">' + esc(it.real) + '</p></div>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('humNunchi')) + '</span><p class="notranslate" lang="tl" translate="no">' + esc(it.nunchi) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.en) + '" data-lang="fil-PH" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.en) + '" data-lang="fil-PH" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.en) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('hm:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="humor">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderHumor() {
    if (!$('#humList')) return;
    renderHumPills(); renderHumBanner();
    var list = humFiltered(), all = humorData().items;
    var c = $('#humCount'); if (c) c.textContent = list.length === 1 ? t('survCountOne') : fmt('survCount', { n: list.length });
    var h = $('#humHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.hmPage * HM_PAGE);
    $('#humList').innerHTML = show.map(humCard).join('');
    packMore(list, show, $('#humMore'));
    var e = $('#humEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 🔄 Literal vs Natural ── */
  function litFiltered() {
    var items = literalData().items;
    if (state.ltCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.ltCat; });
  }
  function renderLitPills() {
    var box = $('#litPills'); if (!box) return;
    var items = literalData().items;
    var html = '<button class="pill' + (state.ltCat === 'all' ? ' is-active' : '') + '" type="button" data-lt-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    literalData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.ltCat === c.id ? ' is-active' : '') + '" type="button" data-lt-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderLitBanner() {
    var el = $('#litBanner'); if (!el) return;
    if (state.ltCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-sky">🔄</span><div class="cat-txt"><b>' + esc(t('litTitle')) + '</b><small>' + esc(t('litSub')) + '</small></div>';
      return;
    }
    var c = litCat(state.ltCat);
    if (!c) { el.hidden = true; return; }
    var n = literalData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sky') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function litCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = litCat(it.cat);
    return '<article class="card lt-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip lt-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip lt-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="lt-row lt-wrong"><span class="lt-lbl">❌ ' + esc(t('litWrong')) + '</span><p class="notranslate" lang="tl" translate="no">' + esc(it.wrong) + '</p></div>' +
      '<div class="lt-row lt-right"><span class="lt-lbl">✅ ' + esc(t('litRight')) + '</span><p class="notranslate" lang="tl" translate="no">' + esc(it.right) + '</p>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.right) + '" data-lang="fil-PH" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button></div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('litWhy')) + '</span><p class="notranslate" lang="tl" translate="no">' + esc(it.why) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.right) + '" data-lang="fil-PH" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.right) + '" data-lang="fil-PH" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.right) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('lt:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="literal">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderLiteral() {
    if (!$('#litList')) return;
    renderLitPills(); renderLitBanner();
    var list = litFiltered(), all = literalData().items;
    var c = $('#litCount'); if (c) c.textContent = list.length === 1 ? t('litCountOne') : fmt('litCount', { n: list.length });
    var h = $('#litHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.ltPage * LT_PAGE);
    $('#litList').innerHTML = show.map(litCard).join('');
    packMore(list, show, $('#litMore'));
    var e = $('#litEmpty'); if (e) e.hidden = list.length > 0;
  }
  /* ── 🔗 Glue Words 100 ── */
  function connFiltered() {
    var items = connectorsData().items;
    if (state.gwCat === 'all') return items;
    return items.filter(function (it) { return it.cat === state.gwCat; });
  }
  function renderConnPills() {
    var box = $('#connPills'); if (!box) return;
    var items = connectorsData().items;
    var html = '<button class="pill' + (state.gwCat === 'all' ? ' is-active' : '') + '" type="button" data-gw-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    connectorsData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.gwCat === c.id ? ' is-active' : '') + '" type="button" data-gw-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    box.innerHTML = html;
  }
  function renderConnGuide() {
    var el = $('#connGuide'); if (!el) return;
    var cats = connectorsData().categories;
    if (!cats.length) { el.hidden = true; return; }
    el.hidden = false;
    var html = '<div class="conn-guide-head"><b>' + esc(t('connGuideTitle')) + '</b><small>' + esc(t('connGuideBody')) + '</small></div><ul class="conn-guide-list">';
    cats.forEach(function (c) {
      html += '<li><span class="conn-guide-ico">' + esc(c.icon) + '</span><span class="conn-guide-txt"><b>' + esc(pickL(c, 'name')) + '</b><small class="notranslate" lang="tl" translate="no">' + esc(c.guide_en || '') + '</small></span></li>';
    });
    el.innerHTML = html + '</ul>';
  }
  function renderConnBanner() {
    var el = $('#connBanner'); if (!el) return;
    if (state.gwCat === 'all') {
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">🔗</span><div class="cat-txt"><b>' + esc(t('connTitle')) + '</b><small>' + esc(t('connSub')) + '</small></div>';
      return;
    }
    var c = connCat(state.gwCat);
    if (!c) { el.hidden = true; return; }
    var n = connectorsData().items.filter(function (it) { return it.cat === c.id; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small class="notranslate" lang="tl" translate="no">' + esc(c.guide_en || '') + '</small></div><span class="cat-free">' + n + '</span>';
  }
  function connCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = connCat(it.cat);
    var isKo = state.lang === 'ko';
    return '<article class="card gw-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip gw-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : it.cat) + '</span>' +
        '<span class="chip gw-num">#' + esc(it.id.split('-').pop()) + '</span>' +
        packBadge(it) +
      '</div>' +
      '<div class="gw-word-row">' +
        '<div class="gw-word notranslate" lang="tl" translate="no">' + esc(it.en) + '</div>' +
        '<button class="cmp-listen" type="button" data-speak="' + esc(it.en) + '" data-lang="fil-PH" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
      '</div>' +
      '<div class="gw-easy"><span class="gw-lbl">' + esc(t('connEasy')) + '</span><p' + (isKo ? '' : ' class="notranslate" lang="tl" translate="no"') + '>' + esc(connEasyText(it)) + '</p></div>' +
      '<div class="gw-ex"><span class="gw-lbl">' + esc(t('connExample')) + '</span><p class="notranslate" lang="tl" translate="no">' + esc(it.ex) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.ex) + '" data-lang="fil-PH" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.ex) + '" data-lang="fil-PH" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.ex) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('gw:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="connectors">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderConnectors() {
    if (!$('#connList')) return;
    renderConnGuide(); renderConnPills(); renderConnBanner();
    var list = connFiltered(), all = connectorsData().items;
    var c = $('#connCount'); if (c) c.textContent = list.length === 1 ? t('gwCountOne') : fmt('gwCount', { n: list.length });
    var h = $('#connHint'); if (h) h.textContent = fmt('metaHint', { s: tierCount(all), p: all.length - tierCount(all) });
    var show = list.slice(0, state.gwPage * GW_PAGE);
    $('#connList').innerHTML = show.map(connCard).join('');
    packMore(list, show, $('#connMore'));
    var e = $('#connEmpty'); if (e) e.hidden = list.length > 0;
  }

  /* ═══════════════ VOCAB (500) ═══════════════ */
  function loadVocSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vocSaved) || '[]') || []; } catch (e) {}
    state.vocSaved = {};
    arr.forEach(function (id) { state.vocSaved[id] = true; });
  }
  function saveVocSaved() {
    var arr = [];
    for (var k in state.vocSaved) if (state.vocSaved[k]) arr.push(k);
    store.set(LS.vocSaved, JSON.stringify(arr));
  }
  function vocSavedCount() { var n = 0; for (var k in state.vocSaved) if (state.vocSaved[k]) n++; return n; }
  function loadVbSaved() {
    var arr = [];
    try { arr = JSON.parse(store.get(LS.vibeSaved) || '[]') || []; } catch (e) {}
    state.vbSaved = {};
    arr.forEach(function (id) { state.vbSaved[id] = true; });
  }
  function saveVbSaved() {
    var arr = [];
    for (var k in state.vbSaved) if (state.vbSaved[k]) arr.push(k);
    store.set(LS.vibeSaved, JSON.stringify(arr));
  }
  function vbSavedCount() { var n = 0; for (var k in state.vbSaved) if (state.vbSaved[k]) n++; return n; }

  function vocMeaning(it) { return pickL(it, 'm'); }
  function vocExText(it) {
    if (!it) return '';
    var v = it['ex_' + state.lang];
    if (v != null && String(v).trim()) return v;
    var e = it['ex_en'];
    return e != null ? e : '';
  }
  function vocFiltered() {
    var items = vocabData().items, q = norm(state.vocQuery);
    return items.filter(function (it) {
      if (state.vocCat === 'saved') { if (!state.vocSaved[it.id]) return false; }
      else if (state.vocCat !== 'all' && it.cat !== state.vocCat) return false;
      if (!q) return true;
      var c = vocCat(it.cat);
      var hay = [it.w, it.say, it.tip, it.ex, vocMeaning(it), c ? pickL(c, 'name') : ''].join(' ');
      return norm(hay).indexOf(q) !== -1;
    });
  }
  function renderVocPills() {
    var box = $('#vocPills');
    if (!box) return;
    var items = vocabData().items;
    var html = '<button class="pill' + (state.vocCat === 'all' ? ' is-active' : '') + '" type="button" data-voc-cat="all">' + esc(fmt('vocAll', { n: items.length })) + '</button>';
    vocabData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vocCat === c.id ? ' is-active' : '') + '" type="button" data-voc-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vocCat === 'saved' ? ' is-active' : '') + '" type="button" data-voc-cat="saved">' + esc(fmt('vocSaved', { n: vocSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVocBanner() {
    var el = $('#vocBanner');
    if (!el) return;
    if (state.vocCat === 'all' || state.vocCat === 'saved') {
      var txt = state.vocCat === 'all' ? t('vocSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">' + (state.vocCat === 'all' ? '📚' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vocCat === 'all' ? t('vocTitle') : t('vocSaved').replace('{n}', vocSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vocCat(state.vocCat);
    if (!c) { el.hidden = true; return; }
    var rows = vocabData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'sand') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(c.desc_en || '') + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vocCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vocCat(it.cat);
    var on = !!state.vocSaved[it.id];
    return '<article class="card voc-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-voc-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big notranslate" lang="tl" translate="no">' + esc(it.w) + ' <span class="voc-pos">' + esc(it.pos) + '</span></div>' +
          '<div class="phonetic notranslate" translate="no">' + esc(it.say) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.w) + '" data-lang="fil-PH" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="meaning notranslate" translate="no">' + esc(vocMeaning(it)) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('tipTag')) + '</span><p class="notranslate" lang="tl" translate="no">' + esc(it.tip) + '</p></div>' +
      '<div class="voc-ex">' +
        '<div class="voc-ex-lbl">' + esc(t('vocExLabel')) + '</div>' +
        '<div class="pat-ex-h notranslate" lang="tl" translate="no">' + esc(it.ex) + '</div>' +
        '<div class="voc-ex-t notranslate" translate="no">' + esc(vocExText(it)) + '</div>' +
        '<div class="actions">' +
          '<button class="act act-primary" type="button" data-speak="' + esc(it.ex) + '" data-lang="fil-PH" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + esc(it.ex) + '" data-lang="fil-PH" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
          '<button class="act act-loop" type="button" data-loop3="' + esc(it.ex) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        '</div>' +
      '</div>' +
      '<div class="actions">' + srsBtnHTML('v:' + it.id) + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vocab">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderVocab() {
    if (!$('#vocList')) return;
    if (!vocabReady()) loadVocabChunks(function () { if (state.tab === 'vocab') renderVocab(); });
    renderVocPills();
    renderVocBanner();
    if (!vocabReady()) {
      var lbox = $('#vocList'), lcount = $('#vocCount'), lhint = $('#vocHint'), lmore = $('#vocMore'), lempty = $('#vocEmpty');
      lbox.innerHTML = '<p class="empty voc-loading">' + esc(t('vocLoading')) + '</p>';
      if (lmore) lmore.hidden = true;
      if (lempty) lempty.hidden = true;
      if (lcount) lcount.textContent = t('vocLoading');
      if (lhint) lhint.textContent = '';
      return;
    }
    var list = vocFiltered();
    var box = $('#vocList'), empty = $('#vocEmpty'), more = $('#vocMore'), count = $('#vocCount'), hint = $('#vocHint');
    var all = vocabData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vocCountOne') : fmt('vocCount', { n: list.length });
    var clr = $('#vocSearchClear');
    if (state.vocQuery.trim()) {
      var inp = $('#vocSearch');
      if (inp && inp.value !== state.vocQuery) inp.value = state.vocQuery;
      if (clr) clr.hidden = false;
    } else if (clr && document.activeElement !== $('#vocSearch')) { clr.hidden = true; }
    var show = list.slice(0, state.vocPage * VOC_PAGE);
    box.innerHTML = show.map(vocCard).join('');
    if (!list.length) {
      empty.hidden = false;
      empty.textContent = state.vocCat === 'saved' && !state.vocQuery.trim() ? t('vocEmptySaved') : state.vocQuery.trim() ? t('vocEmptySearch') : t('vocEmptyCat');
    } else { empty.hidden = true; }
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═══════════════ VIBE SLIDER (100) + RIZZ (30) ═══════════════ */
  function vbFiltered() {
    var items = vibeData().items;
    if (state.vibeCat === 'all') return items;
    if (state.vibeCat === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.cat === state.vibeCat; });
  }
  function renderVibe() {
    if (!$('#panel-vibe')) return;
    var isRizz = state.vibeMode === 'rizz';
    $$('#vibeSeg .seg-btn').forEach(function (b) {
      var on = b.getAttribute('data-vibe-mode') === state.vibeMode;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var titleEl = $('#vibeTitleEl'), subEl = $('#vibeSubEl');
    if (titleEl) titleEl.textContent = isRizz ? t('rizzTitle') : t('vibeTitle');
    if (subEl) subEl.textContent = isRizz ? t('rizzSub') : t('vibeSub');
    var sw = $('#vibeSliderWrap'), rw = $('#rizzWrap');
    if (sw) sw.hidden = isRizz;
    if (rw) rw.hidden = !isRizz;
    if (isRizz) renderRizz(); else renderVibeSlider();
  }
  function renderVibePills() {
    var box = $('#vibePills');
    if (!box) return;
    var items = vibeData().items;
    var html = '<button class="pill' + (state.vibeCat === 'all' ? ' is-active' : '') + '" type="button" data-vb-cat="all">' + esc(fmt('survAll', { n: items.length })) + '</button>';
    vibeData().categories.forEach(function (c) {
      var n = items.filter(function (it) { return it.cat === c.id; }).length;
      html += '<button class="pill' + (state.vibeCat === c.id ? ' is-active' : '') + '" type="button" data-vb-cat="' + esc(c.id) + '">' + esc(c.icon + ' ' + pickL(c, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.vibeCat === 'saved' ? ' is-active' : '') + '" type="button" data-vb-cat="saved">' + esc(fmt('survSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderVibeBanner() {
    var el = $('#vibeBanner');
    if (!el) return;
    if (state.vibeCat === 'all' || state.vibeCat === 'saved') {
      var txt = state.vibeCat === 'all' ? t('vibeSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-coral">' + (state.vibeCat === 'all' ? '🌡️' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.vibeCat === 'all' ? t('vibeTitle') : t('survSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var c = vibeCat(state.vibeCat);
    if (!c) { el.hidden = true; return; }
    var rows = vibeData().items.filter(function (it) { return it.cat === c.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(c.tint || 'coral') + '">' + esc(c.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(c, 'name')) + '</b><small>' + esc(t('vibeSub')) + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function vbLvKey(lv) { return lv === 0 ? 'vibeLvCasual' : lv === 1 ? 'vibeLvPolite' : 'vibeLvFormal'; }
  function vbStage(it, lv) {
    var L = it.levels[lv] || it.levels[1];
    return '<div class="vb-lv-tag">' + esc(t(vbLvKey(lv))) + '</div>' +
      '<div class="vb-jp notranslate" lang="tl" translate="no">' + esc(L.t) + '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('vibeTag')) + '</span><p class="notranslate" lang="tl" translate="no">' + esc(L.note) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(L.t) + '" data-lang="fil-PH" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(L.t) + '" data-lang="fil-PH" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(L.t) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
      '</div>';
  }
  function vibeCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var c = vibeCat(it.cat);
    var lv = state.vibeSel[it.id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    var stops = [0, 1, 2].map(function (i) {
      var onLv = i === lv;
      return '<button class="vb-stop vb-s' + i + (onLv ? ' is-active' : '') + '" type="button" data-vb-set="' + esc(it.id) + '" data-vb-lv="' + i + '" aria-pressed="' + onLv + '">' +
        '<span class="vbs-name">' + esc(t(vbLvKey(i))) + '</span>' +
        '<span class="vbs-sub">' + esc(t(i === 0 ? 'vibeLvCasualSub' : i === 1 ? 'vibeLvPoliteSub' : 'vibeLvFormalSub')) + '</span></button>';
    }).join('');
    return '<article class="card vb-card vb-lv' + lv + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip cat-chip">' + esc(c ? c.icon + ' ' + pickL(c, 'name') : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="vb-scene notranslate" lang="tl" translate="no">' + esc(it.scene) + '</div>' +
      '<div class="vb-slider-row"><input class="vb-range" type="range" min="0" max="2" step="1" value="' + lv + '" data-vb-range="' + esc(it.id) + '" aria-label="' + esc(t('vibeSliderAria')) + '" aria-valuetext="' + esc(t(vbLvKey(lv))) + '"></div>' +
      '<div class="vb-stops">' + stops + '</div>' +
      '<div class="vb-stage">' + vbStage(it, lv) + '</div>' +
      '<div class="actions">' + srsBtnHTML('vb:' + it.id) + '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="vibe">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function updateVibeCard(id) {
    var card = document.querySelector('.vb-card[data-id="' + id + '"]');
    if (!card) return;
    var it = vbById(id);
    if (!it) return;
    var lv = state.vibeSel[id];
    if (lv !== 0 && lv !== 1 && lv !== 2) lv = 1;
    card.classList.remove('vb-lv0', 'vb-lv1', 'vb-lv2');
    card.classList.add('vb-lv' + lv);
    $$('.vb-stop', card).forEach(function (b) {
      var on = parseInt(b.getAttribute('data-vb-lv'), 10) === lv;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var rng = $('.vb-range', card);
    if (rng) { rng.value = lv; rng.setAttribute('aria-valuetext', t(vbLvKey(lv))); }
    var stage = $('.vb-stage', card);
    if (stage) stage.innerHTML = vbStage(it, lv);
  }
  function renderVibeSlider() {
    if (!$('#vibeList')) return;
    renderVibePills();
    renderVibeBanner();
    var list = vbFiltered();
    var box = $('#vibeList'), empty = $('#vibeEmpty'), more = $('#vibeMore'), count = $('#vibeCount'), hint = $('#vibeHint');
    var all = vibeData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('vibeCountOne') : fmt('vibeCount', { n: list.length });
    var show = list.slice(0, state.vibePage * VB_PAGE);
    box.innerHTML = show.map(vibeCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.vibeCat === 'saved' ? t('survEmptySaved') : t('vibeEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }
  function rizzFiltered() {
    var items = rizzData().items;
    if (state.rizzGroup === 'all') return items;
    if (state.rizzGroup === 'saved') return items.filter(function (it) { return !!state.vbSaved[it.id]; });
    return items.filter(function (it) { return it.group === state.rizzGroup; });
  }
  function renderRizzPills() {
    var box = $('#rizzPills');
    if (!box) return;
    var items = rizzData().items;
    var html = '<button class="pill' + (state.rizzGroup === 'all' ? ' is-active' : '') + '" type="button" data-rizz-group="all">' + esc(fmt('rizzAll', { n: items.length })) + '</button>';
    rizzData().groups.forEach(function (g) {
      var n = items.filter(function (it) { return it.group === g.id; }).length;
      html += '<button class="pill' + (state.rizzGroup === g.id ? ' is-active' : '') + '" type="button" data-rizz-group="' + esc(g.id) + '">' + esc(g.icon + ' ' + pickL(g, 'name')) + ' · ' + n + '</button>';
    });
    html += '<button class="pill pill-saved' + (state.rizzGroup === 'saved' ? ' is-active' : '') + '" type="button" data-rizz-group="saved">' + esc(fmt('rizzSaved', { n: vbSavedCount() })) + '</button>';
    box.innerHTML = html;
  }
  function renderRizzBanner() {
    var el = $('#rizzBanner');
    if (!el) return;
    if (state.rizzGroup === 'all' || state.rizzGroup === 'saved') {
      var txt = state.rizzGroup === 'all' ? t('rizzSub') : t('catSavedDesc');
      el.hidden = false; el.className = 'cat-banner';
      el.innerHTML = '<span class="cat-ico tint-pink">' + (state.rizzGroup === 'all' ? '💘' : '⭐') + '</span><div class="cat-txt"><b>' + esc(state.rizzGroup === 'all' ? t('rizzTitle') : t('rizzSaved').replace('{n}', vbSavedCount())) + '</b><small>' + esc(txt) + '</small></div>';
      return;
    }
    var g = rizzGroup(state.rizzGroup);
    if (!g) { el.hidden = true; return; }
    var rows = rizzData().items.filter(function (it) { return it.group === g.id; });
    var s = rows.filter(function (it) { return it.tier === 'sample'; }).length;
    el.hidden = false; el.className = 'cat-banner';
    el.innerHTML = '<span class="cat-ico tint-' + esc(g.tint || 'pink') + '">' + esc(g.icon) + '</span><div class="cat-txt"><b>' + esc(pickL(g, 'name')) + '</b><small>' + esc(g.desc_en || '') + '</small></div><span class="cat-free">' + rows.length + ' · ' + s + ' ' + esc(t('sample')) + '</span>';
  }
  function rizzCard(it) {
    var locked = it.tier === 'pro' && !isPro();
    var g = rizzGroup(it.group);
    var on = !!state.vbSaved[it.id];
    var num = it.id.split('-').pop();
    return '<article class="card rz-card' + (locked ? ' is-locked' : '') + '" data-id="' + esc(it.id) + '">' +
      '<div class="card-top">' +
        '<span class="chip rz-group-chip">' + esc(g ? g.icon + ' ' + pickL(g, 'name') : '') + '</span>' +
        '<span class="chip pat-num">#' + esc(num) + '</span>' +
        (it.tier === 'sample'
          ? '<span class="sample-badge">' + esc(t('sample')) + '</span>'
          : '<span class="pro-badge">👑 ' + esc(t('pro')) + '</span>') +
        '<button class="star-btn' + (on ? ' is-on' : '') + '" type="button" data-vb-star="' + esc(it.id) + '" aria-pressed="' + on + '" aria-label="' + esc(on ? t('starAriaOn') : t('starAria')) + '">' + (on ? '★' : '☆') + '</button>' +
      '</div>' +
      '<div class="jp-row">' +
        '<div class="jp-main">' +
          '<div class="jp-big rz-jp notranslate" lang="tl" translate="no">' + esc(it.line) + '</div>' +
        '</div>' +
        '<button class="speak-big" type="button" data-speak="' + esc(it.line) + '" data-lang="fil-PH" data-rate="1" data-pulse="1" aria-label="Listen">🔊</button>' +
      '</div>' +
      '<div class="tip-box"><span class="tip-tag">' + esc(t('rizzTip')) + '</span><p class="notranslate" lang="tl" translate="no">' + esc(it.use) + '</p></div>' +
      '<div class="actions">' +
        '<button class="act act-primary" type="button" data-speak="' + esc(it.line) + '" data-lang="fil-PH" data-rate="1" data-pulse="1">🔊 ' + esc(t('listen')) + '</button>' +
        '<button class="act act-soft" type="button" data-speak="' + esc(it.line) + '" data-lang="fil-PH" data-rate="0.8" data-pulse="1">🐢 ' + esc(t('slow')) + '</button>' +
        '<button class="act act-loop" type="button" data-loop3="' + esc(it.line) + '" aria-label="' + esc(t('loop3Aria')) + '">' + esc(t('loop3')) + '</button>' +
        srsBtnHTML('rz:' + it.id) +
      '</div>' +
      (locked ? '<button class="lock-row" type="button" data-pro="rizz">' + esc(t('survLock')) + ' <span class="lock-arrow">›</span></button>' : '') +
    '</article>';
  }
  function renderRizz() {
    if (!$('#rizzList')) return;
    renderRizzPills();
    renderRizzBanner();
    var list = rizzFiltered();
    var box = $('#rizzList'), empty = $('#rizzEmpty'), more = $('#rizzMore'), count = $('#rizzCount'), hint = $('#rizzHint');
    var all = rizzData().items, sCount = tierCount(all);
    if (hint) hint.textContent = fmt('metaHint', { s: sCount, p: all.length - sCount });
    if (count) count.textContent = list.length === 1 ? t('rizzCountOne') : fmt('rizzCount', { n: list.length });
    var show = list.slice(0, state.rizzPage * RZ_PAGE);
    box.innerHTML = show.map(rizzCard).join('');
    if (!list.length) { empty.hidden = false; empty.textContent = state.rizzGroup === 'saved' ? t('survEmptySaved') : t('rizzEmpty'); }
    else empty.hidden = true;
    if (more) {
      var left = list.length - show.length;
      if (left > 0) { more.hidden = false; more.textContent = fmt('survMore', { n: left }); }
      else more.hidden = true;
    }
  }

  /* ═════════════ 🔥 Daily 3-Min Quest + Flame Calendar · 🔁 Review Notebook (SRS 1·3·7·14) · 🌡️ Vibe Lab Quiz — 100% original MalPop UI ═════════════
     · Quest: localStorage malpop_tl_quest_v2 {date, listen, save, quiz, done[], streak, best, calendar:{YYYY-MM-DD:1|2}, freezes, freezeWeek}
       Missions: listen 3× · bookmark/review 1 · finish 1 quiz. Missing ONE day is bridged automatically by the weekly
       "flame freeze" (1 per week, refilled every Monday); otherwise the streak simply starts again — no punishment, no energy.
     · Review Notebook: localStorage malpop_tl_srs_v1 {items:{id:{box,due,wrong,right,seen,ko,rom,meaning,src}}, day:{date,count}}
       Spacing 1 → 3 → 7 → 14 days. Correct → next stage; wrong → back to 1 day. Free 10 reviews a day, unlimited with Pro.
     · Vibe Lab Quiz: 🌡️ active quiz built from the 100 Vibe sets (data-vibe.js).
       5 questions a day → 3 choices (temperature or sentence) → wrong answer explains why, 1.0x / 0.8x listen,
       3-temperature comparison, ⭐ save this set, and the missed sentence lands in the Review Notebook.
       Pro unlocks unlimited rounds across all 50 situations. */
  var LS_QUEST = LS.quest;
  var LS_SRS = LS.srs;
  var LS_TQ = LS.tq;
  var SRS_DAYS = [1, 3, 7, 14];
  var SRS_FREE_PER_DAY = 10;
  var TQ_DAILY = 5;
  var TONE_LEVELS = ['casual', 'polite', 'formal'];
  var TONE_ICONS = ['😎', '🙂', '🎩'];
  var TONE_KO = ['casual', 'polite', 'formal'];
  var questState = null;
  var srsState = null;
  var srsSession = null;
  var tqState = null;

  /* ── date helpers (local calendar days, YYYY-MM-DD) ── */
  function ymdShift(s, n) {
    var p = String(s).split('-');
    var d = new Date(+p[0], (+p[1]) - 1, +p[2]);
    d.setDate(d.getDate() + n);
    return dayStr(d);
  }
  function weekStartStr(d) {
    var x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
    x.setDate(x.getDate() - ((x.getDay() + 6) % 7)); /* Monday = 0 */
    return dayStr(x);
  }

  /* ───────── 🔥 Daily 3-Min Quest + Flame Calendar ───────── */
  function readQuest() {
    var q = null;
    try { q = JSON.parse(store.get(LS_QUEST) || 'null'); } catch (e) { q = null; }
    if (!q || typeof q !== 'object') q = {};
    q.date = typeof q.date === 'string' ? q.date : todayStr();
    q.listen = Math.max(0, Number(q.listen) || 0);
    q.save = Number(q.save) ? 1 : 0;
    q.quiz = Number(q.quiz) ? 1 : 0;
    q.calendar = (q.calendar && typeof q.calendar === 'object') ? q.calendar : {};
    q.freezes = (q.freezes === 0) ? 0 : 1;
    q.freezeWeek = typeof q.freezeWeek === 'string' ? q.freezeWeek : '';
    q.streak = Math.max(0, Number(q.streak) || 0);
    q.best = Math.max(0, Number(q.best) || 0);
    return q;
  }
  function questDoneList(q) {
    var a = [];
    if (q.listen >= 3) a.push('listen');
    if (q.save >= 1) a.push('save');
    if (q.quiz >= 1) a.push('quiz');
    return a;
  }
  function questCalcStreak(cal, today) {
    var count = 0, cur = today, guard = 0;
    if (cal[today] !== 1) cur = ymdShift(today, -1); /* today not finished yet → count the chain ending yesterday */
    while (guard++ < 400) {
      var v = cal[cur];
      if (v === 1) count += 1;
      else if (v === 2) { /* frozen day — bridges the chain without adding a day */ }
      else break;
      cur = ymdShift(cur, -1);
    }
    return count;
  }
  function questSettle(q) {
    var now = new Date(), today = todayStr(), wk = weekStartStr(now);
    if (q.freezeWeek !== wk) { q.freezes = 1; q.freezeWeek = wk; } /* weekly automatic refill (every Monday) */
    if (q.date !== today) { q.date = today; q.listen = 0; q.save = 0; q.quiz = 0; }
    /* one missed day (yesterday) is protected automatically when a freeze is available and a streak is alive */
    var yest = ymdShift(today, -1);
    if (q.calendar[today] !== 1 && q.calendar[yest] !== 1 && q.calendar[yest] !== 2) {
      var before = q.calendar[ymdShift(today, -2)];
      if ((before === 1 || before === 2) && q.freezes > 0) { q.calendar[yest] = 2; q.freezes = 0; }
    }
    q.streak = questCalcStreak(q.calendar, today);
    q.best = Math.max(q.best || 0, q.streak);
    return q;
  }
  function questLoad() { questState = questSettle(readQuest()); return questState; }
  function questPersist() { store.set(LS_QUEST, JSON.stringify(questState)); }
  function questStep(kind) {
    if (kind !== 'listen' && kind !== 'save' && kind !== 'quiz') return;
    var q = questLoad();
    var changed = false;
    if (kind === 'listen') { if (q.listen < 3) { q.listen += 1; changed = true; } }
    else if (kind === 'save') { if (q.save < 1) { q.save = 1; changed = true; } }
    else if (kind === 'quiz') { if (q.quiz < 1) { q.quiz = 1; changed = true; } }
    if (!changed) return;
    var today = todayStr();
    var justDone = false;
    if (questDoneList(q).length >= 3 && q.calendar[today] !== 1) {
      q.calendar[today] = 1;
      q.streak = questCalcStreak(q.calendar, today);
      q.best = Math.max(q.best || 0, q.streak);
      justDone = true;
    } else if (q.calendar[today] !== 1) {
      q.streak = questCalcStreak(q.calendar, today);
    }
    questState = q;
    questPersist();
    renderQuest();
    updateStreakBadge();
    if (justDone) { showToast(t('questDoneMsg')); launchConfetti(); }
  }
  function questStepHTML(ico, label, num, ok, goTab) {
    /* NBSP-bind the trailing "word + number" unit so it never splits mid-unit ("복습 1회" → never "복습 1" / "회") */
    var kept = String(label).replace(/ (\S+)$/, '\u00a0$1');
    return '<button class="quest-step' + (ok ? ' is-done' : '') + '" type="button" data-quest-go="' + esc(goTab) + '" aria-pressed="' + (ok ? 'true' : 'false') + '">' +
      '<span class="qs-ico" aria-hidden="true">' + (ok ? '✅' : ico) + '</span>' +
      '<span class="qs-txt">' + esc(kept) + '</span>' +
      '<span class="qs-num">' + esc(num) + '</span>' +
    '</button>';
  }
  function renderQuest() {
    var box = $('#questBar');
    if (!box) return;
    var q = questLoad();
    questPersist();
    box.setAttribute('aria-label', t('questAria'));
    var done = questDoneList(q).length;
    var complete = done >= 3;
    var pct = Math.round((done / 3) * 100);
    var today = todayStr();
    var streakTxt = q.streak > 0 ? fmt(t('questStreak'), { n: q.streak }) : t('questStreakZero');
    var dueN = srsDueList().length;
    var dueTxt = dueN > 0 ? fmt(t('questSrsDue'), { n: dueN }) : t('questNoDue');
    var week = t('questDays').split(',');
    var mon = weekStartStr(new Date());
    var daysHTML = '';
    for (var i = 0; i < 7; i++) {
      var ds = ymdShift(mon, i);
      var v = q.calendar[ds];
      var isToday = ds === today;
      var future = ds > today;
      var cls = 'quest-day' + (isToday ? ' is-today' : '') + (v === 1 ? ' is-done' : '') + (v === 2 ? ' is-frozen' : '') + (future ? ' is-future' : '');
      var ico = v === 1 ? '🔥' : v === 2 ? '🧊' : isToday ? '✨' : '·';
      daysHTML += '<div class="' + cls + '" data-date="' + ds + '">' +
        '<span class="qd-w">' + esc(week[i] || '') + '</span>' +
        '<span class="qd-n">' + esc(String(Number(ds.slice(8)))) + '</span>' +
        '<span class="qd-ico" aria-hidden="true">' + ico + '</span>' +
      '</div>';
    }
    box.classList.toggle('is-complete', complete);
    box.innerHTML =
      '<div class="quest-top">' +
        '<span class="quest-title">' + esc(t('questTitle')) + '</span>' +
        '<span class="quest-badges">' +
          '<span class="quest-streak" id="questStreak">' + esc(streakTxt) + '</span>' +
          '<span class="quest-freeze" id="questFreeze" title="' + esc(t('questFreezeTitle')) + '" aria-label="' + esc(t('questFreezeTitle')) + '">🧊 ' + q.freezes + '</span>' +
          '<span class="quest-prog' + (complete ? ' is-done' : '') + '" id="questProgress">' + esc(fmt(t('questProgress'), { n: done })) + '</span>' +
        '</span>' +
      '</div>' +
      '<div class="quest-bar" role="progressbar" aria-valuemin="0" aria-valuemax="3" aria-valuenow="' + done + '" aria-label="' + esc(t('questTitle')) + '"><span style="width:' + pct + '%"></span></div>' +
      '<div class="quest-steps">' +
        questStepHTML('🔊', t('questListen'), Math.min(q.listen, 3) + '/3', q.listen >= 3, 'pron') +
        questStepHTML('🔖', t('questSave'), q.save >= 1 ? '1/1' : '0/1', q.save >= 1, 'vocab') +
        questStepHTML('🎮', t('questQuiz'), q.quiz >= 1 ? '1/1' : '0/1', q.quiz >= 1, 'quiz') +
      '</div>' +
      '<div class="quest-actions">' +
        '<button class="quest-act quest-act-tone" type="button" data-open-vibelab="1">' + esc(t('questToneBtn')) + '</button>' +
        '<button class="quest-act quest-act-srs" type="button" data-open-srs="1">' + esc(t('questSrsBtn')) +
          '<span class="quest-srs-badge' + (dueN ? ' is-on' : '') + '" id="questSrsBadge">' + esc(dueTxt) + '</span></button>' +
      '</div>' +
      '<div class="quest-week" id="questWeek" role="group" aria-label="' + esc(t('questWeekAria')) + '">' + daysHTML + '</div>' +
      (complete ? '<p class="quest-done" id="questDoneMsg">🎉 ' + esc(t('questDoneMsg').replace(/^🎉\s*/, '')) + '</p>' : '');
  }

  /* ───────── 🔁 Review Notebook — spaced repetition (1 · 3 · 7 · 14 days) ───────── */
  function readSrs() {
    var raw = null;
    try { raw = JSON.parse(store.get(LS_SRS) || 'null'); } catch (e) { raw = null; }
    var out = { items: {}, day: { date: todayStr(), count: 0 } };
    if (raw && raw.items && typeof raw.items === 'object') out.items = raw.items;
    if (raw && raw.day && raw.day.date === todayStr()) out.day = { date: raw.day.date, count: Math.max(0, Number(raw.day.count) || 0) };
    return out;
  }
  function srsLoad() { srsState = readSrs(); return srsState; }
  function srsPersist() { store.set(LS_SRS, JSON.stringify(srsState)); }
  function srsHas(id) {
    if (!srsState) srsLoad();
    return !!(srsState.items && srsState.items[id]);
  }
  function srsDueList() {
    if (!srsState) srsLoad();
    var today = todayStr();
    var out = [];
    Object.keys(srsState.items).forEach(function (id) {
      var it = srsState.items[id];
      if (it && it.due && it.due <= today) {
        var o = {};
        for (var k in it) o[k] = it[k];
        o.id = id;
        out.push(o);
      }
    });
    out.sort(function (a, b) {
      if (a.due !== b.due) return a.due < b.due ? -1 : 1;
      return (Number(a.added) || 0) - (Number(b.added) || 0);
    });
    return out;
  }
  function srsSrcLabel(src) {
    var map = { pron: 'srcPron', vocab: 'srcVocab', survival: 'srcSurvival', patterns: 'srcPatterns', vibe: 'srcVibe', rizz: 'srcRizz', regional: 'srcRegional', textbook: 'srcTextbook', quiz: 'srcQuiz', business: 'srcBusiness', humor: 'srcHumor', literal: 'srcLiteral', connectors: 'srcConnectors' };
    return t(map[src] || 'srcQuiz');
  }
  /* resolve a card / example / vibe set into a Review Notebook snapshot ({id, ko: front, rom, meaning, src}) */
  function srsSnapshot(key) {
    var p = String(key || '').split(':');
    var kind = p[0];
    if (kind === 's') {
      var sit = null; survival().items.forEach(function (x) { if (x.id === p[1]) sit = x; });
      if (!sit) return null;
      return { id: key, ko: sit.en, rom: '', meaning: sit.tip, src: 'survival' };
    }
    if (kind === 'p') {
      var pit = patById(p[1]);
      var pex = pit && pit.ex ? (pit.ex[Number(p[2]) || 0] || pit.ex[0]) : null;
      if (!pex) return null;
      return { id: key, ko: pex.h, rom: '', meaning: pex.n, src: 'patterns' };
    }
    if (kind === 'v') {
      var vit = vocById(p[1]);
      if (!vit) return null;
      return { id: key, ko: vit.w, rom: vit.say, meaning: vocMeaning(vit), src: 'vocab' };
    }
    if (kind === 'vb') {
      var vbit = vbById(p[1]);
      if (!vbit) return null;
      var lv = vbit.levels[1] || vbit.levels[0];
      return { id: key, ko: lv.t, rom: '', meaning: lv.note, src: 'vibe' };
    }
    if (kind === 'rg') {
      var rit = null; regionalData().items.forEach(function (x) { if (x.id === p[1]) rit = x; });
      if (!rit) return null;
      return { id: key, ko: rit.other, rom: '', meaning: rit.us + ' — ' + rit.note, src: 'regional' };
    }
    if (kind === 'tb') {
      var tit = null; textbookData().items.forEach(function (x) { if (x.id === p[1]) tit = x; });
      if (!tit) return null;
      return { id: key, ko: tit.real, rom: '', meaning: tit.textbook + ' (textbook) — ' + tit.note, src: 'textbook' };
    }
    if (kind === 'rz') {
      var zit = rzById(p[1]);
      if (!zit) return null;
      return { id: key, ko: zit.line, rom: '', meaning: zit.use, src: 'rizz' };
    }
    if (kind === 'pr') {
      var prit = pronById(p[1]);
      if (!prit) return null;
      return { id: key, ko: prit.head, rom: prit.say, meaning: prit.tip + ' (' + prit.ipa + ')', src: 'pron' };
    }
    if (kind === 'bz') {
      var bit = null; businessData().items.forEach(function (x) { if (x.id === p[1]) bit = x; });
      if (!bit) return null;
      return { id: key, ko: bit.en, rom: '', meaning: bit.tip, src: 'business' };
    }
    if (kind === 'hm') {
      var hit = null; humorData().items.forEach(function (x) { if (x.id === p[1]) hit = x; });
      if (!hit) return null;
      return { id: key, ko: hit.en, rom: '', meaning: hit.real + ' (' + hit.literal + ')', src: 'humor' };
    }
    if (kind === 'lt') {
      var lit = null; literalData().items.forEach(function (x) { if (x.id === p[1]) lit = x; });
      if (!lit) return null;
      return { id: key, ko: lit.right, rom: '', meaning: '❌ ' + lit.wrong + ' — ' + lit.why, src: 'literal' };
    }
    if (kind === 'gw') {
      var gwen = null; connectorsData().items.forEach(function (x) { if (x.id === p[1]) gwen = x; });
      if (!gwen) return null;
      return { id: key, ko: gwen.ex, rom: '', meaning: gwen.en + ' — ' + connEasyText(gwen), src: 'connectors' };
    }
    return null;
  }
  function srsDisplay(item) {
    if (!item) return item;
    var fresh = srsSnapshot(item.id);
    if (fresh && fresh.ko) return fresh;
    return item;
  }
  function refreshSrsButtons() {
    $$('[data-srs-add]').forEach(function (b) {
      var on = srsHas(b.getAttribute('data-srs-add'));
      b.classList.toggle('is-added', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? t('srsAdded') : t('srsAdd');
    });
  }
  function srsAdd(snap, opts) {
    opts = opts || {};
    if (!snap || !snap.id || !snap.ko) return false;
    var s = srsLoad();
    var today = todayStr();
    var cur = s.items[snap.id];
    if (cur) {
      if (opts.wrong) {
        cur.box = 0;
        cur.due = ymdShift(today, SRS_DAYS[0]);
        cur.wrong = (Number(cur.wrong) || 0) + 1;
        cur.ko = snap.ko; cur.rom = snap.rom || ''; cur.meaning = snap.meaning || ''; cur.src = snap.src || cur.src;
        srsPersist();
        refreshSrsButtons();
        renderQuest();
        if (opts.toast !== false) showToast(opts.toast || t('srsToast'));
        questStep('save');
        return true;
      }
      if (opts.toast !== false) showToast(t('srsAlready'));
      return false;
    }
    s.items[snap.id] = {
      ko: snap.ko, rom: snap.rom || '', meaning: snap.meaning || '', src: snap.src || 'quiz',
      box: 0, due: ymdShift(today, SRS_DAYS[0]),
      wrong: opts.wrong ? 1 : 0, right: 0, seen: 0, added: Date.now()
    };
    srsPersist();
    refreshSrsButtons();
    renderQuest();
    if (opts.toast !== false) showToast(opts.toast || t('srsToast'));
    questStep('save');
    return true;
  }
  function srsAddFromKey(key) {
    var snap = srsSnapshot(key);
    if (!snap) return;
    srsAdd(snap, {});
  }
  function openSrs() {
    if (!$('#proModal').hidden) closeModal('proModal');
    if (!$('#vibeLabModal').hidden) closeModal('vibeLabModal');
    stopLoop(true);
    var s = srsLoad();
    var due = srsDueList();
    var pro = isPro();
    var left = pro ? due.length : Math.max(0, SRS_FREE_PER_DAY - (s.day.count || 0));
    srsSession = {
      queue: due.slice(0, left), idx: 0, revealed: false, rated: null, nextDays: 0,
      reviewed: 0, correct: 0, totalDue: due.length, limited: !pro && due.length > left,
      limitHit: due.length > 0 && left === 0, done: false
    };
    $('#srsModal').hidden = false;
    document.body.classList.add('modal-open');
    renderSrs();
    if (!vocabReady()) loadVocabChunks(function () { if (!$('#srsModal').hidden) renderSrs(); });
    var c = $('#srsModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function srsRate(ok) {
    if (!srsSession || srsSession.rated !== null) return;
    var cur = srsSession.queue[srsSession.idx];
    if (!cur) return;
    var s = srsLoad();
    var it = s.items[cur.id];
    if (!it) return;
    var today = todayStr();
    it.seen = (Number(it.seen) || 0) + 1;
    if (ok) {
      it.right = (Number(it.right) || 0) + 1;
      it.box = Math.min((Number(it.box) || 0) + 1, SRS_DAYS.length - 1);
      it.due = ymdShift(today, SRS_DAYS[it.box]);
    } else {
      it.wrong = (Number(it.wrong) || 0) + 1;
      it.box = 0;
      it.due = ymdShift(today, SRS_DAYS[0]);
    }
    s.day = { date: today, count: (s.day.count || 0) + 1 };
    srsPersist();
    srsSession.rated = ok ? 'good' : 'bad';
    srsSession.nextDays = SRS_DAYS[it.box];
    srsSession.reviewed += 1;
    if (ok) srsSession.correct += 1;
    renderSrs();
    refreshSrsButtons();
    renderQuest();
    questStep('save');
  }
  function srsNext() {
    if (!srsSession || srsSession.rated === null) return;
    if (srsSession.idx + 1 < srsSession.queue.length) {
      srsSession.idx += 1; srsSession.revealed = false; srsSession.rated = null;
      renderSrs();
      return;
    }
    srsSession.done = true;
    renderSrs();
  }
  function renderSrs() {
    var host = $('#srsStage');
    if (!host || !srsSession) return;
    var ss = srsSession;
    if (ss.queue.length === 0 && !ss.done) {
      if (ss.limitHit) {
        host.innerHTML = '<div class="srs-empty">' +
          '<div class="srs-empty-ico" aria-hidden="true">🧊</div>' +
          '<h3>' + esc(fmt(t('srsDue'), { n: ss.totalDue })) + '</h3>' +
          '<p>' + esc(fmt(t('srsLimit'), { n: SRS_FREE_PER_DAY })) + '</p>' +
          '<button class="btn-primary" type="button" data-pro-open="srs"><span aria-hidden="true">👑</span> MalPop Pro</button>' +
          '<button class="btn-secondary" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
        '</div>';
      } else {
        host.innerHTML = '<div class="srs-empty">' +
          '<div class="srs-empty-ico" aria-hidden="true">🔁</div>' +
          '<h3>' + esc(t('srsEmptyTitle')) + '</h3>' +
          '<p>' + esc(t('srsEmptyBody')) + '</p>' +
          '<button class="btn-secondary" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
        '</div>';
      }
      return;
    }
    if (ss.done) {
      var extra = ss.totalDue > ss.queue.length && !isPro()
        ? '<p class="srs-limit-note">' + esc(fmt(t('srsLimit'), { n: ss.reviewed })) + '</p>' +
          '<button class="btn-primary" type="button" data-pro-open="srs"><span aria-hidden="true">👑</span> MalPop Pro</button>'
        : '<button class="btn-secondary" type="button" data-srs-reopen="1">' + esc(t('srsMore')) + '</button>';
      host.innerHTML = '<div class="srs-done">' +
        '<div class="srs-done-emoji" aria-hidden="true">🎉</div>' +
        '<h3>' + esc(t('srsDoneTitle')) + '</h3>' +
        '<p>' + esc(fmt(t('srsDoneBody'), { n: ss.reviewed })) + '</p>' +
        '<div class="srs-done-actions">' + extra + '</div>' +
        '<button class="btn-ink" type="button" data-close="srsModal">' + esc(t('srsClose')) + '</button>' +
      '</div>';
      return;
    }
    var cur = ss.queue[ss.idx];
    var d = srsDisplay(cur);
    var front = esc(d.ko || '');
    var totalNote = fmt(t('srsTotal'), { n: Object.keys(srsState.items).length });
    var top = '<div class="srs-top">' +
        '<span class="srs-prog" id="srsProgress">' + esc(fmt(t('srsProgress'), { i: ss.idx + 1, n: ss.queue.length })) + '</span>' +
        '<span class="srs-total">' + esc(totalNote) + '</span>' +
      '</div>' +
      '<div class="srs-card">' +
        '<div class="srs-card-top">' +
          '<span class="chip srs-src">' + esc(srsSrcLabel(d.src)) + '</span>' +
          '<span class="chip pat-num">' + esc(fmt(t('srsStep'), { b: Math.min((Number(cur.box) || 0) + 1, SRS_DAYS.length), d: SRS_DAYS[Math.min((Number(cur.box) || 0) + 1, SRS_DAYS.length - 1)] })) + '</span>' +
        '</div>' +
        '<h3 class="srs-ko notranslate" lang="tl" translate="no">' + front + '</h3>' +
        '<div class="srs-listen">' +
          '<button class="act act-primary" type="button" data-speak="' + front + '" data-rate="1">' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + front + '" data-rate="0.8">' + esc(t('slow')) + '</button>' +
        '</div>';
    if (!ss.revealed) {
      top += '<p class="srs-hint">' + esc(t('srsFront')) + '</p>' +
        '<button class="btn-primary big" type="button" data-srs-show="1">' + esc(t('srsShow')) + '</button>';
    } else {
      top += (d.rom ? '<p class="srs-rom phonetic notranslate" translate="no">' + esc(d.rom) + '</p>' : '') +
        '<p class="srs-mean notranslate" translate="no">' + esc(d.meaning || '') + '</p>';
      if (ss.rated === null) {
        top += '<div class="srs-rate">' +
          '<button class="btn-primary" type="button" data-srs-good="1">' + esc(t('srsGood')) + '</button>' +
          '<button class="btn-secondary" type="button" data-srs-bad="1">' + esc(t('srsForgot')) + '</button>' +
        '</div>';
      } else {
        top += '<p class="srs-fb ' + (ss.rated === 'good' ? 'is-good' : 'is-bad') + '" id="srsFb">' +
          esc(ss.rated === 'good' ? fmt(t('srsNext'), { n: ss.nextDays }) : t('srsWrongNote')) + '</p>' +
          '<button class="btn-primary big" type="button" data-srs-next="1">' + esc(t('tqNext')) + '</button>';
      }
    }
    top += '</div>';
    host.innerHTML = top;
  }

  /* ───────── 🌡️ Vibe Lab Quiz — active quiz on the 100 Vibe sets ───────── */
  function toneSets() { return vibeData().items; }
  function toneById(id) { return vbById(id); }
  function ensureTone(cb) { if (cb) cb(); }
  function toneLvName(lv) { return t(lv === 0 ? 'vibeLvCasual' : lv === 1 ? 'vibeLvPolite' : 'vibeLvFormal'); }
  function toneLvSub(lv) { return t(lv === 0 ? 'vibeLvCasualSub' : lv === 1 ? 'vibeLvPoliteSub' : 'vibeLvFormalSub'); }
  function toneCatLabel(cid) { var c = vibeCat(cid); return (c ? c.icon : '🌡️') + ' ' + (c ? pickL(c, 'name') : cid); }
  function tqHash(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function tqRng(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function tqShuffle(arr, rng) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(rng() * (i + 1));
      var x = a[i]; a[i] = a[j]; a[j] = x;
    }
    return a;
  }
  function readTqDay() {
    var d = null;
    try { d = JSON.parse(store.get(LS_TQ) || 'null'); } catch (e) { d = null; }
    if (d && d.date === todayStr()) {
      return { date: d.date, count: Math.max(0, Number(d.count) || 0), correct: Math.max(0, Number(d.correct) || 0), best: Math.max(0, Number(d.best) || 0) };
    }
    return { date: todayStr(), count: 0, correct: 0, best: 0 };
  }
  function writeTqDay(d) { store.set(LS_TQ, JSON.stringify(d)); }
  function tqBuildQueue(practice) {
    var sets = toneSets();
    if (!sets.length) return [];
    var seedStr = todayStr() + (practice ? ':p' + Date.now() + Math.floor(Math.random() * 1e6) : '');
    var rng = tqRng(tqHash(seedStr));
    var idxs = [];
    for (var i = 0; i < sets.length; i++) idxs.push(i);
    idxs = tqShuffle(idxs, rng);
    var out = [];
    for (var k = 0; k < TQ_DAILY; k++) {
      var set = sets[idxs[k % idxs.length]];
      var mode = (k % 2 === 0) ? 'temp' : 'say';
      var target = Math.floor(rng() * 3) % 3;
      var opts = mode === 'say' ? tqShuffle([0, 1, 2], rng) : [0, 1, 2];
      out.push({ set: set, mode: mode, target: target, opts: opts, key: set.id + ':' + target });
    }
    return out;
  }
  function tqOptionLevel(q, i) { return q.mode === 'say' ? q.opts[i] : i; }
  function tqIsCorrect(q, i) { return tqOptionLevel(q, i) === q.target; }
  function tqSnapshot(q) {
    var part = (q.set.levels || [])[q.target] || {};
    return { id: 'vb:' + q.set.id + ':' + TONE_LEVELS[q.target], ko: part.t || '', rom: '', meaning: part.note || '', src: 'vibe' };
  }
  function openVibeLab() {
    ensureTone(function () { tqStart(false); });
  }
  function tqStart(practice) {
    if (!$('#srsModal').hidden) closeModal('srsModal');
    if (!$('#proModal').hidden) closeModal('proModal');
    stopLoop(true);
    var day = readTqDay();
    var pro = isPro();
    if (!pro && !practice && day.count >= TQ_DAILY) {
      tqState = { gated: true, practice: false, day: day };
    } else {
      var isPractice = !!practice || (pro && day.count >= TQ_DAILY);
      var queue = tqBuildQueue(isPractice);
      var startIdx = (!isPractice && day.count < TQ_DAILY) ? Math.min(day.count, Math.max(0, queue.length - 1)) : 0;
      tqState = {
        gated: false, practice: isPractice, queue: queue, idx: startIdx, picked: -1, answered: false,
        correct: (!isPractice ? day.correct : 0), saved: {}, done: false, day: day
      };
    }
    $('#vibeLabModal').hidden = false;
    document.body.classList.add('modal-open');
    renderTq();
    var c = $('#vibeLabModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function tqPick(i) {
    if (!tqState || tqState.gated || tqState.done || tqState.answered) return;
    var q = tqState.queue[tqState.idx];
    if (!q || i < 0 || i > 2) return;
    var ok = tqIsCorrect(q, i);
    tqState.picked = i;
    tqState.answered = true;
    if (ok) tqState.correct += 1;
    if (!tqState.practice) {
      var day = readTqDay();
      day.count += 1;
      if (ok) day.correct += 1;
      writeTqDay(day);
      tqState.day = day;
    }
    if (!ok) srsAdd(tqSnapshot(q), { wrong: true, toast: t('tqWrongAdded') });
    renderTq();
  }
  function tqSaveSet() {
    if (!tqState || tqState.gated || tqState.done) return;
    var q = tqState.queue[tqState.idx];
    if (!q) return;
    srsAdd(tqSnapshot(q), { toast: t('tqSaveToast') });
    tqState.saved[q.key] = true;
    renderTq();
  }
  function tqNext() {
    if (!tqState || tqState.gated || tqState.done || !tqState.answered) return;
    if (tqState.idx + 1 < tqState.queue.length) {
      tqState.idx += 1; tqState.picked = -1; tqState.answered = false;
      renderTq();
      return;
    }
    tqState.done = true;
    if (!tqState.practice) {
      var day = readTqDay();
      day.best = Math.max(day.best, tqState.correct);
      writeTqDay(day);
      tqState.day = day;
    }
    if (tqState.correct >= tqState.queue.length) launchConfetti();
    questStep('quiz');
    renderTq();
  }
  function tqPracticeMore() {
    if (!isPro()) { openPro('tonequiz'); return; }
    tqStart(true);
  }
  function tqLevelBadge(lv) {
    return '<span class="tq-lv lv' + lv + '"><span aria-hidden="true">' + TONE_ICONS[lv] + '</span> ' + esc(toneLvName(lv)) +
      ' · <span class="notranslate" lang="tl" translate="no">' + TONE_KO[lv] + '</span></span>';
  }
  function tqCompareRow(q, lv) {
    var cur = (q.set.levels || [])[lv] || {};
    var sent = esc(cur.t || '');
    var on = lv === q.target;
    return '<div class="tq-cmp-row lv' + lv + (on ? ' is-target' : '') + '">' +
      '<div class="tq-cmp-head">' + tqLevelBadge(lv) +
        '<span class="tq-mini-acts">' +
          '<button class="tone-mini-play" type="button" data-speak="' + sent + '" data-rate="1" aria-label="' + esc(t('listen') + ': ' + sent) + '">▶ 1.0x</button>' +
          '<button class="tone-mini-play" type="button" data-speak="' + sent + '" data-rate="0.8" aria-label="' + esc(t('slow') + ': ' + sent) + '">🐢 0.8x</button>' +
        '</span>' +
      '</div>' +
      '<p class="tq-cmp-ko notranslate" lang="tl" translate="no">' + sent + '</p>' +
      '<p class="tq-cmp-en notranslate" lang="tl" translate="no">' + esc(cur.note || '') + '</p>' +
    '</div>';
  }
  function renderTq() {
    var host = $('#tqStage');
    if (!host || !tqState) return;
    var st = tqState;
    if (st.gated) {
      host.innerHTML = '<div class="tq-gate">' +
        '<div class="tq-done-emoji" aria-hidden="true">🌡️</div>' +
        '<h3>' + esc(t('tqLimitTitle')) + '</h3>' +
        '<p>' + esc(t('tqLimitBody')) + '</p>' +
        '<button class="btn-primary" type="button" data-pro-open="tonequiz"><span aria-hidden="true">👑</span> MalPop Pro</button>' +
        '<button class="btn-secondary" type="button" data-close="vibeLabModal">' + esc(t('tqClose')) + '</button>' +
      '</div>';
      return;
    }
    if (st.done) {
      var total = st.queue.length;
      var pracLabel = t('tqPractice').replace(/\s*[（(]Pro[)）]\s*/, '');
      host.innerHTML = '<div class="tq-done">' +
        '<div class="tq-done-emoji" aria-hidden="true">🎉</div>' +
        '<h3>' + esc(t('tqDoneTitle')) + '</h3>' +
        '<p class="tq-score">' + esc(fmt(t('tqDoneScore'), { s: st.correct, n: total })) + '</p>' +
        '<p class="tq-best">' + esc(fmt(t('tqDoneBest'), { n: st.practice ? st.correct : (st.day.best || st.correct) })) + '</p>' +
        '<div class="tq-done-actions">' +
          '<button class="btn-primary" type="button" data-tq-practice="1">' + esc(pracLabel) + '</button>' +
          '<button class="btn-secondary" type="button" data-close="vibeLabModal">' + esc(t('tqClose')) + '</button>' +
        '</div>' +
      '</div>';
      return;
    }
    var q = st.queue[st.idx];
    if (!q) return;
    var set = q.set;
    var num = '#' + String(parseInt(String(set.id).split('-')[1], 10) || 0).padStart(3, '0');
    var sitEn = esc(set.scene || '');
    var html = '<div class="tq-top">' +
        '<span class="tq-prog" id="tqProgress">' + esc(fmt(t('tqProgress'), { i: st.idx + 1, n: st.queue.length })) + '</span>' +
        '<span class="tq-daily">' + esc(st.practice ? '👑 Pro' : fmt(t('tqDaily'), { n: st.day.count })) + '</span>' +
      '</div>' +
      '<div class="tq-sit">' +
        '<div class="tq-chips"><span class="chip pat-num">' + esc(num) + '</span><span class="chip sit-chip">' + esc(toneCatLabel(set.cat)) + '</span></div>' +
        '<p class="tq-sit-en tq-sit-main notranslate" lang="tl" translate="no">' + sitEn + '</p>' +
      '</div>';
    var optsHTML = '';
    if (q.mode === 'temp') {
      var sent = (set.levels || [])[q.target] || {};
      var sentT = esc(sent.t || '');
      html += '<div class="tq-q">' +
        '<p class="tq-q-ask">' + esc(t('tqQTemp')) + '</p>' +
        '<p class="tq-q-ko notranslate" lang="tl" translate="no">' + sentT + '</p>' +
        '<div class="tq-q-listen">' +
          '<button class="act act-primary" type="button" data-speak="' + sentT + '" data-rate="1">' + esc(t('listen')) + '</button>' +
          '<button class="act act-soft" type="button" data-speak="' + sentT + '" data-rate="0.8" aria-label="' + esc(t('slow')) + '">🐢 0.8x</button>' +
        '</div>' +
      '</div>';
      for (var i = 0; i < 3; i++) {
        var cls = 'tq-opt lv' + i;
        var mark = '';
        if (st.answered) {
          if (i === q.target) { cls += ' is-correct'; mark = '✓'; }
          else if (i === st.picked) { cls += ' is-wrong'; mark = '✕'; }
          else cls += ' is-dim';
        }
        optsHTML += '<button class="' + cls + '" type="button" data-tq-pick="' + i + '"' + (st.answered ? ' disabled' : '') + '>' +
          '<span class="tq-opt-ico" aria-hidden="true">' + TONE_ICONS[i] + '</span>' +
          '<span class="tq-opt-txt"><b>' + esc(toneLvName(i)) + '</b><small>' + esc(toneLvSub(i)) + '</small></span>' +
          '<span class="tq-opt-mark" aria-hidden="true">' + mark + '</span>' +
        '</button>';
      }
    } else {
      html += '<div class="tq-q">' +
        '<p class="tq-q-ask">' + esc(t('tqQPick')) + '</p>' +
        '<p class="tq-q-target">' + tqLevelBadge(q.target) + '</p>' +
      '</div>';
      for (var j = 0; j < 3; j++) {
        var lv = q.opts[j];
        var part = (set.levels || [])[lv] || {};
        var ocls = 'tq-opt tq-opt-say lv' + lv;
        var omark = '';
        if (st.answered) {
          if (lv === q.target) { ocls += ' is-correct'; omark = '✓'; }
          else if (j === st.picked) { ocls += ' is-wrong'; omark = '✕'; }
          else ocls += ' is-dim';
        }
        optsHTML += '<button class="' + ocls + '" type="button" data-tq-pick="' + j + '"' + (st.answered ? ' disabled' : '') + '>' +
          '<span class="tq-opt-ko notranslate" lang="tl" translate="no">' + esc(part.t || '') + '</span>' +
          '<span class="tq-opt-mark" aria-hidden="true">' + omark + '</span>' +
        '</button>';
      }
    }
    html += '<div class="tq-opts" role="group" aria-label="' + esc(t('tqTitle')) + '">' + optsHTML + '</div>';
    if (st.answered) {
      var wasOk = st.picked >= 0 && tqIsCorrect(q, st.picked);
      var targetPart = (set.levels || [])[q.target] || {};
      var savedOn = !!st.saved[q.key] || srsHas(tqSnapshot(q).id);
      html += '<div class="tq-fb ' + (wasOk ? 'is-good' : 'is-bad') + '" id="tqFb" aria-live="polite">' +
        '<p class="tq-fb-head">' + esc(wasOk ? ('✅ ' + t('tqCorrect')) : ('💡 ' + t('tqWrong'))) + '</p>' +
        (wasOk ? '' : '<p class="tq-fb-answer"><b>' + esc(toneLvName(q.target)) + ' · ' + esc(TONE_KO[q.target]) + '</b> — <span class="notranslate" lang="tl" translate="no">' + esc(targetPart.t || '') + '</span></p>') +
        '<div class="tq-why">' +
          '<span class="tq-why-tag">' + esc(t('tqWhy')) + '</span>' +
          '<p class="tq-why-line">' + esc(toneLvName(q.target)) + ' (' + esc(TONE_KO[q.target]) + ') — ' + esc(toneLvSub(q.target)) + '</p>' +
          '<p class="tq-why-note notranslate" lang="tl" translate="no">' + esc(targetPart.note || '') + '</p>' +
        '</div>' +
      '</div>' +
      '<div class="tq-cmp">' + [0, 1, 2].map(function (lv) { return tqCompareRow(q, lv); }).join('') + '</div>' +
      '<div class="tq-actions">' +
        '<button class="act act-srs tq-save' + (savedOn ? ' is-added' : '') + '" type="button" data-tq-save="1" aria-pressed="' + (savedOn ? 'true' : 'false') + '">' + esc(savedOn ? t('tqSavedSet') : t('tqSaveSet')) + '</button>' +
        '<button class="btn-primary tq-next" type="button" data-tq-next="1">' + esc(st.idx + 1 >= st.queue.length ? t('tqSeeResult') : t('tqNext')) + '</button>' +
      '</div>';
    }
    host.innerHTML = html;
  }

  /* ── "+ Review" button markup reused on cards ── */
  function srsBtnHTML(id, cls) {
    var on = srsHas(id);
    return '<button class="' + (cls || 'act act-srs') + ' srs-add' + (on ? ' is-added' : '') + '" type="button" data-srs-add="' + esc(id) + '" aria-pressed="' + (on ? 'true' : 'false') + '" aria-label="' + esc(t('srsAddAria')) + '">' + esc(on ? t('srsAdded') : t('srsAdd')) + '</button>';
  }

  /* ═══════════════ QUIZ ═══════════════ */
  var LEVELS = [
    { id: 'lv1', n: 1, icon: '📚', tint: 'sky', nameKey: 'quizLv1Name', descKey: 'quizLv1Desc', kind: 'vocab' },
    { id: 'lv2', n: 2, icon: '☕', tint: 'coral', nameKey: 'quizLv2Name', descKey: 'quizLv2Desc', kind: 'cafe' },
    { id: 'lv3', n: 3, icon: '🧳', tint: 'sand', nameKey: 'quizLv3Name', descKey: 'quizLv3Desc', kind: 'travel' },
    { id: 'lv4', n: 4, icon: '🌍', tint: 'pink', nameKey: 'quizLv4Name', descKey: 'quizLv4Desc', kind: 'regional' },
    { id: 'lv5', n: 5, icon: '📖', tint: 'violet', nameKey: 'quizLv5Name', descKey: 'quizLv5Desc', kind: 'textbook' }
  ];
  var QN = 8;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }
  function sample(arr, n) { return shuffle(arr).slice(0, n); }
  function loadQuizBest() {
    try { return JSON.parse(store.get(LS.quiz) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveQuizBest(id, score, total) {
    var b = loadQuizBest();
    if (!b[id] || score > b[id].s) b[id] = { s: score, n: total };
    store.set(LS.quiz, JSON.stringify(b));
  }

  function phraseQuiz(pool) {
    var qs = [];
    var picks = sample(pool, QN);
    picks.forEach(function (it) {
      var cat = survCat(it.cat);
      var others = sample(pool.filter(function (x) { return x.id !== it.id && x.en !== it.en; }), 3);
      var opts = shuffle([it.en].concat(others.map(function (x) { return x.en; })));
      qs.push({
        big: '', bigSub: '', bigLang: '',
        prompt: t('quizPromptPhrase'),
        promptSub: (cat ? cat.icon + ' ' + pickL(cat, 'name') : '') + ' · ' + it.tip,
        options: opts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
        correct: opts.indexOf(it.en),
        explain: it.en + ' — ' + it.tip,
        snap: { id: 's:' + it.id, ko: it.en, rom: '', meaning: it.tip, src: 'survival' }
      });
    });
    return qs;
  }

  function buildQuiz(level) {
    var kind = level.kind;
    var qs = [];
    if (kind === 'vocab') {
      var all = vocabData().items;
      var picks = sample(all, QN);
      picks.forEach(function (it, i) {
        if (i % 2 === 0) {
          var others = sample(all.filter(function (x) { return x.id !== it.id && vocMeaning(x) !== vocMeaning(it); }), 3);
          var mOpts = shuffle([vocMeaning(it)].concat(others.map(vocMeaning)));
          qs.push({
            big: it.w, bigSub: it.say, bigLang: 'en',
            prompt: t('quizPromptMeaning'), promptSub: it.tip,
            options: mOpts.map(function (o) { return { main: o, sub: '' }; }),
            correct: mOpts.indexOf(vocMeaning(it)),
            explain: it.w + ' (' + it.say + ') = ' + vocMeaning(it),
            snap: { id: 'v:' + it.id, ko: it.w, rom: it.say, meaning: vocMeaning(it), src: 'vocab' }
          });
        } else {
          var wOthers = sample(all.filter(function (x) { return x.id !== it.id && x.w !== it.w; }), 3);
          var wOpts = shuffle([it.w].concat(wOthers.map(function (x) { return x.w; })));
          qs.push({
            big: '', bigSub: '', bigLang: '',
            prompt: fmt('quizPromptWord', { m: vocMeaning(it) }), promptSub: '',
            options: wOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
            correct: wOpts.indexOf(it.w),
            explain: it.w + ' (' + it.say + ') = ' + vocMeaning(it),
            snap: { id: 'v:' + it.id, ko: it.w, rom: it.say, meaning: vocMeaning(it), src: 'vocab' }
          });
        }
      });
      return qs;
    }
    if (kind === 'cafe' || kind === 'travel') {
      var catIds = kind === 'cafe' ? ['cafe', 'restaurant', 'shopping'] : ['airport', 'immigration', 'hotel', 'taxi', 'emergency'];
      var pool = survival().items.filter(function (x) { return catIds.indexOf(x.cat) !== -1; });
      return phraseQuiz(pool);
    }
    if (kind === 'regional') {
      var rItems = regionalData().items;
      var rPicks = sample(rItems, QN);
      rPicks.forEach(function (it) {
        var reg = regionalRegion(it.region);
        var same = rItems.filter(function (x) { return x.region === it.region && x.id !== it.id && x.other !== it.other; });
        var others = sample(same, 3);
        var rOpts = shuffle([it.other].concat(others.map(function (x) { return x.other; })));
        qs.push({
          big: it.us, bigSub: it.scene, bigLang: 'en',
          prompt: fmt('quizPromptRegional', { r: reg ? pickL(reg, 'name') : it.region }), promptSub: '',
          options: rOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
          correct: rOpts.indexOf(it.other),
          explain: it.other + ' — ' + it.note,
          snap: { id: 'rg:' + it.id, ko: it.other, rom: '', meaning: it.us + ' — ' + it.note, src: 'regional' }
        });
      });
      return qs;
    }
    if (kind === 'textbook') {
      var aItems = textbookData().items;
      var aPicks = sample(aItems, QN);
      aPicks.forEach(function (it) {
        var others = sample(aItems.filter(function (x) { return x.id !== it.id && x.real !== it.real; }), 3);
        var tOpts = shuffle([it.real].concat(others.map(function (x) { return x.real; })));
        qs.push({
          big: it.textbook, bigSub: it.scene, bigLang: 'en',
          prompt: t('quizPromptTextbook'), promptSub: '',
          options: tOpts.map(function (o) { return { main: o, sub: '', lang: 'en' }; }),
          correct: tOpts.indexOf(it.real),
          explain: it.real + ' — ' + it.note,
          snap: { id: 'tb:' + it.id, ko: it.real, rom: '', meaning: it.textbook + ' (textbook) — ' + it.note, src: 'textbook' }
        });
      });
      return qs;
    }
    return qs;
  }

  function renderQuiz() {
    if (!$('#panel-quiz')) return;
    var view = state.quiz.view;
    var lvBox = $('#quizLevels'), playBox = $('#quizPlay'), resBox = $('#quizResult');
    if (lvBox) lvBox.hidden = view !== 'levels';
    if (playBox) playBox.hidden = view !== 'play';
    if (resBox) resBox.hidden = view !== 'result';
    if (view === 'levels') renderQuizLevels();
    else if (view === 'play') renderQuizQuestion();
    else renderQuizResult();
  }
  function renderQuizLevels() {
    var box = $('#quizLevels');
    if (!box) return;
    var best = loadQuizBest();
    var html = '<div class="panel-head"><h2>' + esc(t('quizTitle')) + '</h2><p>' + esc(t('quizSub')) + '</p></div><div class="quiz-levels">';
    LEVELS.forEach(function (lv) {
      var b = best[lv.id];
      html += '<button class="quiz-lv ql-' + lv.tint + '" type="button" data-quiz-start="' + lv.id + '">' +
        '<span class="ql-ico">' + lv.icon + '</span>' +
        '<span class="ql-main">' +
          '<span class="ql-top"><span class="ql-badge">' + esc(fmt('quizLvBadge', { n: lv.n })) + '</span>' +
          '<span class="ql-best' + (b ? ' is-done' : '') + '">' + (b ? esc(fmt('quizBest', { s: b.s, n: b.n })) : esc(t('quizNoBest'))) + '</span></span>' +
          '<b class="ql-name">' + esc(t(lv.nameKey)) + '</b>' +
          '<small class="ql-desc">' + esc(t(lv.descKey)) + '</small>' +
        '</span>' +
        '<span class="ql-go" aria-hidden="true">›</span>' +
      '</button>';
    });
    html += '</div>';
    box.innerHTML = html;
  }

  function startQuiz(levelId) {
    if (!vocabReady()) { loadVocabChunks(function () { startQuiz(levelId); }); return; }
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === levelId) lv = x; });
    if (!lv) return;
    state.quiz.view = 'play';
    state.quiz.level = lv.id;
    state.quiz.qs = buildQuiz(lv);
    state.quiz.idx = 0;
    state.quiz.score = 0;
    state.quiz.answered = false;
    state.quiz.chosen = -1;
    renderQuiz();
  }

  function renderQuizQuestion() {
    var box = $('#quizPlay');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    var q = state.quiz.qs[state.quiz.idx];
    if (!lv || !q) { state.quiz.view = 'levels'; renderQuiz(); return; }
    var total = state.quiz.qs.length;
    var pct = Math.round((state.quiz.idx / total) * 100);
    var keys = ['A', 'B', 'C', 'D'];
    var html = '<div class="qz-top">' +
      '<button class="qz-back" type="button" data-quiz-back aria-label="Back">←</button>' +
      '<span class="qz-badge ql-' + lv.tint + '">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</span>' +
      '<span class="qz-score">' + esc(fmt('quizScore', { s: state.quiz.score })) + '</span>' +
    '</div>' +
    '<div class="qz-progress"><span style="width:' + pct + '%"></span></div>' +
    '<div class="qz-meta"><span>' + esc(fmt('quizQof', { i: state.quiz.idx + 1, n: total })) + '</span></div>' +
    '<section class="qz-card">' +
      (q.big ? '<div class="qz-big notranslate" lang="tl" translate="no">' + esc(q.big) + '</div>' : '') +
      (q.bigSub ? (q.bigLang === 'en'
          ? '<div class="qz-bigsub notranslate" lang="tl" translate="no">' + esc(q.bigSub) + '</div>'
          : '<div class="qz-bigsub" lang="' + esc(state.lang) + '">' + esc(q.bigSub) + '</div>') : '') +
      '<p class="qz-prompt">' + esc(q.prompt) + '</p>' +
      (q.promptSub ? '<p class="qz-promptsub">' + esc(q.promptSub) + '</p>' : '') +
      '<div class="qz-opts">' +
        q.options.map(function (o, i) {
          var cls = 'qz-opt';
          if (state.quiz.answered) {
            if (i === q.correct) cls += ' is-correct';
            else if (i === state.quiz.chosen) cls += ' is-wrong';
            else cls += ' is-dim';
          }
          return '<button class="' + cls + '" type="button" data-qz-opt="' + i + '"' + (state.quiz.answered ? ' disabled' : '') + '>' +
            '<span class="qz-key">' + keys[i] + '</span>' +
            '<span class="qz-opt-main' + (o.lang ? ' notranslate" lang="tl" translate="no' : '') + '">' + esc(o.main) + '</span>' +
            (o.sub ? '<span class="qz-opt-sub">' + esc(o.sub) + '</span>' : '') +
          '</button>';
        }).join('') +
      '</div>' +
    '</section>';
    if (state.quiz.answered) {
      var ok = state.quiz.chosen === q.correct;
      html += '<div class="qz-feedback ' + (ok ? 'is-ok' : 'is-no') + '">' +
        '<b>' + esc(ok ? t('quizCorrect') : t('quizWrong')) + '</b>' +
        '<p class="notranslate" lang="tl" translate="no">' + esc(q.explain) + '</p>' +
        '<button class="btn-primary qz-next" type="button" data-quiz-next>' + esc(state.quiz.idx + 1 >= total ? t('quizSeeResult') : t('quizNext')) + '</button>' +
      '</div>';
    } else {
      html += '<div class="qz-feedback qz-feedback-empty" aria-hidden="true"></div>';
    }
    box.innerHTML = html;
  }

  function quizRank(ratio) {
    if (ratio >= 1) return { emoji: '🏆', text: t('quizRankPerfect') };
    if (ratio >= 0.75) return { emoji: '🌟', text: t('quizRankGreat') };
    if (ratio >= 0.5) return { emoji: '🧳', text: t('quizRankGood') };
    return { emoji: '🌱', text: t('quizRankLow') };
  }
  function quizMsg(ratio) {
    if (ratio >= 1) return t('quizResultPerfect');
    if (ratio >= 0.75) return t('quizResultGreat');
    if (ratio >= 0.5) return t('quizResultGood');
    return t('quizResultTry');
  }

  function renderQuizResult() {
    var box = $('#quizResult');
    if (!box) return;
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var idx = LEVELS.indexOf(lv);
    var next = idx < LEVELS.length - 1 ? LEVELS[idx + 1] : null;
    var dots = '';
    for (var i = 0; i < total; i++) dots += '<span class="qz-dot' + (i < score ? ' is-on' : '') + '"></span>';
    box.innerHTML = '<div class="panel-head"><h2>' + esc(t('quizResultTitle')) + '</h2></div>' +
      '<section class="qz-rescard ql-' + lv.tint + '">' +
        '<div class="qz-res-emoji">' + rank.emoji + '</div>' +
        '<div class="qz-res-rank">' + esc(rank.text) + '</div>' +
        '<div class="qz-res-level">' + lv.icon + ' ' + esc(fmt('quizLvBadge', { n: lv.n })) + ' · ' + esc(t(lv.nameKey)) + '</div>' +
        '<div class="qz-res-score">' + esc(fmt('quizResultScore', { s: score, n: total })) + '</div>' +
        '<div class="qz-dots">' + dots + '</div>' +
        '<p class="qz-res-msg">' + esc(quizMsg(ratio)) + '</p>' +
      '</section>' +
      '<div class="qz-res-acts">' +
        '<button class="btn-primary big" type="button" data-quiz-share>📤 ' + esc(t('quizShare')) + '</button>' +
        '<button class="btn-ghost big" type="button" data-quiz-start="' + lv.id + '">🔄 ' + esc(t('quizPlayAgain')) + '</button>' +
        (next ? '<button class="btn-ghost big" type="button" data-quiz-start="' + next.id + '">' + esc(t('quizNextLevel')) + '</button>' : '') +
        '<button class="btn-ghost big" type="button" data-quiz-back>' + esc(t('quizAllLevels')) + '</button>' +
      '</div>';
  }

  function shareResult() {
    var lv = null;
    LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
    if (!lv) return;
    var total = state.quiz.qs.length;
    var score = state.quiz.score;
    var ratio = total ? score / total : 0;
    var rank = quizRank(ratio);
    var text = '🇵🇭 ' + t('quizShareTitle') + '\n' +
      fmt('quizShareLine', { lv: fmt('quizLvBadge', { n: lv.n }), name: t(lv.nameKey), s: score, n: total }) + '\n' +
      rank.emoji + ' ' + rank.text;
    function copied() { showToast(t('quizShareCopied')); }
    try {
      if (navigator.share) {
        navigator.share({ title: t('quizShareTitle'), text: text }).catch(function () {});
        return;
      }
    } catch (e) {}
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(copied, function () { fallbackCopy(text); });
        return;
      }
    } catch (e) {}
    fallbackCopy(text);
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px';
      document.body.appendChild(ta); ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(t('quizShareCopied'));
    } catch (e) {}
  }

  /* ═══════════════ 🔍 GLOBAL INSTANT SEARCH (all tabs at once) ═══════════════ */
  var GS_ORDER = ['pron', 'vocab', 'vibe', 'rizz', 'patterns', 'survival', 'regional', 'textbook', 'business', 'humor', 'literal', 'connectors'];
  var GS_BADGE = { pron: 'gsPron', vocab: 'gsVocab', vibe: 'gsVibe', rizz: 'gsRizz', patterns: 'gsPatterns', survival: 'gsSurvival', regional: 'gsRegional', textbook: 'gsTextbook', business: 'gsBusiness', humor: 'gsHumor', literal: 'gsLiteral', connectors: 'gsConnectors' };
  var GS_TAB = { pron: 'pron', vocab: 'vocab', vibe: 'vibe', rizz: 'vibe', patterns: 'patterns', survival: 'survival', regional: 'regional', textbook: 'textbook', business: 'business', humor: 'humor', literal: 'literal', connectors: 'connectors' };
  var gsCache = null, gsFp = '';
  function gsFingerprint() {
    function n(fn) { try { var d = fn(); return d && d.items ? d.items.length : 0; } catch (e) { return 0; } }
    var V = window.MALPOP_TL_VOCAB || {};
    return [n(pronData), n(vocabData), (V.counts && V.counts.total) || 0, n(vibeData), n(rizzData), n(patternsData), n(survival), n(regionalData), n(textbookData), n(businessData), n(humorData), n(literalData), n(connectorsData)].join('|');
  }
  function gsRefresh() { gsCache = null; gsFp = ''; return gsIndex(); }
  function gsL(obj, base) {
    if (!obj) return '';
    var out = [];
    for (var i = 0; i < LANGS.length; i++) { var v = obj[base + '_' + LANGS[i]]; if (v) out.push(v); }
    return out.join(' ');
  }
  function gsIndex() {
    var fp = gsFingerprint();
    if (gsCache && gsFp === fp) return gsCache;
    var idx = [];
    function add(key, id, main, py, meaning, speak, lang, extra) {
      idx.push({ key: key, id: id, main: main || '', pinyin: py || '', meaning: meaning || '', speak: speak || main || '', lang: lang || 'fil-PH',
                 hay: norm([main || '', py || '', meaning || '', extra || ''].join(' ')) });
    }
    pronData().items.forEach(function (it) {
      var g = pronGroup(it.g);
      add('pron', it.id, it.head, it.say, it.tip, it.head.split(' · ')[0], 'fil-PH', it.ipa + ' ' + it.tip + ' ' + it.ex.join(' ') + ' ' + (g ? gsL(g, 'name') : ''));
    });
    vocabData().items.forEach(function (it) {
      var c = vocCat(it.cat);
      add('vocab', it.id, it.w, it.say, vocMeaning(it), it.w, 'fil-PH',
          gsL(it, 'm') + ' ' + it.ex + ' ' + vocExText(it) + ' ' + it.tip + ' ' + it.pos + ' ' + (c ? gsL(c, 'name') : ''));
    });
    vibeData().items.forEach(function (it) {
      var c = vibeCat(it.cat), L = it.levels[1] || it.levels[0];
      var extra = it.scene + ' ' + (c ? gsL(c, 'name') : '') + ' ' + it.levels.map(function (x) { return x.t + ' ' + x.note; }).join(' ');
      add('vibe', it.id, L.t, '', L.note, L.t, 'fil-PH', extra);
    });
    rizzData().items.forEach(function (it) {
      var g = rizzGroup(it.group);
      add('rizz', it.id, it.line, '', it.use, it.line, 'fil-PH', it.use + ' ' + (g ? gsL(g, 'name') : ''));
    });
    patternsData().items.forEach(function (it) {
      var lv = patLevel(it.level), e0 = (it.ex && it.ex[0]) || { h: it.formula, n: it.nuance };
      var extra = it.formula + ' ' + it.slot + ' ' + it.nuance + ' ' + (lv ? gsL(lv, 'name') : '') + ' ' +
        (it.ex || []).map(function (e) { return e.h + ' ' + e.n; }).join(' ');
      add('patterns', it.id, e0.h, '', e0.n, e0.h, 'fil-PH', extra);
    });
    survival().items.forEach(function (it) {
      var c = survCat(it.cat);
      add('survival', it.id, it.en, '', it.tip, it.en, 'fil-PH', it.tip + ' ' + (c ? gsL(c, 'name') : ''));
    });
    regionalData().items.forEach(function (it) {
      var r = regionalRegion(it.region);
      add('regional', it.id, it.us, '', it.other, it.us, 'fil-PH',
          it.other + ' ' + it.scene + ' ' + it.note + ' ' + (r ? gsL(r, 'name') : ''));
    });
    textbookData().items.forEach(function (it) {
      add('textbook', it.id, it.real, '', it.textbook, it.real, 'fil-PH', it.textbook + ' ' + it.scene + ' ' + it.note);
    });
    businessData().items.forEach(function (it) {
      var c = bizCat(it.cat);
      add('business', it.id, it.en, '', it.tip, it.en, 'fil-PH', it.tip + ' ' + (c ? gsL(c, 'name') : ''));
    });
    humorData().items.forEach(function (it) {
      var c = humCat(it.cat);
      add('humor', it.id, it.en, '', it.real, it.en, 'fil-PH', it.literal + ' ' + it.real + ' ' + it.nunchi + ' ' + (c ? gsL(c, 'name') : ''));
    });
    literalData().items.forEach(function (it) {
      var c = litCat(it.cat);
      add('literal', it.id, it.right, '', it.wrong + ' → ' + it.why, it.right, 'fil-PH', it.wrong + ' ' + it.meaning + ' ' + it.why + ' ' + (c ? gsL(c, 'name') : ''));
    });
    connectorsData().items.forEach(function (it) {
      var c = connCat(it.cat);
      add('connectors', it.id, it.en, '', connEasyText(it), it.ex, 'fil-PH', it.ex + ' ' + it.easy + ' ' + (it.ko || '') + ' ' + (c ? gsL(c, 'name') : ''));
    });
    gsCache = idx; gsFp = fp;
    return idx;
  }
  function gsRender() {
    var box = $('#gsResults'), meta = $('#gsMeta');
    if (!box) return;
    var q = norm(state.gsQuery);
    if (!q) {
      box.innerHTML = '<p class="gs-empty">' + esc(t('gsearchStart')) + '</p>';
      if (meta) meta.textContent = fmt('gsearchTotal', { n: gsIndex().length });
      return;
    }
    var idx = gsIndex(), hits = [];
    for (var i = 0; i < idx.length; i++) if (idx[i].hay.indexOf(q) !== -1) hits.push(idx[i]);
    if (meta) meta.textContent = hits.length ? fmt('gsearchHint', { n: hits.length }) : '';
    if (!hits.length) { box.innerHTML = '<p class="gs-empty">' + esc(t('gsearchEmpty')) + '</p>'; return; }
    box.innerHTML = GS_ORDER.map(function (key) {
      var items = hits.filter(function (h) { return h.key === key; });
      if (!items.length) return '';
      var show = items.slice(0, 10);
      return '<section class="gs-group" data-gs-group="' + esc(key) + '">' +
        '<div class="gs-ghead"><span class="gs-badge gs-' + esc(key) + '">' + esc(t(GS_BADGE[key])) + '</span><span class="gs-gcount">' + items.length + '</span></div>' +
        show.map(function (h) {
          return '<div class="gs-item" data-id="' + esc(h.id) + '" data-gs-key="' + esc(h.key) + '">' +
            '<div class="gs-main">' +
              '<div class="gs-zh notranslate" lang="tl" translate="no">' + esc(h.main) + '</div>' +
              (h.pinyin ? '<div class="gs-py notranslate" translate="no">' + esc(h.pinyin) + '</div>' : '') +
              '<div class="gs-mean notranslate" translate="no">' + esc(h.meaning) + '</div>' +
            '</div>' +
            '<div class="gs-acts">' +
              '<button class="gs-act" type="button" data-speak="' + esc(h.speak) + '" data-lang="' + esc(h.lang) + '" data-rate="1" data-pulse="1" aria-label="' + esc(t('listen')) + '">🔊</button>' +
              '<button class="gs-act gs-slow" type="button" data-speak="' + esc(h.speak) + '" data-lang="' + esc(h.lang) + '" data-rate="0.8" data-pulse="1" aria-label="' + esc(t('slow')) + '">🐢</button>' +
              '<button class="gs-go" type="button" data-gsearch-go="' + esc(h.key) + '">' + esc(t('gsearchGo')) + ' ›</button>' +
            '</div>' +
          '</div>';
        }).join('') +
        (items.length > show.length ? '<p class="gs-more">+' + (items.length - show.length) + ' …</p>' : '') +
      '</section>';
    }).join('');
  }
  function openGSearch() {
    var m = $('#gSearchModal');
    if (!m) return;
    m.hidden = false;
    document.body.classList.add('modal-open');
    updateMicUI();
    gsRender();
    loadVocabChunks(function () { gsRender(); });
    ['patx', 'surv', 'con'].forEach(function (k) {
      ensureData(k, function () { if ($('#gSearchModal') && !$('#gSearchModal').hidden) gsRender(); });
    });
    var inp = $('#gSearchInput');
    if (inp) { try { inp.focus(); } catch (e) {} }
  }
  function closeGSearch() {
    var m = $('#gSearchModal');
    if (!m || m.hidden) return;
    m.hidden = true;
    if ($('#proModal').hidden && ($('#srsModal') ? $('#srsModal').hidden : true) && ($('#vibeLabModal') ? $('#vibeLabModal').hidden : true)) document.body.classList.remove('modal-open');
  }
  function gsJump(key) {
    closeGSearch();
    if (key === 'rizz') state.vibeMode = 'rizz';
    if (key === 'vocab') { state.vocCat = 'all'; state.vocQuery = ''; state.vocPage = 1; }
    else if (key === 'survival') { state.survCat = 'all'; state.survQuery = ''; state.survPage = 1; }
    else if (key === 'patterns') { state.patLevel = 'all'; state.patQuery = ''; state.patPage = 1; }
    else if (key === 'regional') { state.dialRegion = 'all'; state.dialOpen = null; }
    else if (key === 'pron') { state.prFilter = 'all'; }
    else if (key === 'vibe' || key === 'rizz') { state.vibeCat = 'all'; state.vibePage = 1; state.rizzGroup = 'all'; state.rizzPage = 1; }
    else if (key === 'business') { state.bzCat = 'all'; state.bzPage = 1; }
    else if (key === 'humor') { state.hmCat = 'all'; state.hmPage = 1; }
    else if (key === 'literal') { state.ltCat = 'all'; state.ltPage = 1; }
    else if (key === 'connectors') { state.gwCat = 'all'; state.gwPage = 1; }
    selectTab(GS_TAB[key] || key);
    window.scrollTo(0, 0);
  }


  /* ═══════════════ v1.1 · 🎙️ Pro mic voice search + 🎧 Hands-free audio loop ═══════════════ */
  var MIC_LOCALES = { en: 'en-US', ko: 'ko-KR', ja: 'ja-JP', zh: 'zh-CN', es: 'es-ES', vi: 'vi-VN', th: 'th-TH', fr: 'fr-FR', de: 'de-DE', pt: 'pt-BR' };
  var micState = { rec: null, active: false };
  function micLocale() { return MIC_LOCALES[state.lang] || 'en-US'; }
  function micSupported() { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); }
  function updateMicUI() {
    var b = $('#micBtn');
    if (!b) return;
    var pro = isPro();
    b.classList.toggle('is-on', micState.active);
    b.classList.toggle('is-pro', pro);
    b.setAttribute('aria-pressed', micState.active ? 'true' : 'false');
    b.setAttribute('aria-label', micState.active ? t('micStopAria') : t('micAria'));
    var lock = $('#micLock');
    if (lock) lock.hidden = pro;
    var st = $('#micStatus');
    if (st) {
      st.textContent = micState.active ? t('micListening') : t('micHint');
      st.classList.toggle('is-live', micState.active);
    }
  }
  function stopMic() {
    try { if (micState.rec) micState.rec.stop(); } catch (e) {}
    micState.active = false; micState.rec = null; updateMicUI();
  }
  function toggleMic() {
    if (!isPro()) { openPro('mic'); return; }
    if (micState.active) { stopMic(); return; }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { showToast(t('micUnsupported')); return; }
    var rec;
    try { rec = new SR(); } catch (e) { showToast(t('micUnsupported')); return; }
    rec.lang = micLocale();
    rec.interimResults = false;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    rec.onresult = function (ev) {
      var txt = '';
      try { txt = String(ev.results[0][0].transcript || '').trim(); } catch (e) {}
      if (!txt) { showToast(t('micNoSpeech')); return; }
      var inp = $('#gSearchInput');
      if (inp) inp.value = txt;
      state.gsQuery = txt;
      gsRender();
      showToast(fmt('micResultToast', { q: txt }));
    };
    rec.onerror = function (ev) {
      var err = ev && ev.error;
      if (err === 'not-allowed' || err === 'service-not-allowed') showToast(t('micDenied'));
      else if (err === 'no-speech') showToast(t('micNoSpeech'));
      else if (err === 'aborted') {}
      else showToast(t('micError'));
      micState.active = false; micState.rec = null; updateMicUI();
    };
    rec.onend = function () { micState.active = false; micState.rec = null; updateMicUI(); };
    micState.rec = rec; micState.active = true; updateMicUI();
    try { rec.start(); } catch (e) { showToast(t('micError')); micState.active = false; micState.rec = null; updateMicUI(); }
  }

  /* 🎧 Hands-free audio loop — EN 1.0x → 0.8s → meaning → 0.8s → EN 0.8x → next …
     Free: 3-item taste, then the Pro sheet opens. Pro: unlimited. Bottom mini player bar. */
  var HF_GAP = 800;
  var HF_TRIAL = 3;
  var hf = { active: false, token: 0, timer: 0, list: [], idx: 0, kind: '', trial: false };
  function hfList(kind) {
    if (kind === 'vocab') {
      return vocFiltered().map(function (it) { return { main: it.w, en: it.ex, mean: vocMeaning(it), meaningLang: micLocale() }; });
    }
    if (kind === 'survival') {
      return survFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.tip, meaningLang: 'en-US' }; });
    }
    if (kind === 'patterns') {
      return patFiltered().map(function (it) {
        var e = (it.ex && it.ex[0]) ? it.ex[0].h : it.formula;
        return { main: e, en: e, mean: it.nuance, meaningLang: 'fil-PH' };
      });
    }
    if (kind === 'business') {
      return bizFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.tip, meaningLang: 'fil-PH' }; });
    }
    if (kind === 'humor') {
      return humFiltered().map(function (it) { return { main: it.en, en: it.en, mean: it.literal + ' → ' + it.real, meaningLang: 'fil-PH' }; });
    }
    if (kind === 'literal') {
      return litFiltered().map(function (it) { return { main: it.right, en: it.right, mean: it.why, meaningLang: 'fil-PH' }; });
    }
    if (kind === 'connectors') {
      return connFiltered().map(function (it) { return { main: it.ex, en: it.ex, mean: it.en + '. ' + it.easy, meaningLang: 'fil-PH' }; });
    }
    return [];
  }
  function hfUpdateBar() {
    var bar = $('#hfBar');
    if (!bar) return;
    if (!hf.active) { bar.hidden = true; return; }
    bar.hidden = false;
    var cur = hf.list[hf.idx];
    var now = $('#hfNow'), meta = $('#hfMeta');
    if (now) now.textContent = cur ? cur.en : '';
    if (meta) meta.textContent = fmt('handsfreeNow', { i: Math.min(hf.idx + 1, hf.list.length), n: hf.list.length }) + (hf.trial ? ' · ' + HF_TRIAL + ' ' + t('sample') : '');
    var nb = $('#hfNextBtn'), sb2 = $('#hfStopBtn');
    if (nb) nb.setAttribute('aria-label', t('handsfreeNextAria'));
    if (sb2) sb2.setAttribute('aria-label', t('handsfreeCloseAria'));
  }
  function stopHandsfree(silent) {
    hf.token++;
    hf.active = false;
    if (hf.timer) { window.clearTimeout(hf.timer); hf.timer = 0; }
    stopMp3();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    hfUpdateBar();
    $$('[data-handsfree]').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
  }
  function hfSpeak(text, rate, lang, token) {
    if (hf.token !== token || !text) return;
    if (!loopSupported()) return;
    try {
      stopMp3();
      var u = new window.SpeechSynthesisUtterance(String(text));
      u.lang = lang || 'fil-PH'; u.rate = rate; u.pitch = 1;
      applyVoice(u, u.lang);
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }
  function hfStep(token) {
    if (hf.token !== token || !hf.active) return;
    var cur = hf.list[hf.idx];
    if (!cur) { hfFinish(); return; }
    hfUpdateBar();
    var wait = function (ms, fn) { hf.timer = window.setTimeout(function () { if (hf.token === token && hf.active) fn(); }, ms); };
    var dur = function (text, rate) { return Math.max(900, Math.min(9000, String(text).length * 55 / rate)); };
    // Say one line: a mapped Tagalog line plays its native sample MP3 (<audio>, playbackRate 1.0x / 0.8x) and advances on real end;
    // everything else (meanings, unmapped lines, MP3 failure) uses TTS with the existing duration estimate.
    function say(text, rate, lang, next) {
      lang = lang || 'fil-PH';
      if (isFilLang(lang)) {
        var surl = sampleAudioFor(text);
        if (surl) {
          var fired = false, guard = 0;
          var go = function () {
            if (fired || hf.token !== token) return;
            fired = true; if (guard) { window.clearTimeout(guard); guard = 0; }
            next();
          };
          var started = playMp3(surl, rate, go, function () {
            if (fired || hf.token !== token) return;
            fired = true; if (guard) { window.clearTimeout(guard); guard = 0; }
            hfSpeak(text, rate, lang, token);
            wait(dur(text, rate) + 60, next);
          });
          if (started) {
            guard = window.setTimeout(go, Math.max(2500, dur(text, rate) * 2 + 2000));
            hf.timer = guard;
            return;
          }
        }
      }
      hfSpeak(text, rate, lang, token);
      wait(dur(text, rate), next);
    }
    say(cur.en, 1, 'fil-PH', function () {
      wait(HF_GAP, function () {
        say(cur.mean, 1, cur.meaningLang || 'en-US', function () {
          wait(HF_GAP, function () {
            say(cur.en, 0.8, 'fil-PH', function () {
              wait(250, function () {
                hf.idx++;
                hfNext(token);
              });
            });
          });
        });
      });
    });
  }
  function hfNext(token) {
    if (hf.token !== token || !hf.active) return;
    if (hf.idx >= hf.list.length) { hfFinish(); return; }
    if (hf.trial && hf.idx >= HF_TRIAL) { hfTrialEnd(); return; }
    hfStep(token);
  }
  function hfFinish() {
    stopHandsfree(true);
    showToast(t('handsfreeDone'));
  }
  function hfTrialEnd() {
    stopHandsfree(true);
    showToast(t('handsfreeTrialToast'));
    openPro('handsfree');
  }
  function startHandsfree(kind) {
    if (hf.active && hf.kind === kind) { stopHandsfree(); return; }
    if (kind === 'vocab' && !vocabReady()) {
      loadVocabChunks(function () { startHandsfree(kind); });
      return;
    }
    var hfNeed = { patterns: 'patx2', survival: 'surv3', connectors: 'con' }[kind];
    if (hfNeed && !lazyReady(hfNeed)) { ensureData(hfNeed, function () { startHandsfree(kind); }); return; }
    stopLoop(true);
    stopHandsfree(true);
    var list = hfList(kind);
    if (!list.length) { showToast(t('handsfreeEmpty')); return; }
    if (!loopSupported()) { showToast(t('ttsUnsupported')); return; }
    var token = ++hf.token;
    hf.active = true; hf.kind = kind; hf.list = list; hf.idx = 0; hf.trial = !isPro();
    $$('[data-handsfree]').forEach(function (b) { b.classList.remove('is-on'); b.setAttribute('aria-pressed', 'false'); });
    var btn = $('[data-handsfree="' + kind + '"]');
    if (btn) { btn.classList.add('is-on'); btn.setAttribute('aria-pressed', 'true'); }
    questStep('listen');
    hfStep(token);
  }
  function hfSkip() {
    if (!hf.active) return;
    var token = hf.token;
    if (hf.timer) { window.clearTimeout(hf.timer); hf.timer = 0; }
    stopMp3();
    try { if ('speechSynthesis' in window) window.speechSynthesis.cancel(); } catch (e) {}
    hf.idx++;
    hfNext(token);
  }
  function handsfreeState() { return { active: hf.active, kind: hf.kind, idx: hf.idx, total: hf.list.length, trial: hf.trial }; }

  /* ═══════════════ Modals, Pro & toast ═══════════════ */
  var proReason = null;
  var REASON_KEY = { survival: 'proNoteSurvival', regional: 'proNoteRegional', textbook: 'proNoteTextbook', patterns: 'proNotePatterns', vocab: 'proNoteVocab', vibe: 'proNoteVibe', rizz: 'proNoteRizz', generic: 'proNoteGeneric', srs: 'proNoteSrs', tonequiz: 'proNoteToneQuiz', mic: 'proNoteMic', handsfree: 'proNoteHandsfree', business: 'proNoteBusiness', humor: 'proNoteHumor', literal: 'proNoteLiteral', connectors: 'proNoteConnectors' };
  function syncModalOpen() {
    var any = false;
    ['#proModal', '#gSearchModal', '#srsModal', '#vibeLabModal'].forEach(function (sel) {
      var m = $(sel);
      if (m && !m.hidden) any = true;
    });
    document.body.classList.toggle('modal-open', any);
  }
  function closeModal(id) {
    var m = document.getElementById(id);
    if (!m || m.hidden) return;
    m.hidden = true;
    syncModalOpen();
  }
  function updateProView() {
    var note = $('#proNote');
    if (note) note.textContent = t(REASON_KEY[proReason] || 'proNoteGeneric');
    updateProPill();
  }
  function openPro(reason) {
    proReason = reason || null;
    $('#proModal').hidden = false;
    document.body.classList.add('modal-open');
    updateProView();
    var c = $('#proModal .sheet-close');
    if (c) { try { c.focus({ preventScroll: true }); } catch (e) {} }
  }
  function closePro() { closeModal('proModal'); }

  var toastTimer = null;
  function showToast(msg) {
    var el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { el.classList.remove('show'); }, 2400);
  }
  function launchConfetti() {
    try {
      var layer = document.createElement('div');
      layer.className = 'confetti-layer';
      layer.setAttribute('aria-hidden', 'true');
      var em = ['🎉', '✨', '🔥', '⭐', '🎊'];
      var h = '';
      for (var i = 0; i < 18; i++) {
        h += '<span style="left:' + (Math.random() * 100).toFixed(1) + '%;animation-delay:' + (Math.random() * 0.35).toFixed(2) + 's">' + em[i % em.length] + '</span>';
      }
      layer.innerHTML = h;
      document.body.appendChild(layer);
      window.setTimeout(function () { if (layer.parentNode) layer.parentNode.removeChild(layer); }, 1700);
    } catch (e) {}
  }

  /* ═══════════════ 🖼️ 9:16 TRAVEL EMERGENCY WALLPAPER (client-side canvas 1080×1920) ═══════════════ */
  var EW_PHRASES = {
    peanut: 'May malubhang allergy ako sa mani.',
    pork: 'Hindi ako kumakain ng baboy.',
    shellfish: 'May allergy ako sa shellfish.',
    mild: 'Huwag masyadong maanghang, please.',
    veg: 'Vegetarian ako.'
  };
  var EW_FONT = '"Pretendard", "Noto Sans CJK KR", "Noto Sans", "Helvetica Neue", Arial, sans-serif';
  var ewCanvasEl = null, ewLogoImg = null;
  function ewLoadLogo(cb) {
    if (ewLogoImg && ewLogoImg.complete && ewLogoImg.naturalWidth) { cb(); return; }
    var img = new Image();
    img.onload = function () { ewLogoImg = img; cb(); };
    img.onerror = function () { ewLogoImg = null; cb(); };
    img.src = 'assets/malpop-3d-handflag-filipino-256.webp';
  }
  function ewRR(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }
  function ewFit(g, text, weight, size, maxW) {
    var s = size;
    while (s > 22) { g.font = weight + ' ' + s + 'px ' + EW_FONT; if (g.measureText(text).width <= maxW) break; s -= 2; }
    return s;
  }
  function ewDraw() {
    var c = ewCanvasEl || (ewCanvasEl = document.createElement('canvas'));
    c.width = 1080; c.height = 1920; c.style.display = 'none';
    if (!c.parentNode) document.body.appendChild(c);
    var g = c.getContext('2d');
    var W = 1080, H = 1920, PAD = 64, TOP = Math.round(H * 0.28); /* top 28% left empty for the lock-screen clock */
    g.fillStyle = '#FBF5EA'; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(255,94,26,0.10)';
    g.beginPath(); g.arc(W - 20, 0, 230, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(10, H, 260, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#FF5E1A'; g.fillRect(0, TOP, 14, H - TOP);
    g.textBaseline = 'top'; g.textAlign = 'left';
    var y = TOP + 22;
    g.fillStyle = '#A6380B'; g.font = '800 32px ' + EW_FONT; g.fillText('EMERGENCY SA BIYAHE', PAD, y); y += 44;
    g.fillStyle = '#15243F'; g.font = '800 68px ' + EW_FONT; var tfs = ewFit(g, 'Mga numerong pang-emergency', '800', 68, W - 2 * PAD); g.font = '800 ' + tfs + 'px ' + EW_FONT; g.fillText('Mga numerong pang-emergency', PAD, y); y += 86;
    var nums = [['911', 'National Emergency · Police · Fire · Medical'], ['143', 'Philippine Red Cross'], ['8888', "Citizens' Complaint Center"]];
    nums.forEach(function (n) {
      ewRR(g, PAD, y, W - 2 * PAD, 104, 26); g.fillStyle = '#FFFFFF'; g.fill();
      g.lineWidth = 3; g.strokeStyle = '#EFE5D3'; g.stroke();
      g.fillStyle = '#FF5E1A'; g.font = '800 78px ' + EW_FONT; g.fillText(n[0], PAD + 26, y + 9);
      var lx = PAD + 272, maxW = W - PAD - 24 - lx;
      g.fillStyle = '#15243F'; g.font = '800 34px ' + EW_FONT;
      var words = n[1].split(' '), line1 = '', line2 = '';
      words.forEach(function (w) {
        var cand = line1 ? line1 + ' ' + w : w;
        if (g.measureText(cand).width <= maxW || !line1) line1 = cand; else line2 = line2 ? line2 + ' ' + w : w;
      });
      if (line2) { g.fillText(line1, lx, y + 12); g.fillText(line2, lx, y + 54); }
      else g.fillText(line1, lx, y + 32);
      y += 116;
    });
    /* selected food / allergy phrases — big Tagalog text the learner can simply show */
    var picks = [];
    $$('[data-ew]').forEach(function (b) { if (b.checked && EW_PHRASES[b.getAttribute('data-ew')]) picks.push(EW_PHRASES[b.getAttribute('data-ew')]); });
    if (picks.length) {
      y += 12;
      g.fillStyle = '#A6380B'; g.font = '800 32px ' + EW_FONT; g.fillText('HINDI KO PWEDE KAININ ITO', PAD, y); y += 46;
      picks.forEach(function (ph) {
        ewRR(g, PAD, y, W - 2 * PAD, 84, 22); g.fillStyle = '#FFFFFF'; g.fill();
        g.lineWidth = 3; g.strokeStyle = '#FFCBB4'; g.stroke();
        g.fillStyle = '#FF5E1A'; g.beginPath(); g.arc(PAD + 40, y + 42, 10, 0, Math.PI * 2); g.fill();
        var fs = ewFit(g, ph, '800', 44, W - 2 * PAD - 96);
        g.fillStyle = '#15243F'; g.font = '800 ' + fs + 'px ' + EW_FONT; g.fillText(ph, PAD + 70, y + (84 - fs) / 2 - 1);
        y += 96;
      });
    }
    var placeEl = document.getElementById('ewPlace');
    var place = placeEl ? String(placeEl.value || '').trim().slice(0, 60) : '';
    if (place) {
      y += 8;
      ewRR(g, PAD, y, W - 2 * PAD, 112, 24); g.fillStyle = '#FFE9DE'; g.fill();
      g.lineWidth = 3; g.strokeStyle = '#FFCBB4'; g.stroke();
      g.fillStyle = '#A6380B'; g.font = '800 30px ' + EW_FONT; g.fillText('Dalahin po ako dito:', PAD + 28, y + 14);
      var ps = ewFit(g, place, '800', 46, W - 2 * PAD - 56);
      g.fillStyle = '#15243F'; g.font = '800 ' + ps + 'px ' + EW_FONT; g.fillText(place, PAD + 28, y + 54);
      y += 122;
    }
    /* bottom watermark: 3D Philippine-flag Malpopi + MalPop Tagalog + tl.malpop.com + share line */
    var by = H - 206;
    if (ewLogoImg) {
      try {
        g.save(); ewRR(g, PAD, by, 136, 136, 30); g.clip();
        g.drawImage(ewLogoImg, PAD, by, 136, 136); g.restore();
      } catch (e) {}
    }
    var tx = PAD + 156;
    g.font = '800 44px ' + EW_FONT;
    var ww = g.measureText('Mal').width;
    g.fillStyle = '#15243F'; g.fillText('Mal', tx, by + 8);
    g.fillStyle = '#FF5E1A'; g.fillText('Pop', tx + ww, by + 8);
    g.fillStyle = '#15243F'; g.font = '800 34px ' + EW_FONT; g.fillText('tl.malpop.com', tx, by + 64);
    g.fillStyle = '#5C6577'; g.font = '600 26px ' + EW_FONT; g.fillText('Ibahagi sa kasama mo sa biyahe · tl.malpop.com', PAD, by + 152);
  }
  function ewShowPreview() {
    var c = ewCanvasEl;
    if (!c) return '';
    var url = c.toDataURL('image/png');
    var img = $('#ewImg'); if (img) img.src = url;
    var pv = $('#ewPreview'); if (pv) pv.hidden = false;
    var dl = $('#ewDownload'); if (dl) dl.href = url;
    return url;
  }
  function ewDownload(url) {
    try {
      var a = document.createElement('a');
      a.href = url; a.download = 'malpop-tagalog-emergency-wallpaper.png';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
    } catch (e) {}
  }
  function ewGenerate(autoDownload) {
    ewLoadLogo(function () {
      ewDraw();
      var url = ewShowPreview();
      if (autoDownload) { ewDownload(url); showToast(t('ewSavedToast')); }
    });
  }
  function ewShare() {
    ewLoadLogo(function () {
      ewDraw();
      var c = ewCanvasEl;
      function fallback() { var url = ewShowPreview(); ewDownload(url); showToast(t('ewSavedToast')); }
      try {
        if (c.toBlob) {
          c.toBlob(function (blob) {
            if (!blob) { fallback(); return; }
            try {
              var file = new File([blob], 'malpop-tagalog-emergency-wallpaper.png', { type: 'image/png' });
              if (navigator.canShare && navigator.canShare({ files: [file] }) && navigator.share) {
                navigator.share({ files: [file], title: t('ewShareTitle'), text: 'MalPop Tagalog · ' + t('ewShareTitle') + ' · tl.malpop.com' }).catch(function () {});
              } else fallback();
            } catch (e) { fallback(); }
          }, 'image/png');
        } else fallback();
      } catch (e) { fallback(); }
    });
  }

  /* ═══════════════ Events ═══════════════ */
  function prSelect(id) {
    state.prSel = id;
    renderPron();
    var it = pronById(id);
    if (it) playPronSound('audio/pron/' + it.id + '.mp3', it.head.split(' · ')[0], 1, 'fil-PH');
  }

  function onDocClick(e) {
    var tgt = e.target;
    if (!tgt || !tgt.closest) return;

    // language switch
    var lb = tgt.closest('#langSwitch .lang-btn');
    if (lb) { setLang(lb.getAttribute('data-lang')); return; }

    // tabs
    var tb = tgt.closest('.mode-tab');
    if (tb) { selectTab(tb.getAttribute('data-tab')); return; }

    // global search button + sheet
    if (tgt.closest('#gSearchBtn')) { openGSearch(); return; }
    if (tgt.closest('#micBtn')) { toggleMic(); return; }
    var hfb = tgt.closest('[data-handsfree]');
    if (hfb) { startHandsfree(hfb.getAttribute('data-handsfree')); return; }
    if (tgt.closest('[data-hf-stop]')) { stopHandsfree(); return; }
    if (tgt.closest('[data-hf-next]')) { hfSkip(); return; }
    if (tgt.closest('#gSearchClose') || tgt.closest('#gSearchBackdrop')) { closeGSearch(); return; }
    var ggo = tgt.closest('[data-gsearch-go]');
    if (ggo) { gsJump(ggo.getAttribute('data-gsearch-go')); return; }

    // modal generic close ([data-close="id"])
    var dc = tgt.closest('[data-close]');
    if (dc) { closeModal(dc.getAttribute('data-close')); return; }

    // pro modal
    if (tgt.closest('#proTopBtn')) { openPro('generic'); return; }
    if (tgt.closest('#proCloseBtn') || tgt.closest('#proBackdrop')) { closePro(); return; }
    if (tgt.closest('#proCtaBtn')) { showToast(t('soonToast')); return; }
    if (tgt.closest('#qaToggleBtn')) {
      var on = !isPro();
      setPro(on);
      showToast(on ? t('proUnlockedToast') : t('proLockedToast'));
      return;
    }
    var po = tgt.closest('[data-pro-open]');
    if (po) { openPro(po.getAttribute('data-pro-open')); return; }

    // 🖼️ 9:16 emergency wallpaper
    if (tgt.closest('#ewGenerate')) { ewGenerate(true); return; }
    if (tgt.closest('#ewShare')) { ewShare(); return; }
    if (tgt.closest('#ewDownload')) { if (!ewCanvasEl || $('#ewDownload').getAttribute('href') === '#') { ewGenerate(false); return false; } return; }

    // 🔥 quest actions
    var qg = tgt.closest('[data-quest-go]');
    if (qg) { selectTab(qg.getAttribute('data-quest-go')); window.scrollTo(0, 0); return; }
    if (tgt.closest('[data-open-srs]')) { openSrs(); return; }
    if (tgt.closest('[data-open-vibelab]')) { openVibeLab(); return; }

    // 🔁 SRS controls
    if (tgt.closest('[data-srs-show]')) { if (srsSession) { srsSession.revealed = true; renderSrs(); } return; }
    if (tgt.closest('[data-srs-good]')) { srsRate(true); return; }
    if (tgt.closest('[data-srs-bad]')) { srsRate(false); return; }
    if (tgt.closest('[data-srs-next]')) { srsNext(); return; }
    if (tgt.closest('[data-srs-reopen]')) { openSrs(); return; }
    var srsb = tgt.closest('[data-srs-add]');
    if (srsb) { srsAddFromKey(srsb.getAttribute('data-srs-add')); return; }

    // 🌡️ Vibe Lab controls
    var tqp = tgt.closest('[data-tq-pick]');
    if (tqp) { tqPick(parseInt(tqp.getAttribute('data-tq-pick'), 10)); return; }
    if (tgt.closest('[data-tq-next]')) { tqNext(); return; }
    if (tgt.closest('[data-tq-save]')) { tqSaveSet(); return; }
    if (tgt.closest('[data-tq-practice]')) { tqPracticeMore(); return; }

    // 🔁 3x loop buttons
    var lb3 = tgt.closest('[data-loop3]');
    if (lb3) {
      var l3text = lb3.getAttribute('data-loop3');
      var lurl = lb3.getAttribute('data-pron-src') || sampleAudioFor(l3text);
      if (lurl) speakLoop3Mp3(l3text, lb3, lurl);
      else speakLoop3(l3text, lb3);
      return;
    }

    // static speak buttons (data-speak)
    var sb = tgt.closest('[data-speak]');
    if (sb) {
      var text = sb.getAttribute('data-speak');
      var rate = parseFloat(sb.getAttribute('data-rate') || '1');
      var slang = sb.getAttribute('data-lang') || 'fil-PH';
      speakFrom(sb, text, rate, slang);
      if (sb.getAttribute('data-pulse')) pulse(sb);
      return;
    }

    // Pron filter pills & tiles
    var pp = tgt.closest('[data-pr-filter]');
    if (pp) { state.prFilter = pp.getAttribute('data-pr-filter'); renderPron(); return; }
    var pt = tgt.closest('[data-pr]');
    if (pt) { prSelect(pt.getAttribute('data-pr')); pulse($('.pr-tile.is-sel')); return; }

    // Survival category pills
    var sp = tgt.closest('[data-surv-cat]');
    if (sp) { state.survCat = sp.getAttribute('data-surv-cat'); state.survPage = 1; renderSurv(); return; }
    if (tgt.closest('#survMore')) { state.survPage++; renderSurv(); return; }
    if (tgt.closest('#survSearchClear')) {
      state.survQuery = ''; state.survPage = 1;
      var inp = $('#survSearch'); if (inp) { inp.value = ''; inp.focus(); }
      renderSurv();
      return;
    }
    var star = tgt.closest('[data-star]');
    if (star) {
      var sid = star.getAttribute('data-star');
      if (state.saved[sid]) { delete state.saved[sid]; showToast(t('survSavedOff')); }
      else { state.saved[sid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveSaved();
      renderSurv();
      return;
    }
    var lcard = tgt.closest('.surv-card.is-locked');
    if (lcard && !tgt.closest('button')) { openPro('survival'); return; }

    // Vocab pills / search clear / show more / bookmark / locked card
    var vcp = tgt.closest('[data-voc-cat]');
    if (vcp) { state.vocCat = vcp.getAttribute('data-voc-cat'); state.vocPage = 1; renderVocab(); return; }
    if (tgt.closest('#vocMore')) { state.vocPage++; renderVocab(); return; }
    if (tgt.closest('#vocSearchClear')) {
      state.vocQuery = ''; state.vocPage = 1;
      var vinp = $('#vocSearch'); if (vinp) { vinp.value = ''; vinp.focus(); }
      renderVocab();
      var vclr = $('#vocSearchClear'); if (vclr) vclr.hidden = true;
      return;
    }
    var vsb = tgt.closest('[data-voc-star]');
    if (vsb) {
      var vsid = vsb.getAttribute('data-voc-star');
      if (state.vocSaved[vsid]) { delete state.vocSaved[vsid]; showToast(t('survSavedOff')); }
      else { state.vocSaved[vsid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVocSaved();
      renderVocab();
      return;
    }
    var vlock = tgt.closest('.voc-card.is-locked');
    if (vlock && !tgt.closest('button')) { openPro('vocab'); return; }

    // 💘 Rizz quick-open CTA (home surface entry → Vibe tab · Rizz mode)
    if (tgt.closest('[data-open-rizz]')) { gsJump('rizz'); return; }
    // Vibe / Rizz mode switch and filters
    var vmode = tgt.closest('[data-vibe-mode]');
    if (vmode) { state.vibeMode = vmode.getAttribute('data-vibe-mode'); renderVibe(); return; }
    var vbc = tgt.closest('[data-vb-cat]');
    if (vbc) { state.vibeCat = vbc.getAttribute('data-vb-cat'); state.vibePage = 1; renderVibeSlider(); return; }
    if (tgt.closest('#vibeMore')) { state.vibePage++; renderVibeSlider(); return; }
    var rgr = tgt.closest('[data-rizz-group]');
    if (rgr) { state.rizzGroup = rgr.getAttribute('data-rizz-group'); state.rizzPage = 1; renderRizz(); return; }
    if (tgt.closest('#rizzMore')) { state.rizzPage++; renderRizz(); return; }
    var vset = tgt.closest('[data-vb-set]');
    if (vset) {
      var vsetId = vset.getAttribute('data-vb-set');
      var vsetLv = parseInt(vset.getAttribute('data-vb-lv'), 10);
      if (vsetLv === 0 || vsetLv === 1 || vsetLv === 2) { state.vibeSel[vsetId] = vsetLv; updateVibeCard(vsetId); }
      return;
    }
    var vbs = tgt.closest('[data-vb-star]');
    if (vbs) {
      var vbid = vbs.getAttribute('data-vb-star');
      if (state.vbSaved[vbid]) { delete state.vbSaved[vbid]; showToast(t('survSavedOff')); }
      else { state.vbSaved[vbid] = true; questStep('save'); showToast(t('survSavedOn')); }
      saveVbSaved();
      renderVibe();
      return;
    }
    var vbl = tgt.closest('.vb-card.is-locked');
    if (vbl && !tgt.closest('button') && !tgt.closest('input')) { openPro('vibe'); return; }
    var rzl = tgt.closest('.rz-card.is-locked');
    if (rzl && !tgt.closest('button')) { openPro('rizz'); return; }

    // Patterns level pills
    var pl = tgt.closest('[data-pat-level]');
    if (pl) { state.patLevel = pl.getAttribute('data-pat-level'); state.patPage = 1; renderPatterns(); return; }
    if (tgt.closest('#patMore')) { state.patPage++; renderPatterns(); return; }
    if (tgt.closest('#patSearchClear')) {
      state.patQuery = '';
      var pinp = $('#patSearch'); if (pinp) { pinp.value = ''; pinp.focus(); }
      renderPatterns();
      return;
    }
    var lpcard = tgt.closest('.pat-card.is-locked');
    if (lpcard && !tgt.closest('button')) { openPro('patterns'); return; }

    // v2.0 packs — category pills, show more, locked cards
    var bzp = tgt.closest('[data-bz-cat]');
    if (bzp) { state.bzCat = bzp.getAttribute('data-bz-cat'); state.bzPage = 1; renderBusiness(); return; }
    if (tgt.closest('#bizMore')) { state.bzPage++; renderBusiness(); return; }
    var bzl = tgt.closest('.bz-card.is-locked');
    if (bzl && !tgt.closest('button')) { openPro('business'); return; }
    var hmp = tgt.closest('[data-hm-cat]');
    if (hmp) { state.hmCat = hmp.getAttribute('data-hm-cat'); state.hmPage = 1; renderHumor(); return; }
    if (tgt.closest('#humMore')) { state.hmPage++; renderHumor(); return; }
    var hml = tgt.closest('.hm-card.is-locked');
    if (hml && !tgt.closest('button')) { openPro('humor'); return; }
    var ltp = tgt.closest('[data-lt-cat]');
    if (ltp) { state.ltCat = ltp.getAttribute('data-lt-cat'); state.ltPage = 1; renderLiteral(); return; }
    if (tgt.closest('#litMore')) { state.ltPage++; renderLiteral(); return; }
    var ltl = tgt.closest('.lt-card.is-locked');
    if (ltl && !tgt.closest('button')) { openPro('literal'); return; }
    var gwp = tgt.closest('[data-gw-cat]');
    if (gwp) { state.gwCat = gwp.getAttribute('data-gw-cat'); state.gwPage = 1; renderConnectors(); return; }
    if (tgt.closest('#connMore')) { state.gwPage++; renderConnectors(); return; }
    var gwl = tgt.closest('.gw-card.is-locked');
    if (gwl && !tgt.closest('button')) { openPro('connectors'); return; }

    // Pro lock rows
    var lr = tgt.closest('[data-pro]');
    if (lr) { openPro(lr.getAttribute('data-pro')); return; }

    // Regional pills & accordion
    var dp = tgt.closest('[data-dial-region]');
    if (dp) { state.dialRegion = dp.getAttribute('data-dial-region'); state.dialOpen = null; renderRegional(); return; }
    var dt = tgt.closest('[data-dial-toggle]');
    if (dt) {
      var did = dt.getAttribute('data-dial-toggle');
      state.dialOpen = (state.dialOpen === did) ? null : did;
      renderRegional();
      return;
    }

    // Quiz
    if (tgt.closest('[data-quiz-back]')) { state.quiz.view = 'levels'; state.quiz.level = null; renderQuiz(); return; }
    var qs = tgt.closest('[data-quiz-start]');
    if (qs) { startQuiz(qs.getAttribute('data-quiz-start')); return; }
    var qo = tgt.closest('[data-qz-opt]');
    if (qo) {
      if (state.quiz.answered) return;
      var i = parseInt(qo.getAttribute('data-qz-opt'), 10);
      state.quiz.chosen = i;
      state.quiz.answered = true;
      var curq = state.quiz.qs[state.quiz.idx];
      if (i === curq.correct) state.quiz.score++;
      else if (curq.snap) srsAdd(curq.snap, { wrong: true, toast: t('tqWrongAdded') });
      renderQuizQuestion();
      return;
    }
    if (tgt.closest('[data-quiz-next]')) {
      state.quiz.idx++;
      state.quiz.answered = false;
      state.quiz.chosen = -1;
      if (state.quiz.idx >= state.quiz.qs.length) {
        var lv = null;
        LEVELS.forEach(function (x) { if (x.id === state.quiz.level) lv = x; });
        if (lv) saveQuizBest(lv.id, state.quiz.score, state.quiz.qs.length);
        state.quiz.view = 'result';
        questStep('quiz');
      }
      renderQuiz();
      return;
    }
    if (tgt.closest('[data-quiz-share]')) { shareResult(); return; }
  }

  function onDocInput(e) {
    var tgt = e.target;
    if (!tgt) return;
    if (tgt.id === 'survSearch') { state.survQuery = tgt.value || ''; state.survPage = 1; renderSurv(); }
    else if (tgt.id === 'patSearch') { state.patQuery = tgt.value || ''; state.patPage = 1; renderPatterns(); }
    else if (tgt.id === 'vocSearch') { state.vocQuery = tgt.value || ''; state.vocPage = 1; renderVocab(); }
    else if (tgt.id === 'gSearchInput') { state.gsQuery = tgt.value || ''; gsRender(); }
    if (tgt.getAttribute && tgt.getAttribute('data-vb-range')) {
      var rid = tgt.getAttribute('data-vb-range');
      var lv = parseInt(tgt.value, 10);
      if (lv === 0 || lv === 1 || lv === 2) { state.vibeSel[rid] = lv; updateVibeCard(rid); }
    }
  }
  function onDocKey(e) {
    if (e.key === 'Escape') {
      if (loop.active) stopLoop();
      if (hf.active) stopHandsfree();
      if (micState.active) stopMic();
      closeGSearch(); closePro();
      if ($('#srsModal') && !$('#srsModal').hidden) closeModal('srsModal');
      if ($('#vibeLabModal') && !$('#vibeLabModal').hidden) closeModal('vibeLabModal');
    }
  }
  function onPhon() {
    var cb = $('#phonToggle');
    state.phon = cb ? !!cb.checked : true;
    store.set(LS.phon, state.phon ? '1' : '0');
    document.body.classList.toggle('phon-off', !state.phon);
  }

  /* ═══════════════ Init ═══════════════ */
  function detectLang() {
    var saved = store.get(LS.lang);
    if (saved && LANGS.indexOf(saved) !== -1) return saved;
    try {
      var nav = String(navigator.language || navigator.userLanguage || '').toLowerCase();
      var code = nav.split('-')[0];
      if (code === 'zh') return 'zh';
      if (LANGS.indexOf(code) !== -1) return code;
    } catch (e) {}
    return 'en';
  }
  function init() {
    state.lang = detectLang();
    var ph = store.get(LS.phon);
    state.phon = ph !== '0';
    var cb = $('#phonToggle');
    if (cb) { cb.checked = state.phon; }
    document.body.classList.toggle('phon-off', !state.phon);
    loadSaved();
    loadVocSaved();
    loadVbSaved();
    srsLoad();

    document.documentElement.lang = state.lang;
    $$('#langSwitch .lang-btn').forEach(function (b) {
      var on = b.getAttribute('data-lang') === state.lang;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    applyStaticI18n();
    questLoad();
    renderQuest();
    updateStreakBadge();
    updateProPill();
    updateMicUI();
    window.addEventListener('load', function () { if (!vocabReady()) loadVocabChunks(); });

    document.addEventListener('click', onDocClick);
    document.addEventListener('input', onDocInput);
    document.addEventListener('keydown', onDocKey);
    if (cb) cb.addEventListener('change', onPhon);

    selectTab(state.tab);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();

  /* QA hook (used by the verification script) */
  window.MalPopTL = {
    state: state,
    i18n: I18N,
    langs: LANGS,
    t: t,
    setLang: setLang,
    selectTab: selectTab,
    isPro: isPro,
    _setPro: setPro,
    speak: speak,
    speakLoop3: speakLoop3,
    speakLoop3Mp3: speakLoop3Mp3,
    stopLoop: stopLoop,
    voiceFor: voiceFor,
    voiceScore: voiceScore,
    applyVoice: applyVoice,
    notifyNoVoice: notifyNoVoice,
    isFilVoice: isFilVoice,
    hasFilVoice: hasFilVoice,
    playMp3: playMp3,
    stopMp3: stopMp3,
    playPronSound: playPronSound,
    sampleAudioFor: sampleAudioFor,
    sampleAudioMap: SAMPLE_AUDIO_MAP,
    b2AudioFor: b2AudioFor,
    b2AudioMap: B2_AUDIO_MAP,
    b2AudioBase: B2_AUDIO_BASE,
    b2AudioDir: B2_AUDIO_DIR,
    playSample: function (text, rate) {
      var u = sampleAudioFor(text);
      if (!u) return false;
      playPronSound(u, text, rate || 1, 'fil-PH');
      return true;
    },
    FIL_VOICE_NOTE: FIL_VOICE_NOTE,
    mp3State: function () { return { src: mp3.el ? mp3.el.src : '', rate: mp3.el ? mp3.el.playbackRate : 0, paused: mp3.el ? mp3.el.paused : true, t: mp3.el ? mp3.el.currentTime : 0, dur: mp3.el ? mp3.el.duration : 0, ready: mp3.el ? mp3.el.readyState : 0, err: mp3.el && mp3.el.error ? mp3.el.error.code : 0 }; },
    _resetVoiceCache: function () { voiceCache = {}; },
    openPro: openPro,
    startQuiz: startQuiz,
    vocabData: vocabData,
    vibeData: vibeData,
    rizzData: rizzData,
    pronData: pronData,
    survival: survival,
    regionalData: regionalData,
    textbookData: textbookData,
    patternsData: patternsData,
    businessData: businessData,
    humorData: humorData,
    literalData: literalData,
    connectorsData: connectorsData,
    ensureData: ensureData,
    lazyReady: lazyReady,
    renderBusiness: renderBusiness,
    renderHumor: renderHumor,
    renderLiteral: renderLiteral,
    renderConnectors: renderConnectors,
    afterDataLoaded: afterDataLoaded,
    questStep: questStep,
    renderQuest: renderQuest,
    openGSearch: openGSearch,
    closeGSearch: closeGSearch,
    gsIndex: gsIndex,
    gsRefresh: gsRefresh,
    vocExText: vocExText,
    survTotal: survTotal,
    vocabReady: vocabReady,
    loadVocabChunks: loadVocabChunks,
    micLocales: MIC_LOCALES,
    micSupported: micSupported,
    toggleMic: toggleMic,
    stopMic: stopMic,
    micState: function () { return { active: micState.active }; },
    startHandsfree: startHandsfree,
    stopHandsfree: stopHandsfree,
    handsfreeSkip: hfSkip,
    handsfreeState: handsfreeState,
    openSrs: openSrs,
    openVibeLab: openVibeLab,
    srsDueList: srsDueList,
    srsAdd: srsAdd,
    srsLoad: srsLoad,
    tqState: function () { return tqState; },
    srsSession: function () { return srsSession; },
    questState: function () { return questState; },
    ewGenerate: ewGenerate,
    ewDraw: ewDraw,
    ewCanvas: function () { return ewCanvasEl; }
  };
})();
