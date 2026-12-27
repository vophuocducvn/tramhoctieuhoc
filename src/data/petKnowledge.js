// Kho kiến thức trọng tâm, bộ nhận diện từ khóa chính xác & giải toán nhanh theo từng khối lớp (Lớp 1 - Lớp 5)

export const PET_KNOWLEDGE_CARDS = [
  {
    id: 'triangle_perimeter_side',
    grades: [4, 5],
    subject: 'Toán',
    title: 'Chu vi & Tìm cạnh, đáy, chiều cao Hình Tam Giác',
    keywords: ['cạnh tam giác', 'cạnh hình tam giác', 'chu vi tam giác', 'chu vi hình tam giác', 'tìm cạnh', 'tìm đáy', 'tìm chiều cao', 'cạnh còn lại'],
    antiKeywords: ['tính diện tích'],
    speechText: 'Muốn tính chu vi hình tam giác, ta cộng độ dài ba cạnh lại: P bằng a cộng b cộng c. Nếu biết chu vi và hai cạnh, muốn tìm cạnh còn lại ta lấy chu vi trừ đi tổng hai cạnh đã biết. Còn nếu biết diện tích S và chiều cao h, muốn tìm cạnh đáy a ta lấy S nhân 2 rồi chia cho h nhé!',
    formula: 'P = a + b + c  |  c = P - (a + b)  |  a = (S × 2) : h',
    example: 'Ví dụ: Tam giác có chu vi 18 cm, hai cạnh là 5 cm và 6 cm → Cạnh còn lại = 18 - (5 + 6) = 7 cm.',
    svg: `
      <svg viewBox="0 0 320 180" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-indigo-200 p-1">
        <polygon points="45,140 265,140 165,35" fill="#eef2ff" stroke="#4f46e5" stroke-width="3" stroke-linejoin="round"/>
        <line x1="165" y1="35" x2="165" y2="140" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,4"/>
        <text x="92" y="82" fill="#dc2626" font-size="13" font-weight="900">b = 5 cm</text>
        <text x="225" y="82" fill="#dc2626" font-size="13" font-weight="900">c = ?</text>
        <text x="155" y="158" fill="#1d4ed8" font-size="13" font-weight="900" text-anchor="middle">Đáy a = 6 cm</text>
        <text x="172" y="102" fill="#64748b" font-size="11" font-weight="800">h</text>
        <rect x="6" y="6" width="150" height="24" rx="7" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
        <text x="81" y="22" fill="#312e81" font-size="11" font-weight="900" text-anchor="middle">c = P - (a + b)</text>
        <rect x="164" y="6" width="150" height="24" rx="7" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
        <text x="239" y="22" fill="#92400e" font-size="11" font-weight="900" text-anchor="middle">a = (S × 2) : h</text>
      </svg>
    `
  },
  {
    id: 'triangle_area',
    grades: [5],
    subject: 'Toán',
    title: 'Diện tích Hình Tam Giác (Lớp 5)',
    keywords: ['diện tích tam giác', 'diện tích hình tam giác', 'tam giác'],
    antiKeywords: ['cạnh', 'chu vi'],
    speechText: 'Để tính diện tích hình tam giác, ta lấy độ dài đáy nhân với chiều cao cùng một đơn vị đo rồi chia cho 2. Công thức là S bằng a nhân h chia 2. Ví dụ đáy 6 xăng-ti-mét, chiều cao 4 xăng-ti-mét thì diện tích bằng 6 nhân 4 chia 2 bằng 12 xăng-ti-mét vuông nhé!',
    formula: 'S = (a × h) : 2',
    example: 'Ví dụ: Đáy a = 6 cm, chiều cao h = 4 cm → S = (6 × 4) : 2 = 12 cm².',
    svg: `
      <svg viewBox="0 0 320 175" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-sky-200 p-1">
        <polygon points="40,140 270,140 165,30" fill="#e0f2fe" stroke="#0284c7" stroke-width="3" stroke-linejoin="round"/>
        <line x1="165" y1="30" x2="165" y2="140" stroke="#e11d48" stroke-width="2.5" stroke-dasharray="5,4"/>
        <rect x="165" y="128" width="12" height="12" fill="none" stroke="#e11d48" stroke-width="2"/>
        <text x="172" y="92" fill="#e11d48" font-size="13" font-weight="900">h = 4 cm</text>
        <text x="155" y="158" fill="#0369a1" font-size="13" font-weight="900" text-anchor="middle">Đáy a = 6 cm</text>
        <rect x="8" y="6" width="142" height="26" rx="8" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
        <text x="79" y="23" fill="#92400e" font-size="12" font-weight="900" text-anchor="middle">S = (a × h) : 2</text>
      </svg>
    `
  },
  {
    id: 'trapezoid',
    grades: [5],
    subject: 'Toán',
    title: 'Diện tích Hình Thang (Lớp 5)',
    keywords: ['hình thang', 'trapezoid', 'đáy lớn', 'đáy bé'],
    speechText: 'Diện tích hình thang bằng tổng độ dài hai đáy nhân với chiều cao cùng đơn vị đo rồi chia cho 2. Công thức là S bằng mở ngoặc a cộng b đóng ngoặc nhân h chia 2. Ví dụ đáy lớn 8 xăng-ti-mét, đáy bé 4 xăng-ti-mét, chiều cao 5 xăng-ti-mét thì diện tích là 30 xăng-ti-mét vuông!',
    formula: 'S = (a + b) × h : 2',
    example: 'Ví dụ: Đáy lớn a = 8 cm, đáy bé b = 4 cm, cao h = 5 cm → S = (8 + 4) × 5 : 2 = 30 cm².',
    svg: `
      <svg viewBox="0 0 320 175" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-indigo-200 p-1">
        <polygon points="85,35 225,35 280,140 35,140" fill="#ede9fe" stroke="#6d28d9" stroke-width="3" stroke-linejoin="round"/>
        <line x1="115" y1="35" x2="115" y2="140" stroke="#e11d48" stroke-width="2.5" stroke-dasharray="5,4"/>
        <rect x="115" y="128" width="12" height="12" fill="none" stroke="#e11d48" stroke-width="2"/>
        <text x="155" y="26" fill="#5b21b6" font-size="12" font-weight="900" text-anchor="middle">Đáy bé b = 4 cm</text>
        <text x="122" y="94" fill="#e11d48" font-size="12" font-weight="900">h = 5 cm</text>
        <text x="158" y="160" fill="#5b21b6" font-size="12" font-weight="900" text-anchor="middle">Đáy lớn a = 8 cm</text>
        <rect x="190" y="5" width="124" height="24" rx="7" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
        <text x="252" y="21" fill="#92400e" font-size="11" font-weight="900" text-anchor="middle">S = (a+b)×h : 2</text>
      </svg>
    `
  },
  {
    id: 'circle',
    grades: [5],
    subject: 'Toán',
    title: 'Chu vi & Diện tích Hình Tròn (Lớp 5)',
    keywords: ['hình tròn', 'circle', 'bán kính', 'đường kính', '3,14', '3.14'],
    speechText: 'Chu vi hình tròn bằng đường kính nhân 3 phẩy 14, hoặc bán kính nhân 2 nhân 3 phẩy 14. Diện tích hình tròn bằng bán kính nhân bán kính nhân 3 phẩy 14. Ví dụ bán kính r bằng 3 xăng-ti-mét thì diện tích là 3 nhân 3 nhân 3 phẩy 14 bằng 28 phẩy 26 xăng-ti-mét vuông!',
    formula: 'C = d × 3,14 = r × 2 × 3,14   |   S = r × r × 3,14',
    example: 'Ví dụ: Bán kính r = 3 cm (d = 6 cm) → C = 18,84 cm; S = 3 × 3 × 3,14 = 28,26 cm².',
    svg: `
      <svg viewBox="0 0 320 175" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-emerald-200 p-1">
        <circle cx="155" cy="92" r="58" fill="#d1fae5" stroke="#059669" stroke-width="3"/>
        <circle cx="155" cy="92" r="4" fill="#0f172a"/>
        <text x="145" y="84" fill="#0f172a" font-size="12" font-weight="900">O</text>
        <line x1="155" y1="92" x2="213" y2="92" stroke="#e11d48" stroke-width="2.5"/>
        <text x="184" y="85" fill="#e11d48" font-size="12" font-weight="900" text-anchor="middle">r = 3cm</text>
        <line x1="97" y1="112" x2="213" y2="112" stroke="#0284c7" stroke-width="2" stroke-dasharray="4,3"/>
        <text x="155" y="127" fill="#0369a1" font-size="11" font-weight="900" text-anchor="middle">Đường kính d = 2 × r</text>
        <rect x="6" y="6" width="142" height="24" rx="7" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
        <text x="77" y="22" fill="#92400e" font-size="11" font-weight="900" text-anchor="middle">C = d × 3,14</text>
        <rect x="172" y="6" width="142" height="24" rx="7" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
        <text x="243" y="22" fill="#9d174d" font-size="11" font-weight="900" text-anchor="middle">S = r × r × 3,14</text>
      </svg>
    `
  },
  {
    id: 'box',
    grades: [5],
    subject: 'Toán',
    title: 'Hình Hộp Chữ Nhật & Lập Phương (Lớp 5)',
    keywords: ['hình hộp', 'lập phương', 'thể tích', 'xung quanh', 'toàn phần'],
    speechText: 'Hình hộp chữ nhật có diện tích xung quanh bằng chu vi đáy nhân chiều cao. Thể tích bằng chiều dài nhân chiều rộng nhân chiều cao. Còn hình lập phương cạnh a thì thể tích bằng a nhân a nhân a nhé!',
    formula: 'HHCN: Sxq = (a+b)×2×c | V = a×b×c  ||  HLP: V = a×a×a',
    example: 'Ví dụ: HHCN có a = 5 cm, b = 3 cm, c = 4 cm → Sxq = (5+3)×2×4 = 64 cm²; V = 5×3×4 = 60 cm³.',
    svg: `
      <svg viewBox="0 0 320 175" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-amber-200 p-1">
        <polygon points="75,55 205,55 245,30 115,30" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
        <rect x="75" y="55" width="130" height="85" fill="#fde68a" stroke="#d97706" stroke-width="2.5"/>
        <polygon points="205,55 245,30 245,115 205,140" fill="#fcd34d" stroke="#d97706" stroke-width="2.5"/>
        <text x="140" y="156" fill="#92400e" font-size="12" font-weight="900" text-anchor="middle">Dài a = 5 cm</text>
        <text x="234" y="136" fill="#b45309" font-size="11" font-weight="900">Rộng b=3</text>
        <text x="42" y="102" fill="#e11d48" font-size="12" font-weight="900">Cao c=4</text>
      </svg>
    `
  },
  {
    id: 'motion',
    grades: [5],
    subject: 'Toán',
    title: 'Chuyển động đều: Vận tốc, Quãng đường, Thời gian',
    keywords: ['vận tốc', 'quãng đường', 'thời gian', 'chuyển động'],
    speechText: 'Trong toán chuyển động đều lớp 5, muốn tính vận tốc v ta lấy quãng đường s chia thời gian t. Muốn tính quãng đường s ta lấy vận tốc v nhân thời gian t. Muốn tính thời gian t ta lấy quãng đường s chia vận tốc v!',
    formula: 'v = s : t   |   s = v × t   |   t = s : v',
    example: 'Ví dụ: Xe đi 120 km trong 2 giờ → Vận tốc v = 120 : 2 = 60 km/giờ.',
    svg: `
      <svg viewBox="0 0 320 155" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-cyan-200 p-1">
        <polygon points="160,18 65,135 255,135" fill="#ecfeff" stroke="#0891b2" stroke-width="3" stroke-linejoin="round"/>
        <line x1="108" y1="80" x2="212" y2="80" stroke="#0891b2" stroke-width="2"/>
        <line x1="160" y1="80" x2="160" y2="135" stroke="#0891b2" stroke-width="2"/>
        <text x="160" y="64" fill="#0e7490" font-size="18" font-weight="900" text-anchor="middle">s</text>
        <text x="125" y="116" fill="#e11d48" font-size="18" font-weight="900" text-anchor="middle">v</text>
        <text x="195" y="116" fill="#4f46e5" font-size="18" font-weight="900" text-anchor="middle">t</text>
      </svg>
    `
  },
  {
    id: 'decimal_ops',
    grades: [5],
    subject: 'Toán',
    title: 'Nhân, chia nhẩm Số Thập Phân với 10, 100, 0,1',
    keywords: ['số thập phân', 'nhân nhẩm', 'chia nhẩm', '0,1', '0,01', 'dịch dấu phẩy'],
    speechText: 'Khi nhân một số thập phân với 10, 100, 1000 ta chỉ việc chuyển dấu phẩy sang bên phải 1, 2, 3 chữ số. Khi nhân với 0 phẩy 1 hoặc chia cho 10, ta chuyển dấu phẩy sang bên trái 1 chữ số nhé!',
    formula: '× 10, 100 → Phải 1, 2 số   |   × 0,1 hoặc : 10 → Trái 1 số',
    example: 'Ví dụ: 12,45 × 10 = 124,5   |   12,45 × 0,1 = 1,245.',
    svg: `
      <svg viewBox="0 0 320 140" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-sky-200 p-1">
        <rect x="12" y="16" width="142" height="106" rx="12" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <text x="83" y="45" fill="#0369a1" font-size="13" font-weight="900" text-anchor="middle">× 10, 100</text>
        <text x="83" y="74" fill="#0f172a" font-size="14" font-weight="900" text-anchor="middle">12,45 → 124,5</text>
        <text x="83" y="102" fill="#0284c7" font-size="11" font-weight="800" text-anchor="middle">Dịch dấu phẩy PHẢI ➡</text>
        <rect x="166" y="16" width="142" height="106" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="237" y="45" fill="#b45309" font-size="13" font-weight="900" text-anchor="middle">× 0,1 hoặc : 10</text>
        <text x="237" y="74" fill="#0f172a" font-size="14" font-weight="900" text-anchor="middle">12,45 → 1,245</text>
        <text x="237" y="102" fill="#b45309" font-size="11" font-weight="800" text-anchor="middle">⬅ Dịch dấu phẩy TRÁI</text>
      </svg>
    `
  },
  {
    id: 'rect_square',
    grades: [3, 4, 5],
    subject: 'Toán',
    title: 'Chu vi & Diện tích Hình Chữ Nhật, Hình Vuông',
    keywords: ['chữ nhật', 'hình vuông', 'chiều dài', 'chiều rộng'],
    speechText: 'Hình chữ nhật có chu vi bằng mở ngoặc dài cộng rộng đóng ngoặc nhân 2, diện tích bằng dài nhân rộng. Hình vuông cạnh a có chu vi bằng a nhân 4, diện tích bằng a nhân a!',
    formula: 'HCN: P = (a + b) × 2; S = a × b   |   HV: P = a × 4; S = a × a',
    example: 'Ví dụ: HCN dài 7 cm, rộng 4 cm → P = (7+4)×2 = 22 cm; S = 7×4 = 28 cm².',
    svg: `
      <svg viewBox="0 0 320 170" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-sky-200 p-1">
        <rect x="30" y="38" width="145" height="86" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/>
        <text x="102" y="142" fill="#1d4ed8" font-size="12" font-weight="900" text-anchor="middle">Dài a = 7 cm</text>
        <text x="102" y="86" fill="#1e40af" font-size="12" font-weight="900" text-anchor="middle">S = a × b</text>
        <text x="16" y="86" fill="#e11d48" font-size="11" font-weight="900">b=4</text>
        <rect x="210" y="45" width="76" height="76" rx="4" fill="#fce7f3" stroke="#db2777" stroke-width="3"/>
        <text x="248" y="88" fill="#9d174d" font-size="12" font-weight="900" text-anchor="middle">S = a×a</text>
        <text x="248" y="140" fill="#be185d" font-size="12" font-weight="900" text-anchor="middle">Cạnh a</text>
      </svg>
    `
  },
  {
    id: 'parallelogram_rhombus',
    grades: [4, 5],
    subject: 'Toán',
    title: 'Diện tích Hình Bình Hành & Hình Thoi',
    keywords: ['bình hành', 'hình thoi', 'đường chéo'],
    speechText: 'Diện tích hình bình hành bằng độ dài đáy nhân với chiều cao cùng đơn vị đo. Còn diện tích hình thoi bằng tích của độ dài hai đường chéo chia cho 2 nhé!',
    formula: 'Bình hành: S = a × h   |   Hình thoi: S = (m × n) : 2',
    example: 'Ví dụ: Hình thoi có 2 đường chéo 6 cm và 8 cm → S = (6 × 8) : 2 = 24 cm².',
    svg: `
      <svg viewBox="0 0 320 155" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-teal-200 p-1">
        <polygon points="45,35 145,35 120,120 20,120" fill="#ccfbf1" stroke="#0d9488" stroke-width="2.5"/>
        <line x1="45" y1="35" x2="45" y2="120" stroke="#e11d48" stroke-width="2" stroke-dasharray="4,3"/>
        <text x="80" y="140" fill="#0f766e" font-size="11" font-weight="900" text-anchor="middle">S = a × h</text>
        <polygon points="235,25 290,78 235,130 180,78" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
        <line x1="235" y1="25" x2="235" y2="130" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="3,3"/>
        <line x1="180" y1="78" x2="290" y2="78" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="3,3"/>
        <text x="235" y="146" fill="#92400e" font-size="11" font-weight="900" text-anchor="middle">S = (m × n) : 2</text>
      </svg>
    `
  },
  {
    id: 'fraction',
    grades: [4, 5],
    subject: 'Toán',
    title: 'Phân số & Tỉ số phần trăm',
    keywords: ['phân số', 'tử số', 'mẫu số', 'phần trăm', '%'],
    speechText: 'Muốn cộng hoặc trừ hai phân số khác mẫu số, ta quy đồng mẫu số rồi cộng hoặc trừ tử số, giữ nguyên mẫu số. Còn muốn tìm tỉ số phần trăm của a và b, ta lấy a chia b rồi nhân với 100 và viết thêm kí hiệu phần trăm!',
    formula: 'a/b + c/b = (a+c)/b   |   Tỉ số % = (a : b) × 100%',
    example: 'Ví dụ: 1/2 + 1/4 = 2/4 + 1/4 = 3/4.  |  Tỉ số % của 3 và 4 là (3 : 4) × 100% = 75%.',
    svg: `
      <svg viewBox="0 0 320 150" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-purple-200 p-1">
        <rect x="20" y="25" width="120" height="45" fill="#f3e8ff" stroke="#7e22ce" stroke-width="2.5"/>
        <line x1="50" y1="25" x2="50" y2="70" stroke="#7e22ce" stroke-width="2"/>
        <line x1="80" y1="25" x2="80" y2="70" stroke="#7e22ce" stroke-width="2"/>
        <line x1="110" y1="25" x2="110" y2="70" stroke="#7e22ce" stroke-width="2"/>
        <rect x="20" y="25" width="90" height="45" fill="#a855f7" opacity="0.7"/>
        <text x="80" y="95" fill="#6b21a8" font-size="13" font-weight="900" text-anchor="middle">3/4 = 75%</text>
        <text x="230" y="55" fill="#0f172a" font-size="13" font-weight="900" text-anchor="middle">Tử số (trên)</text>
        <line x1="185" y1="65" x2="275" y2="65" stroke="#0f172a" stroke-width="2.5"/>
        <text x="230" y="85" fill="#0284c7" font-size="13" font-weight="900" text-anchor="middle">Mẫu số ≠ 0</text>
      </svg>
    `
  },
  {
    id: 'average_sum_diff',
    grades: [4, 5],
    subject: 'Toán',
    title: 'Trung bình cộng & Toán Tổng - Hiệu',
    keywords: ['trung bình cộng', 'tổng hiệu', 'tổng và hiệu', 'số lớn', 'số bé'],
    speechText: 'Muốn tìm số trung bình cộng của nhiều số, ta tính tổng các số đó rồi chia cho số các số hạng. Còn dạng toán Tổng và Hiệu: Số lớn bằng Tổng cộng Hiệu chia 2, Số bé bằng Tổng trừ Hiệu chia 2!',
    formula: 'TBC = Tổng : Số số hạng   |   Số lớn = (Tổng + Hiệu) : 2',
    example: 'Ví dụ: Tổng 20, Hiệu 4 → Số lớn = (20+4):2 = 12; Số bé = 12 - 4 = 8.',
    svg: `
      <svg viewBox="0 0 320 140" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-amber-200 p-1">
        <rect x="20" y="22" width="160" height="24" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <text x="100" y="38" fill="#1e40af" font-size="12" font-weight="900" text-anchor="middle">Số lớn</text>
        <rect x="20" y="62" width="110" height="24" rx="6" fill="#fce7f3" stroke="#db2777" stroke-width="2"/>
        <text x="75" y="78" fill="#9d174d" font-size="12" font-weight="900" text-anchor="middle">Số bé</text>
        <line x1="130" y1="62" x2="180" y2="62" stroke="#e11d48" stroke-width="2" stroke-dasharray="3,3"/>
        <text x="155" y="57" fill="#e11d48" font-size="11" font-weight="900" text-anchor="middle">Hiệu</text>
        <text x="245" y="58" fill="#0f172a" font-size="13" font-weight="900" text-anchor="middle">Tổng = 20</text>
        <text x="160" y="118" fill="#475569" font-size="12" font-weight="800" text-anchor="middle">Số bé = (Tổng - Hiệu) : 2</text>
      </svg>
    `
  },
  {
    id: 'grade1_math',
    grades: [1, 2],
    subject: 'Toán',
    title: 'Phép Cộng, Trừ & So Sánh Số (Lớp 1–2)',
    keywords: ['cộng', 'trừ', 'so sánh', 'lớn hơn', 'bé hơn', 'tròn chục'],
    speechText: 'Khi cộng bằng cách đếm thêm hoặc tách số cho tròn 10 sẽ rất nhanh! Dấu lớn hơn mở miệng về bên trái, dấu bé hơn mở miệng về bên phải, giống như miệng cá sấu luôn hướng về số lớn hơn nhé!',
    formula: 'Ví dụ tròn chục: 8 + 5 = 8 + 2 + 3 = 10 + 3 = 13',
    example: 'Mẹo nhớ: Miệng cá sấu (>, <) luôn há về phía số LỚN HƠN! VD: 15 > 9.',
    svg: `
      <svg viewBox="0 0 320 150" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-rose-200 p-1">
        <rect x="20" y="25" width="75" height="55" rx="14" fill="#ffe4e6" stroke="#e11d48" stroke-width="2.5"/>
        <text x="57" y="60" fill="#be123c" font-size="22" font-weight="900" text-anchor="middle">8</text>
        <text x="115" y="60" fill="#0f172a" font-size="22" font-weight="900" text-anchor="middle">+</text>
        <rect x="135" y="25" width="75" height="55" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
        <text x="172" y="60" fill="#b45309" font-size="22" font-weight="900" text-anchor="middle">5</text>
        <text x="228" y="60" fill="#0f172a" font-size="22" font-weight="900" text-anchor="middle">=</text>
        <rect x="245" y="25" width="60" height="55" rx="14" fill="#dcfce7" stroke="#16a34a" stroke-width="2.5"/>
        <text x="275" y="60" fill="#15803d" font-size="22" font-weight="900" text-anchor="middle">13</text>
        <text x="160" y="118" fill="#475569" font-size="13" font-weight="800" text-anchor="middle">Tách 5 = 2 + 3 → (8 + 2) + 3 = 13</text>
      </svg>
    `
  },
  {
    id: 'vietnamese_rules',
    grades: [1, 2, 3, 4, 5],
    subject: 'Tiếng Việt',
    title: 'Quy tắc Chính tả, Câu Ghép & Biện pháp Tu từ',
    keywords: ['chính tả', 'câu ghép', 'đồng nghĩa', 'trái nghĩa', 'tiếng việt', 'nhân hóa', 'so sánh', 'gh', 'ngh'],
    speechText: 'Quy tắc vàng chính tả: Các âm k, gh, ngh luôn đứng trước các âm i, e, ê. Còn trong Tiếng Việt lớp 5, câu ghép là câu có từ hai cụm chủ ngữ vị ngữ trở lên nối bằng dấu phẩy hoặc quan hệ từ như vì nên, tuy nhưng!',
    formula: 'k / gh / ngh + i, e, ê   |   Câu ghép = (C1 - V1) + QHT + (C2 - V2)',
    example: 'Ví dụ: ghế gỗ, con kiến, nghi ngờ. | Câu ghép: "Vì trời mưa to nên đường trơn."',
    svg: `
      <svg viewBox="0 0 320 145" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-amber-200 p-1">
        <rect x="14" y="18" width="138" height="108" rx="14" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="83" y="45" fill="#92400e" font-size="13" font-weight="900" text-anchor="middle">k, gh, ngh</text>
        <text x="83" y="72" fill="#b45309" font-size="13" font-weight="800" text-anchor="middle">đi với: i, e, ê</text>
        <text x="83" y="102" fill="#475569" font-size="11" font-weight="700" text-anchor="middle">ghế gỗ, kẻ vở</text>
        <rect x="168" y="18" width="138" height="108" rx="14" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <text x="237" y="45" fill="#075985" font-size="13" font-weight="900" text-anchor="middle">c, g, ng</text>
        <text x="237" y="72" fill="#0369a1" font-size="13" font-weight="800" text-anchor="middle">đi với âm khác</text>
        <text x="237" y="102" fill="#475569" font-size="11" font-weight="700" text-anchor="middle">con cá, gà trống</text>
      </svg>
    `
  },
  {
    id: 'english_tenses',
    grades: [3, 4, 5],
    subject: 'Tiếng Anh',
    title: 'Thì Hiện Tại Đơn, Quá Khứ Đơn & Giới Từ (Tiếng Anh)',
    keywords: ['tiếng anh', 'english', 'quá khứ', 'hiện tại', 'past simple', 'giới từ', 'on', 'in', 'under', 'next to'],
    speechText: 'Trong Tiếng Anh lớp 5, thì Quá khứ đơn dùng với yesterday, last week: động từ thường thêm ed hoặc dùng cột 2 như went, played, visited. Còn giới từ vị trí gồm in ở trong, on ở trên, under ở dưới, next to bên cạnh, opposite đối diện!',
    formula: 'Present: S + V(s/es)  |  Past: S + V-ed / V2 (went, took, had)',
    example: 'Ví dụ: Yesterday, I visited Ngoc Son Temple. My pen is next to the notebook.',
    svg: `
      <svg viewBox="0 0 320 140" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-indigo-200 p-1">
        <rect x="14" y="18" width="138" height="102" rx="12" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
        <text x="83" y="44" fill="#312e81" font-size="12" font-weight="900" text-anchor="middle">Past Simple</text>
        <text x="83" y="68" fill="#4338ca" font-size="11" font-weight="800" text-anchor="middle">yesterday, last...</text>
        <text x="83" y="92" fill="#475569" font-size="11" font-weight="700" text-anchor="middle">go→went, play→played</text>
        <rect x="168" y="18" width="138" height="102" rx="12" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
        <text x="237" y="44" fill="#065f46" font-size="12" font-weight="900" text-anchor="middle">Prepositions</text>
        <text x="237" y="68" fill="#047857" font-size="11" font-weight="800" text-anchor="middle">in / on / under</text>
        <text x="237" y="92" fill="#475569" font-size="11" font-weight="700" text-anchor="middle">next to / opposite</text>
      </svg>
    `
  },
  {
    id: 'square_side_area',
    grades: [3, 4, 5],
    subject: 'Toán',
    title: 'Tìm Cạnh, Chu vi & Diện tích Hình Vuông',
    keywords: ['cạnh hình vuông', 'tính cạnh hình vuông', 'hình vuông', 'chu vi hình vuông'],
    speechText: 'Để tính cạnh hình vuông: nếu biết chu vi P, ta lấy chu vi chia cho 4, tức là a bằng P chia 4. Nếu biết diện tích S, ta tìm số nào nhân với chính nó bằng S. Còn chu vi hình vuông bằng cạnh nhân 4, diện tích bằng cạnh nhân cạnh nhé!',
    formula: 'Cạnh a = P : 4   |   Chu vi P = a × 4   |   Diện tích S = a × a',
    example: 'Ví dụ: Hình vuông có chu vi P = 24 cm → Cạnh a = 24 : 4 = 6 cm; Diện tích S = 6 × 6 = 36 cm².',
    svg: `
      <svg viewBox="0 0 320 165" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-pink-200 p-1">
        <rect x="95" y="28" width="96" height="96" rx="6" fill="#fce7f3" stroke="#db2777" stroke-width="3"/>
        <text x="143" y="80" fill="#9d174d" font-size="13" font-weight="900" text-anchor="middle">S = a × a</text>
        <text x="143" y="142" fill="#be185d" font-size="13" font-weight="900" text-anchor="middle">Cạnh a = P : 4</text>
        <text x="64" y="80" fill="#e11d48" font-size="12" font-weight="900">a</text>
        <rect x="206" y="42" width="104" height="58" rx="10" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.5"/>
        <text x="258" y="64" fill="#92400e" font-size="11" font-weight="900" text-anchor="middle">P = 24 cm</text>
        <text x="258" y="84" fill="#b45309" font-size="11" font-weight="900" text-anchor="middle">⇒ a = 24:4 = 6</text>
      </svg>
    `
  },
  {
    id: 'science_water_energy',
    grades: [4, 5],
    subject: 'Khoa học',
    title: 'Khoa học: Vòng Tuần Hoàn Nước & Năng Lượng Sạch',
    keywords: ['khoa học', 'nước', 'bay hơi', 'ngưng tụ', 'năng lượng', 'mặt trời', 'dinh dưỡng', 'phòng bệnh'],
    speechText: 'Trong môn Khoa học: Nước trên Trái Đất bay hơi thành hơi nước, lên cao gặp lạnh ngưng tụ thành mây rồi rơi xuống thành mưa, tạo nên vòng tuần hoàn của nước. Năng lượng mặt trời, gió và nước chảy là các nguồn năng lượng sạch, tái tạo và thân thiện môi trường!',
    formula: 'Bay hơi ➔ Ngưng tụ (Mây) ➔ Mưa rơi ➔ Dòng chảy',
    example: 'Ví dụ: Pin mặt trời chuyển hóa quang năng thành điện năng; ăn đủ 4 nhóm chất giúp cơ thể khỏe mạnh.',
    svg: `
      <svg viewBox="0 0 320 145" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-emerald-200 p-1">
        <circle cx="50" cy="36" r="18" fill="#fde047" stroke="#f59e0b" stroke-width="2"/>
        <ellipse cx="165" cy="38" rx="45" ry="18" fill="#e0f2fe" stroke="#0284c7" stroke-width="2"/>
        <text x="165" y="42" fill="#0369a1" font-size="11" font-weight="900" text-anchor="middle">Ngưng tụ (Mây)</text>
        <line x1="150" y1="60" x2="145" y2="85" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="3,3"/>
        <line x1="175" y1="60" x2="170" y2="85" stroke="#0284c7" stroke-width="2.5" stroke-dasharray="3,3"/>
        <rect x="20" y="96" width="280" height="32" rx="10" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/>
        <text x="160" y="116" fill="#0c4a6e" font-size="12" font-weight="900" text-anchor="middle">Sông / Biển (Bay hơi lên ⬆)</text>
      </svg>
    `
  },
  {
    id: 'history_geo_vn',
    grades: [4, 5],
    subject: 'Lịch sử & Địa lí',
    title: 'Lịch sử & Địa lí: Đất Nước Việt Nam',
    keywords: ['lịch sử', 'địa lí', 'địa lý', 'việt nam', 'hà nội', 'sông hồng', 'điện biên phủ', 'bạch đằng'],
    speechText: 'Việt Nam có hình chữ S, nằm ở khu vực Đông Nam Á, Thủ đô là Hà Nội. Hai đồng bằng lớn nhất là đồng bằng Bắc Bộ do sông Hồng bồi đắp và đồng bằng Nam Bộ do sông Cửu Long bồi đắp. Chiến thắng Điện Biên Phủ năm 1954 lừng lẫy năm châu, chấn động địa cầu!',
    formula: 'Thủ đô: Hà Nội  |  Chiến thắng Điện Biên Phủ: 07/05/1954',
    example: 'Ví dụ: Đỉnh núi cao nhất Việt Nam là Phan-xi-păng (3.143 m) trên dãy Hoàng Liên Sơn.',
    svg: `
      <svg viewBox="0 0 320 140" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-rose-200 p-1">
        <rect x="14" y="14" width="140" height="112" rx="12" fill="#ffe4e6" stroke="#e11d48" stroke-width="2"/>
        <text x="84" y="42" fill="#be123c" font-size="12" font-weight="900" text-anchor="middle">🇻🇳 ĐỊA LÍ VN</text>
        <text x="84" y="68" fill="#881337" font-size="11" font-weight="800" text-anchor="middle">ĐB Bắc Bộ (S. Hồng)</text>
        <text x="84" y="92" fill="#881337" font-size="11" font-weight="800" text-anchor="middle">ĐB Nam Bộ (Cửu Long)</text>
        <rect x="166" y="14" width="140" height="112" rx="12" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="236" y="42" fill="#92400e" font-size="12" font-weight="900" text-anchor="middle">🏛 LỊCH SỬ</text>
        <text x="236" y="68" fill="#b45309" font-size="11" font-weight="800" text-anchor="middle">938: Bạch Đằng</text>
        <text x="236" y="92" fill="#b45309" font-size="11" font-weight="800" text-anchor="middle">1954: Điện Biên Phủ</text>
      </svg>
    `
  },
  {
    id: 'it_scratch_safety',
    grades: [3, 4, 5],
    subject: 'Tin học & Công nghệ',
    title: 'Tin học & Công nghệ: Scratch, Internet & Khẩn cấp',
    keywords: ['tin học', 'công nghệ', 'scratch', 'lập trình', 'internet', 'khẩn cấp', '113', '114', '115'],
    speechText: 'Trong Tin học lớp 5, phần mềm Scratch dùng các khối lệnh ghép lại để lập trình nhân vật chuyển động và lặp lại. Khi dùng Internet cần giữ bí mật thông tin cá nhân. Các số điện thoại khẩn cấp cần nhớ: 113 gọi Công an, 114 gọi Cứu hỏa, 115 gọi Cấp cứu và 111 bảo vệ trẻ em!',
    formula: '111: Bảo vệ trẻ em  |  113: Công an  |  114: Cứu hỏa  |  115: Cấp cứu',
    example: 'Ví dụ: Trong Scratch, khối "Lặp lại 10 lần" (Repeat) giúp nhân vật đi 10 bước liên tiếp.',
    svg: `
      <svg viewBox="0 0 320 140" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-indigo-200 p-1">
        <rect x="14" y="16" width="140" height="106" rx="12" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
        <text x="84" y="44" fill="#312e81" font-size="12" font-weight="900" text-anchor="middle">🐱 SCRATCH</text>
        <text x="84" y="70" fill="#4338ca" font-size="11" font-weight="800" text-anchor="middle">Sự kiện → Điều khiển</text>
        <text x="84" y="94" fill="#475569" font-size="11" font-weight="700" text-anchor="middle">Vòng lặp Repeat / Forever</text>
        <rect x="166" y="16" width="140" height="106" rx="12" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
        <text x="236" y="44" fill="#991b1b" font-size="12" font-weight="900" text-anchor="middle">📞 KHẨN CẤP</text>
        <text x="236" y="70" fill="#b91c1c" font-size="11" font-weight="800" text-anchor="middle">111 (Trẻ em) • 113 (CA)</text>
        <text x="236" y="94" fill="#b91c1c" font-size="11" font-weight="800" text-anchor="middle">114 (Cháy) • 115 (Y tế)</text>
      </svg>
    `
  }
];

export function getKnowledgeForGrade(grade) {
  const g = Number(grade) || 5;
  return PET_KNOWLEDGE_CARDS.filter(c => c.grades.includes(g));
}

export function findKnowledgeCardByText(text, grade) {
  const lower = String(text || '').toLowerCase().trim();
  if (!lower) return null;
  const exactId = PET_KNOWLEDGE_CARDS.find(c => c.id === lower);
  if (exactId) return exactId;

  const gradeCards = getKnowledgeForGrade(grade);
  const allPool = [...gradeCards, ...PET_KNOWLEDGE_CARDS.filter(c => !gradeCards.includes(c))];

  let bestCard = null;
  let bestScore = 0;

  for (const card of allPool) {
    let score = 0;
    for (const kw of card.keywords) {
      if (lower.includes(kw)) {
        score += kw.length + (kw.includes(' ') ? 6 : 2);
      }
    }
    if (Array.isArray(card.antiKeywords)) {
      for (const akw of card.antiKeywords) {
        if (lower.includes(akw)) score -= 8;
      }
    }
    if (gradeCards.includes(card) && score > 0) score += 2;
    if (score > bestScore) {
      bestScore = score;
      bestCard = card;
    }
  }
  return bestScore > 0 ? bestCard : null;
}

export function getKnowledgeCardById(id) {
  return PET_KNOWLEDGE_CARDS.find(c => c.id === id) || null;
}

function extractNumbers(text) {
  const matches = String(text || '').match(/\d+(?:[.,]\d+)?/g);
  if (!matches) return [];
  return matches.map(m => Number(m.replace(',', '.'))).filter(n => !Number.isNaN(n));
}

export function solveSmartLocalQuery(questionText, student) {
  const lower = String(questionText || '').toLowerCase().trim();
  const nums = extractNumbers(lower);
  const matchedCard = findKnowledgeCardByText(lower, student?.grade || 5);

  // 1. Tam giác: phân biệt rõ Tìm cạnh / Chu vi vs Tìm đáy / Chiều cao vs Diện tích
  if (lower.includes('tam giác')) {
    if ((lower.includes('cạnh') || lower.includes('chu vi')) && !lower.includes('diện tích')) {
      if (nums.length >= 3 && (lower.includes('chu vi') || lower.includes('còn lại'))) {
        const [p, a, b] = nums;
        const c = Number((p - a - b).toFixed(2));
        if (c > 0) {
          return {
            text: `Để tìm cạnh còn lại của hình tam giác, ta lấy chu vi trừ đi tổng hai cạnh đã biết:\n• Cạnh còn lại = ${p} - (${a} + ${b}) = ${c} cm (hoặc cùng đơn vị đo).`,
            cardId: 'triangle_perimeter_side'
          };
        }
      }
      if (nums.length === 3 && lower.includes('chu vi')) {
        const [a, b, c] = nums;
        const p = Number((a + b + c).toFixed(2));
        return {
          text: `Chu vi hình tam giác có 3 cạnh ${a}, ${b}, ${c} là:\n• P = ${a} + ${b} + ${c} = ${p}.`,
          cardId: 'triangle_perimeter_side'
        };
      }
      return {
        text: getKnowledgeCardById('triangle_perimeter_side').speechText,
        cardId: 'triangle_perimeter_side'
      };
    }

    if ((lower.includes('tìm đáy') || lower.includes('tìm chiều cao')) && nums.length >= 2) {
      const [s, x] = nums;
      if (x > 0) {
        const res = Number(((s * 2) / x).toFixed(2));
        return {
          text: `Biết diện tích S = ${s} và cạnh/chiều cao đã biết = ${x}, ta tính:\n• Giá trị cần tìm = (${s} × 2) : ${x} = ${res}!`,
          cardId: 'triangle_perimeter_side'
        };
      }
    }

    if (lower.includes('diện tích') && nums.length >= 2) {
      const [a, h] = nums;
      const s = Number(((a * h) / 2).toFixed(2));
      return {
        text: `Diện tích hình tam giác có đáy ${a} và chiều cao ${h} là:\n• S = (${a} × ${h}) : 2 = ${s}!`,
        cardId: 'triangle_area'
      };
    }
  }

  // 2. Hình vuông: tính cạnh (a = P : 4 hoặc từ S), chu vi, diện tích
  if (lower.includes('hình vuông')) {
    if (lower.includes('cạnh')) {
      if (lower.includes('chu vi') && nums.length >= 1) {
        const p = nums[0];
        const a = Number((p / 4).toFixed(2));
        return {
          text: `Biết chu vi hình vuông P = ${p}, ta dùng công thức:\n• Cạnh hình vuông a = P : 4 = ${p} : 4 = ${a}!`,
          cardId: 'square_side_area'
        };
      }
      if (lower.includes('diện tích') && nums.length >= 1) {
        const s = nums[0];
        const a = Number(Math.sqrt(s).toFixed(2));
        return {
          text: `Biết diện tích hình vuông S = ${s}, ta tìm số a sao cho a × a = ${s}:\n• Cạnh hình vuông a = ${a} (vì ${a} × ${a} = ${s})!`,
          cardId: 'square_side_area'
        };
      }
      return {
        text: getKnowledgeCardById('square_side_area').speechText,
        cardId: 'square_side_area'
      };
    }
    if (nums.length >= 1) {
      const a = nums[0];
      return {
        text: `Hình vuông cạnh a = ${a}:\n• Chu vi P = ${a} × 4 = ${Number((a * 4).toFixed(2))}\n• Diện tích S = ${a} × ${a} = ${Number((a * a).toFixed(2))}!`,
        cardId: 'square_side_area'
      };
    }
    return {
      text: getKnowledgeCardById('square_side_area').speechText,
      cardId: 'square_side_area'
    };
  }

  // 3. Hình tròn với bán kính r hoặc chu vi C
  if (lower.includes('hình tròn') && nums.length >= 1) {
    if (lower.includes('bán kính') && lower.includes('chu vi')) {
      const c = nums[0];
      const r = Number((c / 2 / 3.14).toFixed(2));
      return {
        text: `Biết chu vi hình tròn C = ${c}:\n• Đường kính d = ${c} : 3,14 = ${Number((c / 3.14).toFixed(2))}\n• Bán kính r = ${c} : 2 : 3,14 = ${r}!`,
        cardId: 'circle'
      };
    }
    const r = nums[0];
    const c = Number((r * 2 * 3.14).toFixed(2));
    const s = Number((r * r * 3.14).toFixed(2));
    return {
      text: `Với hình tròn bán kính r = ${r}:\n• Chu vi C = ${r} × 2 × 3,14 = ${c}\n• Diện tích S = ${r} × ${r} × 3,14 = ${s}!`,
      cardId: 'circle'
    };
  }

  // 4. Hình chữ nhật
  if (lower.includes('chữ nhật') && nums.length >= 2) {
    if ((lower.includes('chiều dài') || lower.includes('chiều rộng')) && lower.includes('chu vi')) {
      const [p, known] = nums;
      const half = Number((p / 2).toFixed(2));
      const other = Number((half - known).toFixed(2));
      if (other > 0) {
        return {
          text: `Biết chu vi hình chữ nhật P = ${p} và 1 cạnh = ${known}:\n• Nửa chu vi = ${p} : 2 = ${half}\n• Cạnh còn lại = ${half} - ${known} = ${other}!`,
          cardId: 'rect_square'
        };
      }
    }
    const [a, b] = nums;
    const p = Number(((a + b) * 2).toFixed(2));
    const s = Number((a * b).toFixed(2));
    return {
      text: `Hình chữ nhật dài ${a}, rộng ${b}:\n• Chu vi P = (${a} + ${b}) × 2 = ${p}\n• Diện tích S = ${a} × ${b} = ${s}!`,
      cardId: 'rect_square'
    };
  }

  // 5. Phép tính số học đơn giản (VD: "12,5 x 4", "150 : 6", "25 + 17")
  const mathExpr = lower.match(/(\d+(?:[.,]\d+)?)\s*([+\-×x*:\/])\s*(\d+(?:[.,]\d+)?)/);
  if (mathExpr) {
    const n1 = Number(mathExpr[1].replace(',', '.'));
    const op = mathExpr[2];
    const n2 = Number(mathExpr[3].replace(',', '.'));
    let res = null;
    if (op === '+') res = n1 + n2;
    else if (op === '-') res = n1 - n2;
    else if (op === '×' || op === 'x' || op === '*') res = n1 * n2;
    else if ((op === ':' || op === '/') && n2 !== 0) res = n1 / n2;
    if (res !== null && Number.isFinite(res)) {
      const formatted = Number(res.toFixed(4));
      return {
        text: `Kết quả phép tính ${mathExpr[1]} ${op} ${mathExpr[3]} = ${String(formatted).replace('.', ',')} nhé!`,
        cardId: null
      };
    }
  }

  // 6. Lịch thi & Nhiệm vụ
  if (lower.includes('lịch thi') || lower.includes('nhiệm vụ') || lower.includes('hôm nay')) {
    const tasks = student?.dailyTasks || {};
    const todo = [
      !tasks.lecture ? 'nghe 1 bài giảng' : null,
      !tasks.quiz ? 'làm 1 bài trắc nghiệm nhanh' : null,
      !tasks.practice ? 'làm 1 đề thi thử' : null
    ].filter(Boolean);
    return {
      text: `📅 Hôm nay ${student?.name || 'bé'} (${student?.className || ''}) ${todo.length ? `còn ${todo.join(', ')} để giữ chuỗi 🔥 ${student?.streak || 0} ngày Streak.` : 'đã hoàn thành 3/3 mục tiêu ngày rồi!'}\nHãy vào tab "📝 Làm Đề & Luyện Tập" để xem lịch thi mới nhất và làm các đề ôn tập chuẩn bị cho kì thi Cuối Kì I nha!`,
      cardId: null
    };
  }

  if (matchedCard) {
    return { text: matchedCard.speechText, cardId: matchedCard.id };
  }

  return null;
}
