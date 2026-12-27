// Kho kiến thức trọng tâm & hình vẽ minh họa có chú thích, công thức, ví dụ cho từng khối lớp (Lớp 1 - Lớp 5)

export const PET_KNOWLEDGE_CARDS = [
  {
    id: 'triangle',
    grades: [5],
    subject: 'Toán',
    title: 'Diện tích & Chu vi Hình Tam Giác (Lớp 5)',
    keywords: ['tam giác', 'triangle', 'diện tích tam giác', 'đáy', 'chiều cao'],
    speechText: 'Để tính diện tích hình tam giác, ta lấy độ dài đáy nhân với chiều cao cùng một đơn vị đo rồi chia cho 2. Công thức là S bằng a nhân h chia 2. Ví dụ đáy 6 xăng-ti-mét, chiều cao 4 xăng-ti-mét thì diện tích bằng 6 nhân 4 chia 2 bằng 12 xăng-ti-mét vuông nhé!',
    formula: 'S = (a × h) : 2   |   Chu vi: P = a + b + c',
    example: 'Ví dụ: Đáy a = 6 cm, chiều cao h = 4 cm → S = (6 × 4) : 2 = 12 cm².',
    svg: `
      <svg viewBox="0 0 320 175" class="w-full max-w-[300px] mx-auto bg-white rounded-xl border border-sky-200 p-1">
        <polygon points="40,140 270,140 165,30" fill="#e0f2fe" stroke="#0284c7" stroke-width="3" stroke-linejoin="round"/>
        <line x1="165" y1="30" x2="165" y2="140" stroke="#e11d48" stroke-width="2.5" stroke-dasharray="5,4"/>
        <rect x="165" y="128" width="12" height="12" fill="none" stroke="#e11d48" stroke-width="2"/>
        <text x="172" y="92" fill="#e11d48" font-size="13" font-weight="900">h = 4 cm</text>
        <text x="155" y="158" fill="#0369a1" font-size="13" font-weight="900" text-anchor="middle">Đáy a = 6 cm</text>
        <text x="95" y="80" fill="#475569" font-size="11" font-weight="700">b</text>
        <text x="225" y="80" fill="#475569" font-size="11" font-weight="700">c</text>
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
    id: 'rect_square',
    grades: [3, 4, 5],
    subject: 'Toán',
    title: 'Chu vi & Diện tích Hình Chữ Nhật, Hình Vuông',
    keywords: ['chữ nhật', 'hình vuông', 'chu vi', 'diện tích'],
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
    id: 'grade1_math',
    grades: [1, 2],
    subject: 'Toán',
    title: 'Phép Cộng, Trừ & So Sánh Số (Lớp 1–2)',
    keywords: ['cộng', 'trừ', 'so sánh', 'lớn hơn', 'bé hơn', 'bảng cửu chương'],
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
    title: 'Quy tắc Chính tả & Câu Ghép Tiếng Việt',
    keywords: ['chính tả', 'câu ghép', 'đồng nghĩa', 'trái nghĩa', 'tiếng việt', 'k', 'gh', 'ngh'],
    speechText: 'Quy tắc vàng chính tả: Các âm k, gh, ngh luôn đứng trước các âm i, e, ê. Còn trong Tiếng Việt lớp 5, câu ghép là câu có từ hai cụm chủ ngữ vị ngữ trở lên nối bằng dấu phẩy hoặc quan hệ từ như vì nên, tuy nhưng!',
    formula: 'k / gh / ngh + i, e, ê   |   c / g / ng + các âm còn lại',
    example: 'Ví dụ: ghế gỗ, con kiến, nghi ngờ. | Câu ghép: "Trời mưa to nên đường trơn."',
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
  }
];

export function getKnowledgeForGrade(grade) {
  const g = Number(grade) || 5;
  return PET_KNOWLEDGE_CARDS.filter(c => c.grades.includes(g));
}

export function findKnowledgeCardByText(text, grade) {
  const lower = String(text || '').toLowerCase();
  const gradeCards = getKnowledgeForGrade(grade);
  const allPool = [...gradeCards, ...PET_KNOWLEDGE_CARDS];
  for (const card of allPool) {
    if (card.id === lower.trim()) return card;
    if (card.keywords.some(kw => lower.includes(kw))) return card;
  }
  return null;
}

export function getKnowledgeCardById(id) {
  return PET_KNOWLEDGE_CARDS.find(c => c.id === id) || null;
}
