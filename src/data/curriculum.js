import robotLv1 from '../assets/pets/robot_lv1.jpg';
import robotLv2 from '../assets/pets/robot_lv2.jpg';
import robotLv3 from '../assets/pets/robot_lv3.jpg';
import monkeyLv1 from '../assets/pets/monkey_lv1.jpg';
import monkeyLv2 from '../assets/pets/monkey_lv2.jpg';
import monkeyLv3 from '../assets/pets/monkey_lv3.jpg';
import mouseLv1 from '../assets/pets/mouse_lv1.jpg';
import mouseLv2 from '../assets/pets/mouse_lv2.jpg';
import mouseLv3 from '../assets/pets/mouse_lv3.jpg';
import horseLv1 from '../assets/pets/horse_lv1.jpg';
import horseLv2 from '../assets/pets/horse_lv2.jpg';
import horseLv3 from '../assets/pets/horse_lv3.jpg';
import skeletonLv1 from '../assets/pets/skeleton_lv1.jpg';
import skeletonLv2 from '../assets/pets/skeleton_lv2.jpg';
import skeletonLv3 from '../assets/pets/skeleton_lv3.jpg';

const PET_IMAGE_MAP = {
  robot: { 1: robotLv1, 2: robotLv2, 3: robotLv3 },
  monkey: { 1: monkeyLv1, 2: monkeyLv2, 3: monkeyLv3 },
  mouse: { 1: mouseLv1, 2: mouseLv2, 3: mouseLv3 },
  horse: { 1: horseLv1, 2: horseLv2, 3: horseLv3 },
  skeleton: { 1: skeletonLv1, 2: skeletonLv2, 3: skeletonLv3 }
};

export const COMPANIONS = [
  {
    id: 'robot',
    name: 'Robot Chiến Binh',
    powerTheme: 'Lõi Năng Lượng Lượng Tử',
    levels: [
      { level: 1, icon: '🤖', title: 'Robot Khởi Đầu', power: '120 HP • Tia Laser Nhỏ', cost: 0, desc: 'Trợ lý cơ khí thân thiện giúp bé tính nhẩm nhanh.' },
      { level: 2, icon: '🦾', title: 'Siêu Chiến Giáp Titan', power: '350 HP • Lá Chắn Plasma + Khiên Lửa', cost: 15, desc: 'Trang bị giáp hợp kim xanh-vàng rực sáng, phản lực vai và khiên năng lượng!' },
      { level: 3, icon: '🚀', title: 'Thần Robot Vũ Trụ Tối Thượng', power: '999 HP • Cánh Thiên Thần & Vương Miện Sao', cost: 30, desc: 'Đôi cánh quang tử khổng lồ, vương miện hoàng kim và hào quang thiên hà!' }
    ]
  },
  {
    id: 'monkey',
    name: 'Khỉ Tôn Ngộ Không',
    powerTheme: 'Cân Đẩu Vân & Gậy Như Ý',
    levels: [
      { level: 1, icon: '🐒', title: 'Khỉ Con Tinh Nghịch', power: '110 HP • Nhanh Nhẹn', cost: 0, desc: 'Chú khỉ nhỏ đáng yêu luôn cổ vũ bé mỗi khi làm đúng bài.' },
      { level: 2, icon: '🐵', title: 'Mỹ Hầu Vương Giáp Vàng', power: '340 HP • Áo Choàng Đỏ & Gậy Như Ý', cost: 15, desc: 'Khoác áo choàng đỏ rực, đội vòng kim cô và cầm Gậy Như Ý tỏa sáng!' },
      { level: 3, icon: '👑', title: 'Tề Thiên Đại Thánh Huyền Thoại', power: '999 HP • Cưỡi Mây Ngũ Sắc & Mũ Phượng Hoàng', cost: 30, desc: 'Giáp rồng hoàng kim rực cháy, cưỡi mây ngũ sắc cùng hào quang thần thánh!' }
    ]
  },
  {
    id: 'mouse',
    name: 'Chuột Tia Chớp',
    powerTheme: 'Điện Quang Siêu Tốc',
    levels: [
      { level: 1, icon: '🐭', title: 'Chuột Nhắt Dễ Thương', power: '100 HP • Nhanh Nhẹn', cost: 0, desc: 'Chú chuột nhỏ dễ thương với đôi tai thính nhạy.' },
      { level: 2, icon: '🐹', title: 'Chiến Binh Sấm Sét', power: '330 HP • Kính Siêu Tốc & Đuôi Tia Chớp', cost: 15, desc: 'Đeo kính bảo hộ siêu tốc, đuôi tia chớp vàng rực phóng điện quang!' },
      { level: 3, icon: '⚡', title: 'Thần Thú Lôi Điện Tối Cao', power: '999 HP • Cánh Sấm Sét & Vương Miện Lôi Thần', cost: 30, desc: 'Đôi cánh ánh chớp siêu thanh, vương miện lôi thần và bão sấm sét!' }
    ]
  },
  {
    id: 'horse',
    name: 'Ngựa Thần Pegasus',
    powerTheme: 'Cánh Cầu Vồng & Ngọn Lửa Thiêng',
    levels: [
      { level: 1, icon: '🐴', title: 'Ngựa Con Chăm Chỉ', power: '125 HP • Phi Nước Đại', cost: 0, desc: 'Chú ngựa con ngoan ngoãn đồng hành cùng bé trên từng trang vở.' },
      { level: 2, icon: '🏇', title: 'Chiến Mã Bờm Xanh Ánh Bạc', power: '360 HP • Bờm Lửa Xanh & Giáp Bạc', cost: 15, desc: 'Khoác ánh giáp bạc huyền ảo cùng bờm lửa xanh rực sáng!' },
      { level: 3, icon: '🦄', title: 'Thần Mã Kỳ Lân Cầu Vồng', power: '999 HP • Đôi Cánh Cầu Vồng & Sừng Pha Lê', cost: 30, desc: 'Sừng kỳ lân pha lê lấp lánh, sải đôi cánh cầu vồng rực rỡ giữa bầu trời!' }
    ]
  },
  {
    id: 'skeleton',
    name: 'Hiệp Sĩ Xương Rồng',
    powerTheme: 'Thanh Kiếm Ánh Sáng & Khiên Hoàng Gia',
    levels: [
      { level: 1, icon: '💀', title: 'Hiệp Sĩ Tập Sự', power: '115 HP • Kiếm Tập Sự', cost: 0, desc: 'Chàng hiệp sĩ tí hon dũng cảm không ngại bài toán khó.' },
      { level: 2, icon: '⚔️', title: 'Chiến Binh Giáp Bạc Áo Đỏ', power: '345 HP • Kiếm Pha Lê Xanh', cost: 15, desc: 'Khoác áo choàng đỏ hoàng gia, giáp bạc sáng bóng và thanh kiếm pha lê!' },
      { level: 3, icon: '🛡️', title: 'Đại Hiệp Sĩ Hoàng Kim Rực Lửa', power: '999 HP • Giáp Rồng Vàng & Kiếm Ánh Dương', cost: 30, desc: 'Toàn thân giáp vàng rực rỡ tỏa hào quang mặt trời bất khả chiến bại!' }
    ]
  }
];

export function getPetImageUrl(compId, level = 1) {
  const pet = PET_IMAGE_MAP[compId] || PET_IMAGE_MAP.robot;
  return pet[level] || pet[1];
}

export function getStudentCompanionVisual(st) {
  const comp = COMPANIONS.find(c => c.id === (st.companionId || 'robot')) || COMPANIONS[0];
  const unlockedLvl = (st.companionLevels && st.companionLevels[comp.id]) || 1;
  const stage = comp.levels.find(l => l.level === unlockedLvl) || comp.levels[0];
  const imageUrl = getPetImageUrl(comp.id, unlockedLvl);
  return { comp, unlockedLvl, stage, imageUrl };
}

export function renderPetEvolutionSVG(compId, level) {
  const imgUrl = getPetImageUrl(compId, level);
  const frameStyle = level === 3
    ? 'ring-4 ring-amber-400 shadow-lg shadow-amber-300/60 bg-gradient-to-br from-amber-100 to-yellow-50'
    : level === 2
    ? 'ring-4 ring-sky-400 shadow-md shadow-sky-300/50 bg-gradient-to-br from-sky-100 to-indigo-50'
    : 'ring-2 ring-slate-200 shadow-sm bg-slate-50';

  const badge = level === 3
    ? `<span class="absolute -top-2 -right-2 bg-amber-500 text-white text-xs font-black px-2 py-0.5 rounded-full shadow">👑 Cấp 3</span>`
    : level === 2
    ? `<span class="absolute -top-2 -right-2 bg-sky-600 text-white text-xs font-black px-2 py-0.5 rounded-full shadow">⚡ Cấp 2</span>`
    : `<span class="absolute -top-2 -right-2 bg-slate-600 text-white text-xs font-black px-2 py-0.5 rounded-full shadow">Cấp 1</span>`;

  return `
    <div class="relative w-32 h-32 sm:w-36 sm:h-36 mx-auto my-1">
      ${level === 3 ? `<div class="absolute -inset-2 rounded-3xl bg-gradient-to-r from-amber-400 via-yellow-300 to-rose-400 opacity-45 blur-md animate-pulse"></div>` : ''}
      ${level === 2 ? `<div class="absolute -inset-1.5 rounded-3xl bg-sky-400 opacity-25 blur-sm"></div>` : ''}
      <img src="${imgUrl}" alt="${compId} cấp ${level}" class="relative w-full h-full object-cover rounded-3xl ${frameStyle} animate-float" loading="lazy" />
      ${badge}
    </div>
  `;
}

export const DEFAULT_REWARDS = [
  { id: 'r1', icon: '🍦', name: '1 cây kem / ly trà sữa trái cây cuối tuần', cost: 15, tag: 'Ẩm thực' },
  { id: 'r2', icon: '🎮', name: 'Thêm 30 phút chơi game / xem hoạt hình', cost: 18, tag: 'Giải trí' },
  { id: 'r3', icon: '📖', name: '1 cuốn truyện tranh Doraemon / Conan mới', cost: 25, tag: 'Sách hay' },
  { id: 'r4', icon: '🎟️', name: 'Thẻ Đặc Quyền: Miễn làm việc nhà 1 buổi', cost: 20, tag: 'Đặc quyền' },
  { id: 'r5', icon: '🎨', name: 'Bộ sticker 3D / Bút bi nhiều màu dễ thương', cost: 15, tag: 'Dụng cụ' },
  { id: 'r6', icon: '🎡', name: 'Đi khu vui chơi / nhà sách Fahasa cuối tuần', cost: 45, tag: 'Đại tiệc' },
  { id: 'r7', icon: '🧩', name: 'Bộ xếp hình Lego mini / Rubik tốc độ', cost: 35, tag: 'Đồ chơi' },
  { id: 'r8', icon: '🍕', name: 'Bữa tối tự chọn món yêu thích của con', cost: 28, tag: 'Ẩm thực' },
  { id: 'r9', icon: '⚽', name: '30 phút đá bóng / đạp xe công viên cùng ba', cost: 16, tag: 'Vận động' },
  { id: 'r10', icon: '🎬', name: 'Vé xem phim hoạt hình chiếu rạp cuối tuần', cost: 50, tag: 'Đại tiệc' },
  { id: 'r11', icon: '🖍️', name: 'Hộp sáp màu / Bút dạ quang trang trí vở', cost: 18, tag: 'Dụng cụ' },
  { id: 'r12', icon: '👑', name: 'Chức danh "Chỉ huy trưởng bữa cơm gia đình"', cost: 22, tag: 'Đặc quyền' },
  { id: 'r13', icon: '🧁', name: '1 chiếc bánh ngọt / bánh flan tráng miệng', cost: 12, tag: 'Ẩm thực' },
  { id: 'r14', icon: '🎲', name: 'Chơi cờ vua / cờ tỷ phú cùng cả nhà 45 phút', cost: 15, tag: 'Gia đình' },
  { id: 'r15', icon: '📚', name: '1 cuốn sách khoa học khám phá vũ trụ / động vật', cost: 30, tag: 'Sách hay' },
  { id: 'r16', icon: '🎧', name: 'Nghe nhạc thiếu nhi / truyện cổ tích trước giờ ngủ', cost: 10, tag: 'Thư giãn' },
  { id: 'r17', icon: '🚲', name: 'Chuyến dạo phố uống nước mía buổi tối', cost: 20, tag: 'Gia đình' },
  { id: 'r18', icon: '🏅', name: 'Giấy khen "Con Ngoan Trò Giỏi" dán góc học tập', cost: 14, tag: 'Vinh danh' },
  { id: 'r19', icon: '🎁', name: 'Rương Kho Báu Bí Ẩn (Mở quà bất ngờ từ ba mẹ)', cost: 20, tag: 'Bí ẩn' }
];

export const CURRICULUM_DATA = {
  thinh: {
    timetable: {
      1: { day: 'Thứ Hai', morning: 'Chào cờ • Đạo đức • Toán • Tiếng Việt', afternoon: 'Tiếng Anh • Lịch sử & Địa lí • Tự học' },
      2: { day: 'Thứ Ba', morning: 'Toán • Tiếng Việt • Khoa học • Âm nhạc', afternoon: 'Tin học • Tiếng Anh • Luyện viết' },
      3: { day: 'Thứ Tư', morning: 'Toán • Tiếng Việt • Tiếng Anh • Thể dục', afternoon: 'Công nghệ • Hoạt động trải nghiệm' },
      4: { day: 'Thứ Năm', morning: 'Toán • Tiếng Việt • Khoa học • Mĩ thuật', afternoon: 'Tin học • Lịch sử & Địa lí • Đọc sách' },
      5: { day: 'Thứ Sáu', morning: 'Toán • Tiếng Việt • Tiếng Anh • Thể dục', afternoon: 'Sinh hoạt lớp • Tổng kết tuần' },
      6: { day: 'Thứ Bảy', morning: 'Ôn tập tổng hợp tuần & Luyện đề', afternoon: 'Thể thao & Rèn luyện việc nhà' },
      0: { day: 'Chủ Nhật', morning: 'Đấu trường Boss Cuối tuần & Sổ tiết kiệm', afternoon: 'Chuẩn bị bài mới cho Thứ Hai' }
    },
    stage1: [
      { sub: 'Toán 5', title: 'Phép chia số thập phân & Đổi đơn vị diện tích (km², ha)', desc: 'Nắm vững quy tắc chuyển dấu phẩy khi chia cho 10; 100; 0,1; 0,01 và tìm số dư phép chia.' },
      { sub: 'Tiếng Việt 5', title: 'Từ đa nghĩa, kết từ & Viết đoạn văn nêu tình cảm, cảm xúc', desc: 'Phân biệt nghĩa gốc và nghĩa chuyển; dùng đúng cặp quan hệ từ nối các vế câu ghép.' },
      { sub: 'Tiếng Anh 5', title: 'Global Success — Review 1 & Từ vựng hoạt động trường học', desc: 'Ôn tập mẫu câu hỏi về sở thích, môn học yêu thích và kỹ năng nghe - nói cơ bản.' },
      { sub: 'Tin học 5', title: 'Tìm kiếm thông tin trên website & Quản lí thư mục', desc: 'Xác định từ khóa tìm kiếm chính xác và sắp xếp cây thư mục khoa học trên máy tính.' }
    ],
    stage2: [
      { sub: 'Toán 5', title: 'Tính giá trị biểu thức thập phân & Giải toán diện tích hình chữ nhật, hình thang, hình tròn', desc: 'Vận dụng tính chất kết hợp, phân phối của phép nhân để tính bằng cách thuận tiện nhất.' },
      { sub: 'Tiếng Việt 5', title: 'Đọc hiểu văn bản thông tin & Liên kết câu bằng từ ngữ thay thế', desc: 'Đọc trước bài và luyện viết báo cáo công việc, đoạn văn nêu ý kiến.' },
      { sub: 'Khoa học & Sử - Địa 5', title: 'Đất, Năng lượng, Mạch điện & Lịch sử Văn Lang – Âu Lạc – Lý – Trần', desc: 'Hệ thống kiến thức trọng tâm để chinh phục bộ đề ôn cuối kì I.' },
      { sub: 'Công nghệ & Tin học 5', title: 'Quy trình thiết kế sản phẩm, Số điện thoại khẩn cấp & Scratch / Word', desc: 'Ghi nhớ số khẩn cấp 111-113-114-115, bản quyền số và các nút lệnh soạn thảo.' }
    ],
    topics: [
      {
        id: 't5_m1', subject: 'Toán', tag: 'Mẹo tính nhẩm',
        title: 'Nhân, chia nhẩm số thập phân với 10; 100; 0,1; 0,01',
        formula: '👉 Bí kíp dịch dấu phẩy:\n• Nhân 10, 100, 1000 (hoặc Chia 0,1; 0,01; 0,001): Số TO LÊN ➔ Dịch dấu phẩy sang PHẢI (1, 2, 3 bước).\n• Chia 10, 100, 1000 (hoặc Nhân 0,1; 0,01; 0,001): Số NHỎ ĐI ➔ Dịch dấu phẩy sang TRÁI (1, 2, 3 bước).',
        example: '• 34,81 × 10 = 348,1 (phẩy nhảy sang phải 1 bước)\n• 6,27 : 0,001 = 6270 (phẩy nhảy sang phải 3 bước, thêm số 0)\n• 5,83 × 0,1 = 0,583 (phẩy nhảy sang trái 1 bước)',
        voiceLang: 'vi',
        voiceScript: 'Bí kíp cực dễ nhớ nè! Khi nhân với 10, 100 hoặc chia cho 0,1; 0,01, số sẽ to lên nên con dịch dấu phẩy sang bên phải. Còn khi chia cho 10, 100 hoặc nhân với 0,1; 0,01, số sẽ nhỏ đi nên con dịch dấu phẩy sang bên trái nhé!',
        interactiveCommaDemo: true,
        svg: `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
            <div class="p-3.5 rounded-2xl bg-emerald-50 border-2 border-emerald-300">
              <div class="text-xs font-black text-emerald-800 uppercase mb-1">➡️ DỊCH SANG PHẢI (Số to lên)</div>
              <div class="text-lg font-black text-slate-800">34<span class="text-slate-400 line-through">,</span>8<span class="text-rose-600 text-2xl">,</span>1</div>
              <div class="text-xs font-bold text-emerald-700 mt-1">× 10, × 100, : 0,1, : 0,01</div>
            </div>
            <div class="p-3.5 rounded-2xl bg-sky-50 border-2 border-sky-300">
              <div class="text-xs font-black text-sky-800 uppercase mb-1">⬅️ DỊCH SANG TRÁI (Số nhỏ đi)</div>
              <div class="text-lg font-black text-slate-800">0<span class="text-rose-600 text-2xl">,</span>5<span class="text-slate-400 line-through">,</span>83</div>
              <div class="text-xs font-bold text-sky-700 mt-1">: 10, : 100, × 0,1, × 0,01</div>
            </div>
          </div>
        `,
        practiceTask: 'Đặt tính ra vở ô ly 4 phép tính: 420,6 + 315,47; 820,95 - 487,58; 7,8 × 6,4 và 56,7 : 0,5 rồi nhờ ba mẹ kiểm tra.'
      },
      {
        id: 't5_m2', subject: 'Toán', tag: 'Hình học Lớp 5',
        title: 'Công thức Hình Tam Giác, Hình Thang & Hình Tròn',
        formula: '🔺 Tam giác: S = (Đáy × Chiều cao) : 2\n⏢ Hình thang: S = (Đáy lớn + Đáy bé) × Chiều cao : 2\n⭕ Hình tròn: Chu vi C = r × 2 × 3,14  |  Diện tích S = r × r × 3,14',
        example: 'Ví dụ Hình tròn bán kính r = 3 m:\n• Diện tích: 3 × 3 × 3,14 = 28,26 (m²)\n• Chu vi: 3 × 2 × 3,14 = 18,84 (m)',
        voiceLang: 'vi',
        voiceScript: 'Ba công thức vàng hình học lớp 5: Muốn tính diện tích tam giác ta lấy đáy nhân chiều cao rồi chia cho 2. Muốn tính diện tích hình thang ta lấy tổng độ dài hai đáy nhân với chiều cao rồi chia cho 2. Còn hình tròn thì lấy bán kính nhân bán kính nhân 3,14.',
        svg: `
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="p-3 rounded-2xl bg-emerald-50 border-2 border-emerald-200 text-center">
              <svg viewBox="0 0 160 95" class="w-36 h-24 mx-auto">
                <polygon points="80,12 20,80 140,80" fill="#a7f3d0" stroke="#059669" stroke-width="2.5"/>
                <line x1="80" y1="12" x2="80" y2="80" stroke="#e11d48" stroke-width="2.5" stroke-dasharray="4 3"/>
                <text x="92" y="52" font-size="11" font-weight="900" fill="#be123c">cao (h)</text>
                <text x="80" y="92" text-anchor="middle" font-size="11" font-weight="900" fill="#065f46">đáy (a)</text>
              </svg>
              <div class="font-black text-xs text-emerald-900 bg-white rounded-xl py-1 px-2 border border-emerald-200">S = (a × h) : 2</div>
            </div>
            <div class="p-3 rounded-2xl bg-sky-50 border-2 border-sky-200 text-center">
              <svg viewBox="0 0 160 95" class="w-36 h-24 mx-auto">
                <polygon points="45,18 115,18 142,78 18,78" fill="#bae6fd" stroke="#0284c7" stroke-width="2.5"/>
                <line x1="55" y1="18" x2="55" y2="78" stroke="#e11d48" stroke-width="2.5" stroke-dasharray="4 3"/>
                <text x="80" y="13" text-anchor="middle" font-size="10" font-weight="900" fill="#0369a1">đáy bé (b)</text>
                <text x="76" y="52" font-size="10" font-weight="900" fill="#be123c">cao (h)</text>
                <text x="80" y="91" text-anchor="middle" font-size="10" font-weight="900" fill="#0369a1">đáy lớn (a)</text>
              </svg>
              <div class="font-black text-xs text-sky-900 bg-white rounded-xl py-1 px-2 border border-sky-200">S = (a + b) × h : 2</div>
            </div>
            <div class="p-3 rounded-2xl bg-amber-50 border-2 border-amber-200 text-center">
              <svg viewBox="0 0 160 95" class="w-36 h-24 mx-auto">
                <circle cx="80" cy="46" r="34" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/>
                <circle cx="80" cy="46" r="3" fill="#be123c"/>
                <line x1="80" y1="46" x2="114" y2="46" stroke="#e11d48" stroke-width="2.5"/>
                <text x="97" y="40" text-anchor="middle" font-size="11" font-weight="900" fill="#be123c">r</text>
              </svg>
              <div class="font-black text-xs text-amber-900 bg-white rounded-xl py-1 px-2 border border-amber-200">S = r × r × 3,14</div>
            </div>
          </div>
        `,
        practiceTask: 'Vẽ vào vở 1 hình tam giác, 1 hình thang và 1 hình tròn tự chọn kích thước rồi tính diện tích.'
      },
      {
        id: 't5_tv1', subject: 'Tiếng Việt', tag: 'Ngữ pháp trọng tâm',
        title: 'Liên kết câu & Phân biệt Nghĩa gốc – Nghĩa chuyển',
        formula: '🔗 3 cách nối câu mượt mà:\n  1. Lặp từ (lặp lại từ khóa chính)\n  2. Thay thế (dùng đại từ: nó, anh ấy, họ...)\n  3. Từ nối (vì thế, tuy nhiên, nhờ vậy...)\n🌱 Nghĩa gốc vs Nghĩa chuyển:\n  • Nghĩa gốc: Nghĩa thật ban đầu (chân em bé 🦵)\n  • Nghĩa chuyển: Suy ra từ nghĩa gốc (chân bàn 🪑, chân núi ⛰️)',
        example: '"Trí tuệ nhân tạo rất thông minh. Nó giúp con người làm việc nhanh hơn."\n➔ Từ "Nó" thay thế cho "Trí tuệ nhân tạo" để không bị lặp từ!',
        voiceLang: 'vi',
        voiceScript: 'Để viết đoạn văn hay và không bị lặp từ, con nhớ 3 cách liên kết câu: lặp từ ngữ, dùng đại từ thay thế như nó, anh ấy, và dùng từ ngữ nối như vì thế, tuy nhiên. Còn từ mang nghĩa gốc là nghĩa ban đầu như chân em bé, nghĩa chuyển là nghĩa suy ra như chân bàn, chân núi.',
        svg: `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="p-3.5 rounded-2xl bg-rose-50 border-2 border-rose-200 space-y-2">
              <div class="text-xs font-black text-rose-800 uppercase">🔗 Liên kết câu bằng từ thay thế</div>
              <div class="bg-white p-2.5 rounded-xl border border-rose-200 text-xs sm:text-sm font-bold text-slate-800">
                <span class="bg-sky-100 text-sky-900 px-1.5 py-0.5 rounded font-black">Cây bàng</span> tỏa bóng mát. <span class="bg-sky-600 text-white px-1.5 py-0.5 rounded font-black">Nó</span> là bạn của học trò.
              </div>
            </div>
            <div class="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-200 space-y-2">
              <div class="text-xs font-black text-amber-800 uppercase">🌱 Nghĩa gốc vs Nghĩa chuyển</div>
              <div class="flex items-center justify-around bg-white p-2.5 rounded-xl border border-amber-200 text-xs font-black">
                <span class="text-emerald-700">🦵 Chân bé (Gốc)</span>
                <span class="text-slate-400">➔</span>
                <span class="text-indigo-700">🪑 Chân bàn (Chuyển)</span>
              </div>
            </div>
          </div>
        `,
        practiceTask: 'Đặt 2 câu có dùng từ "Nó" để thay thế và 1 câu có dùng từ "chân" mang nghĩa chuyển.'
      },
      {
        id: 't5_en1', subject: 'Tiếng Anh', tag: 'Global Success 5',
        title: 'Unit 7: Hỏi đáp về hoạt động yêu thích ở trường',
        formula: '❓ Hỏi: What school activity does he/she like?\n💬 Đáp: He/She likes + V-ing\n  • reading books (đọc sách)\n  • solving maths problems (giải toán)\n  • doing projects (làm dự án)',
        example: 'Minh: What school activity does Lan like?\nHoa: She likes reading books in the library!',
        voiceLang: 'en',
        voiceScript: 'What school activity does he like? He likes doing projects and solving maths problems. What school activity does she like? She likes reading books in the library.',
        svg: `
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center">
            <div class="p-3 rounded-2xl bg-indigo-50 border-2 border-indigo-200">
              <div class="text-3xl mb-1">📚</div>
              <div class="font-black text-xs text-indigo-900">reading books</div>
              <div class="text-[11px] font-bold text-slate-500">đọc sách</div>
            </div>
            <div class="p-3 rounded-2xl bg-sky-50 border-2 border-sky-200">
              <div class="text-3xl mb-1">🧮</div>
              <div class="font-black text-xs text-sky-900">solving maths problems</div>
              <div class="text-[11px] font-bold text-slate-500">giải toán</div>
            </div>
            <div class="p-3 rounded-2xl bg-emerald-50 border-2 border-emerald-200">
              <div class="text-3xl mb-1">🎨</div>
              <div class="font-black text-xs text-emerald-900">doing projects</div>
              <div class="text-[11px] font-bold text-slate-500">làm dự án</div>
            </div>
          </div>
        `,
        practiceTask: 'Đọc to 3 mẫu câu: "He likes reading books", "She likes doing projects", "He likes solving maths problems".'
      },
      {
        id: 't5_it1', subject: 'Tin học', tag: 'Scratch & Word',
        title: 'Khối lệnh Scratch, Bản quyền số & Nút lệnh Word',
        formula: '💻 Khối lệnh Scratch:\n  • Lặp (lặp lại n lần / liên tục)\n  • Rẽ nhánh (nếu... thì... / nếu... thì... nếu không thì...)\n©️ Bản quyền: Dùng ảnh/bài của người khác phải xin phép & ghi rõ nguồn.\n📝 Word: B (Đậm) • I (Nghiêng) • U (Gạch chân) • A (Màu chữ)',
        example: 'Ví dụ Scratch: Nếu [chạm bóng] thì [tăng Điểm lên 1].\nVí dụ Word: Chọn chữ rồi bấm nút B để in đậm tiêu đề.',
        voiceLang: 'vi',
        voiceScript: 'Trong Scratch lớp 5, khối lệnh rẽ nhánh dùng từ khóa Nếu thì. Trong Word, nút chữ B giúp in đậm, chữ I in nghiêng, chữ U gạch chân và chữ A có gạch màu dùng để đổi màu chữ.',
        svg: `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-300 space-y-1.5">
              <div class="text-xs font-black text-amber-900">🐱 Khối lệnh Scratch</div>
              <div class="bg-amber-500 text-white font-black text-xs px-3 py-1.5 rounded-lg shadow-sm">nếu &lt;đang chạm quả bóng?&gt; thì</div>
              <div class="ml-4 bg-orange-500 text-white font-black text-xs px-3 py-1.5 rounded-lg shadow-sm">thay đổi [Điểm] một lượng (1)</div>
            </div>
            <div class="p-3.5 rounded-2xl bg-sky-50 border-2 border-sky-200 space-y-2 text-center">
              <div class="text-xs font-black text-sky-900">📝 Nút lệnh định dạng Word</div>
              <div class="flex justify-center gap-2">
                <span class="w-10 h-10 rounded-xl bg-white border-2 border-slate-300 flex items-center justify-center font-black text-lg">B</span>
                <span class="w-10 h-10 rounded-xl bg-white border-2 border-slate-300 flex items-center justify-center italic font-serif font-black text-lg">I</span>
                <span class="w-10 h-10 rounded-xl bg-white border-2 border-slate-300 flex items-center justify-center underline font-black text-lg">U</span>
                <span class="w-10 h-10 rounded-xl bg-white border-2 border-slate-300 flex flex-col items-center justify-center font-black text-base"><span>A</span><span class="w-5 h-1 bg-rose-500 rounded"></span></span>
              </div>
            </div>
          </div>
        `,
        practiceTask: 'Mở phần mềm Scratch trên máy tính, tạo chương trình nhân vật di chuyển khi bấm phím mũi tên.'
      }
    ]
  },
  vy: {
    timetable: {
      1: { day: 'Thứ Hai', morning: 'Chào cờ • Tiếng Việt (Học vần) • Toán', afternoon: 'Đạo đức • Luyện viết chữ đẹp' },
      2: { day: 'Thứ Ba', morning: 'Tiếng Việt • Toán • Tự nhiên & Xã hội', afternoon: 'Tiếng Anh làm quen • Âm nhạc' },
      3: { day: 'Thứ Tư', morning: 'Tiếng Việt • Toán • Giáo dục thể chất', afternoon: 'Mĩ thuật • Hoạt động trải nghiệm' },
      4: { day: 'Thứ Năm', morning: 'Tiếng Việt • Toán • Tự nhiên & Xã hội', afternoon: 'Luyện đọc trơn • Vui học toán' },
      5: { day: 'Thứ Sáu', morning: 'Tiếng Việt • Toán • Sinh hoạt lớp', afternoon: 'Kể chuyện • Vẽ tranh tự do' },
      6: { day: 'Thứ Bảy', morning: 'Ôn tập chữ cái & Cộng trừ phạm vi 10', afternoon: 'Tập thể dục & Dọn đồ chơi' },
      0: { day: 'Chủ Nhật', morning: 'Đọc truyện tranh cùng anh Thịnh', afternoon: 'Chuẩn bị cặp sách cho Thứ Hai' }
    },
    stage1: [
      { sub: 'Tiếng Việt 1', title: 'Ôn tập vần có âm cuối n, t, c, p & Quy tắc chính tả c/k, g/gh, ng/ngh', desc: 'Phân biệt chính xác khi nào viết k, gh, ngh (đứng trước e, ê, i) và đọc trơn câu ứng dụng.' },
      { sub: 'Toán 1', title: 'Phép cộng, phép trừ trong phạm vi 10 & So sánh số', desc: 'Thuộc bảng cộng trừ phạm vi 10, điền dấu >, <, = và nhận biết hình vuông, hình tròn, hình tam giác.' }
    ],
    stage2: [
      { sub: 'Tiếng Việt 1', title: 'Luyện đọc đoạn văn ngắn & Tập chép chữ cỡ nhỡ', desc: 'Đọc to, rõ ràng không đánh vần nhẩm và giữ khoảng cách giữa các chữ bằng một con chữ o.' },
      { sub: 'Toán 1', title: 'Các số đến 20 & Giải bài toán thêm, bớt bằng phép tính', desc: 'Nhìn tranh nêu phép tính cộng hoặc trừ thích hợp.' }
    ],
    topics: [
      {
        id: 'v1_tv1', subject: 'Tiếng Việt', tag: 'Chính tả Lớp 1',
        title: 'Mẹo nhớ siêu dễ: k, gh, ngh đi với e, ê, i',
        formula: '🌸 Nhóm đặc biệt (k, gh, ngh): Chỉ chơi với 3 bạn chữ e, ê, i!\n🍀 Nhóm còn lại (c, g, ng): Đi với các chữ khác (a, o, ô, ơ, u, ư...).',
        example: '• k, gh, ngh: ✂️ cái kéo, 🪑 ghế gỗ, 🐃 con nghé\n• c, g, ng: 🐟 con cá, 🐓 gà gô, 🌽 bắp ngô',
        voiceLang: 'vi',
        voiceScript: 'Bé Ái Vy ơi, con nhớ mẹo này nhé: Ba chữ ca, gờ ghép, ngờ ghép chỉ đi với ba chữ e, ê, i. Ví dụ như cái kéo, ghế gỗ, con nghé!',
        svg: `
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-center">
            <div class="p-3.5 rounded-2xl bg-rose-50 border-2 border-rose-300">
              <div class="text-base font-black text-rose-700">k, gh, ngh + (e, ê, i)</div>
              <div class="text-sm font-bold text-slate-800 mt-1.5">✂️ cái kéo • 🪑 ghế gỗ • 🐃 con nghé</div>
            </div>
            <div class="p-3.5 rounded-2xl bg-emerald-50 border-2 border-emerald-300">
              <div class="text-base font-black text-emerald-700">c, g, ng + (a, o, u...)</div>
              <div class="text-sm font-bold text-slate-800 mt-1.5">🐟 con cá • 🐓 gà gô • 🌽 bắp ngô</div>
            </div>
          </div>
        `,
        practiceTask: 'Tập viết 2 dòng từ: "ghế gỗ, con nghé, cái kéo" vào vở ô ly thật nắn nót rồi nhờ ba mẹ chấm điểm.'
      },
      {
        id: 'v1_m1', subject: 'Toán', tag: 'Phép tính Lớp 1',
        title: 'Cộng (+) và Trừ (-) trong phạm vi 10',
        formula: '➕ Thêm vào / Có tất cả ➔ Làm phép CỘNG (+)\n➖ Bớt đi / Bay đi / Còn lại ➔ Làm phép TRỪ (-)',
        example: 'Có 6 quả táo 🍎, mẹ cho thêm 3 quả táo 🍏.\nCó tất cả: 6 + 3 = 9 (quả táo).',
        voiceLang: 'vi',
        voiceScript: 'Bé Ái Vy ơi, khi bài toán có từ thêm vào hoặc có tất cả, con làm phép tính cộng. Khi có từ bớt đi hoặc còn lại, con làm phép tính trừ nhé!',
        svg: `
          <div class="p-4 rounded-2xl bg-sky-50 border-2 border-sky-200 text-center space-y-2">
            <div class="text-xl sm:text-2xl tracking-widest">🍎🍎🍎🍎🍎🍎 <span class="font-black text-sky-700">+</span> 🍏🍏🍏 <span class="font-black text-sky-700">= 9</span></div>
            <div class="text-sm font-black text-sky-900">6 quả + 3 quả = 9 quả táo</div>
          </div>
        `,
        practiceTask: 'Đọc thuộc lòng bảng cộng trừ trong phạm vi 10 cho ba mẹ hoặc anh Thịnh nghe.'
      },
      {
        id: 'v1_en1', subject: 'Tiếng Anh', tag: 'Làm quen Lớp 1',
        title: 'Màu sắc & Số đếm 1 – 5 (Colors & Numbers)',
        formula: '🎨 Màu sắc: Red (đỏ) • Blue (xanh dương) • Yellow (vàng) • Green (xanh lá)\n🔢 Số đếm: One (1) • Two (2) • Three (3) • Four (4) • Five (5)',
        example: 'It is a red apple (Đây là quả táo màu đỏ).\nI have five books (Con có 5 quyển sách).',
        voiceLang: 'en',
        voiceScript: 'Red, blue, yellow, green. One, two, three, four, five!',
        svg: `
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-center">
            <div class="p-2.5 rounded-2xl bg-rose-500 text-white font-black text-xs shadow">🔴 Red (Đỏ)</div>
            <div class="p-2.5 rounded-2xl bg-blue-500 text-white font-black text-xs shadow">🔵 Blue (Xanh dương)</div>
            <div class="p-2.5 rounded-2xl bg-yellow-400 text-yellow-950 font-black text-xs shadow">🟡 Yellow (Vàng)</div>
            <div class="p-2.5 rounded-2xl bg-emerald-500 text-white font-black text-xs shadow">🟢 Green (Xanh lá)</div>
          </div>
        `,
        practiceTask: 'Chỉ vào 4 đồ vật trong phòng và gọi tên màu sắc bằng Tiếng Anh (Red, Blue, Yellow, Green).'
      }
    ]
  }
};

export const SPEAKING_PROMPTS = {
  5: [
    'What school activity does he like? He likes solving maths problems.',
    'She likes reading books in the library because it is fun.',
    'Our favourite school activity is doing projects together.'
  ],
  1: [
    'It is a red apple.',
    'One two three four five.',
    'Good morning teacher!'
  ]
};
