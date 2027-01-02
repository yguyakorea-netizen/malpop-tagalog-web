/* ═════════════════════════════════════════════════════════════
   MalPop — 🧳 Travel Survival v3.0 (2027-01-02 · en · pt · tl 공통) · 검색창 + 1줄 카테고리 아코디언 UX
   · 화면: 상단 검색(#sitSearchInput) → 1줄 카테고리 아코디언(#sitAccordion · 기본 전체 접힘) → 하위 상황 칩 → 문장 카드
          → 검색 결과(#sitSearchPanel) · ⭐ 저장됨 행 · 🎧 핸즈프리 · 🎟️ Klook · 🚨 긴급번호 · 🖼️ 비상 배경화면은 그대로
   · 데이터: MalPopEN/PT/TL.survival() 그대로 (문장 삭제 0 · audio/ · B2_AUDIO_MAP 무변경)
   · 카드: MalPopEN/PT/TL._survCard(it) 재사용 — 🔊 듣기 · 🐢 · 🔁 3회 · ⭐ 저장 · 🔁 복습 · PRO 잠금 그대로
   · 상태 동기화: state.survQuery(검색어) · state.survCat(선택한 하위 상황 / 'all' / 'saved') → 🎧 핸즈프리 목록 그대로 동작
   · 11개 UI 언어(ko·ja·zh·es·vi·th·fr·de·id·pt·en): 그룹명 · 1줄 요약 · 검색 결과 · 빈 결과 · 칩 라벨 모두 state.lang 으로 전환
   ═════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var API = window.MalPopEN || window.MalPopPT || window.MalPopTL;
  if (!API || typeof API.survival !== 'function') return;
  var SITE = API === window.MalPopPT ? 'pt' : (API === window.MalPopTL ? 'tl' : 'en');
  var PAGE = 12;

  /* ── 카테고리 묶음 (사이트별 · 상황 100% 한 번씩 · 중복 0 · 누락 0) ── */
  var SITE_GROUPS = {"en": [{"key": "arrive", "icon": "✈️", "tint": "sky", "cats": ["airport", "immigration"]}, {"key": "stay", "icon": "🏨", "tint": "coral", "cats": ["hotel"]}, {"key": "food", "icon": "☕", "tint": "gold", "cats": ["restaurant", "cafe", "delivery"]}, {"key": "move", "icon": "🚕", "tint": "sky", "cats": ["taxi", "transit", "car"]}, {"key": "shop", "icon": "🛍️", "tint": "pink", "cats": ["shopping", "bank", "post", "sim"]}, {"key": "help", "icon": "🏥", "tint": "mint", "cats": ["hospital", "pharmacy", "emergency", "lost"]}, {"key": "fun", "icon": "🗺️", "tint": "violet", "cats": ["tour", "beach", "camp", "spa", "cinema", "stadium"]}, {"key": "daily", "icon": "💇", "tint": "sand", "cats": ["phone", "salon", "laundry", "family", "pet", "school", "neighbor", "weather"]}], "pt": [{"key": "arrive", "icon": "✈️", "tint": "sky", "cats": ["airport", "immigration"]}, {"key": "stay", "icon": "🏨", "tint": "coral", "cats": ["hotel", "hotel2", "aluguel"]}, {"key": "food", "icon": "☕", "tint": "gold", "cats": ["restaurant", "restaurante2", "cafe", "mercado"]}, {"key": "move", "icon": "🚕", "tint": "sky", "cats": ["taxi", "transport", "transporte2", "carro"]}, {"key": "shop", "icon": "🛍️", "tint": "pink", "cats": ["shopping", "banco", "banco2", "correio"]}, {"key": "help", "icon": "🏥", "tint": "mint", "cats": ["hospital", "emergency", "perdidos", "admin"]}, {"key": "fun", "icon": "🗺️", "tint": "violet", "cats": ["turismo", "ingressos", "balada", "academia"]}, {"key": "daily", "icon": "💇", "tint": "sand", "cats": ["phone", "salao", "pet", "escola"]}], "tl": [{"key": "arrive", "icon": "✈️", "tint": "sky", "cats": ["airport", "immigration"]}, {"key": "stay", "icon": "🏨", "tint": "coral", "cats": ["hotel", "rent", "camping"]}, {"key": "food", "icon": "☕", "tint": "gold", "cats": ["restaurant", "cafe", "delivery"]}, {"key": "move", "icon": "🚕", "tint": "sky", "cats": ["taxi", "car", "boat"]}, {"key": "shop", "icon": "🛍️", "tint": "pink", "cats": ["shopping", "bank", "post", "online"]}, {"key": "help", "icon": "🏥", "tint": "mint", "cats": ["hospital", "emergency", "accident", "police", "paperwork"]}, {"key": "fun", "icon": "🗺️", "tint": "violet", "cats": ["nightlife", "church", "wedding", "gym", "beach"]}, {"key": "daily", "icon": "💇", "tint": "sand", "cats": ["salon", "school-parents", "office", "vet"]}]};

  /* ── 그룹명 · 1줄 요약 서브타이틀 (11 UI 언어 · 사이트별) ── */
  var GROUP_TEXT_ALL = {"en": {"ko": {"arrive": ["출발·입국", "체크인, 수하물, 입국심사 질문…"], "stay": ["호텔", "체크인, 객실 문제, 체크아웃…"], "food": ["식당·카페·배달", "주문, 추천, 알레르기, 포장·배달…"], "move": ["택시·교통·렌터카", "택시 요금, 지하철·버스, 렌터카·주차…"], "shop": ["쇼핑·은행·우체국", "가격·환불, ATM·환전, 택배, 유심…"], "help": ["병원·약국·긴급", "증상 설명, 약국, 경찰·구급, 분실 신고…"], "fun": ["관광·여가", "투어, 해변, 캠핑, 마사지, 공연, 경기장…"], "daily": ["생활·서비스", "예약 전화, 미용실, 세탁, 아이·반려동물, 이웃…"]}, "ja": {"arrive": ["出発・入国", "チェックイン、荷物、入国審査の質問…"], "stay": ["ホテル", "チェックイン、部屋のトラブル、チェックアウト…"], "food": ["レストラン・カフェ・配達", "注文、おすすめ、アレルギー、テイクアウト…"], "move": ["タクシー・交通・レンタカー", "運賃、地下鉄・バス、レンタカー、駐車…"], "shop": ["買い物・銀行・郵便局", "価格・返品、ATM・両替、郵便、SIM…"], "help": ["病院・薬局・緊急", "症状、薬局、警察・救急、紛失届…"], "fun": ["観光・レジャー", "ツアー、ビーチ、キャンプ、マッサージ、公演、スタジアム…"], "daily": ["暮らし・サービス", "予約の電話、美容室、洗濯、子ども・ペット、ご近所…"]}, "zh": {"arrive": ["出发与入境", "值机、行李、入境审查提问…"], "stay": ["酒店", "入住、房间问题、退房…"], "food": ["餐厅·咖啡·外卖", "点餐、推荐、过敏、打包与外卖…"], "move": ["出租车·交通·租车", "打车价格、地铁公交、租车、停车…"], "shop": ["购物·银行·邮局", "价格与退款、ATM与换汇、快递、SIM卡…"], "help": ["医院·药店·紧急", "描述症状、药店、警察急救、报失…"], "fun": ["观光与休闲", "游览、海滩、露营、按摩、演出、体育场…"], "daily": ["生活与服务", "电话预约、理发店、洗衣、孩子与宠物、邻里…"]}, "es": {"arrive": ["Salida y frontera", "Check-in, equipaje, preguntas de inmigración…"], "stay": ["Hotel", "Check-in, problemas de habitación, check-out…"], "food": ["Restaurante, café y delivery", "Pedir, recomendaciones, alergias, para llevar…"], "move": ["Taxi, transporte y auto", "Tarifas, metro y bus, alquiler de auto, estacionar…"], "shop": ["Compras, banco y correo", "Precios, devoluciones, cajero y cambio, envíos, SIM…"], "help": ["Hospital, farmacia y urgencias", "Síntomas, farmacia, policía, ambulancia, objetos perdidos…"], "fun": ["Turismo y ocio", "Tours, playa, campamento, masaje, shows, estadio…"], "daily": ["Vida diaria y servicios", "Llamadas, peluquería, lavandería, niños, mascotas, vecinos…"]}, "vi": {"arrive": ["Khởi hành & nhập cảnh", "Check-in, hành lý, câu hỏi nhập cảnh…"], "stay": ["Khách sạn", "Nhận phòng, sự cố phòng, trả phòng…"], "food": ["Nhà hàng, cà phê & giao hàng", "Gọi món, gợi ý, dị ứng, mang đi…"], "move": ["Taxi, giao thông & thuê xe", "Giá taxi, tàu điện & xe buýt, thuê xe, đỗ xe…"], "shop": ["Mua sắm, ngân hàng & bưu điện", "Giá cả, hoàn tiền, ATM & đổi tiền, bưu phẩm, SIM…"], "help": ["Bệnh viện, hiệu thuốc & khẩn cấp", "Triệu chứng, nhà thuốc, cảnh sát, cấp cứu, mất đồ…"], "fun": ["Tham quan & giải trí", "Tour, biển, cắm trại, massage, show, sân vận động…"], "daily": ["Đời sống & dịch vụ", "Gọi đặt chỗ, làm tóc, giặt ủi, trẻ em, thú cưng, hàng xóm…"]}, "th": {"arrive": ["ออกเดินทาง-เข้าเมือง", "เช็กอิน สัมภาระ คำถามตรวจคนเข้าเมือง…"], "stay": ["โรงแรม", "เช็กอิน ปัญหาภายในห้อง เช็กเอาต์…"], "food": ["ร้านอาหาร-คาเฟ่-เดลิเวอรี", "สั่งอาหาร แนะนำเมนู แพ้อาหาร สั่งกลับบ้าน…"], "move": ["แท็กซี่-ขนส่ง-รถเช่า", "ค่าโดยสาร รถไฟใต้ดิน-รถเมล์ รถเช่า ที่จอดรถ…"], "shop": ["ช้อปปิ้ง-ธนาคาร-ไปรษณีย์", "ราคา คืนสินค้า ATM แลกเงิน ส่งพัสดุ ซิม…"], "help": ["โรงพยาบาล-ร้านยา-ฉุกเฉิน", "อาการ ร้านยา ตำรวจ รถพยาบาล แจ้งของหาย…"], "fun": ["เที่ยว-พักผ่อน", "ทัวร์ ชายหาด แคมป์ปิ้ง นวด การแสดง สนามกีฬา…"], "daily": ["ชีวิตประจำวัน-บริการ", "โทรจอง ร้านทำผม ซักผ้า เด็ก สัตว์เลี้ยง เพื่อนบ้าน…"]}, "fr": {"arrive": ["Départ et frontière", "Enregistrement, bagages, questions à l’immigration…"], "stay": ["Hôtel", "Arrivée, problèmes de chambre, départ…"], "food": ["Restaurant, café et livraison", "Commander, suggestions, allergies, à emporter…"], "move": ["Taxi, transports et location", "Tarifs, métro et bus, voiture de location, parking…"], "shop": ["Achats, banque et poste", "Prix, remboursements, DAB et change, colis, SIM…"], "help": ["Hôpital, pharmacie et urgences", "Symptômes, pharmacie, police, ambulance, objets perdus…"], "fun": ["Tourisme et loisirs", "Excursions, plage, camping, massage, spectacles, stade…"], "daily": ["Vie quotidienne et services", "Appels, coiffeur, blanchisserie, enfants, animaux, voisins…"]}, "de": {"arrive": ["Abflug & Einreise", "Check-in, Gepäck, Fragen bei der Einreise…"], "stay": ["Hotel", "Check-in, Zimmerprobleme, Check-out…"], "food": ["Restaurant, Café & Lieferung", "Bestellen, Empfehlungen, Allergien, zum Mitnehmen…"], "move": ["Taxi, Verkehr & Mietwagen", "Fahrpreise, U-Bahn & Bus, Mietwagen, Parken…"], "shop": ["Einkaufen, Bank & Post", "Preise, Rückgabe, Geldautomat & Wechsel, Paket, SIM…"], "help": ["Krankenhaus, Apotheke & Notfall", "Symptome, Apotheke, Polizei, Krankenwagen, Verlust…"], "fun": ["Sightseeing & Freizeit", "Touren, Strand, Camping, Massage, Shows, Stadion…"], "daily": ["Alltag & Service", "Anrufe, Friseur, Wäsche, Kinder, Haustiere, Nachbarn…"]}, "id": {"arrive": ["Keberangkatan & imigrasi", "Check-in, bagasi, pertanyaan imigrasi…"], "stay": ["Hotel", "Check-in, masalah kamar, check-out…"], "food": ["Restoran, kafe & pesan-antar", "Pesan, rekomendasi, alergi, bungkus…"], "move": ["Taksi, transportasi & sewa", "Tarif, kereta & bus, sewa mobil, parkir…"], "shop": ["Belanja, bank & pos", "Harga, refund, ATM & tukar uang, paket, SIM…"], "help": ["Rumah sakit, apotek & darurat", "Gejala, apotek, polisi, ambulans, barang hilang…"], "fun": ["Wisata & rekreasi", "Tur, pantai, kemah, pijat, pertunjukan, stadion…"], "daily": ["Sehari-hari & layanan", "Telepon, salon, laundry, anak, hewan, tetangga…"]}, "pt": {"arrive": ["Embarque e imigração", "Check-in, bagagem, perguntas na imigração…"], "stay": ["Hotel", "Check-in, problemas no quarto, check-out…"], "food": ["Restaurante, café e delivery", "Pedir, sugestões, alergias, para levar…"], "move": ["Táxi, transporte e carro", "Tarifas, metrô e ônibus, aluguel de carro, estacionar…"], "shop": ["Compras, banco e correio", "Preços, reembolso, caixa e câmbio, encomenda, chip…"], "help": ["Hospital, farmácia e emergência", "Sintomas, farmácia, polícia, ambulância, itens perdidos…"], "fun": ["Passeios e lazer", "Tours, praia, camping, massagem, shows, estádio…"], "daily": ["Dia a dia e serviços", "Ligações, salão, lavanderia, filhos, pets, vizinhos…"]}, "en": {"arrive": ["Departure & arrival", "Check-in, baggage, border questions…"], "stay": ["Hotel", "Check-in, room problems, check-out…"], "food": ["Restaurant, café & delivery", "Ordering, recommendations, allergies, takeaway…"], "move": ["Taxi, transit & rental car", "Fares, subway & bus, rental car, parking…"], "shop": ["Shopping, bank & post", "Prices, refunds, ATM & exchange, parcels, SIM…"], "help": ["Hospital, pharmacy & emergency", "Symptoms, pharmacy, police, ambulance, lost items…"], "fun": ["Sightseeing & leisure", "Tours, beach, camping, massage, shows, stadium…"], "daily": ["Daily life & services", "Phone bookings, salon, laundry, kids, pets, neighbors…"]}}, "pt": {"ko": {"arrive": ["출발·입국", "체크인, 수하물, 입국심사 질문…"], "stay": ["호텔·숙소", "체크인, 객실 문제, 장기 숙소·임대 계약…"], "food": ["식당·카페·마트", "슈하스카리아, 주문, 빵집·카페, 장보기·마트…"], "move": ["택시·교통·렌터카", "택시, 지하철·버스, 렌터카·주유·주차…"], "shop": ["쇼핑·은행·우체국", "가격·환불, ATM·Pix, 송금·택배…"], "help": ["병원·긴급·서류", "증상·약국, 경찰·구급, 분실 신고, 행정·서류…"], "fun": ["관광·공연·여가", "투어·명소, 티켓·공연, 나이트라이프, 헬스장…"], "daily": ["생활·서비스", "예약 전화, 미용실·이발소, 반려동물, 학교·학부모…"]}, "ja": {"arrive": ["出発・入国", "チェックイン、荷物、入国審査の質問…"], "stay": ["ホテル・宿泊", "チェックイン、部屋のトラブル、長期滞在の賃貸契約…"], "food": ["レストラン・カフェ・市場", "シュラスコ、注文、パダリア・カフェ、スーパー…"], "move": ["タクシー・交通・レンタカー", "タクシー、地下鉄・バス、レンタカー・給油・駐車…"], "shop": ["買い物・銀行・郵便局", "価格・返品、ATM・Pix、送金・郵便物…"], "help": ["病院・緊急・書類", "症状・薬局、警察・救急、紛失届、役所の手続き…"], "fun": ["観光・公演・レジャー", "ツアー・名所、チケット・公演、ナイトライフ、ジム…"], "daily": ["暮らし・サービス", "予約の電話、美容室・理髪店、ペット、学校・保護者…"]}, "zh": {"arrive": ["出发与入境", "值机、行李、入境审查提问…"], "stay": ["酒店与住宿", "入住、房间问题、长租与租赁合同…"], "food": ["餐厅·咖啡·超市", "烤肉店、点餐、面包咖啡、买菜购物…"], "move": ["出租车·交通·租车", "出租车、地铁公交、租车加油与停车…"], "shop": ["购物·银行·邮局", "价格与退款、ATM与Pix、汇款与快递…"], "help": ["医院·紧急·证件手续", "症状与药店、警察急救、报失、行政手续…"], "fun": ["观光·演出·休闲", "游览景点、门票演出、夜生活、健身…"], "daily": ["生活与服务", "电话预约、美发理发、宠物、学校家长…"]}, "en": {"arrive": ["Departure & arrival", "Check-in, baggage, border questions…"], "stay": ["Hotel & stays", "Check-in, room problems, long-term rentals…"], "food": ["Restaurant, café & market", "Churrascaria, ordering, bakery & coffee, groceries…"], "move": ["Taxi, transit & rental car", "Taxi, subway & bus, rental car, fuel & parking…"], "shop": ["Shopping, bank & post", "Prices, refunds, ATM & Pix, transfers, parcels…"], "help": ["Hospital, emergency & admin", "Symptoms, police, ambulance, lost items, admin…"], "fun": ["Sightseeing, shows & leisure", "Tours & landmarks, tickets & shows, nightlife, gym…"], "daily": ["Daily life & services", "Phone bookings, salon & barber, pets, school & parents…"]}, "es": {"arrive": ["Embarque e inmigración", "Check-in, equipaje, preguntas de inmigración…"], "stay": ["Hotel y alojamiento", "Check-in, problemas de habitación, alquiler de larga estancia…"], "food": ["Restaurante, café y mercado", "Churrasquería, pedir, panadería y café, supermercado…"], "move": ["Taxi, transporte y auto", "Taxi, metro y bus, alquiler, combustible y estacionar…"], "shop": ["Compras, banco y correo", "Precios, devoluciones, cajero y Pix, envíos…"], "help": ["Hospital, urgencias y trámites", "Síntomas, policía, ambulancia, objetos perdidos, trámites…"], "fun": ["Turismo, shows y ocio", "Tours y lugares, entradas y shows, vida nocturna, gimnasio…"], "daily": ["Vida diaria y servicios", "Llamadas, peluquería y barbería, mascotas, escuela y padres…"]}, "vi": {"arrive": ["Khởi hành & nhập cảnh", "Check-in, hành lý, câu hỏi nhập cảnh…"], "stay": ["Khách sạn & chỗ ở", "Nhận phòng, sự cố phòng, thuê ở dài hạn…"], "food": ["Nhà hàng, cà phê & chợ", "Quán nướng, gọi món, bánh mì & cà phê, đi chợ…"], "move": ["Taxi, giao thông & thuê xe", "Taxi, tàu điện & xe buýt, thuê xe, đổ xăng, đỗ xe…"], "shop": ["Mua sắm, ngân hàng & bưu điện", "Giá cả, hoàn tiền, ATM & Pix, chuyển tiền, bưu kiện…"], "help": ["Bệnh viện, khẩn cấp & giấy tờ", "Triệu chứng, cảnh sát, cấp cứu, mất đồ, thủ tục hành chính…"], "fun": ["Tham quan, show & giải trí", "Tour và điểm đến, vé và show, tiệc đêm, phòng gym…"], "daily": ["Đời sống & dịch vụ", "Gọi đặt chỗ, salon & tiệm hớt tóc, thú cưng, trường học & phụ huynh…"]}, "th": {"arrive": ["ออกเดินทาง-เข้าเมือง", "เช็กอิน สัมภาระ คำถามตรวจคนเข้าเมือง…"], "stay": ["โรงแรม-ที่พัก", "เช็กอิน ปัญหาห้อง เช่าพักระยะยาว…"], "food": ["ร้านอาหาร-คาเฟ่-ซูเปอร์", "ชูราสคูเรีย สั่งอาหาร เบเกอรี-คาเฟ่ ซื้อของในซูเปอร์…"], "move": ["แท็กซี่-ขนส่ง-รถเช่า", "แท็กซี่ รถไฟใต้ดิน-รถเมล์ รถเช่า เติมน้ำมัน ที่จอดรถ…"], "shop": ["ช้อปปิ้ง-ธนาคาร-ไปรษณีย์", "ราคา คืนสินค้า ATM พิกซ์ โอนเงิน ส่งพัสดุ…"], "help": ["โรงพยาบาล-ฉุกเฉิน-เอกสาร", "อาการ ร้านยา ตำรวจ รถพยาบาล แจ้งของหาย งานเอกสาร…"], "fun": ["เที่ยว-การแสดง-พักผ่อน", "ทัวร์และสถานที่ ตั๋วและการแสดง ไนต์ไลฟ์ ฟิตเนส…"], "daily": ["ชีวิตประจำวัน-บริการ", "โทรจอง ร้านทำผม-ตัดผม สัตว์เลี้ยง โรงเรียน-ผู้ปกครอง…"]}, "fr": {"arrive": ["Départ et frontière", "Enregistrement, bagages, questions à l’immigration…"], "stay": ["Hôtel et hébergement", "Arrivée, problèmes de chambre, location longue durée…"], "food": ["Restaurant, café et marché", "Churrascaria, commander, boulangerie et café, supermarché…"], "move": ["Taxi, transports et location", "Taxi, métro et bus, location, carburant et parking…"], "shop": ["Achats, banque et poste", "Prix, remboursements, DAB et Pix, virements, colis…"], "help": ["Hôpital, urgences et démarches", "Symptômes, police, ambulance, objets perdus, formalités…"], "fun": ["Tourisme, spectacles et loisirs", "Excursions et sites, billets et spectacles, sorties, salle de sport…"], "daily": ["Vie quotidienne et services", "Appels, coiffeur et barbier, animaux, école et parents…"]}, "de": {"arrive": ["Abflug & Einreise", "Check-in, Gepäck, Fragen bei der Einreise…"], "stay": ["Hotel & Unterkunft", "Check-in, Zimmerprobleme, Langzeitmiete…"], "food": ["Restaurant, Café & Markt", "Churrascaria, Bestellen, Bäckerei & Café, Supermarkt…"], "move": ["Taxi, Verkehr & Mietwagen", "Taxi, U-Bahn & Bus, Mietwagen, tanken, parken…"], "shop": ["Einkaufen, Bank & Post", "Preise, Rückgabe, Geldautomat & Pix, Überweisung, Paket…"], "help": ["Krankenhaus, Notfall & Behörden", "Symptome, Polizei, Krankenwagen, Verlust, Behördengänge…"], "fun": ["Sightseeing, Shows & Freizeit", "Touren & Sehenswürdigkeiten, Tickets & Shows, Nightlife, Fitness…"], "daily": ["Alltag & Service", "Anrufe, Friseur & Barbier, Haustiere, Schule & Eltern…"]}, "id": {"arrive": ["Keberangkatan & imigrasi", "Check-in, bagasi, pertanyaan imigrasi…"], "stay": ["Hotel & penginapan", "Check-in, masalah kamar, sewa jangka panjang…"], "food": ["Restoran, kafe & pasar", "Churrascaria, pesan, toko roti & kafe, belanja…"], "move": ["Taksi, transportasi & sewa", "Taksi, kereta & bus, sewa mobil, isi bensin, parkir…"], "shop": ["Belanja, bank & pos", "Harga, refund, ATM & Pix, transfer, paket…"], "help": ["Rumah sakit, darurat & dokumen", "Gejala, polisi, ambulans, barang hilang, urusan administrasi…"], "fun": ["Wisata, pertunjukan & rekreasi", "Tur & tempat wisata, tiket & pertunjukan, hiburan malam, gym…"], "daily": ["Sehari-hari & layanan", "Telepon, salon & pangkas, hewan peliharaan, sekolah & orang tua…"]}, "pt": {"arrive": ["Embarque e imigração", "Check-in, bagagem, perguntas na imigração…"], "stay": ["Hotel e hospedagem", "Check-in, problemas no quarto, aluguel de longa temporada…"], "food": ["Restaurante, café e mercado", "Churrascaria, pedir, padaria e café, supermercado…"], "move": ["Táxi, transporte e carro", "Táxi, metrô e ônibus, aluguel de carro, gasolina, estacionar…"], "shop": ["Compras, banco e correio", "Preços, reembolso, caixa e Pix, transferências, encomendas…"], "help": ["Hospital, emergência e documentos", "Sintomas, polícia, ambulância, itens perdidos, burocracia…"], "fun": ["Turismo, shows e lazer", "Tours e pontos turísticos, ingressos e shows, vida noturna, academia…"], "daily": ["Dia a dia e serviços", "Ligações, salão e barbearia, pets, escola e pais…"]}}, "tl": {"ko": {"arrive": ["출발·입국", "체크인, 수하물, 입국심사 질문…"], "stay": ["호텔·숙소·캠핑", "체크인, 집 구하기·임대인, 캠핑·야외…"], "food": ["식당·카페·배달", "주문, 추천, 알레르기, 음식 배달 앱…"], "move": ["택시·자동차·배", "택시, 주유·차량, 배·페리…"], "shop": ["쇼핑·은행·우체국", "가격·환불, 은행 창구, 택배·우체국, 온라인·앱…"], "help": ["병원·긴급·경찰", "증상, 사고·보험, 경찰·바랑가이, 행정·서류…"], "fun": ["모임·여가·해변", "바·나이트라이프, 성당·사원, 결혼식, 헬스장, 해변…"], "daily": ["생활·서비스", "미용실·이발소, 학교·학부모, 사무실·직장, 동물병원…"]}, "ja": {"arrive": ["出発・入国", "チェックイン、荷物、入国審査の質問…"], "stay": ["ホテル・宿泊・キャンプ", "チェックイン、部屋探し・大家、キャンプ・アウトドア…"], "food": ["レストラン・カフェ・配達", "注文、おすすめ、アレルギー、フードデリバリー…"], "move": ["タクシー・車・船", "タクシー、給油・車、船・フェリー…"], "shop": ["買い物・銀行・郵便局", "価格・返品、銀行窓口、郵便・配達、オンライン・アプリ…"], "help": ["病院・緊急・警察", "症状、事故・保険、警察・バランガイ、役所の手続き…"], "fun": ["集まり・レジャー・ビーチ", "バー・ナイトライフ、教会・寺院、結婚式、ジム、ビーチ…"], "daily": ["暮らし・サービス", "美容室・理髪店、学校・保護者、オフィス・職場、動物病院…"]}, "zh": {"arrive": ["出发与入境", "值机、行李、入境审查提问…"], "stay": ["酒店·租房·露营", "入住、找房与房东、露营户外…"], "food": ["餐厅·咖啡·外卖", "点餐、推荐、过敏、外卖软件…"], "move": ["出租车·汽车·船", "出租车、加油用车、船与轮渡…"], "shop": ["购物·银行·邮局", "价格退款、银行柜台、快递邮局、线上与App…"], "help": ["医院·紧急·警察", "症状、事故与保险、警察、行政手续…"], "fun": ["聚会·休闲·海滩", "酒吧夜生活、教堂寺庙、婚礼、健身房、海滩…"], "daily": ["生活与服务", "美发理发、学校家长、办公室职场、宠物医院…"]}, "en": {"arrive": ["Departure & arrival", "Check-in, baggage, border questions…"], "stay": ["Hotel, rent & camping", "Check-in, renting & landlords, camping & outdoors…"], "food": ["Restaurant, café & delivery", "Ordering, recommendations, allergies, delivery apps…"], "move": ["Taxi, car & boats", "Taxi, fuel & cars, boats & ferries…"], "shop": ["Shopping, bank & post", "Prices, refunds, bank counter, parcels & post, online & apps…"], "help": ["Hospital, emergency & police", "Symptoms, accidents & insurance, police & barangay, paperwork…"], "fun": ["Social, leisure & beach", "Bars & nightlife, church & temple, weddings, gym, beach…"], "daily": ["Daily life & services", "Salon & barber, school & parents, office & work, vet…"]}, "id": {"arrive": ["Keberangkatan & imigrasi", "Check-in, bagasi, pertanyaan imigrasi…"], "stay": ["Hotel, sewa & kemah", "Check-in, sewa rumah & pemilik, kemah & alam terbuka…"], "food": ["Restoran, kafe & pesan-antar", "Pesan, rekomendasi, alergi, aplikasi pesan-antar…"], "move": ["Taksi, mobil & kapal", "Taksi, isi bensin & mobil, kapal & feri…"], "shop": ["Belanja, bank & pos", "Harga, refund, loket bank, paket & pos, online & aplikasi…"], "help": ["Rumah sakit, darurat & polisi", "Gejala, kecelakaan & asuransi, polisi & barangay, urusan administrasi…"], "fun": ["Sosial, rekreasi & pantai", "Bar & hiburan malam, gereja & kuil, pernikahan, gym, pantai…"], "daily": ["Sehari-hari & layanan", "Salon & pangkas, sekolah & orang tua, kantor & kerja, dokter hewan…"]}, "es": {"arrive": ["Salida y frontera", "Check-in, equipaje, preguntas de inmigración…"], "stay": ["Hotel, alquiler y campamento", "Check-in, alquiler y casero, campamento y aire libre…"], "food": ["Restaurante, café y delivery", "Pedir, recomendaciones, alergias, apps de delivery…"], "move": ["Taxi, auto y barco", "Taxi, combustible, barcos y ferris…"], "shop": ["Compras, banco y correo", "Precios, devoluciones, banco, envíos y correo, online y apps…"], "help": ["Hospital, emergencias y policía", "Síntomas, accidentes y seguro, policía y barangay, trámites…"], "fun": ["Vida social, ocio y playa", "Bares y vida nocturna, iglesias y templos, bodas, gimnasio, playa…"], "daily": ["Vida diaria y servicios", "Peluquería, escuela y padres, oficina y trabajo, veterinaria…"]}, "vi": {"arrive": ["Khởi hành & nhập cảnh", "Check-in, hành lý, câu hỏi nhập cảnh…"], "stay": ["Khách sạn, thuê nhà & cắm trại", "Nhận phòng, thuê nhà & chủ nhà, cắm trại ngoài trời…"], "food": ["Nhà hàng, cà phê & giao hàng", "Gọi món, gợi ý, dị ứng, ứng dụng giao đồ ăn…"], "move": ["Taxi, ô tô & tàu thuyền", "Taxi, xăng dầu & xe, tàu và phà…"], "shop": ["Mua sắm, ngân hàng & bưu điện", "Giá cả, hoàn tiền, quầy giao dịch, bưu kiện & bưu điện, trực tuyến & ứng dụng…"], "help": ["Bệnh viện, khẩn cấp & cảnh sát", "Triệu chứng, tai nạn & bảo hiểm, cảnh sát & barangay, thủ tục giấy tờ…"], "fun": ["Tiệc tùng, giải trí & biển", "Quán bar & tiệc đêm, nhà thờ & chùa, đám cưới, phòng gym, biển…"], "daily": ["Đời sống & dịch vụ", "Salon & tiệm hớt tóc, trường học & phụ huynh, văn phòng, bác sĩ thú y…"]}, "th": {"arrive": ["ออกเดินทาง-เข้าเมือง", "เช็กอิน สัมภาระ คำถามตรวจคนเข้าเมือง…"], "stay": ["โรงแรม-เช่าบ้าน-แคมป์ปิ้ง", "เช็กอิน เช่าบ้าน-เจ้าของบ้าน แคมป์ปิ้ง-กลางแจ้ง…"], "food": ["ร้านอาหาร-คาเฟ่-เดลิเวอรี", "สั่งอาหาร แนะนำ เมนู แพ้อาหาร แอปส่งอาหาร…"], "move": ["แท็กซี่-รถ-เรือ", "แท็กซี่ เติมน้ำมัน-รถ เรือ-เรือเฟอร์รี…"], "shop": ["ช้อปปิ้ง-ธนาคาร-ไปรษณีย์", "ราคา คืนสินค้า เคาน์เตอร์ธนาคาร พัสดุ-ไปรษณีย์ ออนไลน์-แอป…"], "help": ["โรงพยาบาล-ฉุกเฉิน-ตำรวจ", "อาการ อุบัติเหตุ-ประกัน ตำรวจ-บารังไกย์ งานเอกสาร…"], "fun": ["สังสรรค์-พักผ่อน-ชายหาด", "บาร์-ไนต์ไลฟ์ วัด-โบสถ์ งานแต่ง ฟิตเนส ชายหาด…"], "daily": ["ชีวิตประจำวัน-บริการ", "ร้านทำผม-ตัดผม โรงเรียน-ผู้ปกครอง ออฟฟิศ คลินิกสัตว์…"]}, "fr": {"arrive": ["Départ et frontière", "Enregistrement, bagages, questions à l’immigration…"], "stay": ["Hôtel, location et camping", "Arrivée, location et propriétaire, camping et plein air…"], "food": ["Restaurant, café et livraison", "Commander, suggestions, allergies, applis de livraison…"], "move": ["Taxi, voiture et bateau", "Taxi, carburant, bateaux et ferries…"], "shop": ["Achats, banque et poste", "Prix, remboursements, guichet, colis et poste, en ligne et applis…"], "help": ["Hôpital, urgences et police", "Symptômes, accidents et assurance, police et barangay, formalités…"], "fun": ["Sorties, loisirs et plage", "Bars et vie nocturne, églises et temples, mariages, salle de sport, plage…"], "daily": ["Vie quotidienne et services", "Coiffeur et barbier, école et parents, bureau et travail, vétérinaire…"]}, "de": {"arrive": ["Abflug & Einreise", "Check-in, Gepäck, Fragen bei der Einreise…"], "stay": ["Hotel, Miete & Camping", "Check-in, Miete & Vermieter, Camping & Outdoor…"], "food": ["Restaurant, Café & Lieferung", "Bestellen, Empfehlungen, Allergien, Liefer-Apps…"], "move": ["Taxi, Auto & Boot", "Taxi, Tanken, Boote & Fähren…"], "shop": ["Einkaufen, Bank & Post", "Preise, Rückgabe, Bankschalter, Paket & Post, online & Apps…"], "help": ["Krankenhaus, Notfall & Polizei", "Symptome, Unfall & Versicherung, Polizei & Barangay, Behörden…"], "fun": ["Ausgehen, Freizeit & Strand", "Bars & Nightlife, Kirchen & Tempel, Hochzeiten, Fitness, Strand…"], "daily": ["Alltag & Service", "Friseur & Barbier, Schule & Eltern, Büro & Arbeit, Tierarzt…"]}, "pt": {"arrive": ["Embarque e imigração", "Check-in, bagagem, perguntas na imigração…"], "stay": ["Hotel, aluguel e camping", "Check-in, aluguel e locador, camping e ar livre…"], "food": ["Restaurante, café e delivery", "Pedir, sugestões, alergias, apps de delivery…"], "move": ["Táxi, carro e barco", "Táxi, combustível, barcos e balsas…"], "shop": ["Compras, banco e correio", "Preços, reembolso, caixa do banco, encomendas e correio, online e apps…"], "help": ["Hospital, emergência e polícia", "Sintomas, acidentes e seguro, polícia e barangay, documentos…"], "fun": ["Vida social, lazer e praia", "Bares e vida noturna, igrejas e templos, casamentos, academia, praia…"], "daily": ["Dia a dia e serviços", "Salão e barbearia, escola e pais, escritório e trabalho, veterinário…"]}}};
  var GROUP_TEXT = GROUP_TEXT_ALL[SITE] || GROUP_TEXT_ALL.en || {};

  /* ── 검색 결과 · 빈 결과 · 칩 라벨 (11 UI 언어) ── */
  var UI = {"ko": {"all": "전체", "catAria": "상황 카테고리", "searchAria": "상황·표현 검색", "chipsAria": "{name} 하위 상황", "panelAria": "{name} 문장", "resTitle": "‘{q}’ 검색 결과", "resCount": "상황 {c} · 문장 {n}", "resCatsAria": "일치하는 상황", "emptyTitle": "‘{q}’와 일치하는 표현이 없어요", "emptyBody": "다른 표현이나 상황 이름으로 검색해 보세요. × 를 누르면 카테고리 목록으로 돌아가요.", "resNone": "일치하는 문장은 없지만, 위 상황을 눌러 바로 열어 볼 수 있어요.", "savedName": "저장됨", "savedSub": "⭐ 누른 문장을 한곳에 모아 봐요…"}, "ja": {"all": "すべて", "catAria": "状況カテゴリー", "searchAria": "状況・表現を検索", "chipsAria": "{name}の下位カテゴリー", "panelAria": "{name}のフレーズ", "resTitle": "「{q}」の検索結果", "resCount": "状況 {c} · フレーズ {n}", "resCatsAria": "一致する状況", "emptyTitle": "「{q}」に一致する表現がありません", "emptyBody": "別の表現や状況名で検索してみてください。× を押すとカテゴリー一覧に戻ります。", "resNone": "一致するフレーズはありませんが、上の状況を押せばすぐに開けます。", "savedName": "保存済み", "savedSub": "⭐を付けたフレーズをまとめて見る…"}, "zh": {"all": "全部", "catAria": "情境分类", "searchAria": "搜索情境与表达", "chipsAria": "{name} 子分类", "panelAria": "{name} 句子", "resTitle": "“{q}” 搜索结果", "resCount": "分类 {c} · 句子 {n}", "resCatsAria": "匹配的分类", "emptyTitle": "没有与“{q}”匹配的表达", "emptyBody": "换一个表达或分类名称试试。按 × 即可返回分类列表。", "resNone": "没有匹配的句子，但可以点上方分类直接打开。", "savedName": "已收藏", "savedSub": "集中查看 ⭐ 收藏的句子…"}, "es": {"all": "Todo", "catAria": "Categorías de situaciones", "searchAria": "Buscar situaciones y frases", "chipsAria": "Subtemas de {name}", "panelAria": "Frases de {name}", "resTitle": "Resultados para «{q}»", "resCount": "{c} categorías · {n} frases", "resCatsAria": "Categorías coincidentes", "emptyTitle": "No hay frases que coincidan con «{q}»", "emptyBody": "Prueba con otra frase o con el nombre de una situación. Pulsa × para volver a la lista de categorías.", "resNone": "No hay frases coincidentes, pero puedes tocar una situación de arriba para abrirla.", "savedName": "Guardados", "savedSub": "Todas las frases que marcaste con ⭐…"}, "vi": {"all": "Tất cả", "catAria": "Danh mục tình huống", "searchAria": "Tìm tình huống và câu nói", "chipsAria": "Tình huống con của {name}", "panelAria": "Câu của {name}", "resTitle": "Kết quả cho “{q}”", "resCount": "{c} tình huống · {n} câu", "resCatsAria": "Tình huống khớp", "emptyTitle": "Không có câu nào khớp với “{q}”", "emptyBody": "Hãy thử một cách nói khác hoặc tên tình huống. Bấm × để quay lại danh mục.", "resNone": "Không có câu khớp, nhưng bạn có thể bấm vào tình huống ở trên để mở ngay.", "savedName": "Đã lưu", "savedSub": "Tất cả câu bạn đã gắn ⭐…"}, "th": {"all": "ทั้งหมด", "catAria": "หมวดหมู่สถานการณ์", "searchAria": "ค้นหาสถานการณ์และวลี", "chipsAria": "สถานการณ์ย่อยของ {name}", "panelAria": "วลีใน {name}", "resTitle": "ผลการค้นหา “{q}”", "resCount": "{c} หมวด · {n} วลี", "resCatsAria": "หมวดที่ตรงกัน", "emptyTitle": "ไม่มีวลีที่ตรงกับ “{q}”", "emptyBody": "ลองค้นหาด้วยคำอื่นหรือชื่อสถานการณ์ แตะ × เพื่อกลับไปยังรายการหมวดหมู่", "resNone": "ไม่มีวลีที่ตรงกัน แต่กดหมวดด้านบนเพื่อเปิดดูได้ทันที", "savedName": "บันทึกไว้", "savedSub": "รวมวลีที่คุณกด ⭐ ไว้…"}, "fr": {"all": "Tout", "catAria": "Catégories de situations", "searchAria": "Rechercher situations et phrases", "chipsAria": "Sous-situations de {name}", "panelAria": "Phrases de {name}", "resTitle": "Résultats pour « {q} »", "resCount": "{c} catégories · {n} phrases", "resCatsAria": "Catégories correspondantes", "emptyTitle": "Aucune phrase ne correspond à « {q} »", "emptyBody": "Essayez une autre expression ou un nom de situation. Appuyez sur × pour revenir aux catégories.", "resNone": "Aucune phrase ne correspond, mais touchez une situation ci-dessus pour l’ouvrir.", "savedName": "Enregistrés", "savedSub": "Toutes les phrases marquées ⭐…"}, "de": {"all": "Alle", "catAria": "Situationskategorien", "searchAria": "Situationen und Sätze suchen", "chipsAria": "Unterthemen von {name}", "panelAria": "Sätze für {name}", "resTitle": "Ergebnisse für „{q}“", "resCount": "{c} Kategorien · {n} Sätze", "resCatsAria": "Passende Kategorien", "emptyTitle": "Keine Phrase passt zu „{q}“", "emptyBody": "Versuche eine andere Phrase oder einen Situationsnamen. Mit × zurück zur Kategorienliste.", "resNone": "Keine passende Phrase – tippe oben auf eine Kategorie, um sie zu öffnen.", "savedName": "Gespeichert", "savedSub": "Alle mit ⭐ markierten Sätze…"}, "id": {"all": "Semua", "catAria": "Kategori situasi", "searchAria": "Cari situasi dan frasa", "chipsAria": "Subtema {name}", "panelAria": "Frasa {name}", "resTitle": "Hasil untuk “{q}”", "resCount": "{c} kategori · {n} frasa", "resCatsAria": "Kategori cocok", "emptyTitle": "Tidak ada frasa yang cocok dengan “{q}”", "emptyBody": "Coba frasa lain atau nama situasi. Tekan × untuk kembali ke daftar kategori.", "resNone": "Tidak ada frasa yang cocok, tetapi ketuk situasi di atas untuk membukanya.", "savedName": "Tersimpan", "savedSub": "Semua frasa yang kamu beri ⭐…"}, "pt": {"all": "Tudo", "catAria": "Categorias de situações", "searchAria": "Buscar situações e frases", "chipsAria": "Subtemas de {name}", "panelAria": "Frases de {name}", "resTitle": "Resultados para “{q}”", "resCount": "{c} categorias · {n} frases", "resCatsAria": "Categorias correspondentes", "emptyTitle": "Nenhuma frase corresponde a “{q}”", "emptyBody": "Tente outra frase ou o nome de uma situação. Toque em × para voltar às categorias.", "resNone": "Não há frases correspondentes, mas toque em uma situação acima para abri-la.", "savedName": "Salvos", "savedSub": "Todas as frases que você marcou com ⭐…"}, "en": {"all": "All", "catAria": "Situation categories", "searchAria": "Search situations and phrases", "chipsAria": "{name} sub-topics", "panelAria": "{name} phrases", "resTitle": "Results for “{q}”", "resCount": "{c} categories · {n} phrases", "resCatsAria": "Matching categories", "emptyTitle": "No phrases match “{q}”", "emptyBody": "Try another phrase or situation name. Tap × to go back to the categories.", "resNone": "No matching phrases — tap a category above to open it.", "savedName": "Saved", "savedSub": "All the phrases you starred…"}};

  var CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M5.5 9l6.5 6.5L18.5 9"/></svg>';
  var GROUPS_DEF = SITE_GROUPS[SITE] || [];

  /* ── 모듈 상태 ── */
  var sitOpen = null;       /* 열린 카테고리 key | '__saved' | null(전체 접힘) */
  var sitSub = 'all';       /* 열린 카테고리 안 선택된 하위 상황(cat id) 또는 'all' */
  var sitPages = 1;         /* 열린 카테고리에서 몇 페이지까지 그렸나 */
  var sitSearchPages = 1;   /* 검색 결과에서 몇 페이지까지 그렸나 */

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function reduceMotion() {
    try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
  }
  function lang() {
    var l = (API.state && API.state.lang) || 'ko';
    if (GROUP_TEXT[l]) return l;
    if (GROUP_TEXT.en) return 'en';
    return 'ko';
  }
  function ui(key) {
    var l = lang(), d = UI[l] || {}, v = d[key];
    if (v == null) v = (UI.en && UI.en[key] != null) ? UI.en[key] : ((UI.ko && UI.ko[key] != null) ? UI.ko[key] : key);
    return v;
  }
  function uiFmt(key, vars) {
    var s = String(ui(key));
    for (var k in vars) if (Object.prototype.hasOwnProperty.call(vars, k)) s = s.split('{' + k + '}').join(String(vars[k]));
    return s;
  }
  function gtext(key, idx) {
    var l = lang();
    var row = (GROUP_TEXT[l] && GROUP_TEXT[l][key]) || (GROUP_TEXT.en && GROUP_TEXT.en[key]) || (GROUP_TEXT.ko && GROUP_TEXT.ko[key]) || ['', ''];
    return row[idx] || '';
  }
  function fmtNum(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function apiT(key) { try { var v = API.t(key); return v == null ? '' : String(v); } catch (e) { return ''; } }
  function moreTxt(left) {
    var s = apiT('survMore');
    if (!s || s === 'survMore') s = 'Show more · {n}';
    return s.replace('{n}', fmtNum(left));
  }
  function fold(s) {
    s = String(s == null ? '' : s).toLowerCase();
    try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {}
    s = s.replace(/đ/g, 'd');
    return s.replace(/\s+/g, '');
  }
  function tokensOf(q) {
    var raw = String(q == null ? '' : q).split(/\s+/), out = [], i, t;
    for (i = 0; i < raw.length; i++) { t = fold(raw[i]); if (t) out.push(t); }
    return out;
  }
  function catName(c) {
    if (!c) return '';
    var l = lang();
    var v = c['name_' + l];
    if (v) return v;
    if (c.name_en) return c.name_en;
    return c.name_ko || c.id || '';
  }
  var _cm = null, _cmData = null;
  function catMap() {
    var d = API.survival();
    if (_cm && _cmData === d) return _cm;
    var m = {}, cs = d.categories || [], i;
    for (i = 0; i < cs.length; i++) m[cs[i].id] = cs[i];
    _cm = m; _cmData = d;
    return m;
  }
  function buildGroups() {
    var d = API.survival(), items = d.items || [], counts = {}, out = [], i, j;
    for (i = 0; i < items.length; i++) counts[items[i].cat] = (counts[items[i].cat] || 0) + 1;
    for (i = 0; i < GROUPS_DEF.length; i++) {
      var def = GROUPS_DEF[i], cats = [], total = 0;
      for (j = 0; j < def.cats.length; j++) {
        if (counts[def.cats[j]]) { cats.push(def.cats[j]); total += counts[def.cats[j]]; }
      }
      if (!cats.length) continue;
      out.push({ key: def.key, icon: def.icon, tint: def.tint, cats: cats, counts: counts, total: total });
    }
    return out;
  }
  function savedCount() { try { return API._savedCount ? API._savedCount() : 0; } catch (e) { return 0; } }
  function savedGroup() {
    return { key: '__saved', icon: '⭐', tint: 'sand', cats: [], counts: {}, total: savedCount(), saved: true };
  }
  function groupList(g, sub) {
    var items = API.survival().items || [], out = [], i, it;
    if (g.saved) {
      var sv = (API.state && API.state.saved) || {};
      for (i = 0; i < items.length; i++) if (sv[items[i].id]) out.push(items[i]);
      return out;
    }
    for (i = 0; i < items.length; i++) {
      it = items[i];
      if (g.cats.indexOf(it.cat) < 0) continue;
      if (sub && sub !== 'all' && it.cat !== sub) continue;
      out.push(it);
    }
    return out;
  }
  function makeCards(list, from, to) {
    var frag = document.createDocumentFragment();
    if (from >= to) return frag;
    var html = [], i;
    for (i = from; i < to; i++) {
      try { html.push(API._survCard ? API._survCard(list[i]) : ''); } catch (e) { html.push(''); }
    }
    var tmp = document.createElement('div');
    tmp.innerHTML = html.join('');
    while (tmp.firstChild) frag.appendChild(tmp.firstChild);
    return frag;
  }

  /* ═════════ 아코디언 ═════════ */
  function buildItem(g, isOpen) {
    var item = document.createElement('section');
    item.className = 'sit-item' + (isOpen ? ' open' : '');
    item.setAttribute('data-group', g.key);
    var pid = 'sitPanel_' + g.key;
    var name = g.saved ? ui('savedName') : gtext(g.key, 0);
    var sub = g.saved ? ui('savedSub') : gtext(g.key, 1);
    var row = document.createElement('button');
    row.type = 'button'; row.className = 'sit-row'; row.setAttribute('data-group', g.key);
    row.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    row.setAttribute('aria-controls', pid);
    row.innerHTML =
      '<span class="sit-ico tint-' + esc(g.tint || 'sand') + '" aria-hidden="true">' + esc(g.icon) + '</span>' +
      '<span class="sit-row-txt">' +
        '<b class="sit-name">' + esc(name) + '</b>' +
        '<small class="sit-sub">' + esc(sub) + '</small>' +
      '</span>' +
      '<span class="sit-n" aria-hidden="true">' + fmtNum(g.total) + '</span>' +
      '<span class="sit-chev" aria-hidden="true">' + CHEV + '</span>';
    row.addEventListener('click', function () { onRow(g); });
    var panel = document.createElement('div');
    panel.className = 'sit-panel'; panel.id = pid;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', uiFmt('panelAria', { name: name }));
    if (!isOpen) { panel.inert = true; panel.setAttribute('aria-hidden', 'true'); }
    var pin = document.createElement('div'); pin.className = 'sit-panel-in';
    var body = document.createElement('div'); body.className = 'sit-panel-body';
    pin.appendChild(body); panel.appendChild(pin);
    item.appendChild(row); item.appendChild(panel);
    item._sitBody = body;
    item._sitG = g;
    return item;
  }

  function closeItem(item) {
    if (!item) return;
    item.classList.remove('open');
    var panel = item.querySelector('.sit-panel');
    var row = item.querySelector('.sit-row');
    if (panel) { panel.inert = true; panel.setAttribute('aria-hidden', 'true'); }
    if (row) row.setAttribute('aria-expanded', 'false');
    if (item._sitBody) item._sitBody.innerHTML = '';
  }

  function onRow(g) {
    var acc = document.getElementById('sitAccordion');
    if (!acc) return;
    if (sitOpen === g.key) { closeAll(); return; }
    var openEls = acc.querySelectorAll('.sit-item.open'), i;
    for (i = 0; i < openEls.length; i++) closeItem(openEls[i]);
    sitOpen = g.key; sitSub = 'all'; sitPages = 1;
    var item = acc.querySelector('.sit-item[data-group="' + g.key + '"]');
    if (!item) return;
    item.classList.add('open');
    var panel = item.querySelector('.sit-panel');
    var row = item.querySelector('.sit-row');
    if (panel) { panel.inert = false; panel.removeAttribute('aria-hidden'); }
    if (row) row.setAttribute('aria-expanded', 'true');
    renderPanel(item);
    syncState();
    ensureVisible(item);
  }

  function closeAll() {
    var acc = document.getElementById('sitAccordion');
    if (acc) {
      var openEls = acc.querySelectorAll('.sit-item.open'), i;
      for (i = 0; i < openEls.length; i++) closeItem(openEls[i]);
    }
    sitOpen = null; sitSub = 'all'; sitPages = 1;
    syncState();
  }

  function renderPanel(item) {
    var g = item._sitG, body = item._sitBody;
    if (!g || !body) return;
    body.innerHTML = '';
    var sub = sitSub || 'all';
    if (!g.saved && sub !== 'all' && g.cats.indexOf(sub) < 0) sub = 'all';
    sitSub = sub;
    if (g.cats.length > 1) {
      var chips = document.createElement('div');
      chips.className = 'sit-chips';
      chips.setAttribute('role', 'group');
      chips.setAttribute('aria-label', uiFmt('chipsAria', { name: gtext(g.key, 0) }));
      addChip(chips, 'all', ui('all'), g.total, sub === 'all', item);
      var cmap = catMap();
      for (var i = 0; i < g.cats.length; i++) {
        var id = g.cats[i], c = cmap[id];
        addChip(chips, id, (c && c.icon ? c.icon + ' ' : '') + catName(c), g.counts[id], sub === id, item);
      }
      body.appendChild(chips);
    }
    var list = groupList(g, sub);
    if (!list.length) {
      var empty = document.createElement('div');
      empty.className = 'sit-empty';
      empty.innerHTML = '<span class="sit-empty-ico" aria-hidden="true">' + (g.saved ? '⭐' : '🔍') + '</span>' +
        '<b>' + esc(g.saved ? apiT('survEmptySaved') : apiT('survEmptyCat')) + '</b>';
      body.appendChild(empty);
      return;
    }
    var cards = document.createElement('div');
    cards.className = 'sit-cards';
    body.appendChild(cards);
    var shown = Math.min(list.length, sitPages * PAGE);
    cards.appendChild(makeCards(list, 0, shown));
    if (shown < list.length) {
      var more = document.createElement('button');
      more.type = 'button'; more.className = 'more-btn sit-more';
      more.textContent = moreTxt(list.length - shown);
      more.addEventListener('click', function () {
        var hadFocus = document.activeElement === more;
        sitPages++;
        renderPanel(item);
        if (hadFocus) { var m2 = item.querySelector('.sit-more'); if (m2) try { m2.focus(); } catch (e) {} }
      });
      cards.appendChild(more);
    }
  }

  function addChip(chips, id, label, n, on, item) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'sit-chip' + (on ? ' on' : '');
    b.setAttribute('data-tag', id);
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.innerHTML = esc(label) + ' <span class="sit-chip-n">' + fmtNum(n) + '</span>';
    b.addEventListener('click', function () {
      sitSub = id; sitPages = 1;
      var hadFocus = document.activeElement === b;
      renderPanel(item);
      syncState();
      if (hadFocus) {
        var nb = item.querySelector('.sit-chip[data-tag="' + id + '"]');
        if (nb) try { nb.focus(); } catch (e) {}
      }
    });
    chips.appendChild(b);
  }

  /* 🎧 핸즈프리 · 🔍 통합검색 스냅샷이 읽는 state.survCat / survQuery 동기화 */
  function syncState() {
    var st = API.state;
    if (!st) return;
    st.survQuery = '';
    if (!sitOpen) st.survCat = 'all';
    else if (sitOpen === '__saved') st.survCat = 'saved';
    else if (sitSub && sitSub !== 'all') st.survCat = sitSub;
    else st.survCat = 'all';
    st.survPage = 1;
  }

  /* ═════════ 검색 ═════════ */
  function searchCats(groups, cmap, q) {
    var tk = tokensOf(q), out = [];
    if (!tk.length) return out;
    function allHit(hay) {
      for (var k = 0; k < tk.length; k++) if (hay.indexOf(tk[k]) < 0) return false;
      return true;
    }
    for (var gi = 0; gi < groups.length; gi++) {
      var g = groups[gi];
      var gHay = fold(gtext(g.key, 0) + ' ' + gtext(g.key, 1));
      var gHit = allHit(gHay);
      for (var ci = 0; ci < g.cats.length; ci++) {
        var id = g.cats[ci], c = cmap[id];
        if (!c) continue;
        var nHay = fold(catName(c) + ' ' + (c.name_ko || '') + ' ' + (c.name_en || '') + ' ' + id);
        if (gHit || allHit(nHay)) {
          out.push({ group: g.key, cat: id, name: catName(c), icon: c.icon || '', n: g.counts[id] });
        }
      }
    }
    return out;
  }
  function searchHits(cmap, q) {
    var tk = tokensOf(q), items = API.survival().items || [], out = [], i, k;
    if (!tk.length) return out;
    var chay = {};
    function catHay(id) {
      if (chay[id] != null) return chay[id];
      var c = cmap[id];
      chay[id] = c ? fold(catName(c) + ' ' + (c.name_ko || '') + ' ' + (c.name_en || '') + ' ' + id) : fold(id || '');
      return chay[id];
    }
    for (i = 0; i < items.length; i++) {
      var it = items[i];
      var hay = fold((it.en || '') + ' ' + (it.tip || '') + ' ' + catHay(it.cat));
      var ok = true;
      for (k = 0; k < tk.length; k++) if (hay.indexOf(tk[k]) < 0) { ok = false; break; }
      if (ok) out.push(it);
    }
    return out;
  }

  function renderSearch(q) {
    var panel = document.getElementById('sitSearchPanel');
    if (!panel) return;
    var cmap = catMap();
    var groups = buildGroups();
    var cm = searchCats(groups, cmap, q);
    var hits = searchHits(cmap, q);
    panel.hidden = false;
    panel.innerHTML = '';
    var head = document.createElement('div');
    head.className = 'sit-res-head';
    head.innerHTML = '<b>' + esc(uiFmt('resTitle', { q: q })) + '</b>' +
      '<span class="sit-res-n">' + esc(uiFmt('resCount', { c: fmtNum(cm.length), n: fmtNum(hits.length) })) + '</span>';
    panel.appendChild(head);
    if (cm.length) {
      var ce = document.createElement('div');
      ce.className = 'sit-res-cats';
      ce.setAttribute('role', 'group');
      ce.setAttribute('aria-label', ui('resCatsAria'));
      for (var i = 0; i < cm.length; i++) {
        (function (ct) {
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'sit-chip sit-chip-cat';
          b.setAttribute('data-group', ct.group); b.setAttribute('data-tag', ct.cat);
          b.innerHTML = esc(ct.icon + ' ' + ct.name) + ' <span class="sit-chip-n">' + fmtNum(ct.n) + '</span>';
          b.addEventListener('click', function () { jumpToCategory(ct.group, ct.cat); });
          ce.appendChild(b);
        })(cm[i]);
      }
      panel.appendChild(ce);
    }
    if (hits.length) {
      var cards = document.createElement('div');
      cards.className = 'sit-res-cards';
      var shown = Math.min(hits.length, sitSearchPages * PAGE);
      cards.appendChild(makeCards(hits, 0, shown));
      if (shown < hits.length) {
        var more = document.createElement('button');
        more.type = 'button'; more.className = 'more-btn sit-more';
        more.textContent = moreTxt(hits.length - shown);
        more.addEventListener('click', function () { sitSearchPages++; render(); });
        cards.appendChild(more);
      }
      panel.appendChild(cards);
    } else if (!cm.length) {
      var empty = document.createElement('div');
      empty.className = 'sit-empty';
      empty.innerHTML = '<span class="sit-empty-ico" aria-hidden="true">🔍</span>' +
        '<b>' + esc(uiFmt('emptyTitle', { q: q })) + '</b>' +
        '<p>' + esc(ui('emptyBody')) + '</p>';
      panel.appendChild(empty);
    } else {
      var none = document.createElement('p');
      none.className = 'sit-res-none';
      none.textContent = ui('resNone');
      panel.appendChild(none);
    }
  }

  function jumpToCategory(groupKey, catId) {
    var inp = document.getElementById('sitSearchInput');
    var clr = document.getElementById('sitSearchClear');
    if (API.state) { API.state.survQuery = ''; API.state.survPage = 1; }
    if (inp) inp.value = '';
    if (clr) clr.hidden = true;
    sitSearchPages = 1; sitPages = 1;
    sitOpen = groupKey; sitSub = catId;
    render();
    syncState();
    var item = document.querySelector('#sitAccordion .sit-item[data-group="' + groupKey + '"]');
    if (item) scrollToItem(item);
  }

  /* ═════════ 스크롤 ═════════ */
  function stickyBottom() {
    var w = document.querySelector('.tabs-wrap');
    if (!w) return 0;
    try {
      var cs = window.getComputedStyle(w);
      if (cs.position !== 'sticky' && cs.position !== 'fixed') return 0;
      if (w.classList.contains('is-hidden')) return 0;
      var r = w.getBoundingClientRect();
      if (r.bottom <= 0) return 0;
      if (cs.position === 'sticky' && r.top > 0) return 0;
      return Math.round(r.bottom);
    } catch (e) { return 0; }
  }
  function scrollToItem(item) {
    if (!item) return;
    var y = Math.max(0, window.pageYOffset + item.getBoundingClientRect().top - stickyBottom() - 10);
    try { window.scrollTo({ top: y, behavior: reduceMotion() ? 'auto' : 'smooth' }); } catch (e) { window.scrollTo(0, y); }
  }
  function ensureVisible(item) {
    if (!item) return;
    var r = item.getBoundingClientRect();
    var top = stickyBottom();
    if (r.top < top - 2 || r.bottom > window.innerHeight - 70) scrollToItem(item);
  }

  /* ═════════ 메인 렌더 (app.js renderSurv → 여기로 위임) ═════════ */
  function render() {
    var acc = document.getElementById('sitAccordion');
    var panel = document.getElementById('sitSearchPanel');
    if (!acc || !panel) return;
    var st = API.state || {};
    var raw = String(st.survQuery == null ? '' : st.survQuery);
    var q = raw.replace(/\s+/g, ' ').trim();
    var input = document.getElementById('sitSearchInput');
    if (input && input.value !== raw) input.value = raw;
    var clr = document.getElementById('sitSearchClear');
    if (clr) clr.hidden = !raw;
    var box = document.querySelector('#panel-survival .sit-search');
    if (box) box.setAttribute('aria-label', ui('searchAria'));
    acc.setAttribute('aria-label', ui('catAria'));
    if (q) {
      acc.hidden = true;
      renderSearch(q);
      return;
    }
    acc.hidden = false;
    panel.hidden = true; panel.innerHTML = '';
    var groups = buildGroups();
    var found = null, i;
    if (sitOpen === '__saved') found = savedGroup();
    else if (sitOpen) { for (i = 0; i < groups.length; i++) if (groups[i].key === sitOpen) { found = groups[i]; break; } }
    if (sitOpen && !found) { sitOpen = null; sitSub = 'all'; sitPages = 1; }
    if (found && !found.saved && sitSub !== 'all' && found.cats.indexOf(sitSub) < 0) sitSub = 'all';
    acc.innerHTML = '';
    var frag = document.createDocumentFragment();
    for (i = 0; i < groups.length; i++) frag.appendChild(buildItem(groups[i], sitOpen === groups[i].key));
    var sg = savedGroup();
    frag.appendChild(buildItem(sg, sitOpen === sg.key));
    acc.appendChild(frag);
    if (sitOpen) {
      var item = acc.querySelector('.sit-item.open');
      if (item) renderPanel(item);
    }
  }

  /* ═════════ 검색 입력 이벤트 ═════════ */
  function clearInput() {
    var inp = document.getElementById('sitSearchInput');
    var clr = document.getElementById('sitSearchClear');
    if (inp) inp.value = '';
    if (clr) clr.hidden = true;
    if (API.state) { API.state.survQuery = ''; API.state.survPage = 1; }
    sitSearchPages = 1;
  }
  function initSearchInput() {
    var inp = document.getElementById('sitSearchInput');
    var clr = document.getElementById('sitSearchClear');
    if (!inp) return;
    var tmr = null;
    function run() {
      var q = String(inp.value || '').replace(/\s+/g, ' ').trim();
      var st = API.state || (API.state = {});
      var prev = String(st.survQuery || '').trim();
      if (clr) clr.hidden = !inp.value;
      if (prev === q) return;
      st.survQuery = q;
      if (q) { st.survCat = 'all'; sitSearchPages = 1; }
      else { sitSub = 'all'; sitPages = 1; }
      render();
    }
    inp.addEventListener('input', function () { clearTimeout(tmr); tmr = setTimeout(run, 110); });
    inp.addEventListener('search', function () { clearTimeout(tmr); run(); });
    inp.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && inp.value) { e.preventDefault(); clearInput(); render(); }
    });
    if (clr) clr.addEventListener('click', function () {
      clearInput();
      render();
      try { inp.focus(); } catch (e) {}
    });
  }

  window.MalPopSitAcc = {
    site: SITE,
    render: render,
    reset: function () {
      sitOpen = null; sitSub = 'all'; sitPages = 1; sitSearchPages = 1;
      var inp = document.getElementById('sitSearchInput'); if (inp) inp.value = '';
      var clr = document.getElementById('sitSearchClear'); if (clr) clr.hidden = true;
      if (API.state) { API.state.survQuery = ''; API.state.survCat = 'all'; API.state.survPage = 1; }
    },
    getState: function () { return { site: SITE, lang: lang(), open: sitOpen, sub: sitSub, pages: sitPages, searchPages: sitSearchPages, query: (API.state && API.state.survQuery) || '' }; },
    groups: function () { return buildGroups(); },
    text: function () { return { lang: lang(), ui: UI[lang()] || UI.en, group: GROUP_TEXT[lang()] || GROUP_TEXT.en }; },
    _search: function (q) { var cm = catMap(); return { cats: searchCats(buildGroups(), cm, q), hits: searchHits(cm, q).length }; }
  };

  initSearchInput();
})();
