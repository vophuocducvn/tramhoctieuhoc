import { getSubjectQuestions } from '../../data/math5Generator.js';
import { OTHER5_EXAMS } from '../../data/other5Exams.js';
import { TV5_EXAMS } from '../../data/tv5Exams.js';
import { IT5_EXAMS } from '../../data/it5Exams.js';
import { speakText } from '../../utils/audio.js';
import { shuffleArray, showToast, escapeAttr, escapeHtml, normalizeAnswerText } from '../../utils/helpers.js';
import { saveStateToCloud } from '../../firebase/sync.js';

let practiceSession = null;
let practiceTimerInterval = null;
let showScratchpad = false;

export function getPracticeSession() {
  return practiceSession;
}

export function setPracticeRetryConfig(cfg) {
  if (practiceSession) practiceSession.retryConfig = cfg;
}

export function renderPracticeTab(st) {
  const cfg = window.appState.subjectConfig;
  const cards = st.grade === 5 ? [
    { name: 'Toán', icon: '📐', mins: cfg['Toán']?.minutes || 6, count: cfg['Toán']?.count || 4, desc: '10 dạng số thập phân, hình học, đổi đơn vị' },
    { name: 'Tiếng Việt', icon: '📖', mins: cfg['Tiếng Việt']?.minutes || 5, count: cfg['Tiếng Việt']?.count || 4, desc: 'Từ đa nghĩa, kết từ, liên kết câu, đọc hiểu' },
    { name: 'Tiếng Anh', icon: '🌍', mins: cfg['Tiếng Anh']?.minutes || 5, count: cfg['Tiếng Anh']?.count || 4, desc: 'Global Success Unit 7 & Review' },
    { name: 'Tin học', icon: '💻', mins: cfg['Tin học']?.minutes || 4, count: cfg['Tin học']?.count || 4, desc: 'Bản quyền số, Word, Paint & Scratch' },
    { name: 'Khoa học', icon: '🔬', mins: cfg['Khoa học']?.minutes || 5, count: cfg['Khoa học']?.count || 4, desc: 'Đất, năng lượng sạch, mạch điện, sinh sản' },
    { name: 'Lịch sử & Địa lí', icon: '🗺️', mins: cfg['Lịch sử & Địa lí']?.minutes || 5, count: cfg['Lịch sử & Địa lí']?.count || 4, desc: 'Biển đảo, 54 dân tộc, Văn Lang, Lý – Trần' },
    { name: 'Công nghệ', icon: '🛠️', mins: cfg['Công nghệ']?.minutes || 5, count: cfg['Công nghệ']?.count || 4, desc: 'Nhà sáng chế, quy trình thiết kế, số khẩn cấp' }
  ] : [
    { name: 'Toán', icon: '📐', mins: cfg['Toán']?.minutes || 6, count: cfg['Toán']?.count || 4, desc: 'Cộng trừ phạm vi 10, so sánh số' },
    { name: 'Tiếng Việt', icon: '📖', mins: cfg['Tiếng Việt']?.minutes || 5, count: cfg['Tiếng Việt']?.count || 4, desc: 'Đánh vần, quy tắc chính tả c/k, g/gh' },
    { name: 'Tiếng Anh', icon: '🌍', mins: cfg['Tiếng Anh']?.minutes || 5, count: cfg['Tiếng Anh']?.count || 4, desc: 'Màu sắc & Số đếm cơ bản' },
    { name: 'Tin học', icon: '💻', mins: cfg['Tin học']?.minutes || 4, count: cfg['Tin học']?.count || 4, desc: 'Các bộ phận máy tính & Tư thế ngồi' }
  ];

  const practicalMissions = st.grade === 5 ? [
    { id: 'pm_math', sub: 'Toán 5', title: 'Đặt tính vào vở 4 phép tính cộng, trừ, nhân, chia số thập phân và chụp/đưa ba mẹ kiểm tra' },
    { id: 'pm_it', sub: 'Tin học 5', title: 'Mở phần mềm Scratch trên máy tính tạo chương trình Mèo bắt bóng hoặc tính chu vi hình chữ nhật' },
    { id: 'pm_tv', sub: 'Tiếng Việt 5', title: 'Viết bản báo cáo hoạt động tổ trong tháng hoặc đoạn văn nêu ý kiến phản đối vứt rác bừa bãi' }
  ] : [
    { id: 'pm_v1_tv', sub: 'Tiếng Việt 1', title: 'Tập chép 2 dòng từ: "ghế gỗ, con nghé, cái kéo" vào vở ô ly thật đẹp' },
    { id: 'pm_v1_m', sub: 'Toán 1', title: 'Đọc thuộc lòng bảng cộng trừ trong phạm vi 10 cho ba mẹ nghe' }
  ];

  if (!practiceSession) {
    return `
      <div class="space-y-6">
        <div class="notebook-card p-5 bg-gradient-to-r from-sky-50 to-emerald-50 border-sky-300 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 class="text-xl sm:text-2xl font-black text-slate-800">✍️ Phần A: Luyện Tập Trắc Nghiệm Các Môn Độc Lập</h3>
            <p class="text-sm sm:text-base font-bold text-slate-600 mt-1">
              Chọn 1 môn để luyện nhanh. Để làm nguyên bộ 32 Đề Thi Thử Cuối Kì I, vào tab <button onclick="switchTab('exambank')" class="text-indigo-700 underline font-black">🎯 Ôn Thi Cuối Kỳ I</button>!
            </p>
          </div>
          <button onclick="startWeekendBossChallenge()" class="btn-3d bg-purple-600 hover:bg-purple-500 text-white font-black px-5 py-3 rounded-2xl text-sm flex items-center gap-2">
            <span>👹</span> Thử Thách Boss Cuối Tuần (10' • +5⭐)
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          ${cards.map(sub => `
            <div class="notebook-card notebook-card-interactive p-5 flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between mb-3">
                  <span class="text-4xl">${sub.icon}</span>
                  <span class="px-2.5 py-1 rounded-full text-xs font-black bg-sky-100 text-sky-800">${sub.count} câu • ${sub.mins} phút</span>
                </div>
                <h4 class="text-xl font-black text-slate-800">${sub.name} Lớp ${st.grade}</h4>
                <p class="text-sm font-bold text-slate-600 mt-1">${sub.desc}</p>
              </div>
              <button onclick="startSubjectPractice('${escapeAttr(sub.name)}')" class="btn-3d mt-5 w-full bg-sky-600 hover:bg-sky-500 text-white font-black py-3 rounded-2xl text-base">
                🚀 Bắt Đầu Học
              </button>
            </div>
          `).join('')}
        </div>

        <div class="notebook-card p-5 space-y-4">
          <div>
            <h4 class="text-lg sm:text-xl font-black text-slate-800">🛠️ Phần B: Nhiệm Vụ Thực Hành Vở & Máy Tính (Gửi Ba Mẹ Chấm +2 ⭐)</h4>
            <p class="text-xs sm:text-sm font-bold text-slate-500">Con thực hành trực tiếp trên vở ô ly hoặc phần mềm trên máy tính, sau đó bấm báo cáo hoàn thành.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            ${practicalMissions.map(m => `
              <div class="p-4 rounded-2xl bg-amber-50/70 border-2 border-amber-200 flex flex-col justify-between gap-3">
                <div>
                  <span class="px-2.5 py-0.5 rounded-lg text-xs font-black bg-amber-500 text-white">${m.sub}</span>
                  <p class="font-bold text-sm text-slate-800 mt-2">${m.title}</p>
                </div>
                <button onclick="submitPracticeTask('${escapeAttr(m.id)}', '${escapeAttr(m.title)}')" class="btn-3d w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-2.5 rounded-xl text-xs sm:text-sm">
                  📤 Báo Cáo Đã Hoàn Thành
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  const mins = Math.floor(practiceSession.secondsLeft / 60);
  const secs = practiceSession.secondsLeft % 60;
  const isUrgent = practiceSession.secondsLeft <= 60 && !practiceSession.submitted;

  return `
    <div class="space-y-5">
      <div class="notebook-card p-4 flex flex-wrap items-center justify-between gap-3 ${isUrgent ? 'bg-rose-50 border-rose-500' : 'bg-white border-sky-300'}">
        <div>
          <span class="text-xs font-black px-3 py-1 rounded-full bg-sky-600 text-white">${practiceSession.subject} • Lớp ${st.grade}</span>
          <h3 class="text-lg sm:text-xl font-black text-slate-800 mt-1">${practiceSession.title}</h3>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          <button onclick="toggleScratchpad()" class="px-3.5 py-2 rounded-xl bg-indigo-100 hover:bg-indigo-200 text-indigo-900 font-extrabold text-xs sm:text-sm border border-indigo-300">
            ✏️ ${showScratchpad ? 'Ẩn Giấy Nháp' : 'Mở Giấy Nháp Vẽ Tay'}
          </button>
          <div id="headerQuizTimer" class="px-3.5 py-2 rounded-xl border-2 ${isUrgent ? 'bg-rose-600 text-white border-rose-800' : 'bg-amber-50 text-amber-800 border-amber-300'} font-black text-base">
            ⏱️ ${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}
          </div>
          <button onclick="cancelPracticeSession(false)" class="px-3.5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-extrabold text-xs sm:text-sm">Thoát</button>
        </div>
      </div>

      <div id="scratchpadContainer" class="${showScratchpad ? '' : 'hidden'} notebook-card p-4 bg-amber-50/60 border-amber-300 space-y-2">
        <div class="flex items-center justify-between">
          <span class="font-black text-sm text-amber-900">📝 Giấy Nháp Đặt Tính Bằng Tay (Dùng chuột hoặc ngón tay để viết nháp — Không dùng máy tính cầm tay)</span>
          <button onclick="clearScratchpadCanvas()" class="px-3 py-1 rounded-lg bg-rose-600 text-white text-xs font-black">🗑️ Xóa sạch nháp</button>
        </div>
        <canvas id="scratchpadCanvas" class="w-full h-44 bg-white border-2 border-dashed border-amber-400 rounded-xl cursor-crosshair touch-none"></canvas>
      </div>

      ${practiceSession.passage ? `
        <div class="notebook-card p-5 sm:p-6 bg-amber-50/50 border-amber-300 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200 pb-2.5">
            <div>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-black bg-amber-500 text-white">📖 BÀI ĐỌC HIỂU</span>
              <h4 class="text-lg sm:text-xl font-black text-slate-800 mt-1">${practiceSession.passageTitle || 'Đọc thầm văn bản'}</h4>
            </div>
            <button onclick="speakText(${JSON.stringify(practiceSession.passage).replace(/"/g, '&quot;')}, 'vi')" class="btn-3d bg-sky-600 hover:bg-sky-500 text-white font-black px-4 py-2 rounded-xl text-xs sm:text-sm">
              🔊 Nghe Đọc Bài Văn
            </button>
          </div>
          <div class="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed whitespace-pre-line">${practiceSession.passage}</div>
        </div>
      ` : ''}

      <div class="space-y-4">
        ${practiceSession.questions.map((q, qIdx) => renderQuestionCard(q, qIdx)).join('')}
      </div>

      ${!practiceSession.submitted ? `
        <div class="text-center pt-2">
          <button onclick="submitPracticeQuiz(false)" class="btn-3d bg-emerald-600 hover:bg-emerald-500 text-white font-black px-8 py-4 rounded-2xl text-lg">
            ✅ Nộp Bài & Chấm Điểm Ngay
          </button>
        </div>
      ` : `
        <div class="notebook-card p-6 bg-gradient-to-r from-amber-50 to-emerald-50 border-emerald-400 text-center space-y-3">
          <div class="text-4xl">🎉</div>
          <h4 class="text-2xl font-black text-slate-800">Kết quả: ${practiceSession.score}/${practiceSession.autoCount} câu tự chấm đúng!</h4>
          <p class="text-base font-extrabold text-emerald-700">Con nhận được +${practiceSession.earnedStars} ⭐ tích lũy vào tài khoản!</p>
          <div class="flex flex-wrap justify-center gap-3 pt-2">
            <button onclick="retryCurrentPractice()" class="btn-3d bg-sky-600 hover:bg-sky-500 text-white font-black px-6 py-3 rounded-2xl">🔄 Làm Lại / Đề Mới</button>
            <button onclick="cancelPracticeSession(false)" class="btn-3d bg-slate-700 hover:bg-slate-600 text-white font-black px-6 py-3 rounded-2xl">⬅ Quay Lại</button>
          </div>
        </div>
      `}
    </div>
  `;
}

function isQuestionCorrect(q, userChoice) {
  const qType = q.type || 'mcq';
  if (qType === 'mcq') {
    return userChoice === q.answer;
  }
  if (qType === 'fill') {
    const u = normalizeAnswerText(userChoice);
    if (!u) return false;
    const accepted = Array.isArray(q.answer) ? q.answer : [q.answer];
    return accepted.some(a => normalizeAnswerText(a) === u);
  }
  if (qType === 'tf') {
    if (!userChoice || typeof userChoice !== 'object') return false;
    return q.items.every((item, idx) => userChoice[idx] === item.answer);
  }
  if (qType === 'match') {
    if (!userChoice || typeof userChoice !== 'object') return false;
    return q.left.every(l => userChoice[l.id] === q.answerMap[l.id]);
  }
  return null; // essay
}

function renderQuestionCard(q, qIdx) {
  const qType = q.type || 'mcq';
  const userChoice = practiceSession.answers[qIdx];
  const isSub = practiceSession.submitted;
  const correctness = isSub ? isQuestionCorrect(q, userChoice) : null;

  let bodyHtml = '';

  if (qType === 'mcq') {
    bodyHtml = `
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        ${q.options.map((opt, oIdx) => {
          const letter = ['A', 'B', 'C', 'D'][oIdx] || String(oIdx + 1);
          let btnStyle = 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-sky-50';
          if (!isSub) {
            if (userChoice === opt) btnStyle = 'bg-sky-600 border-sky-800 text-white shadow';
          } else {
            if (opt === q.answer) btnStyle = 'bg-emerald-600 border-emerald-800 text-white';
            else if (userChoice === opt && opt !== q.answer) btnStyle = 'bg-rose-600 border-rose-800 text-white';
            else btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
          }
          return `
            <button ${isSub ? 'disabled' : ''} onclick="selectQuizOption(${qIdx}, '${escapeAttr(opt)}')" class="p-3.5 rounded-2xl border-2 text-left font-extrabold text-sm sm:text-base transition-all flex items-center gap-3 ${btnStyle}">
              <span class="w-8 h-8 rounded-xl bg-black/10 flex items-center justify-center font-black shrink-0">${letter}</span>
              <span>${opt}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  } else if (qType === 'fill') {
    const val = typeof userChoice === 'string' ? userChoice : '';
    const displayAns = Array.isArray(q.answer) ? q.answer[0] : q.answer;
    bodyHtml = `
      <div class="flex flex-wrap items-center gap-3">
        <input ${isSub ? 'disabled' : ''} type="text" value="${escapeHtml(val)}" oninput="setFillAnswer(${qIdx}, this.value)" placeholder="${q.placeholder || 'Nhập đáp án của con...'}" class="flex-1 min-w-[200px] border-2 ${isSub ? (correctness ? 'border-emerald-500 bg-emerald-50' : 'border-rose-500 bg-rose-50') : 'border-slate-300 focus:border-sky-500'} rounded-xl px-4 py-2.5 font-black text-base outline-none" />
        ${q.unit ? `<span class="font-black text-slate-700 text-base">${q.unit}</span>` : ''}
      </div>
      ${isSub && !correctness ? `<div class="text-xs font-black text-emerald-700 mt-1">Đáp án chuẩn: ${displayAns} ${q.unit || ''}</div>` : ''}
    `;
  } else if (qType === 'tf') {
    const tfMap = userChoice || {};
    bodyHtml = `
      <div class="space-y-2">
        ${q.items.map((item, idx) => {
          const picked = tfMap[idx];
          const ok = isSub && picked === item.answer;
          return `
            <div class="p-3 rounded-xl border ${isSub ? (ok ? 'bg-emerald-50 border-emerald-300' : 'bg-rose-50 border-rose-300') : 'bg-slate-50 border-slate-200'} flex flex-wrap items-center justify-between gap-2">
              <span class="font-bold text-sm text-slate-800 flex-1">${item.label}</span>
              <div class="flex gap-2 shrink-0">
                ${['Đ', 'S'].map(flag => {
                  let cls = 'bg-white border-slate-300 text-slate-700';
                  if (!isSub && picked === flag) cls = 'bg-sky-600 border-sky-800 text-white';
                  if (isSub && item.answer === flag) cls = 'bg-emerald-600 border-emerald-800 text-white';
                  else if (isSub && picked === flag && picked !== item.answer) cls = 'bg-rose-600 border-rose-800 text-white';
                  return `<button ${isSub ? 'disabled' : ''} onclick="setTfAnswer(${qIdx}, ${idx}, '${flag}')" class="px-3.5 py-1.5 rounded-lg border-2 font-black text-xs">${flag === 'Đ' ? 'Đúng (Đ)' : 'Sai (S)'}</button>`.replace('class="', `class="${cls} `);
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else if (qType === 'match') {
    const mMap = userChoice || {};
    bodyHtml = `
      <div class="space-y-2.5">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
          <div class="space-y-2">
            <div class="text-xs font-black text-sky-800 uppercase">Cột A — Chọn cặp nối</div>
            ${q.left.map(l => {
              const picked = mMap[l.id] || '';
              const ok = isSub && picked === q.answerMap[l.id];
              return `
                <div class="p-2.5 rounded-xl bg-white border ${isSub ? (ok ? 'border-emerald-500' : 'border-rose-500') : 'border-slate-300'} flex items-center justify-between gap-2">
                  <span class="text-xs sm:text-sm font-bold text-slate-800"><strong>${l.id}.</strong> ${l.text}</span>
                  <select ${isSub ? 'disabled' : ''} onchange="setMatchAnswer(${qIdx}, '${l.id}', this.value)" class="border-2 border-slate-300 rounded-lg px-2 py-1 font-black text-xs bg-white shrink-0">
                    <option value="">-- Chọn --</option>
                    ${q.right.map(r => `<option value="${r.id}" ${picked === r.id ? 'selected' : ''}>${r.id}</option>`).join('')}
                  </select>
                </div>
              `;
            }).join('')}
          </div>
          <div class="space-y-1.5">
            <div class="text-xs font-black text-indigo-800 uppercase">Cột B — Nội dung tương ứng</div>
            ${q.right.map(r => `
              <div class="p-2.5 rounded-xl bg-indigo-50/60 border border-indigo-200 text-xs sm:text-sm font-bold text-slate-800">
                <strong class="text-indigo-700">${r.id}.</strong> ${r.text}
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  } else if (qType === 'essay') {
    const val = typeof userChoice === 'string' ? userChoice : '';
    bodyHtml = `
      <textarea ${isSub ? 'disabled' : ''} rows="3" oninput="setFillAnswer(${qIdx}, this.value)" placeholder="Con viết câu trả lời tự luận vào đây để đối chiếu với đáp án mẫu nhé..." class="w-full border-2 border-slate-300 focus:border-sky-500 rounded-2xl p-3 font-semibold text-sm outline-none">${escapeHtml(val)}</textarea>
    `;
  }

  return `
    <div class="notebook-card p-5 space-y-3">
      <div class="flex items-start justify-between gap-2">
        <div class="font-black text-base sm:text-lg text-slate-800 whitespace-pre-line">
          <span class="inline-block bg-sky-600 text-white text-xs font-black px-2.5 py-1 rounded-lg mr-2">Câu ${qIdx + 1}</span>
          ${q.form ? `<span class="inline-block bg-indigo-100 text-indigo-800 text-xs font-extrabold px-2.5 py-0.5 rounded-lg mr-2">${q.form}</span>` : ''}
          ${q.question}
        </div>
        <button onclick="speakText(${JSON.stringify(q.question).replace(/"/g, '&quot;')}, '${practiceSession.subject === 'Tiếng Anh' ? 'en' : 'vi'}')" class="p-2 rounded-xl bg-slate-100 hover:bg-sky-100 text-lg shrink-0" title="Đọc đề bài">🔊</button>
      </div>

      ${bodyHtml}

      ${isSub ? (
        qType === 'essay' ? `
          <div class="p-3.5 rounded-xl bg-indigo-50 border border-indigo-300 text-indigo-950 text-sm font-bold whitespace-pre-line">
            <strong>💡 Đáp án gợi ý / Hướng dẫn chấm:</strong>\n${q.sampleAnswer || q.explanation || ''}
          </div>
        ` : `
          <div class="p-3.5 rounded-xl ${correctness ? 'bg-emerald-50 border border-emerald-300 text-emerald-900' : 'bg-amber-50 border border-amber-300 text-amber-950'} text-sm font-bold">
            ${correctness ? '✅ Chính xác!' : `❌ Chưa đúng.`} ${q.explanation || ''}
          </div>
        `
      ) : ''}
    </div>
  `;
}

function updateFloatingTimerUI() {
  const wrap = document.getElementById('floatingQuizTimer');
  const box = document.getElementById('floatingTimerBox');
  const txt = document.getElementById('floatingTimerText');
  const hdr = document.getElementById('headerQuizTimer');
  if (!wrap) return;
  if (!practiceSession || practiceSession.submitted) {
    wrap.classList.add('hidden');
    return;
  }
  wrap.classList.remove('hidden');
  const mins = Math.floor(practiceSession.secondsLeft / 60);
  const secs = practiceSession.secondsLeft % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  if (txt) txt.textContent = formatted;
  if (hdr) hdr.textContent = `⏱️ ${formatted}`;
  if (practiceSession.secondsLeft <= 60) {
    if (box) box.className = 'bg-rose-600 border-2 border-rose-900 text-white px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2.5 font-black text-base sm:text-lg urgent-timer';
  } else {
    if (box) box.className = 'bg-amber-50 border-2 border-amber-400 text-amber-900 px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-2.5 font-black text-base sm:text-lg';
  }
}

export function launchTimedQuiz(subject, title, questions, minutes, bonusStars = 0, isWrongReview = false, extra = {}, deps) {
  clearInterval(practiceTimerInterval);
  practiceSession = {
    subject,
    title,
    questions,
    answers: {},
    secondsLeft: minutes * 60,
    totalSeconds: minutes * 60,
    warnedOneMinute: false,
    submitted: false,
    score: 0,
    autoCount: questions.filter(q => (q.type || 'mcq') !== 'essay').length,
    earnedStars: 0,
    bonusStars,
    isWrongReview,
    examId: extra.examId || null,
    passageTitle: extra.passageTitle || '',
    passage: extra.passage || '',
    retryConfig: null
  };

  speakText(`Bé có ${minutes} phút để làm bài ${subject}. Bắt đầu tính giờ nhé!`, 'vi');
  deps.renderAll();
  updateFloatingTimerUI();
  if (showScratchpad) initScratchpadCanvas();

  practiceTimerInterval = setInterval(() => {
    if (!practiceSession || practiceSession.submitted) {
      clearInterval(practiceTimerInterval);
      updateFloatingTimerUI();
      return;
    }
    practiceSession.secondsLeft--;
    updateFloatingTimerUI();

    if (practiceSession.secondsLeft === 60 && !practiceSession.warnedOneMinute) {
      practiceSession.warnedOneMinute = true;
      deps.playSound('warning');
      speakText('Chú ý! Chỉ còn 1 phút cuối cùng, bé hãy kiểm tra lại bài làm nhé!', 'vi');
      showToast('⏰ Chỉ còn 1 phút cuối cùng!', 'rose');
    }

    if (practiceSession.secondsLeft <= 0) {
      clearInterval(practiceTimerInterval);
      window.submitPracticeQuiz(true);
    }
  }, 1000);
}

export function cancelPracticeSession(silent = false, renderAll = null) {
  clearInterval(practiceTimerInterval);
  practiceSession = null;
  updateFloatingTimerUI();
  if (!silent && renderAll) renderAll();
}

function initScratchpadCanvas() {
  const canvas = document.getElementById('scratchpadCanvas');
  if (!canvas) return;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width || 600;
  canvas.height = rect.height || 176;
  const ctx = canvas.getContext('2d');
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#0284c7';

  let drawing = false;
  const getPos = (e) => {
    const r = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - r.left, y: clientY - r.top };
  };

  const start = (e) => { drawing = true; const p = getPos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y); };
  const move = (e) => { if (!drawing) return; e.preventDefault(); const p = getPos(e); ctx.lineTo(p.x, p.y); ctx.stroke(); };
  const end = () => { drawing = false; };

  canvas.onmousedown = start;
  canvas.onmousemove = move;
  canvas.onmouseup = end;
  canvas.onmouseleave = end;
  canvas.ontouchstart = start;
  canvas.ontouchmove = move;
  canvas.ontouchend = end;
}

export function registerPracticeActions(deps) {
  const { getActiveStudent, markDailyTaskCompleted, renderAll, playSound } = deps;

  window.startSubjectPractice = (subject) => {
    const st = getActiveStudent();
    const subCfg = window.appState.subjectConfig[subject] || { count: 4, minutes: 5 };
    let questions = [];

    if (st.grade === 5 && ['Khoa học', 'Lịch sử & Địa lí', 'Công nghệ'].includes(subject)) {
      const pool = OTHER5_EXAMS.filter(e => e.subject === subject).flatMap(e => e.questions.filter(q => (q.type || 'mcq') === 'mcq'));
      questions = shuffleArray(pool).slice(0, subCfg.count).map(q => ({ ...q, options: shuffleArray(q.options) }));
    } else if (st.grade === 5 && subject === 'Tin học') {
      const pool = IT5_EXAMS.flatMap(e => e.questions.filter(q => (q.type || 'mcq') === 'mcq'));
      questions = shuffleArray(pool).slice(0, subCfg.count).map(q => ({ ...q, options: shuffleArray(q.options) }));
    } else {
      questions = getSubjectQuestions(st.grade, subject, subCfg.count);
    }

    launchTimedQuiz(subject, `Luyện tập ${subject} Lớp ${st.grade}`, questions, subCfg.minutes, 0, false, {}, deps);
    setPracticeRetryConfig({ type: 'subject', subject });
  };

  window.startWeekendBossChallenge = () => {
    const st = getActiveStudent();
    const q1 = getSubjectQuestions(st.grade, 'Toán', 2);
    const q2 = getSubjectQuestions(st.grade, 'Tiếng Việt', 2);
    const q3 = getSubjectQuestions(st.grade, 'Tiếng Anh', 2);
    const q4 = getSubjectQuestions(st.grade, 'Tin học', 2);
    const combined = shuffleArray([...q1, ...q2, ...q3, ...q4]);
    launchTimedQuiz('Tổng Hợp 4 Môn', '👹 Đấu Trường Boss Cuối Tuần (8 câu)', combined, 10, 3, false, {}, deps);
    setPracticeRetryConfig({ type: 'boss' });
  };

  window.startWrongQuestionsReview = () => {
    const st = getActiveStudent();
    const list = (st.wrongQuestions || []).slice(0, 6);
    if (!list.length) return;
    const qs = list.map(q => ({ ...q, options: q.options ? shuffleArray(q.options) : undefined }));
    launchTimedQuiz('Ôn Lỗi Sai', '📕 Luyện Lại Các Câu Từng Làm Sai (+2⭐)', qs, Math.max(4, qs.length * 2), 2, true, {}, deps);
  };

  window.selectQuizOption = (qIdx, opt) => {
    if (!practiceSession || practiceSession.submitted) return;
    practiceSession.answers[qIdx] = opt;
    renderAll();
    if (showScratchpad) initScratchpadCanvas();
  };

  window.setFillAnswer = (qIdx, val) => {
    if (!practiceSession || practiceSession.submitted) return;
    practiceSession.answers[qIdx] = val;
  };

  window.setTfAnswer = (qIdx, itemIdx, flag) => {
    if (!practiceSession || practiceSession.submitted) return;
    if (!practiceSession.answers[qIdx] || typeof practiceSession.answers[qIdx] !== 'object') {
      practiceSession.answers[qIdx] = {};
    }
    practiceSession.answers[qIdx][itemIdx] = flag;
    renderAll();
    if (showScratchpad) initScratchpadCanvas();
  };

  window.setMatchAnswer = (qIdx, leftId, rightId) => {
    if (!practiceSession || practiceSession.submitted) return;
    if (!practiceSession.answers[qIdx] || typeof practiceSession.answers[qIdx] !== 'object') {
      practiceSession.answers[qIdx] = {};
    }
    practiceSession.answers[qIdx][leftId] = rightId;
  };

  window.submitPracticeQuiz = (isAutoTimeout) => {
    if (!practiceSession || practiceSession.submitted) return;
    clearInterval(practiceTimerInterval);
    practiceSession.submitted = true;
    updateFloatingTimerUI();

    const st = getActiveStudent();
    let correct = 0;
    let autoCount = 0;

    practiceSession.questions.forEach((q, idx) => {
      const qType = q.type || 'mcq';
      if (qType === 'essay') return;
      autoCount++;
      const isRight = isQuestionCorrect(q, practiceSession.answers[idx]);
      if (isRight) {
        correct++;
        if (st.wrongQuestions) {
          st.wrongQuestions = st.wrongQuestions.filter(wq => wq.question !== q.question);
        }
      } else if (qType === 'mcq') {
        if (!st.wrongQuestions) st.wrongQuestions = [];
        if (!st.wrongQuestions.some(wq => wq.question === q.question)) {
          st.wrongQuestions.unshift({
            subject: practiceSession.subject,
            question: q.question,
            options: q.options,
            answer: q.answer,
            explanation: q.explanation || '',
            addedAt: new Date().toLocaleDateString('vi-VN'),
            intervalTag: 'Ôn lại sau 1 - 3 - 7 ngày'
          });
        }
      }
    });

    const baseStars = autoCount > 0
      ? (correct === autoCount ? Math.max(2, Math.ceil(autoCount / 3)) : (correct >= Math.ceil(autoCount / 2) ? 1 : 0))
      : 1;
    const earnedStars = baseStars > 0 ? baseStars + (practiceSession.bonusStars || 0) : 0;

    practiceSession.score = correct;
    practiceSession.autoCount = autoCount;
    practiceSession.earnedStars = earnedStars;

    st.totalQuestionsAnswered = (st.totalQuestionsAnswered || 0) + autoCount;
    st.totalCorrectAnswers = (st.totalCorrectAnswers || 0) + correct;

    // Lưu vào Lịch sử bảng điểm thi thử
    if (!Array.isArray(st.examHistory)) st.examHistory = [];
    const spentSec = Math.max(1, (practiceSession.totalSeconds || 0) - Math.max(0, practiceSession.secondsLeft || 0));
    st.examHistory.unshift({
      id: 'exh_' + Date.now(),
      examId: practiceSession.examId,
      title: practiceSession.title,
      subject: practiceSession.subject,
      score: correct,
      autoCount,
      earnedStars,
      durationSec: spentSec,
      date: new Date().toLocaleDateString('vi-VN'),
      time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
    });
    st.examHistory = st.examHistory.slice(0, 50);

    markDailyTaskCompleted('quiz');

    if (earnedStars > 0) {
      st.stars += earnedStars;
      st.starLogs.unshift({
        id: 'quiz_' + Date.now(),
        delta: earnedStars,
        reason: `Hoàn thành ${practiceSession.title} (${correct}/${autoCount} câu)`,
        date: new Date().toLocaleDateString('vi-VN'),
        by: 'Hệ thống'
      });
      playSound('star');
    } else {
      playSound('wrong');
    }

    if (isAutoTimeout) {
      speakText(`Hết giờ làm bài! Hệ thống đã tự động chấm điểm. Bé làm đúng ${correct} trên ${autoCount} câu.`, 'vi');
      showToast('⏰ Hết giờ! Hệ thống đã tự động chấm điểm.', 'amber');
    } else {
      speakText(`Chúc mừng bé đã hoàn thành bài! Bé làm đúng ${correct} trên ${autoCount} câu và nhận được ${earnedStars} ngôi sao.`, 'vi');
    }

    saveStateToCloud({ studentId: st.id });
    renderAll();
  };

  window.retryCurrentPractice = () => {
    if (!practiceSession || !practiceSession.retryConfig) return;
    const cfg = practiceSession.retryConfig;
    if (cfg.type === 'subject') window.startSubjectPractice(cfg.subject);
    else if (cfg.type === 'boss') window.startWeekendBossChallenge();
    else if (cfg.type === 'scanForm') window.startScanExamPractice(cfg.formKey, cfg.count, cfg.mins, cfg.title);
    else if (cfg.type === 'officialExam') window.startOfficialExam(cfg.examId);
  };

  window.cancelPracticeSession = (silent = false) => {
    cancelPracticeSession(silent, renderAll);
  };

  window.toggleScratchpad = () => {
    showScratchpad = !showScratchpad;
    renderAll();
    if (showScratchpad) initScratchpadCanvas();
  };

  window.clearScratchpadCanvas = () => {
    const canvas = document.getElementById('scratchpadCanvas');
    if (!canvas) return;
    canvas.getContext('2d').clearRect(0, 0, canvas.width, canvas.height);
  };
}
