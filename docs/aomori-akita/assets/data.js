/* =========================================================
   DỮ LIỆU CHUYẾN ĐI — sửa file này để cập nhật website.
   - Tên khách sạn: trường `name` / `url` trong STAYS
   - Tình trạng đặt chỗ: trường `done` trong BOOKINGS
   - Giờ chưa xác nhận: tìm "xem giờ"
   - Ảnh minh hoạ: file images.js
   Giờ tàu JR lấy từ bảng giờ JR East tháng 12/2026 (timetables.jreast.co.jp/2612).
   ========================================================= */

const TRIP = { start: '2026-12-26', end: '2026-12-30' };

/* Khung bản đồ: kinh độ, vĩ độ của mép trái, phải, trên, dưới. */
const MAP = { lng0: 139.6, lng1: 141.7, lat0: 41.35, lat1: 39.444 };

/* Các điểm trên bản đồ. lat/lng thật; mlat/mlng nếu muốn vẽ ở chỗ khác (Tokyo nằm ngoài bản đồ).
   q = tên tiếng Nhật để tìm trên Google Maps. lx/ly/la = vị trí nhãn. wp = điểm đi qua. */
const S = {
  tokyo:{n:'Ga Tokyo',short:'Tokyo',jp:'東京駅',q:'東京駅',lat:35.6812,lng:139.7671,mlat:39.47,mlng:141.12,lx:20,ly:5,la:'start',
    d:'Điểm xuất phát và kết thúc. Tàu Hayabusa đi Shin-Aomori và tàu Komachi đi Akita chạy chung một đoàn tới Morioka rồi mới tách ra.',
    tip:'Tàu Tohoku Shinkansen cũng dừng ở Ueno và Omiya, lên hoặc xuống ở ga nào gần nhà hơn đều được.'},
  aomori:{n:'Aomori: chợ cá và bảo tàng Nebuta',short:'Aomori',jp:'青森',q:'青森駅',lat:40.8287,lng:140.7339,lx:18,ly:-12,la:'start',
    d:'Thành phố cảng ở đáy vịnh Mutsu, một trong những thành phố có tuyết nhiều nhất thế giới. Ngay cạnh ga có bảo tàng lễ hội Nebuta Wa Rasse, chợ đặc sản A-Factory và cầu Aomori Bay Bridge; chợ Furukawa nổi tiếng với món nokke-don tự chọn hải sản.',
    tip:'Tàu Shinkansen dừng ở ga Shin-Aomori, cách ga Aomori 1 ga tàu JR tuyến Ōu (khoảng 6 phút). Nên ở khách sạn gần ga Aomori: xe buýt đi Hakkoda và tàu Resort Shirakami đều xuất phát từ đây.'},
  hakkoda:{n:'Núi Hakkoda và Sukayu Onsen',short:'Hakkoda',jp:'八甲田ロープウェー・酸ヶ湯温泉',q:'八甲田ロープウェー',lat:40.66,lng:140.855,lx:20,ly:5,la:'start',
    d:'Cáp treo Hakkoda đưa lên độ cao khoảng 1.300 m, nơi cây phủ băng tuyết thành những "quái vật tuyết" juhyo. Cách đó vài phút là Sukayu Onsen, nhà tắm gỗ hơn 300 năm tuổi với bể lớn "Sennin-buro".',
    tip:'Cuối tháng 12 juhyo mới bắt đầu hình thành, đẹp nhất vào tháng 1–2. Cáp treo dừng khi gió mạnh: xem tình trạng trên trang cáp treo trước khi đi. Xe buýt JR みずうみ号 mùa đông chạy ít chuyến, giờ chưa công bố, hỏi 八甲田振興協議会 017-734-5153.'},
  stove:{n:'Tàu lò sưởi Tsugaru',short:'Goshogawara',jp:'津軽鉄道 ストーブ列車',q:'津軽五所川原駅',lat:40.8075,lng:140.449,lx:-20,ly:5,la:'end',
    d:'Đường sắt tư nhân nhỏ nhất vùng Tsugaru, mùa đông gắn thêm toa cũ có lò than "daruma". Nhân viên nướng mực khô ngay trên lò cho khách.',
    tip:'Chạy hằng ngày từ 1/12/2026 đến 31/3/2027, không cần đặt trước. Phụ phí ¥1.000 ngoài tiền vé, chỉ nhận tiền mặt. Ngày thường tháng 12 có thể chỉ có 2 chuyến khứ hồi: xem giờ ở tsutetsu.com hoặc gọi 0173-34-2148. Ga Tsugaru-Goshogawara nằm ngay cạnh ga JR Goshogawara.'},
  kanagi:{n:'Kanagi: nhà Dazai Osamu và đàn shamisen',short:'Kanagi',jp:'金木 斜陽館',q:'太宰治記念館 斜陽館',lat:40.9025,lng:140.4575,lx:-20,ly:5,la:'end',
    d:'Quê nhà văn Dazai Osamu. Shayōkan là ngôi nhà gỗ lớn của gia đình ông, nay là nhà tưởng niệm. Gần đó có Tsugaru Shamisen Kaikan với các buổi biểu diễn đàn shamisen Tsugaru trực tiếp.',
    tip:'Cả hai nơi đều cách ga Kanagi khoảng 10 phút đi bộ. Xem lịch biểu diễn shamisen trong ngày khi tới nơi.'},
  hirosaki:{n:'Hirosaki và "hoa anh đào mùa đông"',short:'Hirosaki',jp:'弘前公園 冬に咲くさくらライトアップ',q:'弘前公園',lat:40.6078,lng:140.4639,lx:-20,ly:5,la:'end',
    d:'Thành phố thành cổ của vùng Tsugaru. Mùa đông, hàng anh đào trĩu tuyết dọc hào ngoài gần cổng Ōtemon được chiếu đèn hồng, trông như hoa anh đào nở giữa tuyết.',
    tip:'Mùa 2025–26 đèn bật từ 1/12 đến cuối tháng 2, từ lúc mặt trời lặn đến 21:30, miễn phí; lịch 2026–27 chưa công bố. Đẹp nhất khi cành cây còn tuyết. Từ ga Hirosaki tới cổng Ōtemon đi xe buýt hoặc taxi khoảng 15 phút.'},
  shirakami:{n:'Resort Shirakami dọc biển Nhật Bản',short:'Senjōjiki',jp:'リゾートしらかみ・千畳敷',q:'千畳敷駅',lat:40.735,lng:140.055,lx:-20,ly:5,la:'end',
    d:'Tàu ngắm cảnh chạy tuyến Gono men theo bờ biển Nhật Bản, cửa kính lớn nhìn ra biển. Tàu dừng 15 phút ở ga Senjōjiki cho khách xuống ngắm bãi đá ven biển, rồi đi qua Fukaura, Jūniko và suối nóng Furofushi sát mép sóng.',
    tip:'Toàn bộ ghế chỉ định, phụ phí ¥840 ngoài tiền vé. Khi đặt nên xin ghế phía biển (海側の席). Đoạn ven biển hay ngừng chạy khi gió mạnh hoặc bão tuyết: theo dõi thông tin chạy tàu của JR East.'},
  akita:{n:'Thành phố Akita',short:'Akita',jp:'秋田',q:'秋田駅',lat:39.717,lng:140.13,lx:-20,ly:5,la:'end',
    d:'Thủ phủ tỉnh Akita. Công viên Senshū (thành Kubota cũ) cách ga 10 phút đi bộ. Buổi tối nên thử lẩu kiritanpo (cơm giã nướng ống tre), mì Inaniwa và rượu sake Akita ở khu Kawabata.',
    tip:'Bảo tàng mỹ thuật tỉnh Akita, nơi có bức tranh tường khổng lồ của Fujita Tsuguharu, có thể nghỉ cuối năm từ 29/12: kiểm tra trước nếu muốn ghé.'},
  kakunodate:{n:'Phố samurai Kakunodate',short:'Kakunodate',jp:'角館 武家屋敷通り',q:'角館武家屋敷通り',lat:39.6036,lng:140.5597,lx:0,ly:32,la:'middle',
    d:'Phố nhà samurai từ thời Edo với tường gỗ đen, cổng lớn và hàng cây cổ thụ, mùa đông phủ tuyết dày. Nhà Aoyagi và nhà Ishiguro mở cửa cho khách vào xem; nhà Ishiguro vẫn có con cháu sinh sống.',
    tip:'Từ ga Kakunodate đi bộ khoảng 20 phút. Đồ thủ công nổi tiếng là kabazaiku, làm từ vỏ cây anh đào. Ga có tủ khoá để gửi vali.'},
  nyuto:{n:'Nyūtō Onsen',short:'Nyūtō Onsen',jp:'乳頭温泉郷',q:'乳頭温泉郷',lat:39.805,lng:140.79,lx:20,ly:5,la:'start',
    d:'Bảy nhà tắm suối nóng nằm rải rác trong rừng sồi dưới chân núi Nyūtō, nước màu trắng sữa. Mùa đông tuyết dày cả mét quanh các bể ngoài trời.',
    tip:'Xe buýt Ugo Kōtsū tuyến Nyūtō từ ga Tazawako, khoảng 50 phút, chỉ nhận tiền mặt; chưa lấy được giờ xe mùa đông. Các nhà tắm gần trạm cuối như Ganiba, Ōgama, Magoroku đi bộ được; Kuroyu nghỉ mùa đông. Tsurunoyu nổi tiếng nhất nhưng cách đường xe buýt vài km. Dịp cuối năm vài nơi ngừng nhận khách tắm trong ngày, hỏi trước.'},
  morioka:{n:'Morioka',short:'Morioka',jp:'盛岡',q:'盛岡駅',lat:39.7016,lng:141.1365,lx:16,ly:5,la:'start',wp:true,
    d:'Tàu Hayabusa và Komachi nối hoặc tách đoàn ở đây. Lượt về, tàu Komachi từ Kakunodate nối với tàu Hayabusa rồi chạy chung về Tokyo.'},
  tazawako:{n:'Ga Tazawako',short:'Tazawako',jp:'田沢湖駅',q:'田沢湖駅',lat:39.697,lng:140.724,lx:0,ly:22,la:'middle',wp:true,
    d:'Ga tàu Komachi gần hồ Tazawa, hồ sâu nhất Nhật Bản. Xe buýt đi Nyūtō Onsen xuất phát trước ga.',
    tip:'Gửi vali ở tủ khoá trong ga trước khi lên xe buýt.'}
};
const ORDER = ['tokyo','aomori','hakkoda','stove','kanagi','hirosaki','shirakami','akita','nyuto','kakunodate'];

/* Điểm phụ [vĩ độ, kinh độ] để vẽ đường tàu, xe buýt */
const V = {
  shinaomori:[40.827,140.693], goshogawara:[40.8075,140.449], namioka:[40.712,140.588], kawabe:[40.603,140.548], itayanagi:[40.696,140.455],
  kizukuri:[40.808,140.37], ajigasawa:[40.778,140.205], fukaura:[40.648,139.94], juniko:[40.553,139.95],
  iwadate:[40.43,139.99], noshiro:[40.2,140.06], hachirogata:[39.917,140.065], oiwake:[39.8,140.07],
  omagari:[39.4625,140.48], kyowa:[39.62,140.29], shizukuishi:[39.695,140.98], numakunai:[39.96,141.22],
  ninohe:[40.272,141.304], hachinohe:[40.509,141.431], shichinohe:[40.7175,141.155],
  hk1:[40.78,140.79], hk2:[40.72,140.84], ny1:[39.75,140.735], ny2:[39.785,140.77]
};

/* Lịch trình từng ngày. m: sk = Shinkansen, rail = tàu thường, bus = xe buýt.
   ride = số giờ ngồi tàu, xe ước tính. go = [điểm đi, điểm đến] cho nút chỉ đường. */
const DAYS = [
  {id:'d26',date:'26/12',wd:'Thứ Bảy',color:'#5C8DB5',title:'Tokyo → Aomori, chợ cá và bảo tàng Nebuta',mode:'Shinkansen khoảng 3 giờ',ride:3.4,night:'aomori',cover:['aomori',0],go:['tokyo','aomori'],
   segs:[{m:'sk',pts:['tokyo','morioka','numakunai','ninohe','hachinohe','shichinohe','shinaomori']},{m:'rail',pts:['shinaomori','aomori']}],
   items:[
    {t:'08:37',x:'Tàu Hayabusa 7号 rời ga Tokyo',s:'Lên ở Ueno lúc 08:43 cũng được. Toàn bộ ghế chỉ định, đặt trước',st:'tokyo'},
    {t:'11:51',x:'Tới Shin-Aomori, đổi sang tàu JR tuyến Ōu đi ga Aomori',s:'1 ga, khoảng 6 phút. Gửi hành lý ở khách sạn gần ga',st:'aomori'},
    {t:'12:30',x:'Ăn trưa nokke-don ở chợ Furukawa (Aomori Gyosai Center)',s:'Mua tập phiếu rồi tự chọn hải sản đặt lên bát cơm. Chợ đóng cửa buổi chiều, nên tới trước 14:00',st:'aomori'},
    {t:'14:00',x:'Bảo tàng lễ hội Nebuta Wa Rasse',s:'Ngay cạnh ga, có xe đèn Nebuta thật cao vài mét. Khoảng 1 giờ',st:'aomori'},
    {t:'15:15',x:'A-Factory và cầu Aomori Bay Bridge',s:'Chợ đặc sản táo và rượu táo cidre. Mặt trời lặn khoảng 16:20',st:'aomori'},
    {t:'Tối',x:'Ăn tối: sò điệp nướng miso, ramen miso cà ri sữa',s:'Hai món đặc trưng của Aomori. Nghỉ 2 đêm gần ga Aomori',st:'aomori'}]},
  {id:'d27',date:'27/12',wd:'Chủ Nhật',color:'#2F6690',title:'Núi Hakkoda và suối nóng Sukayu',mode:'Xe buýt khoảng 2 giờ',ride:2.2,night:'aomori',cover:['hakkoda',0],go:['aomori','hakkoda'],
   segs:[{m:'bus',pts:['aomori','hk1','hk2','hakkoda']}],
   items:[
    {t:'Sáng',x:'Xe buýt JR みずうみ号 từ ga Aomori đi cáp treo Hakkoda',s:'Khoảng 1 giờ. Giờ chạy mùa đông chưa công bố, xem giờ trên trang JR Bus Tohoku. Chuẩn bị tiền mặt',st:'aomori'},
    {t:'',x:'Cáp treo lên đỉnh, ngắm juhyo và tuyết',s:'Khoảng 10 phút lên độ cao khoảng 1.300 m. Rất lạnh và gió mạnh, chỉ đi trong khu có cọc đánh dấu',st:'hakkoda'},
    {t:'Trưa',x:'Xe buýt vài phút tới Sukayu Onsen, ăn trưa',st:'hakkoda'},
    {t:'',x:'Tắm ở Sukayu Onsen',s:'Bể gỗ lớn "Sennin-buro" là bể tắm chung nam nữ, có khung giờ riêng cho nữ và được mặc áo tắm yuami-gi. Bên cạnh có bể riêng nam, nữ',st:'hakkoda'},
    {t:'Chiều',x:'Xe buýt về ga Aomori',s:'Khoảng 1 giờ 10 phút. Hỏi giờ chuyến cuối ngay khi tới nơi',st:'aomori'},
    {t:'Tối',x:'Tự do ở Aomori',s:'Nếu gió quá mạnh không lên núi được: đổi sang di chỉ Sannai-Maruyama và Bảo tàng mỹ thuật Aomori, đi xe buýt từ ga khoảng 20 phút',st:'aomori'}]},
  {id:'d28',date:'28/12',wd:'Thứ Hai',color:'#C0613A',title:'Tàu lò sưởi Tsugaru, tối ở Hirosaki',mode:'Tàu khoảng 2,5 giờ',ride:2.5,night:'hirosaki',cover:['stove',0],go:['aomori','hirosaki'],
   segs:[{m:'rail',pts:['aomori','shinaomori','namioka','kawabe','itayanagi','stove']},{m:'rail',pts:['stove','kanagi']},{m:'rail',pts:['stove','itayanagi','kawabe','hirosaki']}],
   items:[
    {t:'08:09',x:'Tàu Resort Shirakami 2号 rời ga Aomori',s:'Ghế chỉ định, phụ phí ¥840. Tàu dừng ở Hirosaki rồi đổi chiều chạy tiếp',st:'aomori'},
    {t:'09:26',x:'Tới ga Goshogawara, đi bộ sang ga Tsugaru-Goshogawara bên cạnh',st:'stove'},
    {t:'Sáng',x:'Tàu lò sưởi Tsugaru tới Kanagi',s:'Khoảng 30 phút, có mực khô nướng trên lò. Phụ phí ¥1.000, tiền mặt. Xem giờ ở tsutetsu.com',st:'stove'},
    {t:'Trưa',x:'Kanagi: nhà Dazai Osamu và nghe đàn shamisen Tsugaru',s:'Ăn trưa ở Kanagi',st:'kanagi'},
    {t:'',x:'Tàu Tsugaru về ga Tsugaru-Goshogawara',s:'Có mặt ở Goshogawara trước 14:30',st:'stove'},
    {t:'14:33',x:'Tàu JR tuyến Gono từ Goshogawara, tới Hirosaki 15:22',s:'Đi thẳng, không đổi tàu. Lỡ chuyến thì có chuyến 16:46 → 17:37, hoặc xe buýt Kōnan khoảng 1 giờ',st:'hirosaki'},
    {t:'Tối',x:'Ngắm "hoa anh đào mùa đông" ở hào thành Hirosaki',s:'Đèn bật từ lúc mặt trời lặn, khoảng 16:20. Ăn tối ở Hirosaki, mua bánh táo làm quà',st:'hirosaki'}]},
  {id:'d29',date:'29/12',wd:'Thứ Ba',color:'#3E8E7E',title:'Resort Shirakami dọc biển Nhật Bản tới Akita',mode:'Tàu ngắm cảnh khoảng 4,5 giờ',ride:4.7,night:'akita',cover:['shirakami',0],go:['hirosaki','akita'],
   segs:[{m:'rail',pts:['hirosaki','kawabe','itayanagi','goshogawara','kizukuri','ajigasawa','shirakami','fukaura','juniko','iwadate','noshiro','hachirogata','oiwake','akita']}],
   items:[
    {t:'08:48',x:'Tàu Resort Shirakami 2号 rời ga Hirosaki',s:'Ghế chỉ định, phụ phí ¥840. Mua cơm hộp ở ga hoặc đặt trước qua dịch vụ "うけとりっぷ（ごのたび）"',st:'hirosaki'},
    {t:'10:15',x:'Dừng 15 phút ở ga Senjōjiki, xuống ngắm bãi đá ven biển',s:'Tàu chạy tiếp lúc 10:30',st:'shirakami'},
    {t:'11:00',x:'Đoạn đẹp nhất: Fukaura, Jūniko, suối nóng Furofushi sát mép biển',st:'shirakami'},
    {t:'13:29',x:'Tới ga Akita, gửi hành lý ở khách sạn',st:'akita'},
    {t:'14:30',x:'Công viên Senshū (thành Kubota cũ)',s:'Đi bộ 10 phút từ ga',st:'akita'},
    {t:'Tối',x:'Lẩu kiritanpo, mì Inaniwa, rượu sake Akita ở khu Kawabata',s:'Nghỉ đêm gần ga Akita. Nếu tuyến Gono ngừng chạy: tàu tốc hành Tsugaru 42号 Hirosaki 09:40 → Akita 11:45, chạy trong đất liền',st:'akita'}]},
  {id:'d30',date:'30/12',wd:'Thứ Tư',color:'#9277B8',title:'Suối nóng Nyūtō, phố samurai Kakunodate, về Tokyo',mode:'Komachi và xe buýt',ride:6,night:null,cover:['kakunodate',0],go:['akita','tokyo'],
   segs:[{m:'sk',pts:['akita','kyowa','omagari','kakunodate','tazawako']},{m:'bus',pts:['tazawako','ny1','ny2','nyuto']},{m:'sk',pts:['kakunodate','tazawako','shizukuishi','morioka','tokyo']}],
   items:[
    {t:'07:16',x:'Tàu Komachi 10号 rời ga Akita, tới Tazawako 08:12',s:'Gửi vali ở tủ khoá trong ga Tazawako',st:'akita'},
    {t:'Sáng',x:'Xe buýt Ugo Kōtsū tuyến Nyūtō từ ga Tazawako',s:'Khoảng 50 phút, tiền mặt. Đi chuyến sáng sớm nhất có thể, xem giờ trên trang Ugo Kōtsū',st:'tazawako'},
    {t:'',x:'Tắm suối nóng trong ngày và ăn trưa ở Nyūtō',s:'Hỏi trước nơi nào nhận khách tắm trong ngày dịp cuối năm',st:'nyuto'},
    {t:'',x:'Xe buýt về ga Tazawako',s:'Về tới ga trước 13:00',st:'tazawako'},
    {t:'13:11',x:'Tàu Komachi từ Tazawako, tới Kakunodate 13:24',s:'Lấy vali theo. Nếu về sớm, có chuyến 12:02 → 12:18',st:'kakunodate'},
    {t:'13:30',x:'Dạo phố samurai Kakunodate, vào nhà Aoyagi, nhà Ishiguro',s:'Đi bộ khoảng 20 phút từ ga',st:'kakunodate'},
    {t:'15:51',x:'Tàu Komachi 32号 rời Kakunodate',s:'Toàn bộ ghế chỉ định, đặt trước',st:'kakunodate'},
    {t:'19:04',x:'Tới ga Tokyo',st:'tokyo'}]}
];

/* Nơi nghỉ. Điền tên và link đặt phòng khi đã chốt. */
const STAYS = [
  {at:'aomori',nights:['d26','d27'],who:'Gần ga Aomori: xe buýt Hakkoda và tàu Resort Shirakami đều đi từ đây',name:'',url:''},
  {at:'hirosaki',nights:['d28'],who:'Gần ga Hirosaki, sáng hôm sau đi tàu 08:48',name:'',url:''},
  {at:'akita',nights:['d29'],who:'Gần ga Akita, sáng hôm sau đi tàu 07:16',name:'',url:''}
];

/* Những thứ cần đặt trước. Đổi done:true khi đã đặt xong. */
const BOOKINGS = [
  {x:'Shinkansen lượt đi: Hayabusa 7号',s:'Tokyo 08:37 → Shin-Aomori 11:51, Thứ Bảy 26/12. Ngày cao điểm cuối năm, đặt ngay. Thử vé giảm giá えきねっと トクだ値',done:false},
  {x:'Shinkansen lượt về: Komachi 32号',s:'Kakunodate 15:51 → Tokyo 19:04, Thứ Tư 30/12',done:false},
  {x:'Hai chặng Komachi ngắn ngày 30/12',s:'Komachi 10号 Akita 07:16 → Tazawako 08:12; Komachi Tazawako 13:11 → Kakunodate 13:24. Komachi không có toa ghế tự do',done:false},
  {x:'Resort Shirakami 2号 ngày 28/12',s:'Aomori 08:09 → Goshogawara 09:26, ghế chỉ định ¥840',done:false},
  {x:'Resort Shirakami 2号 ngày 29/12',s:'Hirosaki 08:48 → Akita 13:29, ghế chỉ định ¥840, xin ghế phía biển',done:false},
  {x:'Nơi nghỉ Aomori đêm 26 và 27/12',s:'Gần ga Aomori',done:false},
  {x:'Nơi nghỉ Hirosaki đêm 28/12',s:'Gần ga Hirosaki',done:false},
  {x:'Nơi nghỉ Akita đêm 29/12',s:'Gần ga Akita',done:false},
  {x:'Hỏi giờ xe buýt mùa đông',s:'JR みずうみ号 đi Hakkoda (017-734-5153) và Ugo Kōtsū đi Nyūtō. Không cần đặt chỗ, chỉ cần biết giờ',done:false},
  {x:'Bàn ăn tối ở Akita (tuỳ chọn)',s:'Quán lẩu kiritanpo, tối 29/12',done:false}
];

/* Danh sách hành lý — mỗi người tự đánh dấu, lưu trên máy của mình. */
const PACKING = [
  {g:'Quần áo', items:[
    'Áo giữ nhiệt, 2 đến 3 bộ',
    'Áo khoác lông vũ dài, chống gió',
    'Quần giữ nhiệt và quần ngoài chống thấm',
    'Áo len hoặc áo nỉ lớp giữa',
    'Tất len dày, vài đôi',
    'Mũ len che tai và khăn quàng cổ']},
  {g:'Giày và găng', items:[
    'Boot chống thấm, đế bám tuyết',
    'Đinh bám giày chống trượt',
    'Găng tay chống thấm',
    'Găng mỏng dùng được màn hình điện thoại']},
  {g:'Đồ dùng', items:[
    'Miếng dán giữ nhiệt kairo (mua ở konbini)',
    'Khăn nhỏ và túi đựng đồ ướt cho onsen',
    'Kính râm, tuyết phản chiếu rất chói',
    'Kem dưỡng da và son dưỡng',
    'Sạc dự phòng, pin tụt nhanh khi lạnh',
    'Ba lô hoặc vali nhỏ, kéo vali trên tuyết rất khó']},
  {g:'Giấy tờ và tiền', items:[
    'Hộ chiếu hoặc thẻ cư trú',
    'Vé tàu đã đặt (hoặc mã đặt chỗ えきねっと)',
    'Tiền mặt: tàu Tsugaru, xe buýt, nhiều nhà tắm onsen chỉ nhận tiền mặt',
    'Thẻ IC Suica và thẻ tín dụng',
    'Bảo hiểm du lịch']}
];
