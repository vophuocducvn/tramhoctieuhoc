import { getSubjectQuestions } from '../../data/math5Generator.js';
import { OTHER5_EXAMS } from '../../data/other5Exams.js';
import { IT5_EXAMS } from '../../data/it5Exams.js';
import { speakText, playAudioSegment, stopAllSpeech } from '../../utils/audio.js';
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

function isQuestionAnswered(q, ans) {
  const qType = q.type || 'mcq';
  if (qType === 'mcq') return Boolean(ans);
  if (qType === 'fill' || qType === 'essay') return typeof ans === 'string' && ans.trim().length > 0;
  if (qType === 'inline-fill') return ans && typeof ans === 'object' && Object.values(ans).some(v => typeof v === 'string' && v.trim().length > 0);
  if (qType === 'tf') return ans && typeof ans === 'object' && Object.keys(ans).length > 0;
  if (qType === 'match') return ans && typeof ans === 'object' && Object.keys(ans).length > 0;
  return false;
}

export function renderPracticeTab(st) {
  if (!practiceSession) return '';

  const mins = Math.floor(practiceSession.secondsLeft / 60);
  const secs = practiceSession.secondsLeft % 60;
  const isUrgent = practiceSession.secondsLeft <= 60 && !practiceSession.submitted;
  const totalQs = practiceSession.questions.length;
  const curIdx = practiceSession.currentIdx || 0;
  const viewMode = practiceSession.submitted ? 'all' : (practiceSession.viewMode || 'single');

  const renderStructuredExamBody = () => {
    let lastPart = '';
    let lastTask = '';
    const blocks = [];
    practiceSession.questions.forEach((q, qIdx) => {
      if (q.part && q.part !== lastPart) {
        lastPart = q.part;
        lastTask = '';
        blocks.push(`
          <div class="mt-4 first:mt-0 px-4 py-3 rounded-2xl bg-gradient-to-r from-indigo-700 to-sky-700 text-white shadow-sm flex flex-wrap items-center justify-between gap-2">
            <span class="font-black text-sm sm:text-base tracking-wide uppercase">📋 ${escapeHtml(q.part)}</span>
            ${q.partNote ? `<span class="text-xs font-bold bg-white/20 px-2.5 py-0.5 rounded-lg">${escapeHtml(q.partNote)}</span>` : ''}
          </div>
        `);
      }
      if (q.taskTitle && q.taskTitle !== lastTask) {
        lastTask = q.taskTitle;
        blocks.push(`
          <div class="px-4 py-2.5 rounded-xl bg-sky-50 border-2 border-sky-200 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="font-black text-sm text-sky-900">${escapeHtml(q.taskTitle)}</div>
              ${q.taskInstruction ? `<div class="text-xs font-bold text-slate-600 mt-0.5">${escapeHtml(q.taskInstruction)}</div>` : ''}
            </div>
            ${q.audioClip ? `
              <div class="flex items-center gap-1.5 shrink-0">
                <button onclick="playExamAudioClip('${escapeAttr(q.audioClip.src)}', ${q.audioClip.start || 0}, ${q.audioClip.end || 'null'})" class="btn-3d bg-indigo-600 hover:bg-indigo-500 text-white font-black px-3.5 py-2 rounded-xl text-xs">
                  🔊 ${escapeHtml(q.audioClip.label || (practiceSession.subject === 'Tiếng Anh' ? 'Listen (Audio)' : 'Nghe bài nghe'))}
                </button>
                <button onclick="stopExamAudioClip()" class="px-2.5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-black text-xs" title="Stop">⏹</button>
              </div>
            ` : q.audioScript ? `
              <button onclick="speakText(${JSON.stringify(q.audioScript).replace(/"/g, '&quot;')}, 'en')" class="btn-3d bg-indigo-600 hover:bg-indigo-500 text-white font-black px-3.5 py-2 rounded-xl text-xs shrink-0">
                🔊 ${practiceSession.subject === 'Tiếng Anh' ? 'Listen (Audio)' : 'Nghe bài nghe (Audio)'}
              </button>
            ` : ''}
          </div>
        `);
      }
      blocks.push(renderQuestionCard(q, qIdx, viewMode));
    });

    if (practiceSession.speakingNote) {
      blocks.push(`
        <div class="notebook-card p-5 bg-gradient-to-r from-purple-50 to-indigo-50 border-purple-300 space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span class="px-3 py-1 rounded-full text-xs font-black bg-purple-600 text-white">🗣️ ${practiceSession.subject === 'Tiếng Anh' ? 'SPEAKING SECTION (PRACTICE WITH TEACHER / PARENT)' : 'PHẦN NÓI (SPEAKING — LUYỆN CÙNG BA MẸ / GIÁO VIÊN)'}</span>
          </div>
          <div class="text-xs sm:text-sm font-bold text-slate-800 whitespace-pre-line leading-relaxed">${escapeHtml(practiceSession.speakingNote)}</div>
        </div>
      `);
    }
    return blocks.join('');
  };

  const questionAreaHtml = viewMode === 'single'
    ? `
      <div class="space-y-4">
        ${renderQuestionCard(practiceSession.questions[curIdx], curIdx, viewMode)}

        <!-- Step-by-step Navigation Bar -->
        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <button ${curIdx === 0 ? 'disabled' : ''} onclick="goToQuizQuestion(${curIdx - 1})" class="btn-3d px-5 py-3 rounded-2xl font-black text-sm ${curIdx === 0 ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-white border-2 border-slate-300 text-slate-800 hover:bg-slate-50'}">
            ⬅ Câu trước
          </button>

          ${curIdx < totalQs - 1 ? `
            <button onclick="goToQuizQuestion(${curIdx + 1})" class="btn-3d bg-sky-600 hover:bg-sky-500 text-white font-black px-6 py-3 rounded-2xl text-sm">
              Câu tiếp (${curIdx + 2}/${totalQs}) ➔
            </button>
          ` : `
            <button onclick="submitPracticeQuiz(false)" class="btn-3d bg-emerald-600 hover:bg-emerald-500 text-white font-black px-7 py-3 rounded-2xl text-base">
              ✅ Nộp Bài & Chấm Điểm
            </button>
          `}
        </div>
      </div>
    `
    : `
      <div class="space-y-4">
        ${renderStructuredExamBody()}
        ${!practiceSession.submitted ? `
          <div class="text-center pt-2">
            <button onclick="submitPracticeQuiz(false)" class="btn-3d bg-emerald-600 hover:bg-emerald-500 text-white font-black px-8 py-4 rounded-2xl text-lg">
              ✅ Nộp Bài & Chấm Điểm Ngay
            </button>
          </div>
        ` : ''}
      </div>
    `;

  const passageHtml = practiceSession.passage ? `
    <div class="notebook-card p-5 bg-amber-50/70 border-amber-300 space-y-3 lg:sticky lg:top-20 lg:max-h-[75vh] lg:overflow-y-auto">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-amber-200 pb-2.5">
        <div>
          <span class="px-2.5 py-0.5 rounded-full text-xs font-black bg-amber-500 text-white">📖 BÀI ĐỌC</span>
          <h4 class="text-base sm:text-lg font-black text-slate-800 mt-1">${practiceSession.passageTitle || 'Đọc thầm văn bản'}</h4>
        </div>
        <button onclick="speakText(${JSON.stringify(practiceSession.passage).replace(/"/g, '&quot;')}, 'vi')" class="btn-3d bg-sky-600 hover:bg-sky-500 text-white font-black px-3.5 py-2 rounded-xl text-xs">
          🔊 Nghe Đọc
        </button>
      </div>
      <div class="text-sm sm:text-base font-semibold text-slate-800 leading-relaxed whitespace-pre-line">${practiceSession.passage}</div>
    </div>
  ` : '';

  return `
    <div class="space-y-4">
      <!-- Focus Mode Header Bar -->
      <div class="notebook-card p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 ${isUrgent ? 'bg-rose-50 border-rose-500' : 'bg-white border-sky-300'}">
        <div class="flex items-center gap-2.5">
          <button onclick="cancelPracticeSession(false)" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs sm:text-sm">⬅ Thoát</button>
          <div>
            <span class="text-[11px] font-black px-2 py-0.5 rounded-full bg-sky-100 text-sky-800">${practiceSession.subject}</span>
            <h3 class="text-sm sm:text-lg font-black text-slate-800 leading-tight mt-0.5">${practiceSession.title}</h3>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-2">
          ${!practiceSession.submitted ? `
            <button onclick="toggleQuizViewMode()" class="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs">
              ${viewMode === 'single' ? '📜 Xem tất cả' : '🎯 Từng câu một'}
            </button>
          ` : ''}
          <button onclick="toggleScratchpad()" class="px-3 py-2 rounded-xl bg-indigo-100 hover:bg-indigo-200 text-indigo-900 font-extrabold text-xs border border-indigo-200">
            ✏️ ${showScratchpad ? 'Ẩn Nháp' : 'Giấy Nháp'}
          </button>
          <div id="headerQuizTimer" class="px-3.5 py-2 rounded-xl border-2 ${isUrgent ? 'bg-rose-600 text-white border-rose-800' : 'bg-amber-50 text-amber-800 border-amber-300'} font-black text-sm sm:text-base">
            ⏱️ ${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}
          </div>
        </div>
      </div>

      <!-- Question Progress Dots -->
      ${!practiceSession.submitted ? `
        <div class="bg-white/90 px-4 py-2.5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap items-center gap-1.5">
            ${practiceSession.questions.map((q, idx) => {
              const answered = isQuestionAnswered(q, practiceSession.answers[idx]);
              const isCur = viewMode === 'single' && idx === curIdx;
              const cls = isCur
                ? 'bg-sky-600 text-white ring-2 ring-sky-300 scale-110'
                : answered
                ? 'bg-emerald-500 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200';
              return `<button onclick="goToQuizQuestion(${idx})" class="w-8 h-8 rounded-xl font-black text-xs transition-all ${cls}">${idx + 1}</button>`;
            }).join('')}
          </div>
          <button onclick="submitPracticeQuiz(false)" class="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-4 py-1.5 rounded-xl text-xs">
            ✅ Nộp Bài
          </button>
        </div>
      ` : `
        <div class="notebook-card p-6 bg-gradient-to-r from-amber-50 to-emerald-50 border-emerald-400 text-center space-y-3">
          <div class="text-4xl">🎉</div>
          <h4 class="text-2xl font-black text-slate-800">Kết quả: ${practiceSession.score}/${practiceSession.autoCount} câu đúng!</h4>
          <p class="text-base font-extrabold text-emerald-700">Con nhận được +${practiceSession.earnedStars} ⭐ tích lũy vào tài khoản!</p>
          <div class="flex flex-wrap justify-center gap-3 pt-2">
            <button onclick="retryCurrentPractice()" class="btn-3d bg-sky-600 hover:bg-sky-500 text-white font-black px-6 py-3 rounded-2xl">🔄 Làm Lại / Đề Mới</button>
            <button onclick="cancelPracticeSession(false)" class="btn-3d bg-slate-700 hover:bg-slate-600 text-white font-black px-6 py-3 rounded-2xl">⬅ Chọn Đề Khác</button>
          </div>
        </div>
      `}

      <!-- Touch Scratchpad -->
      <div id="scratchpadContainer" class="${showScratchpad ? '' : 'hidden'} notebook-card p-4 bg-amber-50/60 border-amber-300 space-y-2">
        <div class="flex items-center justify-between">
          <span class="font-black text-xs sm:text-sm text-amber-900">📝 Giấy Nháp Vẽ Tay (Dùng chuột hoặc ngón tay để tính nhẩm)</span>
          <button onclick="clearScratchpadCanvas()" class="px-3 py-1 rounded-lg bg-rose-600 text-white text-xs font-black">🗑️ Xóa nháp</button>
        </div>
        <canvas id="scratchpadCanvas" class="w-full h-44 bg-white border-2 border-dashed border-amber-400 rounded-xl cursor-crosshair touch-none"></canvas>
      </div>

      <!-- Split-Screen for Reading Passage OR Centered Question Area -->
      ${practiceSession.passage ? `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div class="lg:col-span-5">${passageHtml}</div>
          <div class="lg:col-span-7">${questionAreaHtml}</div>
        </div>
      ` : `
        <div class="max-w-4xl mx-auto">${questionAreaHtml}</div>
      `}
    </div>
  `;
}

function isQuestionCorrect(q, userChoice) {
  const qType = q.type || 'mcq';
  if (qType === 'mcq') return userChoice === q.answer;
  if (qType === 'fill') {
    const u = normalizeAnswerText(userChoice);
    if (!u) return false;
    const accepted = Array.isArray(q.answer) ? q.answer : [q.answer];
    return accepted.some(a => normalizeAnswerText(a) === u);
  }
  if (qType === 'inline-fill') {
    if (!userChoice || typeof userChoice !== 'object') return false;
    const keys = Object.keys(q.blanks || {});
    if (keys.length === 0) return false;
    return keys.every(k => {
      const u = normalizeAnswerText(userChoice[k]);
      if (!u) return false;
      const b = q.blanks[k];
      const accepted = Array.isArray(b.answer) ? b.answer : [b.answer];
      return accepted.some(a => normalizeAnswerText(a) === u);
    });
  }
  if (qType === 'tf') {
    if (!userChoice || typeof userChoice !== 'object') return false;
    return q.items.every((item, idx) => userChoice[idx] === item.answer);
  }
  if (qType === 'match') {
    if (!userChoice || typeof userChoice !== 'object') return false;
    return q.left.every(l => userChoice[l.id] === q.answerMap[l.id]);
  }
  return null;
}

function renderInlineFillLine(rawText, q, qIdx, userMap, isSub) {
  const escaped = escapeHtml(rawText);
  return escaped
    .replace(/\{\{ex:([^}]+)\}\}/g, '<span class="text-rose-600 font-black italic underline decoration-rose-300 underline-offset-4 px-1">$1</span>')
    .replace(/\{\{([a-zA-Z0-9_]+)\}\}/g, (_, key) => {
      const b = (q.blanks && q.blanks[key]) || { answer: '' };
      const val = typeof userMap[key] === 'string' ? userMap[key] : '';
      const accepted = Array.isArray(b.answer) ? b.answer : [b.answer];
      const ok = isSub && accepted.some(a => normalizeAnswerText(a) === normalizeAnswerText(val));
      const borderCls = isSub
        ? (ok ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : 'border-rose-500 bg-rose-50 text-rose-900')
        : 'border-sky-400 bg-white focus:border-indigo-600 text-slate-900';
      const ph = b.placeholder || '...';
      const widthStyle = b.widthCh ? `style="width: ${Math.max(2.4, b.widthCh * 1.05 + 1.2).toFixed(1)}ch"` : '';
      const sizeCls = b.widthCh
        ? 'px-1.5 py-0.5 mx-0.5 tracking-widest text-base sm:text-xl'
        : 'w-28 sm:w-36 mx-1 px-2.5 py-1 text-sm sm:text-base';
      const maxLenAttr = b.maxLength ? `maxlength="${b.maxLength}"` : '';
      const inputHtml = `<input ${isSub ? 'disabled' : ''} ${maxLenAttr} ${widthStyle} autocapitalize="none" autocomplete="off" spellcheck="false" type="text" value="${escapeHtml(val)}" oninput="setInlineFillAnswer(${qIdx}, '${escapeAttr(key)}', this.value)" placeholder="${escapeAttr(ph)}" class="inline-block ${sizeCls} border-b-2 border-t border-x rounded-lg font-black text-center outline-none align-baseline ${borderCls}" />`;
      if (isSub && !ok) {
        return `${inputHtml}<span class="inline-block text-xs font-black text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded ml-1">✓ ${escapeHtml(accepted[0])}</span>`;
      }
      return inputHtml;
    });
}

function renderQuestionCard(q, qIdx, viewMode = 'single') {
  const qType = q.type || 'mcq';
  const userChoice = practiceSession.answers[qIdx];
  const isSub = practiceSession.submitted;
  const correctness = isSub ? isQuestionCorrect(q, userChoice) : null;

  let bodyHtml = '';

  if (qType === 'mcq') {
    const hasOptImages = Array.isArray(q.optionImages) && q.optionImages.length > 0;
    bodyHtml = `
      <div class="grid grid-cols-1 ${hasOptImages ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} gap-3">
        ${q.options.map((opt, oIdx) => {
          const letter = ['A', 'B', 'C', 'D'][oIdx] || String(oIdx + 1);
          const optImg = hasOptImages ? q.optionImages[oIdx] : null;
          let btnStyle = 'bg-slate-50 border-slate-300 text-slate-800 hover:bg-sky-50';
          if (!isSub) {
            if (userChoice === opt) btnStyle = 'bg-sky-600 border-sky-800 text-white shadow';
          } else {
            if (opt === q.answer) btnStyle = 'bg-emerald-600 border-emerald-800 text-white';
            else if (userChoice === opt && opt !== q.answer) btnStyle = 'bg-rose-600 border-rose-800 text-white';
            else btnStyle = 'bg-slate-50 border-slate-200 text-slate-400';
          }
          return `
            <button ${isSub ? 'disabled' : ''} onclick="selectQuizOption(${qIdx}, ${oIdx})" class="p-3.5 rounded-2xl border-2 text-left font-extrabold text-sm sm:text-base transition-all flex ${optImg ? 'flex-col items-center text-center gap-2' : 'items-center gap-3'} ${btnStyle}">
              <span class="w-9 h-9 rounded-xl bg-black/10 flex items-center justify-center font-black shrink-0">${letter}</span>
              ${optImg ? `<img src="${optImg}" alt="${escapeAttr(opt)}" class="w-28 h-24 object-contain rounded-xl bg-white p-1 border border-slate-200" />` : ''}
              <span>${opt}</span>
            </button>
          `;
        }).join('')}
      </div>
    `;
  } else if (qType === 'fill') {
    const val = typeof userChoice === 'string' ? userChoice : '';
    const displayAns = Array.isArray(q.answer) ? q.answer[0] : q.answer;
    const isEn = practiceSession.subject === 'Tiếng Anh';
    bodyHtml = `
      <div class="flex flex-wrap items-center gap-3">
        <input ${isSub ? 'disabled' : ''} type="text" value="${escapeHtml(val)}" oninput="setFillAnswer(${qIdx}, this.value)" placeholder="${q.placeholder || (isEn ? 'Type your answer...' : 'Nhập đáp án của con...')}" class="flex-1 min-w-[200px] border-2 ${isSub ? (correctness ? 'border-emerald-500 bg-emerald-50' : 'border-rose-500 bg-rose-50') : 'border-slate-300 focus:border-sky-500'} rounded-xl px-4 py-3 font-black text-base outline-none" />
        ${q.unit ? `<span class="font-black text-slate-700 text-base">${q.unit}</span>` : ''}
      </div>
      ${isSub && !correctness ? `<div class="text-xs font-black text-emerald-700 mt-1">${isEn ? 'Correct answer:' : 'Đáp án chuẩn:'} ${displayAns} ${q.unit || ''}</div>` : ''}
    `;
  } else if (qType === 'inline-fill') {
    const userMap = (userChoice && typeof userChoice === 'object') ? userChoice : {};
    const wordBankHtml = Array.isArray(q.wordBank) && q.wordBank.length > 0 ? `
      <div class="p-3 rounded-xl border-2 border-sky-600 bg-sky-50/90 shadow-sm">
        <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-2 text-center">
          ${q.wordBank.map(w => `<span class="px-2 py-1.5 rounded-lg bg-white border border-sky-200 font-black text-sm text-sky-700 shadow-xs">${escapeHtml(w)}</span>`).join('')}
        </div>
      </div>
    ` : '';
    const lineTextCls = q.letterFill
      ? 'text-xl sm:text-2xl font-black text-slate-900 tracking-wider leading-relaxed text-center whitespace-pre-wrap'
      : 'text-sm sm:text-base font-bold text-slate-800 leading-loose';
    const linesHtml = (q.lines || []).map(line => {
      const txt = typeof line === 'string' ? line : line.text;
      return `<div class="${lineTextCls}">${renderInlineFillLine(txt, q, qIdx, userMap, isSub)}</div>`;
    }).join('');
    bodyHtml = `
      <div class="space-y-4">
        ${wordBankHtml}
        <div class="p-4 rounded-2xl bg-slate-50/80 border border-slate-200 space-y-2.5">
          ${linesHtml}
        </div>
      </div>
    `;
  } else if (qType === 'tf') {
    const tfMap = userChoice || {};
    const isEn = practiceSession.subject === 'Tiếng Anh';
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
                  const lbl = isEn ? (flag === 'Đ' ? 'True' : 'False') : (flag === 'Đ' ? 'Đúng (Đ)' : 'Sai (S)');
                  return `<button ${isSub ? 'disabled' : ''} onclick="setTfAnswer(${qIdx}, ${idx}, '${flag}')" class="${cls} px-3.5 py-1.5 rounded-lg border-2 font-black text-xs">${lbl}</button>`;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  } else if (qType === 'match') {
    const mMap = userChoice || {};
    const isEn = practiceSession.subject === 'Tiếng Anh';
    bodyHtml = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
        <div class="space-y-2">
          <div class="text-xs font-black text-sky-800 uppercase">${isEn ? 'Column A — Match' : 'Cột A — Chọn cặp nối'}</div>
          ${q.left.map(l => {
            const picked = mMap[l.id] || '';
            const ok = isSub && picked === q.answerMap[l.id];
            return `
              <div class="p-2.5 rounded-xl bg-white border ${isSub ? (ok ? 'border-emerald-500' : 'border-rose-500') : 'border-slate-300'} flex items-center justify-between gap-2">
                <span class="text-xs sm:text-sm font-bold text-slate-800"><strong>${l.id}.</strong> ${l.text}</span>
                <select ${isSub ? 'disabled' : ''} onchange="setMatchAnswer(${qIdx}, '${l.id}', this.value)" class="border-2 border-slate-300 rounded-lg px-2 py-1 font-black text-xs bg-white shrink-0">
                  <option value="">${isEn ? '-- Select --' : '-- Chọn --'}</option>
                  ${q.right.map(r => `<option value="${r.id}" ${picked === r.id ? 'selected' : ''}>${r.id}</option>`).join('')}
                </select>
              </div>
            `;
          }).join('')}
        </div>
        <div class="space-y-1.5">
          <div class="text-xs font-black text-indigo-800 uppercase">${isEn ? 'Column B — Answers' : 'Cột B — Nội dung'}</div>
          ${q.right.map(r => `
            <div class="p-2.5 rounded-xl bg-indigo-50/60 border border-indigo-200 text-xs sm:text-sm font-bold text-slate-800">
              <strong class="text-indigo-700">${r.id}.</strong> ${r.text}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  } else if (qType === 'essay') {
    const val = typeof userChoice === 'string' ? userChoice : '';
    bodyHtml = `
      <textarea ${isSub ? 'disabled' : ''} rows="3" oninput="setFillAnswer(${qIdx}, this.value)" placeholder="Con viết câu trả lời tự luận vào đây để đối chiếu với đáp án mẫu nhé..." class="w-full border-2 border-slate-300 focus:border-sky-500 rounded-2xl p-3 font-semibold text-sm outline-none">${escapeHtml(val)}</textarea>
    `;
  }

  const mediaHtml = `
    ${q.image ? `
      <div class="flex flex-wrap justify-center gap-3 bg-slate-50 p-3 rounded-2xl border border-slate-200">
        ${(Array.isArray(q.image) ? q.image : [q.image]).map((im, idx) => {
          const src = typeof im === 'string' ? im : im.src;
          const cap = typeof im === 'string' ? '' : (im.caption || '');
          return `
            <div class="flex flex-col items-center gap-1">
              <img src="${src}" alt="${escapeAttr(cap || `Hình minh họa ${idx + 1}`)}" class="max-h-44 rounded-xl bg-white p-1.5 border border-slate-200 object-contain" />
              ${cap ? `<span class="text-xs font-black text-slate-600">${escapeHtml(cap)}</span>` : ''}
            </div>
          `;
        }).join('')}
      </div>
    ` : ''}
    ${Array.isArray(q.images) && q.images.length > 0 ? `
      <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5 bg-slate-50 p-3 rounded-2xl border border-slate-200">
        ${q.images.map(im => `
          <div class="p-2 rounded-xl bg-white border border-slate-200 flex flex-col items-center gap-1.5 text-center">
            <span class="px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800 font-black text-xs">${escapeHtml(im.label)}</span>
            <img src="${im.src}" alt="${escapeAttr(im.label)}" class="h-24 w-full object-contain" />
          </div>
        `).join('')}
      </div>
    ` : ''}
  `;

  return `
    <div class="notebook-card p-5 sm:p-6 space-y-4">
      ${viewMode === 'single' && (q.part || q.taskTitle) ? `
        <div class="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
          <div class="flex flex-wrap items-center gap-1.5">
            ${q.part ? `<span class="px-2.5 py-0.5 rounded-lg bg-indigo-600 text-white text-xs font-black">${escapeHtml(q.part)}</span>` : ''}
            ${q.taskTitle ? `<span class="px-2.5 py-0.5 rounded-lg bg-sky-100 text-sky-900 text-xs font-black">${escapeHtml(q.taskTitle)}</span>` : ''}
          </div>
          ${q.audioClip ? `
            <div class="flex items-center gap-1.5">
              <button onclick="playExamAudioClip('${escapeAttr(q.audioClip.src)}', ${q.audioClip.start || 0}, ${q.audioClip.end || 'null'})" class="px-3 py-1 rounded-lg bg-indigo-100 hover:bg-indigo-200 text-indigo-900 font-black text-xs">
                🔊 ${escapeHtml(q.audioClip.label || (practiceSession.subject === 'Tiếng Anh' ? 'Listen (Audio)' : 'Nghe bài nghe'))}
              </button>
              <button onclick="stopExamAudioClip()" class="px-2 py-1 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 font-black text-xs" title="Stop">⏹</button>
            </div>
          ` : q.audioScript ? `
            <button onclick="speakText(${JSON.stringify(q.audioScript).replace(/"/g, '&quot;')}, 'en')" class="px-3 py-1 rounded-lg bg-indigo-100 hover:bg-indigo-200 text-indigo-900 font-black text-xs">
              🔊 ${practiceSession.subject === 'Tiếng Anh' ? 'Listen (Audio)' : 'Nghe bài nghe'}
            </button>
          ` : ''}
        </div>
      ` : ''}

      <div class="flex items-start justify-between gap-2">
        <div class="font-black text-base sm:text-lg text-slate-800 whitespace-pre-line leading-snug">
          <span class="inline-block bg-sky-600 text-white text-xs font-black px-2.5 py-1 rounded-lg mr-2">${practiceSession.subject === 'Tiếng Anh' ? 'Q' : 'Câu'} ${qIdx + 1}/${practiceSession.questions.length}</span>
          ${q.form ? `<span class="inline-block bg-indigo-100 text-indigo-800 text-xs font-extrabold px-2.5 py-0.5 rounded-lg mr-2">${q.form}</span>` : ''}
          ${q.question}
        </div>
        ${q.questionAudioClip ? `
          <div class="flex items-center gap-1 shrink-0">
            <button onclick="playExamAudioClip('${escapeAttr(q.questionAudioClip.src)}', ${q.questionAudioClip.start || 0}, ${q.questionAudioClip.end || 'null'})" class="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-black text-xs shrink-0" title="Listen to this question">
              🔊 ${escapeHtml(q.questionAudioClip.label || 'Listen')}
            </button>
            <button onclick="stopExamAudioClip()" class="px-2 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-black text-xs" title="Stop">⏹</button>
          </div>
        ` : ''}
      </div>

      ${mediaHtml}

      ${bodyHtml}

      ${isSub ? (
        qType === 'essay' ? `
          <div class="p-3.5 rounded-xl bg-indigo-50 border border-indigo-300 text-indigo-950 text-sm font-bold whitespace-pre-line">
            <strong>💡 Đáp án gợi ý:</strong>\n${q.sampleAnswer || q.explanation || ''}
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
    if (box) box.className = 'bg-rose-600 border-2 border-rose-900 text-white px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 font-black text-base urgent-timer';
  } else {
    if (box) box.className = 'bg-amber-50 border-2 border-amber-400 text-amber-900 px-4 py-2 rounded-2xl shadow-xl flex items-center gap-2 font-black text-base';
  }
}

function shuffleQuestionOptions(q) {
  if (!q || (q.type || 'mcq') !== 'mcq' || !Array.isArray(q.options) || q.options.length <= 1) {
    return q ? { ...q } : q;
  }
  const hasPositionalOpt = q.options.some(o =>
    /cả\s*[a-d]\s*(và|,)\s*[a-d]|tất\s*cả\s*(các\s*)?(đáp\s*án|phương\s*án|ý\s*trên)|all\s+of\s+the\s+above|both\s+[a-d]\s+and\s+[a-d]/i.test(String(o || ''))
  );
  const isBareLetterOpts = q.options.every(o => /^(?:Picture\s+)?[A-D]\.?$/i.test(String(o || '').trim()));
  if (hasPositionalOpt || isBareLetterOpts) {
    return { ...q };
  }
  if (Array.isArray(q.optionImages) && q.optionImages.length === q.options.length) {
    const pairs = shuffleArray(q.options.map((opt, idx) => ({ opt, img: q.optionImages[idx] })));
    return {
      ...q,
      options: pairs.map(p => p.opt),
      optionImages: pairs.map(p => p.img)
    };
  }
  return {
    ...q,
    options: shuffleArray(q.options)
  };
}

function prepareRandomizedQuestions(questions, extra = {}) {
  const list = Array.isArray(questions) ? questions : [];
  if (!extra.examId) {
    return shuffleArray(list).map(shuffleQuestionOptions);
  }

  // Với đề thi thử có cấu trúc PART/Task: giữ nguyên thứ tự các phần Nghe (có audioClip/Listening) để khớp file audio,
  // còn các nhóm câu hỏi độc lập (như Trắc nghiệm Toán, Tiếng Việt, Tin, Khoa, Sử-Địa, Công nghệ...) sẽ xáo trộn thứ tự câu trong nhóm,
  // đồng thời xáo trộn ngẫu nhiên đáp án A/B/C/D cho TẤT CẢ câu hỏi trắc nghiệm.
  const groups = [];
  for (const q of list) {
    const key = `${q.part || ''}||${q.taskTitle || ''}`;
    const last = groups[groups.length - 1];
    if (last && last.key === key) {
      last.items.push(q);
    } else {
      groups.push({ key, items: [q] });
    }
  }

  const result = [];
  for (const g of groups) {
    const hasAudio = g.items.some(q => q.audioClip || q.questionAudioClip || q.audioScript);
    const isListeningOrSequence = g.items.some(q =>
      /listening|nghe/i.test(String(q.part || '')) ||
      /listen|nghe/i.test(String(q.taskTitle || '')) ||
      /Task\s*[1-4]\s*\(/i.test(String(q.form || ''))
    );
    const shouldShuffleGroup = g.items.length > 1 && !hasAudio && !isListeningOrSequence;
    const ordered = shouldShuffleGroup ? shuffleArray(g.items) : g.items;
    for (const q of ordered) {
      result.push(shuffleQuestionOptions(q));
    }
  }
  return result;
}

export function launchTimedQuiz(subject, title, questions, minutes, bonusStars = 0, isWrongReview = false, extra = {}, deps) {
  clearInterval(practiceTimerInterval);
  const randomizedQuestions = prepareRandomizedQuestions(questions, extra);
  practiceSession = {
    subject,
    title,
    questions: randomizedQuestions,
    answers: {},
    currentIdx: 0,
    viewMode: extra.examId ? 'all' : 'single',
    secondsLeft: minutes * 60,
    totalSeconds: minutes * 60,
    warnedOneMinute: false,
    submitted: false,
    score: 0,
    autoCount: randomizedQuestions.filter(q => (q.type || 'mcq') !== 'essay').length,
    earnedStars: 0,
    bonusStars,
    isWrongReview,
    examId: extra.examId || null,
    passageTitle: extra.passageTitle || '',
    passage: extra.passage || '',
    speakingNote: extra.speakingNote || null,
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
  if (window.appState.activeTab === 'practice') {
    window.appState.activeTab = 'exambank';
  }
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

  window.goToQuizQuestion = (idx) => {
    if (!practiceSession) return;
    practiceSession.currentIdx = Math.max(0, Math.min(practiceSession.questions.length - 1, idx));
    practiceSession.viewMode = 'single';
    renderAll();
    if (showScratchpad) initScratchpadCanvas();
  };

  window.toggleQuizViewMode = () => {
    if (!practiceSession) return;
    practiceSession.viewMode = practiceSession.viewMode === 'single' ? 'all' : 'single';
    renderAll();
    if (showScratchpad) initScratchpadCanvas();
  };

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

    window.appState.activeTab = 'practice';
    launchTimedQuiz(subject, `Luyện nhanh ${subject} Lớp ${st.grade}`, questions, subCfg.minutes, 0, false, {}, deps);
    setPracticeRetryConfig({ type: 'subject', subject });
  };

  window.startWeekendBossChallenge = () => {
    const st = getActiveStudent();
    const q1 = getSubjectQuestions(st.grade, 'Toán', 2);
    const q2 = getSubjectQuestions(st.grade, 'Tiếng Việt', 2);
    const q3 = getSubjectQuestions(st.grade, 'Tiếng Anh', 2);
    const q4 = getSubjectQuestions(st.grade, 'Tin học', 2);
    const combined = shuffleArray([...q1, ...q2, ...q3, ...q4]);
    window.appState.activeTab = 'practice';
    launchTimedQuiz('Tổng Hợp 4 Môn', '👹 Đấu Trường Boss Cuối Tuần (8 câu)', combined, 10, 3, false, {}, deps);
    setPracticeRetryConfig({ type: 'boss' });
  };

  window.selectQuizOption = (qIdx, optOrIdx) => {
    if (!practiceSession || practiceSession.submitted) return;
    const q = practiceSession.questions?.[qIdx];
    const opt = (typeof optOrIdx === 'number' && q?.options) ? q.options[optOrIdx] : optOrIdx;
    practiceSession.answers[qIdx] = opt;
    renderAll();
    if (showScratchpad) initScratchpadCanvas();
  };

  window.setFillAnswer = (qIdx, val) => {
    if (!practiceSession || practiceSession.submitted) return;
    practiceSession.answers[qIdx] = val;
  };

  window.setInlineFillAnswer = (qIdx, key, val) => {
    if (!practiceSession || practiceSession.submitted) return;
    if (!practiceSession.answers[qIdx] || typeof practiceSession.answers[qIdx] !== 'object') {
      practiceSession.answers[qIdx] = {};
    }
    practiceSession.answers[qIdx][key] = val;
  };

  window.playExamAudioClip = (src, startSec, endSec) => {
    playAudioSegment(src, { startSec: Number(startSec) || 0, endSec: endSec != null ? Number(endSec) : null });
  };

  window.stopExamAudioClip = () => {
    stopAllSpeech();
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
