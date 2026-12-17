import { MATH5_EXAMS } from '../../data/math5Exams.js';
import { TV5_EXAMS } from '../../data/tv5Exams.js';
import { IT5_EXAMS } from '../../data/it5Exams.js';
import { OTHER5_EXAMS } from '../../data/other5Exams.js';
import { generateGrade5ScanExamQuestions, getSubjectQuestions } from '../../data/math5Generator.js';
import { shuffleArray, escapeAttr } from '../../utils/helpers.js';

export const ALL_GRADE5_EXAMS = [
  ...MATH5_EXAMS,
  ...TV5_EXAMS,
  ...IT5_EXAMS,
  ...OTHER5_EXAMS
];

let selectedExamSubjectFilter = 'Tất cả';

export function renderExamBankTab(st) {
  const scanFormsList = [
    { key: 'f1', title: 'Dạng 1: Đọc, viết, làm tròn số thập phân', badge: 'Trắc nghiệm • M1' },
    { key: 'f2', title: 'Dạng 2: Hỗn số & Phân số thập phân', badge: 'Trắc nghiệm • M1' },
    { key: 'f3', title: 'Dạng 3: So sánh, sắp xếp dãy số thập phân', badge: 'Trắc nghiệm • M2' },
    { key: 'f4', title: 'Dạng 4: Đổi đơn vị độ dài, khối lượng, diện tích (km², ha, m²)', badge: 'Điền số • M1' },
    { key: 'f5', title: 'Dạng 5: Tính nhẩm nhân/chia với 10, 100, 0,1, 0,01, 0,001', badge: 'Tính nhẩm • M2' },
    { key: 'f6', title: 'Dạng 6: Đặt tính rồi tính cộng, trừ, nhân, chia số thập phân', badge: 'Tự luận • M2' },
    { key: 'f7', title: 'Dạng 7: Tìm số dư của phép chia số thập phân', badge: 'Nâng cao • M2' },
    { key: 'f8', title: 'Dạng 8: Tìm thành phần chưa biết x, A, B', badge: 'Tự luận • M2' },
    { key: 'f9', title: 'Dạng 9: Tính bằng cách thuận tiện nhất', badge: 'Tự luận • M2' },
    { key: 'f10', title: 'Dạng 10: Giải toán có lời văn diện tích hình chữ nhật / tỉ số', badge: 'Giải toán • M3' }
  ];

  const customExams = (window.appState.customExams || []).filter(e => e.grade === st.grade);
  const subjects = ['Tất cả', 'Toán', 'Tiếng Việt', 'Tin học', 'Khoa học', 'Lịch sử & Địa lí', 'Công nghệ'];
  const filteredOfficialExams = selectedExamSubjectFilter === 'Tất cả'
    ? ALL_GRADE5_EXAMS
    : ALL_GRADE5_EXAMS.filter(e => e.subject === selectedExamSubjectFilter);

  const subjectBadgeColor = (sub) => {
    const map = {
      'Toán': 'bg-sky-100 text-sky-800 border-sky-300',
      'Tiếng Việt': 'bg-rose-100 text-rose-800 border-rose-300',
      'Tin học': 'bg-amber-100 text-amber-800 border-amber-300',
      'Khoa học': 'bg-emerald-100 text-emerald-800 border-emerald-300',
      'Lịch sử & Địa lí': 'bg-purple-100 text-purple-800 border-purple-300',
      'Công nghệ': 'bg-teal-100 text-teal-800 border-teal-300'
    };
    return map[sub] || 'bg-slate-100 text-slate-800 border-slate-300';
  };

  return `
    <div class="space-y-6">
      <div class="notebook-card p-5 bg-gradient-to-r from-indigo-50 via-white to-sky-50 border-indigo-300 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span class="px-3 py-1 rounded-full text-xs font-black bg-indigo-600 text-white">KẾ HOẠCH KIỂM TRA CUỐI HỌC KỲ I (CÔNG VĂN 5541)</span>
            <h3 class="text-xl sm:text-2xl font-black text-slate-800 mt-1">🎯 Lịch Thi & Kho Đề Ôn Tập Toàn Diện — Trường Tiểu học Cái Khế</h3>
          </div>
          <span class="px-3.5 py-1.5 rounded-xl bg-rose-600 text-white font-black text-xs sm:text-sm">Ngày thi chính thức: 05/01/2027</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div class="p-3.5 rounded-2xl bg-white border-2 border-sky-200">
            <div class="text-xs font-black text-sky-700">MÔN 1 • SÁNG 05/01/2027 (40 PHÚT)</div>
            <div class="font-black text-base text-slate-800 mt-0.5">📐 Kiểm tra định kì Môn Toán</div>
            <p class="text-xs font-bold text-slate-600 mt-1">Trắc nghiệm + Điền số + Đặt tính, tính thuận tiện, giải toán có lời văn.</p>
          </div>
          <div class="p-3.5 rounded-2xl bg-white border-2 border-rose-200">
            <div class="text-xs font-black text-rose-700">MÔN 2 • SÁNG 06/01/2027 (40 PHÚT)</div>
            <div class="font-black text-base text-slate-800 mt-0.5">📖 Tiếng Việt — Đọc hiểu & Luyện từ câu</div>
            <p class="text-xs font-bold text-slate-600 mt-1">Đọc hiểu văn bản, từ đa nghĩa, kết từ, nối cặp câu và giải thích ý nghĩa.</p>
          </div>
          <div class="p-3.5 rounded-2xl bg-white border-2 border-emerald-200">
            <div class="text-xs font-black text-emerald-700">CÁC MÔN KHOA HỌC, SỬ-ĐỊA, TIN, CÔNG NGHỆ</div>
            <div class="font-black text-base text-slate-800 mt-0.5">🔬 Trọn Bộ 32 Đề Ôn Chuẩn 2026–2027</div>
            <p class="text-xs font-bold text-slate-600 mt-1">Đầy đủ trắc nghiệm, Đúng/Sai, Nối cột, Điền từ và đáp án chi tiết.</p>
          </div>
        </div>
      </div>

      ${st.grade === 5 ? `
        <!-- Kho 32 Đề Thi Chính Thức Từ Tài Liệu Đính Kèm -->
        <div class="notebook-card p-5 space-y-4 border-sky-300">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span class="px-3 py-1 rounded-full text-xs font-black bg-emerald-600 text-white">KHO ĐỀ THI CHÍNH THỨC LỚP 5 (${ALL_GRADE5_EXAMS.length} ĐỀ)</span>
              <h4 class="text-lg sm:text-xl font-black text-slate-800 mt-1">📚 Bộ Đề Ôn Cuối Kì I Đầy Đủ 6 Môn (Có Đáp Án & Chấm Điểm Tự Động)</h4>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${subjects.map(sub => `
                <button onclick="setExamSubjectFilter('${escapeAttr(sub)}')" class="px-3 py-1.5 rounded-xl text-xs font-black border transition-all ${selectedExamSubjectFilter === sub ? 'bg-sky-600 text-white border-sky-800 shadow' : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-sky-50'}">
                  ${sub}
                </button>
              `).join('')}
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            ${filteredOfficialExams.map(ex => {
              const historyMatch = (st.examHistory || []).find(h => h.examId === ex.id);
              return `
                <div class="p-4 rounded-2xl border-2 border-slate-200 bg-slate-50/70 hover:bg-white flex flex-col justify-between gap-3 transition-all">
                  <div>
                    <div class="flex items-center justify-between gap-2 mb-1.5">
                      <span class="px-2.5 py-0.5 rounded-full text-[11px] font-black border ${subjectBadgeColor(ex.subject)}">${ex.subject}</span>
                      <span class="text-[11px] font-extrabold text-slate-500">⏱️ ${ex.minutes} phút • ${ex.questions.length} câu</span>
                    </div>
                    <h5 class="font-black text-base text-slate-800">${ex.title}</h5>
                    <p class="text-xs font-bold text-slate-600 mt-1">${ex.description}</p>
                    ${historyMatch ? `
                      <div class="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-emerald-100 text-emerald-800 text-[11px] font-black">
                        🏅 Đã làm: ${historyMatch.score}/${historyMatch.autoCount} câu đúng (${historyMatch.date})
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

        <!-- Bộ Sinh Đề Ngẫu Nhiên Vô Hạn -->
        <div class="notebook-card p-5 bg-gradient-to-r from-sky-600 to-indigo-700 text-white flex flex-col lg:flex-row items-center justify-between gap-4">
          <div>
            <span class="px-3 py-1 rounded-full text-xs font-black bg-amber-400 text-amber-950">BỘ SINH ĐỀ NGẪU NHIÊN VÔ HẠN (10 DẠNG TOÁN 5)</span>
            <h4 class="text-xl sm:text-2xl font-black mt-1.5">🏆 Phòng Thi Thử Nhanh Toán 5 — Đổi Số Liên Tục</h4>
            <p class="text-xs sm:text-sm font-bold text-sky-100 mt-1">
              Tự động đổi con số mới hoàn toàn và xáo trộn thứ tự 10 dạng câu hỏi + đáp án A, B, C, D mỗi lần thi!
            </p>
          </div>
          <div class="flex flex-wrap gap-2.5 shrink-0">
            <button onclick="startScanExamPractice('all', 10, 40, 'Đề Thi Thử Tổng Hợp Toán 5 (10 Dạng • 40 Phút)')" class="btn-3d bg-amber-400 hover:bg-amber-300 text-amber-950 font-black px-5 py-3.5 rounded-2xl text-sm sm:text-base">
              🚀 Sinh Đề Toán 5 (40')
            </button>
          </div>
        </div>

        <div class="notebook-card p-5 space-y-4">
          <h4 class="text-lg sm:text-xl font-black text-slate-800">📐 Luyện Riêng Từng Dạng Trong 10 Dạng Đề Cương Toán 5</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${scanFormsList.map(f => `
              <div class="p-4 rounded-2xl border-2 border-slate-200 bg-slate-50/70 hover:bg-white flex items-center justify-between gap-3">
                <div>
                  <span class="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800">${f.badge}</span>
                  <div class="font-black text-sm sm:text-base text-slate-800 mt-1">${f.title}</div>
                </div>
                <button onclick="startScanExamPractice('${f.key}', 5, 8, '${escapeAttr(f.title)}')" class="btn-3d bg-sky-600 hover:bg-sky-500 text-white font-black px-4 py-2.5 rounded-xl text-xs sm:text-sm shrink-0">
                  Luyện 5 câu
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      ` : `
        <div class="notebook-card p-6 bg-gradient-to-r from-rose-500 to-amber-500 text-white flex flex-wrap items-center justify-between gap-4">
          <div>
            <span class="px-3 py-1 rounded-full text-xs font-black bg-white text-rose-700">ÔN THI CUỐI KỲ I LỚP 1A8</span>
            <h4 class="text-xl sm:text-2xl font-black mt-1">🌸 Đề Ôn Tập Tổng Hợp Toán & Tiếng Việt Lớp 1 (25 Phút)</h4>
            <p class="text-sm font-bold text-rose-50 mt-1">Luyện cộng trừ phạm vi 10, so sánh số và quy tắc chính tả c/k, g/gh, ng/ngh.</p>
          </div>
          <button onclick="startGrade1CombinedExam()" class="btn-3d bg-white text-rose-700 font-black px-6 py-3.5 rounded-2xl text-base">
            🚀 Bắt Đầu Làm Đề Lớp 1
          </button>
        </div>
      `}

      ${customExams.length > 0 ? `
        <div class="notebook-card p-5 space-y-3">
          <h4 class="text-lg font-black text-slate-800">📥 Bộ Đề Ba Mẹ Đã Nạp Riêng Cho ${st.name} (${customExams.length} đề)</h4>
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

  window.startOfficialExam = (examId) => {
    const ex = ALL_GRADE5_EXAMS.find(e => e.id === examId);
    if (!ex) return;
    window.appState.activeTab = 'practice';
    launchTimedQuiz(ex.subject, ex.title, ex.questions, ex.minutes, 3, false, {
      examId: ex.id,
      passageTitle: ex.passageTitle || '',
      passage: ex.passage || ''
    });
    setPracticeRetryConfig({ type: 'officialExam', examId: ex.id });
  };

  window.startScanExamPractice = (formKey, count, mins, title) => {
    const qs = generateGrade5ScanExamQuestions(formKey, count);
    window.appState.activeTab = 'practice';
    launchTimedQuiz('Toán 5 (Đề Cương)', title, qs, mins, formKey === 'all' ? 3 : 0);
    setPracticeRetryConfig({ type: 'scanForm', formKey, count, mins, title });
  };

  window.startGrade1CombinedExam = () => {
    const m = getSubjectQuestions(1, 'Toán', 4);
    const v = getSubjectQuestions(1, 'Tiếng Việt', 4);
    window.appState.activeTab = 'practice';
    launchTimedQuiz('Tổng Hợp Lớp 1', 'Đề Thi Thử Cuối Kỳ I Lớp 1A8 (25 Phút)', shuffleArray([...m, ...v]), 25, 2);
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
