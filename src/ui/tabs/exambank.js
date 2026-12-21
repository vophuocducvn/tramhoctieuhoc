import { MATH5_EXAMS } from '../../data/math5Exams.js';
import { TV5_EXAMS } from '../../data/tv5Exams.js';
import { EN5_EXAMS } from '../../data/en5Exams.js';
import { IT5_EXAMS } from '../../data/it5Exams.js';
import { OTHER5_EXAMS } from '../../data/other5Exams.js';
import { generateGrade5ScanExamQuestions, getSubjectQuestions } from '../../data/math5Generator.js';
import { shuffleArray, escapeAttr, OFFICIAL_EXAM_SCHEDULE } from '../../utils/helpers.js';

export const ALL_GRADE5_EXAMS = [
  ...MATH5_EXAMS,
  ...TV5_EXAMS,
  ...EN5_EXAMS,
  ...IT5_EXAMS,
  ...OTHER5_EXAMS
];

let selectedExamSubjectFilter = 'Tất cả';
let showScanForms = false;
let showExamSchedule = false;

export function renderExamBankTab(st) {
  const cfg = window.appState.subjectConfig;
  const quickSubjects = st.grade === 5 ? [
    { name: 'Toán', icon: '📐', color: 'from-sky-500 to-blue-600', mins: cfg['Toán']?.minutes || 6, count: cfg['Toán']?.count || 4 },
    { name: 'Tiếng Việt', icon: '📖', color: 'from-rose-500 to-pink-600', mins: cfg['Tiếng Việt']?.minutes || 5, count: cfg['Tiếng Việt']?.count || 4 },
    { name: 'Tiếng Anh', icon: '🌍', color: 'from-indigo-500 to-violet-600', mins: cfg['Tiếng Anh']?.minutes || 5, count: cfg['Tiếng Anh']?.count || 4 },
    { name: 'Tin học', icon: '💻', color: 'from-amber-500 to-orange-500', mins: cfg['Tin học']?.minutes || 4, count: cfg['Tin học']?.count || 4 },
    { name: 'Khoa học', icon: '🔬', color: 'from-emerald-500 to-teal-600', mins: cfg['Khoa học']?.minutes || 5, count: cfg['Khoa học']?.count || 4 },
    { name: 'Lịch sử & Địa lí', icon: '🗺️', color: 'from-purple-500 to-fuchsia-600', mins: cfg['Lịch sử & Địa lí']?.minutes || 5, count: cfg['Lịch sử & Địa lí']?.count || 4 },
    { name: 'Công nghệ', icon: '🛠️', color: 'from-cyan-500 to-sky-600', mins: cfg['Công nghệ']?.minutes || 5, count: cfg['Công nghệ']?.count || 4 }
  ] : [
    { name: 'Toán', icon: '📐', color: 'from-sky-500 to-blue-600', mins: cfg['Toán']?.minutes || 6, count: cfg['Toán']?.count || 4 },
    { name: 'Tiếng Việt', icon: '📖', color: 'from-rose-500 to-pink-600', mins: cfg['Tiếng Việt']?.minutes || 5, count: cfg['Tiếng Việt']?.count || 4 },
    { name: 'Tiếng Anh', icon: '🌍', color: 'from-indigo-500 to-violet-600', mins: cfg['Tiếng Anh']?.minutes || 5, count: cfg['Tiếng Anh']?.count || 4 },
    { name: 'Tin học', icon: '💻', color: 'from-amber-500 to-orange-500', mins: cfg['Tin học']?.minutes || 4, count: cfg['Tin học']?.count || 4 }
  ];

  const scanFormsList = [
    { key: 'f1', title: 'Dạng 1: Đọc, viết, làm tròn số thập phân' },
    { key: 'f2', title: 'Dạng 2: Hỗn số & Phân số thập phân' },
    { key: 'f3', title: 'Dạng 3: So sánh, xếp thứ tự số thập phân' },
    { key: 'f4', title: 'Dạng 4: Đổi đơn vị (km², ha, m², tấn, kg)' },
    { key: 'f5', title: 'Dạng 5: Tính nhẩm với 10, 100, 0,1, 0,01' },
    { key: 'f6', title: 'Dạng 6: Đặt tính cộng, trừ, nhân, chia' },
    { key: 'f7', title: 'Dạng 7: Tìm số dư phép chia thập phân' },
    { key: 'f8', title: 'Dạng 8: Tìm thành phần chưa biết x, A, B' },
    { key: 'f9', title: 'Dạng 9: Tính bằng cách thuận tiện nhất' },
    { key: 'f10', title: 'Dạng 10: Giải toán hình học & tỉ số' }
  ];

  const customExams = (window.appState.customExams || []).filter(e => e.grade === st.grade);
  const subjects = ['Tất cả', 'Toán', 'Tiếng Việt', 'Tiếng Anh', 'Tin học', 'Khoa học', 'Lịch sử & Địa lí', 'Công nghệ'];
  const filteredOfficialExams = selectedExamSubjectFilter === 'Tất cả'
    ? ALL_GRADE5_EXAMS
    : ALL_GRADE5_EXAMS.filter(e => e.subject === selectedExamSubjectFilter);

  const subjectBadgeColor = (sub) => {
    const map = {
      'Toán': 'bg-sky-100 text-sky-800 border-sky-300',
      'Tiếng Việt': 'bg-rose-100 text-rose-800 border-rose-300',
      'Tiếng Anh': 'bg-indigo-100 text-indigo-800 border-indigo-300',
      'Tin học': 'bg-amber-100 text-amber-800 border-amber-300',
      'Khoa học': 'bg-emerald-100 text-emerald-800 border-emerald-300',
      'Lịch sử & Địa lí': 'bg-purple-100 text-purple-800 border-purple-300',
      'Công nghệ': 'bg-teal-100 text-teal-800 border-teal-300'
    };
    return map[sub] || 'bg-slate-100 text-slate-800 border-slate-300';
  };

  const gradeSchedule = OFFICIAL_EXAM_SCHEDULE.filter(e => e.grades.includes(st.grade));

  return `
    <div class="space-y-6">
      <!-- 0. Lịch Thi Cuối Kì I Chính Thức (Thu gọn mặc định để không rối mắt bé) -->
      <div class="notebook-card p-4 bg-gradient-to-r from-indigo-50 to-sky-50 border-indigo-200 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2">
            <span class="text-xl">📅</span>
            <div>
              <h3 class="text-sm sm:text-base font-black text-slate-800">Lịch Kiểm Tra Cuối Kì I (28/12/2026 – 06/01/2027)</h3>
              <p class="text-[11px] font-bold text-slate-500">Lịch riêng cho Lớp ${st.className} (${gradeSchedule.length} buổi thi)</p>
            </div>
          </div>
          <button onclick="toggleExamSchedule()" class="px-3.5 py-2 rounded-xl bg-white border-2 border-indigo-200 text-indigo-700 font-black text-xs hover:bg-indigo-50">
            ${showExamSchedule ? '▲ Thu gọn lịch thi' : '▼ Xem lịch thi chi tiết'}
          </button>
        </div>

        ${showExamSchedule ? `
          <div class="space-y-2 pt-2 border-t border-indigo-200">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              ${gradeSchedule.map(item => {
                const isPast = new Date(item.date).getTime() <= Date.now();
                return `
                  <div class="p-3 rounded-2xl bg-white border ${isPast ? 'border-slate-200 opacity-60' : 'border-indigo-200'} flex items-center justify-between gap-2">
                    <div>
                      <div class="text-[11px] font-black text-indigo-700">${item.dayLabel} • ${item.session}</div>
                      <div class="font-black text-sm text-slate-800">${item.title}</div>
                      <div class="text-[11px] font-bold text-slate-500">Thời gian: ${item.duration}</div>
                    </div>
                    <button onclick="startSubjectPractice('${escapeAttr(item.subject)}')" class="bg-sky-100 hover:bg-sky-200 text-sky-900 font-black px-2.5 py-1.5 rounded-xl text-[11px] shrink-0">
                      Ôn ngay
                    </button>
                  </div>
                `;
              }).join('')}
            </div>
            <p class="text-[11px] font-bold text-slate-600 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2">
              📌 <strong>Lưu ý:</strong> Tin học (Thực hành) và Tiếng Anh (Nói) kiểm tra theo thời khóa biểu của lớp trong Tuần 17.
            </p>
          </div>
        ` : ''}
      </div>

      <!-- 1. Luyện Nhanh Theo Môn (1 chạm bắt đầu ngay) -->
      <div class="notebook-card p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 class="text-lg sm:text-xl font-black text-slate-800">⚡ Luyện Nhanh Theo Môn (Lớp ${st.grade})</h3>
            <p class="text-xs sm:text-sm font-bold text-slate-500">Chọn 1 môn con thích để làm bài trắc nghiệm nhanh nhé!</p>
          </div>
          <button onclick="startWeekendBossChallenge()" class="btn-3d bg-purple-600 hover:bg-purple-500 text-white font-black px-4 py-2.5 rounded-2xl text-xs sm:text-sm flex items-center gap-1.5">
            <span>👹</span> Thử Thách Boss (+5⭐)
          </button>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          ${quickSubjects.map(sub => `
            <button onclick="startSubjectPractice('${escapeAttr(sub.name)}')" class="btn-3d p-3.5 rounded-2xl bg-gradient-to-br ${sub.color} text-white text-center flex flex-col items-center justify-center gap-1.5">
              <span class="text-3xl leading-none">${sub.icon}</span>
              <span class="font-black text-xs sm:text-sm leading-tight">${sub.name}</span>
              <span class="text-[10px] font-bold bg-black/20 px-2 py-0.5 rounded-full">${sub.count} câu • ${sub.mins}'</span>
            </button>
          `).join('')}
        </div>
      </div>

      ${st.grade === 5 ? `
        <!-- 2. Kho 32 Đề Thi Chính Thức Lớp 5 -->
        <div class="notebook-card p-5 space-y-4 border-sky-300">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 class="text-lg sm:text-xl font-black text-slate-800">📚 Kho Đề Thi Thử Cuối Kì I (${ALL_GRADE5_EXAMS.length} đề)</h3>
              <p class="text-xs sm:text-sm font-bold text-slate-500">Đầy đủ 7 môn • Chia theo PART/Phần chuẩn đề thi thật • <span class="text-rose-600 font-black">🆕 Mới cập nhật 21-12</span></p>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${subjects.map(sub => `
                <button onclick="setExamSubjectFilter('${escapeAttr(sub)}')" class="px-3 py-1.5 rounded-xl text-xs font-black border transition-all ${selectedExamSubjectFilter === sub ? 'bg-sky-600 text-white border-sky-800 shadow' : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-sky-50'}">
                  ${sub}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            ${filteredOfficialExams.map(ex => {
              const historyMatch = (st.examHistory || []).find(h => h.examId === ex.id);
              return `
                <div class="p-4 rounded-2xl border-2 ${ex.isNew2112 ? 'border-rose-300 bg-rose-50/30' : 'border-slate-200 bg-slate-50/70'} hover:bg-white flex flex-col justify-between gap-3 transition-all">
                  <div>
                    <div class="flex items-center justify-between gap-2 mb-1.5">
                      <div class="flex items-center gap-1.5 flex-wrap">
                        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-black border ${subjectBadgeColor(ex.subject)}">${ex.subject}</span>
                        ${ex.isNew2112 ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-black bg-rose-600 text-white">🆕 Mới 21-12</span>` : ''}
                      </div>
                      <span class="text-[11px] font-extrabold text-slate-500">⏱️ ${ex.minutes}' • ${ex.questions.length} câu</span>
                    </div>
                    <h4 class="font-black text-sm sm:text-base text-slate-800">${ex.title}</h4>
                    <p class="text-xs font-semibold text-slate-600 mt-1 line-clamp-2">${ex.description}</p>
                    ${historyMatch ? `
                      <div class="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 text-[11px] font-black">
                        🏅 Đã làm: ${historyMatch.score}/${historyMatch.autoCount} đúng
                      </div>
                    ` : ''}
                  </div>
                  <button onclick="startOfficialExam('${ex.id}')" class="btn-3d w-full bg-indigo-600 hover:bg-indigo-500 text-white font-black py-2.5 rounded-xl text-xs sm:text-sm">
                    🚀 Bắt Đầu Làm Đề
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- 3. Toán 5 Đổi Số Ngẫu Nhiên -->
        <div class="notebook-card p-5 bg-gradient-to-r from-sky-50 to-indigo-50 border-indigo-200 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h4 class="text-base sm:text-lg font-black text-slate-800">🎲 Đề Toán 5 Đổi Số Ngẫu Nhiên (Làm Mãi Không Hết)</h4>
              <p class="text-xs font-bold text-slate-600">Mỗi lần bấm sẽ tự tạo đề 10 dạng toán mới hoàn toàn!</p>
            </div>
            <div class="flex flex-wrap gap-2">
              <button onclick="startScanExamPractice('all', 10, 40, 'Đề Toán 5 Tổng Hợp (10 Dạng)')" class="btn-3d bg-amber-500 hover:bg-amber-400 text-white font-black px-4 py-2.5 rounded-xl text-xs sm:text-sm">
                🚀 Sinh Đề 10 Câu (40')
              </button>
              <button onclick="toggleScanFormsList()" class="px-3.5 py-2.5 rounded-xl bg-white border-2 border-indigo-200 text-indigo-700 font-black text-xs sm:text-sm">
                ${showScanForms ? '▲ Ẩn từng dạng' : '▼ Chọn từng dạng (1–10)'}
              </button>
            </div>
          </div>

          ${showScanForms ? `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 pt-2">
              ${scanFormsList.map(f => `
                <div class="p-3 rounded-xl border border-slate-200 bg-white flex items-center justify-between gap-2">
                  <span class="font-bold text-xs sm:text-sm text-slate-800">${f.title}</span>
                  <button onclick="startScanExamPractice('${f.key}', 5, 8, '${escapeAttr(f.title)}')" class="bg-sky-600 hover:bg-sky-500 text-white font-black px-3 py-1.5 rounded-lg text-xs shrink-0">Luyện 5 câu</button>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>
      ` : `
        <!-- Dành riêng cho Bé Ái Vy (Lớp 1) -->
        <div class="notebook-card p-6 bg-gradient-to-r from-rose-500 to-amber-500 text-white flex flex-wrap items-center justify-between gap-4">
          <div>
            <span class="px-3 py-1 rounded-full text-xs font-black bg-white text-rose-700">LỚP 1A8</span>
            <h4 class="text-xl sm:text-2xl font-black mt-1">🌸 Đề Ôn Tổng Hợp Toán & Tiếng Việt Lớp 1</h4>
            <p class="text-sm font-bold text-rose-50 mt-1">Cộng trừ phạm vi 10, so sánh số và chính tả c/k, g/gh, ng/ngh.</p>
          </div>
          <button onclick="startGrade1CombinedExam()" class="btn-3d bg-white text-rose-700 font-black px-6 py-3.5 rounded-2xl text-base">
            🚀 Bắt Đầu Làm Đề
          </button>
        </div>
      `}

      ${customExams.length > 0 ? `
        <div class="notebook-card p-5 space-y-3">
          <h4 class="text-lg font-black text-slate-800">📥 Bộ Đề Ba Mẹ Nạp Riêng (${customExams.length} đề)</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${customExams.map(ex => `
              <div class="p-4 rounded-2xl bg-indigo-50 border-2 border-indigo-200 flex items-center justify-between gap-3">
                <div>
                  <span class="text-xs font-black text-indigo-700">${ex.subject} • ${ex.questions.length} câu</span>
                  <div class="font-black text-base text-slate-800">${ex.title}</div>
                </div>
                <button onclick="startCustomUploadedExam('${ex.id}')" class="btn-3d bg-indigo-600 text-white font-black px-4 py-2 rounded-xl text-xs sm:text-sm">Làm đề</button>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    </div>
  `;
}

export function registerExamBankActions({ launchTimedQuiz, renderAll, setPracticeRetryConfig }) {
  window.setExamSubjectFilter = (sub) => {
    selectedExamSubjectFilter = sub;
    renderAll();
  };

  window.toggleScanFormsList = () => {
    showScanForms = !showScanForms;
    renderAll();
  };

  window.toggleExamSchedule = () => {
    showExamSchedule = !showExamSchedule;
    renderAll();
  };

  window.startOfficialExam = (examId) => {
    const ex = ALL_GRADE5_EXAMS.find(e => e.id === examId);
    if (!ex) return;
    window.appState.activeTab = 'practice';
    launchTimedQuiz(ex.subject, ex.title, ex.questions, ex.minutes, 3, false, {
      examId: ex.id,
      passageTitle: ex.passageTitle || '',
      passage: ex.passage || '',
      speakingNote: ex.speakingNote || null
    });
    setPracticeRetryConfig({ type: 'officialExam', examId: ex.id });
  };

  window.startScanExamPractice = (formKey, count, mins, title) => {
    const qs = generateGrade5ScanExamQuestions(formKey, count);
    window.appState.activeTab = 'practice';
    launchTimedQuiz('Toán 5', title, qs, mins, formKey === 'all' ? 3 : 0);
    setPracticeRetryConfig({ type: 'scanForm', formKey, count, mins, title });
  };

  window.startGrade1CombinedExam = () => {
    const m = getSubjectQuestions(1, 'Toán', 4);
    const v = getSubjectQuestions(1, 'Tiếng Việt', 4);
    window.appState.activeTab = 'practice';
    launchTimedQuiz('Tổng Hợp Lớp 1', 'Đề Thi Thử Lớp 1A8 (25 Phút)', shuffleArray([...m, ...v]), 25, 2);
    setPracticeRetryConfig({ type: 'subject', subject: 'Toán' });
  };

  window.startCustomUploadedExam = (examId) => {
    const ex = (window.appState.customExams || []).find(item => item.id === examId);
    if (!ex) return;
    const shuffledQs = shuffleArray(ex.questions).map(q => ({ ...q, options: shuffleArray(q.options) }));
    window.appState.activeTab = 'practice';
    launchTimedQuiz(ex.subject || 'Đề Riêng', ex.title, shuffledQs, Math.max(5, shuffledQs.length * 2), 1);
  };
}
