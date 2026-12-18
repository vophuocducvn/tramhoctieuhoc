import robotImg from '../assets/pets/robot.jpg';
import monkeyImg from '../assets/pets/monkey.jpg';
import mouseImg from '../assets/pets/mouse.jpg';
import horseImg from '../assets/pets/horse.jpg';
import skeletonImg from '../assets/pets/skeleton.jpg';

const PET_IMAGE_MAP = {
  robot: robotImg,
  monkey: monkeyImg,
  mouse: mouseImg,
  horse: horseImg,
  skeleton: skeletonImg
};

export const COMPANIONS = [
  {
    id: 'robot',
    name: 'Robot Chiến Binh',
    powerTheme: 'Lõi Năng Lượng Lượng Tử',
    levels: [
      { level: 1, icon: '🤖', title: 'Robot Khởi Đầu', power: '120 HP • Tia Laser Nhỏ', cost: 0, desc: 'Trợ lý cơ khí thân thiện giúp bé tính nhẩm nhanh.' },
      { level: 2, icon: '🦾', title: 'Siêu Chiến Giáp Titan', power: '350 HP • Lá Chắn Plasma + Khiên Lửa', cost: 15, desc: 'Trang bị giáp hợp kim xanh rực sáng, phản lực vai và lõi năng lượng kim cương!' },
      { level: 3, icon: '🚀', title: 'Thần Robot Vũ Trụ Tối Thượng', power: '999 HP • Cánh Thiên Thần Ánh Sáng & Vương Miện Sao', cost: 30, desc: 'Đôi cánh quang tử khổng lồ, vương miện hoàng kim và hào quang thiên hà xoay quanh!' }
    ]
  },
  {
    id: 'monkey',
    name: 'Khỉ Tôn Ngộ Không',
    powerTheme: 'Cân Đẩu Vân & Gậy Như Ý',
    levels: [
      { level: 1, icon: '🐒', title: 'Khỉ Con Tinh Nghịch', power: '110 HP • Nhanh Nhẹn', cost: 0, desc: 'Chú khỉ nhỏ lanh lợi luôn cổ vũ bé mỗi khi làm đúng bài.' },
      { level: 2, icon: '🐵', title: 'Mỹ Hầu Vương Giáp Vàng', power: '340 HP • Gậy Như Ý Phát Sáng', cost: 15, desc: 'Khoác áo choàng đỏ rực, đội mũ lông trĩ và cầm Gậy Như Ý tỏa hào quang!' },
      { level: 3, icon: '👑', title: 'Tề Thiên Đại Thánh Huyền Thoại', power: '999 HP • Cưỡi Cân Đẩu Vân & Hào Quang Vàng', cost: 30, desc: 'Vòng kim cô hoàng kim rực cháy, cưỡi mây ngũ sắc cùng hào quang thần thánh!' }
    ]
  },
  {
    id: 'mouse',
    name: 'Chuột Tia Chớp',
    powerTheme: 'Điện Quang Siêu Tốc',
    levels: [
      { level: 1, icon: '🐭', title: 'Chuột Nhắt Nhanh Nhẹn', power: '100 HP • Bước Nhảy Nhanh', cost: 0, desc: 'Chú chuột nhỏ dễ thương với đôi tai thính nhạy.' },
      { level: 2, icon: '🐹', title: 'Chiến Binh Sấm Sét', power: '330 HP • Tia Chớp Xanh Tốc Độ', cost: 15, desc: 'Đuôi tia chớp vàng rực, đeo kính bảo hộ siêu tốc và phóng điện quang!' },
      { level: 3, icon: '⚡', title: 'Thần Thú Lôi Điện Tối Cao', power: '999 HP • Bão Sấm Sét & Vương Miện Lôi Thần', cost: 30, desc: 'Bao bọc bởi vòng sấm sét hoàng kim rực rỡ và đôi cánh ánh chớp siêu thanh!' }
    ]
  },
  {
    id: 'horse',
    name: 'Ngựa Thần Pegasus',
    powerTheme: 'Cánh Cầu Vồng & Ngọn Lửa Thiêng',
    levels: [
      { level: 1, icon: '🐴', title: 'Ngựa Con Chăm Chỉ', power: '125 HP • Phi Nước Đại', cost: 0, desc: 'Chú ngựa con ngoan ngoãn đồng hành cùng bé trên từng trang vở.' },
      { level: 2, icon: '🏇', title: 'Chiến Mã Giáp Bạc Bờm Lửa', power: '360 HP • Bờm Lửa Xanh & Giáp Hoàng Gia', cost: 15, desc: 'Đeo giáp ngực chạm khắc ngọc lục bảo với bờm lửa xanh rực sáng!' },
      { level: 3, icon: '🦄', title: 'Thần Mã Kỳ Lân Pegasus Cầu Vồng', power: '999 HP • Đôi Cánh Thiên Thần & Sừng Pha Lê', cost: 30, desc: 'Sừng kỳ lân cầu vồng lấp lánh, sải đôi cánh thiên thần khổng lồ giữa bầu trời sao!' }
    ]
  },
  {
    id: 'skeleton',
    name: 'Hiệp Sĩ Xương Rồng',
    powerTheme: 'Thanh Kiếm Ánh Sáng & Khiên Hoàng Gia',
    levels: [
      { level: 1, icon: '💀', title: 'Hiệp Sĩ Xương Nhí', power: '115 HP • Kiếm Gỗ Tập Sự', cost: 0, desc: 'Chàng hiệp sĩ tí hon dũng cảm không ngại bài toán khó.' },
      { level: 2, icon: '⚔️', title: 'Chiến Binh Giáp Bạc Áo Choàng Đỏ', power: '345 HP • Kiếm Ánh Sáng Xanh', cost: 15, desc: 'Khoác áo choàng đỏ hoàng gia, mũ sắt bạc sáng bóng và thanh kiếm phát quang!' },
      { level: 3, icon: '🛡️', title: 'Đại Hiệp Sĩ Rồng Vàng Bất Bại', power: '999 HP • Song Kiếm Lửa & Vương Miện Rồng', cost: 30, desc: 'Toàn thân giáp vàng rực rỡ, đội vương miện vua hiệp sĩ cùng hào quang lửa thiêng!' }
    ]
  }
];

export function getPetImageUrl(compId) {
  return PET_IMAGE_MAP[compId] || PET_IMAGE_MAP.robot;
}

export function getStudentCompanionVisual(st) {
  const comp = COMPANIONS.find(c => c.id === (st.companionId || 'robot')) || COMPANIONS[0];
  const unlockedLvl = (st.companionLevels && st.companionLevels[comp.id]) || 1;
  const stage = comp.levels.find(l => l.level === unlockedLvl) || comp.levels[0];
  const imageUrl = getPetImageUrl(comp.id);
  return { comp, unlockedLvl, stage, imageUrl };
}

export function renderPetEvolutionSVG(compId, level) {
  const imgUrl = getPetImageUrl(compId);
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
      <img src="${imgUrl}" alt="${compId}" class="relative w-full h-full object-cover rounded-3xl ${frameStyle} animate-float" loading="lazy" />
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
        id: 't5_m1', subject: 'Toán', tag: 'Tập 1 • Trọng tâm',
        title: 'Phép chia số thập phân & Nhân/chia nhẩm với 10; 100; 0,1; 0,01',
        formula: '• Nhân với 10; 100; 1000: Dịch dấu phẩy sang PHẢI 1; 2; 3 chữ số.\n• Nhân với 0,1; 0,01; 0,001: Dịch dấu phẩy sang TRÁI 1; 2; 3 chữ số.\n• Chia cho 0,1; 0,01; 0,001: Dịch dấu phẩy sang PHẢI 1; 2; 3 chữ số (tức nhân với 10; 100; 1000).',
        example: 'Ví dụ: 34,81 × 10 = 348,1  |  6,27 : 0,001 = 6270  |  5,83 × 0,1 = 0,583.',
        voiceLang: 'vi',
        voiceScript: 'Ghi nhớ quy tắc tính nhẩm số thập phân: Khi nhân một số thập phân với 0,1; 0,01; 0,001, ta chỉ việc chuyển dấu phẩy của số đó sang bên trái một, hai, ba chữ số. Ngược lại, khi chia cho 0,1; 0,01; 0,001, ta chuyển dấu phẩy sang bên phải một, hai, ba chữ số!',
        svg: `<svg viewBox="0 0 420 120" class="w-full max-w-md mx-auto"><rect x="10" y="12" width="400" height="96" rx="14" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/><text x="210" y="42" text-anchor="middle" font-size="18" font-weight="900" fill="#0369a1">6,27 : 0,001 = 6270</text><path d="M125 56 Q175 82 225 56" fill="none" stroke="#e11d48" stroke-width="3" stroke-dasharray="5 3"/><text x="210" y="92" text-anchor="middle" font-size="13" font-weight="800" fill="#be123c">Dịch dấu phẩy sang PHẢI 3 chữ số (thêm 1 chữ số 0)</text></svg>`,
        practiceTask: 'Đặt tính ra vở ô ly 4 phép tính: 420,6 + 315,47; 820,95 - 487,58; 7,8 × 6,4 và 56,7 : 0,5 rồi nhờ ba mẹ kiểm tra.'
      },
      {
        id: 't5_m2', subject: 'Toán', tag: 'Hình học • Trọng tâm',
        title: 'Diện tích Hình Tam Giác, Hình Thang & Chu vi, Diện tích Hình Tròn',
        formula: '• Hình tam giác: S = (đáy × chiều cao) : 2\n• Hình thang: S = (đáy lớn + đáy bé) × chiều cao : 2\n• Hình tròn: Chu vi C = r × 2 × 3,14 (hoặc d × 3,14)  |  Diện tích S = r × r × 3,14',
        example: 'Ví dụ: Hình tròn bán kính r = 3 m có S = 3 × 3 × 3,14 = 28,26 m² và C = 3 × 2 × 3,14 = 18,84 m.',
        voiceLang: 'vi',
        voiceScript: 'Ghi nhớ công thức hình học lớp 5: Diện tích tam giác bằng đáy nhân chiều cao chia 2. Diện tích hình thang bằng tổng độ dài hai đáy nhân chiều cao chia 2. Diện tích hình tròn bằng bán kính nhân bán kính nhân 3,14.',
        svg: `<svg viewBox="0 0 420 120" class="w-full max-w-md mx-auto"><rect x="10" y="12" width="400" height="96" rx="14" fill="#ecfdf5" stroke="#059669" stroke-width="2"/><polygon points="75,92 30,92 52,32" fill="#a7f3d0" stroke="#059669" stroke-width="2"/><polygon points="155,32 205,32 225,92 135,92" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/><circle cx="325" cy="62" r="32" fill="#fde68a" stroke="#d97706" stroke-width="2"/><text x="325" y="66" text-anchor="middle" font-size="12" font-weight="900" fill="#92400e">r × r × 3,14</text></svg>`,
        practiceTask: 'Vẽ vào vở 1 hình tam giác, 1 hình thang và 1 hình tròn tự chọn kích thước rồi tính diện tích.'
      },
      {
        id: 't5_tv1', subject: 'Tiếng Việt', tag: 'Tập 1 & 2',
        title: 'Liên kết câu, Từ đa nghĩa & Dấu gạch ngang',
        formula: '• 3 cách liên kết câu: (1) Lặp từ ngữ; (2) Dùng từ ngữ thay thế (đại từ, từ đồng nghĩa); (3) Dùng từ ngữ nối (tuy nhiên, vì thế, chẳng hạn...).\n• Nghĩa gốc vs Nghĩa chuyển: Nghĩa gốc là nghĩa ban đầu (VD: chân em bé), nghĩa chuyển được suy ra từ nghĩa gốc (VD: chân bàn, chân núi).\n• Dấu gạch ngang: Đánh dấu lời nói trực tiếp, liệt kê, chú thích hoặc nối địa danh.',
        example: 'Ví dụ: "Trí tuệ nhân tạo có vai trò quan trọng. Nó giúp con người làm việc hiệu quả." -> Từ "Nó" liên kết câu bằng cách thay thế.',
        voiceLang: 'vi',
        voiceScript: 'Để các câu trong đoạn văn gắn kết chặt chẽ với nhau, chúng ta sử dụng 3 biện pháp liên kết câu: lặp từ ngữ, dùng từ ngữ thay thế như đại từ, và dùng từ ngữ nối như vì thế, tuy nhiên, mặt khác.',
        svg: `<svg viewBox="0 0 420 120" class="w-full max-w-md mx-auto"><rect x="10" y="12" width="400" height="96" rx="14" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/><rect x="26" y="32" width="112" height="54" rx="10" fill="#ffe4e6" stroke="#f43f5e"/><text x="82" y="63" text-anchor="middle" font-size="13" font-weight="900" fill="#9f1239">1. Lặp từ ngữ</text><rect x="154" y="32" width="112" height="54" rx="10" fill="#ffe4e6" stroke="#f43f5e"/><text x="210" y="63" text-anchor="middle" font-size="13" font-weight="900" fill="#9f1239">2. Từ thay thế</text><rect x="282" y="32" width="112" height="54" rx="10" fill="#ffe4e6" stroke="#f43f5e"/><text x="338" y="63" text-anchor="middle" font-size="13" font-weight="900" fill="#9f1239">3. Từ ngữ nối</text></svg>`,
        practiceTask: 'Mở tab Sổ Tay & Luyện Nói, viết một đoạn văn ngắn (4-5 câu) nêu ý kiến về việc giữ gìn vệ sinh trường lớp.'
      },
      {
        id: 't5_en1', subject: 'Tiếng Anh', tag: 'Global Success 5',
        title: 'Unit 7: Our favourite school activities (Hoạt động yêu thích ở trường)',
        formula: '• Hỏi bạn thích hoạt động gì ở trường: What school activity does he/she like?\n• Trả lời: He/She likes + V-ing (doing projects, reading books, playing games, solving maths problems).',
        example: 'Example: What school activity does Minh like? — He likes solving maths problems because he thinks it is fun!',
        voiceLang: 'en',
        voiceScript: 'What school activity does he like? He likes doing projects and solving maths problems. What school activity does she like? She likes reading books in the library.',
        svg: `<svg viewBox="0 0 420 120" class="w-full max-w-md mx-auto"><rect x="10" y="12" width="400" height="96" rx="14" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/><text x="210" y="46" text-anchor="middle" font-size="15" font-weight="900" fill="#312e81">What school activity does he/she like?</text><text x="210" y="80" text-anchor="middle" font-size="14" font-weight="800" fill="#4338ca">➔ He / She likes + Verb-ing (reading, singing...)</text></svg>`,
        practiceTask: 'Vào Phòng Thu Phát Âm Tiếng Anh để luyện đọc to 3 mẫu câu Unit 7 đạt trên 80 điểm.'
      },
      {
        id: 't5_it1', subject: 'Tin học', tag: 'Scratch & Bản quyền',
        title: 'Bản quyền nội dung thông tin & Lập trình Scratch (Lặp, Rẽ nhánh, Biến số)',
        formula: '• Bản quyền thông tin: Quyền của tác giả cho phép hoặc không cho phép người khác sử dụng sản phẩm số của mình.\n• Scratch: Cấu trúc tuần tự, Cấu trúc lặp, Cấu trúc rẽ nhánh (nếu... thì... / nếu... thì... nếu không thì...), và Biến số.\n• Word: B (đậm), I (nghiêng), U (gạch chân), A (màu chữ).',
        example: 'Ví dụ: Chương trình "Mèo bắt bóng" dùng vòng lặp liên tục và khối rẽ nhánh "nếu đang chạm quả bóng thì thay đổi Điểm một lượng 1".',
        voiceLang: 'vi',
        voiceScript: 'Trong lập trình Scratch lớp 5, cấu trúc rẽ nhánh gồm dạng thiếu nếu điều kiện thì công việc, và dạng đủ nếu điều kiện thì công việc 1 nếu không thì công việc 2. Khi sử dụng thông tin của người khác, cần được tác giả cho phép và ghi rõ nguồn tin.',
        svg: `<svg viewBox="0 0 420 120" class="w-full max-w-md mx-auto"><rect x="10" y="12" width="400" height="96" rx="14" fill="#fffbeb" stroke="#d97706" stroke-width="2"/><rect x="30" y="26" width="360" height="28" rx="8" fill="#f59e0b"/><text x="210" y="45" text-anchor="middle" font-size="13" font-weight="900" fill="#ffffff">nếu &lt;đang chạm con trỏ chuột?&gt; thì</text><rect x="55" y="60" width="310" height="24" rx="8" fill="#8b5cf6"/><text x="210" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">thay đổi hiệu ứng màu một lượng 3</text></svg>`,
        practiceTask: 'Mở phần mềm Scratch trên máy tính, tạo chương trình nhập chiều dài a, chiều rộng b và thông báo chu vi hình chữ nhật (a + b) × 2.'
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
        id: 'v1_tv1', subject: 'Tiếng Việt', tag: 'Lớp 1A8 • Chính tả',
        title: 'Quy tắc vàng chính tả: c/k, g/gh, ng/ngh',
        formula: '• Các chữ k, gh, ngh chỉ đứng trước 3 nguyên âm: e, ê, i.\n• Các chữ c, g, ng đứng trước các âm còn lại (a, ă, â, o, ô, ơ, u, ư).',
        example: 'Ví dụ: con cá, cái kéo, gà gô, ghế gỗ, con nghé, củ nghệ.',
        voiceLang: 'vi',
        voiceScript: 'Bé Ái Vy ghi nhớ quy tắc chính tả nhé: Các chữ ca, gờ ghép, ngờ ghép chỉ kết hợp với ba chữ e, ê, i. Ví dụ: cái kéo, ghế gỗ, con nghé!',
        svg: `<svg viewBox="0 0 420 120" class="w-full max-w-md mx-auto"><rect x="10" y="12" width="400" height="96" rx="14" fill="#fff1f2" stroke="#e11d48" stroke-width="2"/><text x="210" y="48" text-anchor="middle" font-size="18" font-weight="900" fill="#be123c">k, gh, ngh  +  e, ê, i</text><text x="210" y="82" text-anchor="middle" font-size="14" font-weight="800" fill="#881337">Ví dụ: cái kéo • ghế gỗ • con nghé</text></svg>`,
        practiceTask: 'Tập viết 2 dòng từ: "ghế gỗ, con nghé, cái kéo" vào vở ô ly thật nắn nót rồi nhờ ba mẹ chấm điểm.'
      },
      {
        id: 'v1_m1', subject: 'Toán', tag: 'Lớp 1A8 • Phép tính',
        title: 'Phép cộng, phép trừ trong phạm vi 10 & Nhận biết hình học',
        formula: '• Thêm vào thì làm phép CỘNG (+).\n• Bớt đi, bay đi, cho đi thì làm phép TRỪ (-).\n• Số 0 cộng với số nào cũng bằng chính số đó.',
        example: 'Ví dụ: Có 6 quả táo, mẹ cho thêm 3 quả táo. Có tất cả: 6 + 3 = 9 (quả táo).',
        voiceLang: 'vi',
        voiceScript: 'Bé Ái Vy ơi, khi bài toán có từ thêm vào hoặc có tất cả, con làm phép tính cộng. Khi có từ bớt đi hoặc còn lại, con làm phép tính trừ nhé!',
        svg: `<svg viewBox="0 0 420 120" class="w-full max-w-md mx-auto"><rect x="10" y="12" width="400" height="96" rx="14" fill="#f0f9ff" stroke="#0284c7" stroke-width="2"/><text x="210" y="48" text-anchor="middle" font-size="20" font-weight="900" fill="#0369a1">6 + 3 = 9   |   10 - 4 = 6</text><text x="210" y="82" text-anchor="middle" font-size="14" font-weight="800" fill="#0c4a6e">Thêm vào (+)   •   Bớt đi (-)</text></svg>`,
        practiceTask: 'Đọc thuộc lòng bảng cộng trừ trong phạm vi 10 cho ba mẹ hoặc anh Thịnh nghe.'
      },
      {
        id: 'v1_en1', subject: 'Tiếng Anh', tag: 'Lớp 1 • Làm quen',
        title: 'Màu sắc & Số đếm tiếng Anh (Colors & Numbers 1–10)',
        formula: '• Red (màu đỏ), Blue (xanh dương), Yellow (màu vàng), Green (xanh lá).\n• One (1), Two (2), Three (3), Four (4), Five (5).',
        example: 'Example: It is a red apple. I have five books.',
        voiceLang: 'en',
        voiceScript: 'Red, blue, yellow, green. One, two, three, four, five!',
        svg: `<svg viewBox="0 0 420 120" class="w-full max-w-md mx-auto"><rect x="10" y="12" width="400" height="96" rx="14" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/><circle cx="95" cy="60" r="24" fill="#ef4444"/><circle cx="170" cy="60" r="24" fill="#3b82f6"/><circle cx="245" cy="60" r="24" fill="#eab308"/><circle cx="320" cy="60" r="24" fill="#22c55e"/></svg>`,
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
