/* =========================================================
   DỮ LIỆU CHUYẾN ĐI — sửa file này để cập nhật website.
   - Tên khách sạn: trường `name` / `url` trong STAYS
   - Tình trạng đặt chỗ: trường `done` trong BOOKINGS
   - Giờ chưa xác nhận: tìm "chưa xác nhận"
   - Ảnh minh hoạ: file images.js
   Giờ tàu JR lấy từ bảng giờ JR East tháng 12/2026 (timetables.jreast.co.jp/2612).
   ========================================================= */

const TRIP = { start: '2026-12-26', end: '2026-12-30' };

/* Khung bản đồ: kinh độ mép trái, phải; vĩ độ mép trên, dưới. */
const MAP = { lng0: 140.3, lng1: 141.5, lat0: 39.08, lat1: 38.05 };

/* Bờ biển đơn giản hoá, [vĩ độ, kinh độ]. Điểm đầu, cuối nằm ngoài khung để mép bản đồ không lộ đường viền.
   COAST_W chạy từ mép dưới lên theo bờ biển; COAST_E đi vòng ngoài khung để khép vùng đất liền. */
const COAST_W = [[37.95,140.93],[38.05,140.94],[38.15,140.96],[38.24,140.99],[38.27,141.01],[38.28,141.05],[38.30,141.09],[38.32,141.06],[38.32,141.03],[38.34,141.04],[38.36,141.06],[38.365,141.09],[38.37,141.12],[38.36,141.14],[38.33,141.15],[38.32,141.17],[38.34,141.19],[38.38,141.18],[38.41,141.25],[38.42,141.30],[38.40,141.36],[38.37,141.40],[38.32,141.45],[38.27,141.51],[38.30,141.53],[38.36,141.50],[38.44,141.46],[38.55,141.49],[38.68,141.46],[38.80,141.53],[38.90,141.62]];
const COAST_E = [[39.20,141.62],[39.20,140.15],[37.95,140.15]];
/* Ranh giới tỉnh (nét đứt) */
const BORDERS = [
  [[37.95,140.42],[38.10,140.45],[38.25,140.47],[38.33,140.49],[38.45,140.53],[38.58,140.60],[38.72,140.67],[38.85,140.73],[38.96,140.79],[39.10,140.80]],
  [[38.96,140.79],[38.92,140.92],[38.88,141.05],[38.86,141.15],[38.87,141.30],[38.82,141.42],[38.80,141.55]]];
/* Đảo nhỏ trong vịnh Matsushima: [vĩ độ, kinh độ, bán kính px] */
const ISLES = [[38.356,141.07,4],[38.355,141.075,5],[38.35,141.09,6],[38.358,141.10,4],[38.342,141.105,5],[38.348,141.12,4],[38.335,141.085,4],[38.325,141.10,5],[38.33,141.125,4],[38.345,141.135,3],[38.31,141.12,5],[38.30,141.135,4],[38.355,141.115,3]];
const LABELS = [
  {t:'Thái Bình Dương',c:'sea-lbl',lat:38.13,lng:141.25},
  {t:'Vịnh Matsushima',c:'lake-lbl',lat:38.285,lng:141.10,a:'start'},
  {t:'Vịnh Ishinomaki',c:'sea-lbl',lat:38.325,lng:141.31,fs:19},
  {t:'MIYAGI',c:'pref-lbl',lat:38.66,lng:140.72},
  {t:'YAMAGATA',c:'pref-lbl',lat:38.58,lng:140.42},
  {t:'IWATE',c:'pref-lbl',lat:39.045,lng:140.9}
];

/* Các điểm trên bản đồ. lat/lng thật; mlat/mlng nếu muốn vẽ ở chỗ khác (Tokyo nằm ngoài bản đồ).
   q = tên tiếng Nhật để tìm trên Google Maps. lx/ly/la = vị trí nhãn. wp = điểm đi qua. */
const S = {
  tokyo:{n:'Ga Tokyo',short:'Tokyo',jp:'東京駅',q:'東京駅',lat:35.6812,lng:139.7671,mlat:38.075,mlng:140.66,lx:20,ly:5,la:'start',
    d:'Điểm xuất phát và kết thúc. Tàu Hayabusa từ Tokyo dừng ở Ueno, Omiya rồi tới Sendai sau khoảng 1,5 giờ.',
    tip:'Lên hoặc xuống ở Ueno, Omiya cũng được, chọn ga nào gần nhà hơn.'},
  sendai:{n:'Sendai: lăng Zuihoden, thành Aoba và phố đèn',short:'Sendai',jp:'仙台',q:'仙台駅',lat:38.2601,lng:140.8822,lx:-20,ly:5,la:'end',
    d:'Thành phố lớn nhất vùng Tohoku và là nơi nghỉ cả 4 đêm. Zuihoden là lăng mộ sơn son thếp vàng của lãnh chúa Date Masamune; di tích thành Sendai trên núi Aoba nhìn xuống toàn thành phố. Tháng 12, hàng cây trên đại lộ Jōzenji được thắp hàng trăm nghìn bóng đèn trong lễ hội SENDAI Pageant of Starlight.',
    tip:'Phố đèn năm 2026 kéo dài 4/12 đến 27/12, đèn sáng từ 18:00 đến 21:00 (thứ Sáu, thứ Bảy đến 22:00), miễn phí. Xe buýt du lịch Loople chạy vòng từ ga qua Zuihoden và thành Aoba. Vé 仙台まるごとパス (2 ngày) đi được Loople, tàu điện ngầm và tàu JR tới Matsushima-Kaigan, Yamadera.'},
  shiogama:{n:'Shiogama: đền Shiogama và bến thuyền',short:'Shiogama',jp:'塩竈',q:'鹽竈神社',lat:38.3146,lng:141.0221,lx:-20,ly:5,la:'end',
    d:'Thành phố cảng cá ở mép nam vịnh Matsushima. Đền Shiogama trên đồi là đền đứng đầu xứ Mutsu xưa, đi lên bằng con dốc bậc đá dài. Bến Marine Gate Shiogama có thuyền du lịch sang Matsushima.',
    tip:'Thuyền tuyến "Bashō" của hãng Marubun Matsushima Kisen đi Shiogama → Matsushima khoảng 50 phút. Giờ chạy mùa đông chưa xác nhận, hỏi 022-365-3611. Mùa đông có chuyến "lẩu hàu trên thuyền", phải đặt trước.'},
  matsushima:{n:'Vịnh Matsushima',short:'Matsushima',jp:'松島',q:'松島海岸駅',lat:38.37,lng:141.064,lx:-6,ly:-20,la:'end',
    d:'Một trong ba cảnh đẹp nhất Nhật Bản (Nihon Sankei): hơn 260 hòn đảo phủ thông giữa vịnh. Quanh ga Matsushima-Kaigan có chùa Zuiganji, điện Godaidō trên mỏm đá, cầu đỏ sang đảo Fukuurajima và trà thất Kanrantei, đều đi bộ được.',
    tip:'Nếu thuyền từ Shiogama không chạy: đi tàu thẳng tới ga Matsushima-Kaigan rồi đi thuyền vòng vịnh xuất phát từ bến Matsushima, khoảng 50 phút. Hoàng hôn đẹp nhất ở công viên Saigyō-modoshi-no-matsu trên đồi, đi bộ dốc khoảng 20 phút từ ga hoặc taxi 5 phút. Mùa đông là mùa hàu: quán hàu nướng kaki-goya nên đặt trước, có nơi nghỉ dịp cuối năm.'},
  otakamori:{n:'Núi Ōtakamori, Oku-Matsushima',short:'Ōtakamori',jp:'大高森',q:'大高森',lat:38.3555,lng:141.1695,lx:18,ly:16,la:'start',
    d:'Ngọn núi thấp khoảng 105 m trên đảo Miyato ở phía đông vịnh. Từ đỉnh nhìn được gần như cả vịnh Matsushima với hàng trăm hòn đảo, cảnh này gọi là "Sōkan", một trong bốn điểm ngắm đẹp nhất của Matsushima.',
    tip:'Không có xe buýt lên núi. Từ ga Nobiru đi taxi khoảng 10 phút tới chân núi, rồi leo khoảng 15–20 phút. Đặt taxi trước và hẹn giờ đón lúc về.'},
  nobiru:{n:'Ga Nobiru',short:'Nobiru',jp:'野蒜駅',q:'野蒜駅',lat:38.3727,lng:141.1405,lx:0,ly:-14,la:'middle',wp:true,
    d:'Ga gần núi Ōtakamori nhất, trên tuyến JR Senseki.',
    tip:'Nhanh nhất là tàu nhanh 仙石東北ライン, khoảng 35 phút, đi từ sân ga tuyến Tohoku ở ga Sendai (không phải sân ga ngầm tuyến Senseki). Tàu đặc biệt nhanh (特別快速) của tuyến này không dừng ở Nobiru. Tàu Senseki thường mất khoảng 1 giờ, chỉ tàu ghi 石巻 tới Nobiru. Ga ít taxi đứng chờ, đặt trước.'},
  ichinoseki:{n:'Ga Ichinoseki',short:'Ichinoseki',jp:'一ノ関駅',q:'一ノ関駅',lat:38.9258,lng:141.1264,lx:-16,ly:5,la:'end',wp:true,
    d:'Ga Shinkansen gần Hiraizumi và Geibikei, khoảng 30 phút từ Sendai. Tàu tuyến Ōfunato đi Geibikei xuất phát từ đây.',
    tip:'Tàu Ōfunato mỗi ngày chỉ vài chuyến (nghỉ chạy 8–10/12, không ảnh hưởng chuyến đi). Ngày 28/12: đi 10:16 hoặc 12:45 (thêm tàu Pokémon 11:00 chạy 25–31/12); về từ Geibikei 13:06 hoặc 15:08.'},
  geibikei:{n:'Hẻm Geibikei và thuyền kotatsu',short:'Geibikei',jp:'猊鼻渓',q:'猊鼻渓',lat:38.9938,lng:141.2578,lx:0,ly:-20,la:'middle',
    d:'Hẻm núi đá vôi dài khoảng 2 km trên sông Satetsu, vách đá dựng đứng hai bên. Từ tháng 12 đến tháng 2, thuyền gỗ có bàn sưởi kotatsu; người lái thuyền chống sào và hát dân ca trên đường đi.',
    tip:'Thuyền khứ hồi khoảng 90 phút, vé khoảng ¥2.000, không cần đặt. Ở điểm quay đầu có thể lên bờ đi bộ ngắn và ném đá may mắn "undama" vào hốc vách đá. Muốn ăn lẩu trên thuyền thì phải đặt trước. Bến thuyền cách ga Geibikei vài phút đi bộ.'},
  hiraizumi:{n:'Hiraizumi: chùa Chūson-ji và điện vàng',short:'Hiraizumi',jp:'平泉 中尊寺金色堂',q:'中尊寺',lat:38.9989,lng:141.1006,lx:-20,ly:5,la:'end',
    d:'Kinh đô của dòng họ Fujiwara phương Bắc thế kỷ 12, Di sản thế giới. Điện vàng Konjikidō của chùa Chūson-ji dát vàng toàn bộ, nay đặt bên trong một toà nhà bảo vệ.',
    tip:'Mùa đông mở cửa 8:30–16:30, vé vào điện vàng ¥1.000. Đường lên chùa dốc và có thể đóng băng. Từ ga Ichinoseki đi taxi khoảng 15 phút, hoặc tàu JR 8 phút tới ga Hiraizumi rồi đi bộ, xe buýt.'},
  yamadera:{n:'Chùa núi Yamadera',short:'Yamadera',jp:'山寺 立石寺',q:'山寺 立石寺',lat:38.3127,lng:140.4372,lx:0,ly:32,la:'middle',
    d:'Chùa Risshaku-ji lập từ năm 860, nằm rải rác trên vách núi đá. Khoảng 1.000 bậc đá dẫn lên điện Godaidō nhìn xuống thung lũng. Nhà thơ Bashō viết bài haiku nổi tiếng về tiếng ve ở đây.',
    tip:'Mùa đông vẫn leo được nhưng bậc đá có thể phủ tuyết, đóng băng: đi giày đế bám tuyết, đi chậm. Leo lên mất khoảng 40–60 phút. Chùa thuộc tỉnh Yamagata, cách Sendai khoảng 1 giờ tàu.'}
};
const ORDER = ['tokyo','sendai','shiogama','matsushima','geibikei','hiraizumi','yamadera','otakamori'];

/* Điểm phụ [vĩ độ, kinh độ] để vẽ đường tàu, xe, thuyền */
const V = {
  sk1:[38.15,140.78], tagajo:[38.297,140.99], honshiogama:[38.3143,141.0208], mkaigan:[38.37,141.064], takagi:[38.375,141.09],
  b1:[38.322,141.055], b2:[38.338,141.09], b3:[38.36,141.085], furukawa:[38.571,140.967], kurikoma:[38.749,141.07], of1:[38.95,141.19],
  kitasendai:[38.28,140.875], th1:[38.29,140.95], tshiogama:[38.327,141.005], tmatsu:[38.383,141.072], ochiai:[38.30,140.80], ayashi:[38.322,140.745], sakunami:[38.325,140.54], okunikkawa:[38.318,140.475]
};

/* Lịch trình từng ngày. m: sk = Shinkansen, rail = tàu thường, bus = xe buýt, taxi, boat = thuyền.
   ride = số giờ ngồi tàu, xe ước tính. go = [điểm đi, điểm đến] cho nút chỉ đường. */
const DAYS = [
  {id:'d26',date:'26/12',wd:'Thứ Bảy',color:'#5C8DB5',title:'Tokyo → Sendai, lăng Zuihoden và phố đèn',mode:'Shinkansen khoảng 1,5 giờ',ride:1.8,night:'sendai',cover:['sendai',0],go:['tokyo','sendai'],
   segs:[{m:'sk',pts:['tokyo','sk1','sendai']}],
   items:[
    {t:'08:37',x:'Tàu Hayabusa 7号 rời ga Tokyo',s:'Lên ở Ueno lúc 08:43 cũng được. Toàn bộ ghế chỉ định, đặt trước',st:'tokyo'},
    {t:'10:15',x:'Tới ga Sendai, gửi hành lý ở khách sạn',s:'Ở cùng một khách sạn gần ga cả 4 đêm',st:'sendai'},
    {t:'11:15',x:'Ăn trưa lưỡi bò nướng gyutan ở tầng 3 ga Sendai',s:'Dãy quán gyutan và sushi ngay trong ga. Cuối tuần xếp hàng, nên tới sớm',st:'sendai'},
    {t:'13:00',x:'Xe buýt du lịch Loople tới lăng Zuihoden',s:'Khoảng 20 phút từ ga. Dùng vé 仙台まるごとパス',st:'sendai'},
    {t:'14:30',x:'Di tích thành Sendai trên núi Aoba',s:'Tượng Date Masamune cưỡi ngựa, nhìn toàn thành phố. Mặt trời lặn khoảng 16:25',st:'sendai'},
    {t:'18:00',x:'Phố đèn SENDAI Pageant of Starlight trên đại lộ Jōzenji',s:'Thứ Bảy đèn sáng 18:00–22:00. Đi bộ khoảng 15 phút từ ga, hoặc tàu điện ngầm tới ga Kōtōdai-kōen',st:'sendai'},
    {t:'Tối',x:'Ăn tối ở khu Kokubunchō rồi về khách sạn',st:'sendai'}]},
  {id:'d27',date:'27/12',wd:'Chủ Nhật',color:'#2F6690',title:'Vịnh Matsushima: thuyền, chùa và hoàng hôn',mode:'Tàu Senseki và thuyền',ride:1.8,night:'sendai',cover:['matsushima',0],go:['sendai','matsushima'],
   segs:[{m:'rail',pts:['sendai','tagajo','shiogama']},{m:'boat',pts:['shiogama','b1','b2','b3','matsushima']},{m:'rail',pts:['mkaigan','honshiogama','tagajo','sendai']}],
   items:[
    {t:'08:30',x:'Tàu JR tuyến Senseki tới ga Hon-Shiogama',s:'Đi từ sân ga ngầm tuyến Senseki, khoảng 30 phút, mỗi giờ 3–4 chuyến. Lên tàu nào cũng được trừ tàu ghi 多賀城',st:'shiogama'},
    {t:'09:15',x:'Đền Shiogama',s:'Đi bộ khoảng 15 phút từ ga rồi lên dốc bậc đá, nhìn xuống cảng',st:'shiogama'},
    {t:'10:30',x:'Thuyền du lịch tuyến "Bashō" từ bến Marine Gate Shiogama sang Matsushima',s:'Khoảng 50 phút luồn giữa các đảo thông. Giờ mùa đông chưa xác nhận, hỏi 022-365-3611',st:'shiogama'},
    {t:'11:30',x:'Tới bến Matsushima, ăn trưa hàu nướng',s:'Mùa đông là mùa hàu. Đặt trước quán kaki-goya',st:'matsushima'},
    {t:'13:00',x:'Chùa Zuiganji và vườn Entsūin',s:'Chùa thiền của dòng họ Date, điện chính là quốc bảo',st:'matsushima'},
    {t:'14:30',x:'Điện Godaidō và cầu đỏ sang đảo Fukuurajima',s:'Cầu dài khoảng 250 m, có thu phí qua cầu',st:'matsushima'},
    {t:'15:30',x:'Uống trà xanh ở trà thất Kanrantei, nhìn ra vịnh',st:'matsushima'},
    {t:'16:00',x:'Ngắm hoàng hôn ở công viên Saigyō-modoshi-no-matsu',s:'Đi bộ dốc khoảng 20 phút hoặc taxi 5 phút. Mặt trời lặn khoảng 16:25',st:'matsushima'},
    {t:'17:00',x:'Tàu từ ga Matsushima-Kaigan về Sendai, khoảng 40 phút',s:'Tối cuối của phố đèn, sáng đến 21:00',st:'sendai'}]},
  {id:'d28',date:'28/12',wd:'Thứ Hai',color:'#C0613A',title:'Thuyền kotatsu Geibikei và điện vàng Hiraizumi',mode:'Shinkansen và tàu Ōfunato',ride:2.6,night:'sendai',cover:['hiraizumi',0],go:['sendai','geibikei'],
   segs:[{m:'sk',pts:['sendai','furukawa','kurikoma','ichinoseki']},{m:'rail',pts:['ichinoseki','of1','geibikei']},{m:'bus',pts:['ichinoseki','hiraizumi']}],
   items:[
    {t:'09:35',x:'Tàu Hayabusa 103号 từ Sendai, tới Ichinoseki 10:06',s:'Khoảng 30 phút, đặt ghế chỉ định trước',st:'ichinoseki'},
    {t:'10:16',x:'Tàu JR tuyến Ōfunato từ Ichinoseki, tới Geibikei 10:51',s:'Đổi tàu trong 10 phút ở cùng ga. Lỡ chuyến này thì chuyến sau là 11:00 (tàu Pokémon, chạy 25–31/12) hoặc 12:45',st:'ichinoseki'},
    {t:'11:00',x:'Thuyền kotatsu ở hẻm Geibikei',s:'Khoảng 90 phút khứ hồi, vé khoảng ¥2.000, không cần đặt',st:'geibikei'},
    {t:'12:40',x:'Ăn nhẹ gần bến thuyền rồi ra ga',s:'Ga cách bến thuyền vài phút đi bộ',st:'geibikei'},
    {t:'13:06',x:'Tàu về Ichinoseki, tới 13:43',st:'ichinoseki'},
    {t:'13:45',x:'Taxi tới chùa Chūson-ji, khoảng 15 phút',s:'Có tàu JR 13:45 đi Hiraizumi (8 phút) nhưng chỉ có 2 phút đổi tàu',st:'hiraizumi'},
    {t:'14:15',x:'Chùa Chūson-ji và điện vàng Konjikidō',s:'Mùa đông đóng cửa 16:30. Đường lên dốc, có thể đóng băng',st:'hiraizumi'},
    {t:'16:30',x:'Tàu JR từ Hiraizumi về Ichinoseki, rồi Shinkansen về Sendai',s:'Khoảng 1 giờ, về tới Sendai khoảng 18:00–18:30',st:'sendai'}]},
  {id:'d29',date:'29/12',wd:'Thứ Ba',color:'#3E8E7E',title:'Chùa núi Yamadera',mode:'Tàu Senzan khoảng 1 giờ',ride:2,night:'sendai',cover:['yamadera',0],go:['sendai','yamadera'],
   segs:[{m:'rail',pts:['sendai','kitasendai','ochiai','ayashi','sakunami','okunikkawa','yamadera']}],
   items:[
    {t:'09:11',x:'Tàu nhanh tuyến Senzan từ Sendai, tới Yamadera 10:12',s:'Không cần đặt chỗ, dùng thẻ IC',st:'sendai'},
    {t:'10:20',x:'Leo lên chùa Yamadera (Risshaku-ji)',s:'Khoảng 1.000 bậc đá, mất 40–60 phút. Bậc có thể đóng băng, đi chậm',st:'yamadera'},
    {t:'11:30',x:'Điện Godaidō, ngắm thung lũng phủ tuyết',st:'yamadera'},
    {t:'12:30',x:'Ăn trưa mì soba và konnyaku xiên dưới chân núi',st:'yamadera'},
    {t:'14:00',x:'Tàu về Sendai, khoảng 1 giờ',s:'Mỗi giờ khoảng 1–2 chuyến',st:'sendai'},
    {t:'Chiều',x:'Tự do ở Sendai: chợ Sendai Asaichi, phố mua sắm Ichibanchō',s:'Từ 29/12 nhiều cửa hàng bắt đầu nghỉ Tết, kiểm tra trước',st:'sendai'}]},
  {id:'d30',date:'30/12',wd:'Thứ Tư',color:'#9277B8',title:'Toàn cảnh vịnh từ núi Ōtakamori, về Tokyo',mode:'Tàu 仙石東北ライン, taxi, Shinkansen',ride:3,night:null,cover:['otakamori',0],go:['sendai','otakamori'],
   segs:[{m:'rail',pts:['sendai','th1','tshiogama','tmatsu','takagi','nobiru']},{m:'bus',pts:['nobiru','otakamori']},{m:'sk',pts:['sendai','sk1','tokyo']}],
   items:[
    {t:'08:20',x:'Tàu nhanh 仙石東北ライン từ Sendai, tới ga Nobiru 08:54',s:'Đi từ sân ga tuyến Tohoku, không phải sân ga ngầm tuyến Senseki. Gửi hành lý ở khách sạn, trưa quay lại lấy',st:'nobiru'},
    {t:'09:00',x:'Taxi khoảng 10 phút tới chân núi Ōtakamori',s:'Đặt taxi trước, hẹn giờ đón lúc về',st:'nobiru'},
    {t:'09:15',x:'Leo 15–20 phút lên đỉnh, ngắm toàn cảnh "Sōkan"',st:'otakamori'},
    {t:'10:45',x:'Taxi về ga Nobiru',st:'nobiru'},
    {t:'11:13',x:'Tàu 仙石東北ライン về Sendai, tới 11:47',s:'Chuyến sau: 12:15 → 12:46',st:'sendai'},
    {t:'12:00',x:'Ăn trưa, mua quà ở ga Sendai, lấy hành lý',st:'sendai'},
    {t:'15:31',x:'Tàu Hayabusa 24号 rời Sendai',s:'Muốn về sớm: Hayabusa 18号 13:31 → Tokyo 15:04',st:'sendai'},
    {t:'17:04',x:'Tới ga Tokyo',st:'tokyo'}]}
];

/* Nơi nghỉ. Điền tên và link đặt phòng khi đã chốt. */
const STAYS = [
  {at:'sendai',nights:['d26','d27','d28','d29'],who:'Một khách sạn gần ga Sendai cho cả chuyến, không phải chuyển đồ',name:'',url:''}
];

/* Những thứ cần đặt trước. Đổi done:true khi đã đặt xong. */
const BOOKINGS = [
  {x:'Shinkansen lượt đi: Hayabusa 7号',s:'Tokyo 08:37 → Sendai 10:15, Thứ Bảy 26/12. Ngày cao điểm cuối năm, đặt ngay. Thử vé えきねっと トクだ値',done:false},
  {x:'Shinkansen lượt về: Hayabusa 24号',s:'Sendai 15:31 → Tokyo 17:04, Thứ Tư 30/12',done:false},
  {x:'Shinkansen Sendai ↔ Ichinoseki ngày 28/12',s:'Đi: Hayabusa 103号 09:35 → 10:06. Về: chọn chuyến khoảng 17:00–18:00',done:false},
  {x:'Khách sạn gần ga Sendai, 4 đêm',s:'Nhận phòng 26/12, trả phòng 30/12',done:false},
  {x:'Vé 仙台まるごとパス cho 26 và 27/12',s:'2 ngày liên tiếp: Loople, tàu điện ngầm, tàu JR tới Matsushima-Kaigan. Mua ở ga hoặc bản digital',done:false},
  {x:'Hỏi giờ thuyền Shiogama → Matsushima mùa đông',s:'Marubun Matsushima Kisen: 022-365-3611 (Shiogama), 022-354-3453 (Matsushima)',done:false},
  {x:'Quán hàu nướng ở Matsushima, trưa 27/12',s:'Hỏi luôn quán có nghỉ dịp cuối năm không',done:false},
  {x:'Taxi ở ga Nobiru, sáng 30/12',s:'Đón 09:00 khi tàu tới (08:54) lên chân núi Ōtakamori, hẹn đón về khoảng 10:45 để kịp tàu 11:13',done:false},
  {x:'Lẩu trên thuyền kotatsu Geibikei (tuỳ chọn)',s:'Phải đặt trước',done:false}
];

/* Danh sách hành lý — mỗi người tự đánh dấu, lưu trên máy của mình. */
const PACKING = [
  {g:'Quần áo', items:[
    'Áo giữ nhiệt, 2 đến 3 bộ',
    'Áo khoác ấm chống gió',
    'Áo len hoặc áo nỉ lớp giữa',
    'Tất len dày',
    'Mũ len, khăn quàng cổ, găng tay']},
  {g:'Giày', items:[
    'Giày chống thấm, đế bám tốt',
    'Đinh bám giày cho Yamadera và đường lên Chūson-ji']},
  {g:'Đồ dùng', items:[
    'Miếng dán giữ nhiệt kairo (mua ở konbini)',
    'Sạc dự phòng',
    'Kem dưỡng da và son dưỡng',
    'Túi nhỏ đựng đồ khi đi chơi trong ngày']},
  {g:'Giấy tờ và tiền', items:[
    'Hộ chiếu hoặc thẻ cư trú',
    'Vé tàu đã đặt (hoặc mã đặt chỗ えきねっと)',
    'Tiền mặt: taxi, quán hàu, thuyền',
    'Thẻ IC Suica và thẻ tín dụng',
    'Bảo hiểm du lịch']}
];
