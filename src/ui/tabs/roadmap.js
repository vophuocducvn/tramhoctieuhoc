import { CURRICULUM_DATA } from '../../data/curriculum.js';
import { speakText, stopAllSpeech, fallbackAudioEl } from '../../utils/audio.js';
import { showToast, escapeAttr } from '../../utils/helpers.js';
import { saveStateToCloud } from '../../firebase/sync.js';

let selectedTopicIdx = 0;
let topicFilterSubject = 'ALL';
let lecturePlaying = false;
let lectureProgress = 0;
let lectureAnimTimer = null;
let commaDemoMode = 'mul10'; // 'orig' | 'mul10' | 'mul100' | 'div10' | 'div0001'

function renderInteractiveCommaWidget() {
  const modes = [
    { id: 'orig', label: 'Số gốc: 6,27', result: '6,27', note: 'Số ban đầu' },
    { id: 'mul10', label: '× 10', result: '62,7', note: '➡️ Phẩy nhảy sang PHẢI 1 bước' },
    { id: 'mul100', label: '× 100', result: '627', note: '➡️ Phẩy nhảy sang PHẢI 2 bước' },
    { id: 'div0001', label: ': 0,001', result: '6270', note: '➡️ Phẩy nhảy PHẢI 3 bước (thêm số 0)' },
    { id: 'div10', label: ': 10', result: '0,627', note: '⬅️ Phẩy nhảy sang TRÁI 1 bước' }
  ];
  const active = modes.find(m => m.id === commaDemoMode) || modes[1];
  const chars = active.result.split('');

  return `
    <div class="p-4 rounded-2xl bg-gradient-to-r from-indigo-50 via-white to-sky-50 border-2 border-indigo-200 space-y-3">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-black text-indigo-800 uppercase">🎮 Thử Bấm Xem Dấu Phẩy Nhảy (Từ số 6,27)</span>
        <span class="text-xs font-black text-rose-600">${active.note}</span>
      </div>
      <div class="flex flex-wrap justify-center gap-1.5 py-2">
        ${chars.map(ch => ch === ','
          ? `<span class="w-8 h-12 rounded-xl bg-rose-600 text-white font-black text-3xl flex items-center justify-center shadow-md animate-bounce">,</span>`
          : `<span class="w-11 h-12 rounded-xl bg-white border-2 border-sky-400 text-sky-900 font-black text-2xl flex items-center justify-center shadow-sm">${ch}</span>`
        ).join('')}
      </div>
      <div class="flex flex-wrap justify-center gap-2">
        ${modes.map(m => `
          <button onclick="setCommaDemoMode('${m.id}')" class="px-3 py-1.5 rounded-xl font-black text-xs transition-all ${commaDemoMode === m.id ? 'bg-indigo-600 text-white shadow' : 'bg-white border border-slate-300 text-slate-700 hover:bg-indigo-50'}">
            ${m.label}
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

function getCurriculumForStudent(st) {
  if (CURRICULUM_DATA[st.id]) return CURRICULUM_DATA[st.id];
  return Number(st.grade) <= 2 ? CURRICULUM_DATA.vy : CURRICULUM_DATA.thinh;
}

export function renderRoadmapTab(st, helpers) {
  const data = getCurriculumForStudent(st);
  const dayOfWeek = new Date().getDay();
  const tt = data.timetable[dayOfWeek] || data.timetable[1];

  const dt = st.dailyTasks || { lecture: false, quiz: false, practice: false };
  const doneCount = (dt.lecture ? 1 : 0) + (dt.quiz ? 1 : 0) + (dt.practice ? 1 : 0);

  const filteredTopics = topicFilterSubject === 'ALL'
    ? data.topics
    : data.topics.filter(t => t.subject.toLowerCase().includes(topicFilterSubject.toLowerCase()));
  const currentLecture = filteredTopics[selectedTopicIdx] || filteredTopics[0] || data.topics[0];

  return `
    <div class="space-y-6">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div class="notebook-card p-5 bg-gradient-to-br from-emerald-50 to-white border-emerald-300 space-y-3">
          <div class="flex items-center justify-between">
            <span class="px-3 py-1 rounded-full text-xs font-black bg-emerald-600 text-white">🎯 MỤC TIÊU HÔM NAY</span>
            <span class="text-lg font-black text-emerald-700">${doneCount}/3 nhiệm vụ</span>
          </div>
          <div class="w-full h-3.5 bg-slate-200 rounded-full overflow-hidden">
            <div class="bg-emerald-500 h-full transition-all duration-300" style="width: ${Math.round((doneCount / 3) * 100)}%"></div>
          </div>
          <div class="space-y-1.5 text-xs sm:text-sm font-bold">
            <div class="${dt.lecture ? 'text-emerald-700 line-through' : 'text-slate-700'}">${dt.lecture ? '✅' : '⬜'} 1. Nghe bài giảng & công thức</div>
            <div class="${dt.quiz ? 'text-emerald-700 line-through' : 'text-slate-700'}">${dt.quiz ? '✅' : '⬜'} 2. Hoàn thành 1 bài trắc nghiệm</div>
            <div class="${dt.practice ? 'text-emerald-700 line-through' : 'text-slate-700'}">${dt.practice ? '✅' : '⬜'} 3. Nộp 1 nhiệm vụ thực hành</div>
          </div>
          <p class="text-[11px] font-extrabold text-amber-700">Học 1 bài mỗi ngày +1 Streak (có ❄️ Freeze bảo vệ) • Đạt 3/3 thưởng +2 ⭐!</p>
        </div>

        <div class="lg:col-span-2 notebook-card p-5 bg-gradient-to-r from-sky-50 to-white border-sky-300 flex flex-col justify-between">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div>
              <span class="px-3 py-1 rounded-full text-xs font-black bg-sky-600 text-white">📅 THỜI KHÓA BIỂU LỚP ${st.className}</span>
              <h3 class="text-xl font-black text-slate-800 mt-1">Hôm nay là ${tt.day} (${new Date().toLocaleDateString('vi-VN')})</h3>
            </div>
            <span class="text-xs font-extrabold px-3 py-1.5 rounded-xl bg-white border border-sky-200 text-sky-800">Bộ sách: Kết nối tri thức với cuộc sống</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="p-3.5 rounded-2xl bg-amber-50 border border-amber-200">
              <div class="text-xs font-black text-amber-800 uppercase">☀️ Buổi Sáng</div>
              <div class="font-extrabold text-slate-800 mt-1 text-sm sm:text-base">${tt.morning}</div>
            </div>
            <div class="p-3.5 rounded-2xl bg-indigo-50 border border-indigo-200">
              <div class="text-xs font-black text-indigo-800 uppercase">🌤️ Buổi Chiều</div>
              <div class="font-extrabold text-slate-800 mt-1 text-sm sm:text-base">${tt.afternoon}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div class="notebook-card p-5 border-sky-300 space-y-3">
          <div class="flex items-center justify-between">
            <span class="px-3 py-1 rounded-full text-xs font-black bg-sky-600 text-white">CHẶNG 1 • ÔN BÀI CŨ HÔM NAY</span>
            <span class="text-xs font-bold text-slate-500">Củng cố kiến thức</span>
          </div>
          <div class="space-y-2.5">
            ${data.stage1.map(item => `
              <div class="p-3.5 rounded-2xl bg-sky-50/70 border border-sky-200">
                <span class="text-xs font-black text-sky-700 uppercase">${item.sub}</span>
                <div class="font-black text-slate-800 text-sm sm:text-base">${item.title}</div>
                <p class="text-xs sm:text-sm font-semibold text-slate-600 mt-0.5">${item.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="notebook-card p-5 border-emerald-300 space-y-3">
          <div class="flex items-center justify-between">
            <span class="px-3 py-1 rounded-full text-xs font-black bg-emerald-600 text-white">CHẶNG 2 • CHUẨN BỊ BÀI MỚI NGÀY MAI</span>
            <span class="text-xs font-bold text-slate-500">Xem trước trọng tâm</span>
          </div>
          <div class="space-y-2.5">
            ${data.stage2.map(item => `
              <div class="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                <span class="text-xs font-black text-emerald-700 uppercase">${item.sub}</span>
                <div class="font-black text-slate-800 text-sm sm:text-base">${item.title}</div>
                <p class="text-xs sm:text-sm font-semibold text-slate-600 mt-0.5">${item.desc}</p>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="notebook-card p-5 sm:p-6 border-indigo-300 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-200 pb-4">
          <div>
            <span class="px-3 py-1 rounded-full text-xs font-black bg-indigo-600 text-white">🎬 BÀI GIẢNG HOẠT HỌA & TRA CỨU CHỦ ĐỀ SGK</span>
            <h3 class="text-xl sm:text-2xl font-black text-slate-800 mt-1">Công Thức Ghi Nhớ, Ví Dụ Minh Họa & Giọng Đọc Giảng Bài</h3>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${['ALL', 'Toán', 'Tiếng Việt', 'Tiếng Anh', 'Tin học'].map(sub => `
              <button onclick="setTopicFilter('${sub}')" class="px-3 py-1.5 rounded-xl text-xs font-black border ${topicFilterSubject === sub ? 'bg-indigo-600 text-white border-indigo-800' : 'bg-slate-100 text-slate-700 border-slate-300'}">
                ${sub === 'ALL' ? 'Tất cả chủ đề' : sub}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="flex flex-wrap gap-2">
          ${filteredTopics.map((t, idx) => `
            <button onclick="selectLectureTopic(${idx})" class="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold border-2 transition-all ${currentLecture.id === t.id ? 'bg-sky-600 text-white border-sky-800 shadow' : 'bg-white text-slate-700 border-slate-300 hover:bg-sky-50'}">
              [${t.subject}] ${t.title}
            </button>
          `).join('')}
        </div>

        <div class="bg-slate-50 rounded-3xl border-2 border-slate-200 p-4 sm:p-6 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span class="px-2.5 py-0.5 rounded-lg text-xs font-black bg-indigo-100 text-indigo-800">${currentLecture.subject} • ${currentLecture.tag}</span>
              <h4 class="text-lg sm:text-xl font-black text-slate-800 mt-1">${currentLecture.title}</h4>
            </div>
            <div class="flex flex-wrap items-center gap-2 bg-white p-2 rounded-2xl border border-slate-300 shadow-sm">
              <button onclick="playLectureMedia()" class="btn-3d bg-emerald-600 hover:bg-emerald-500 text-white font-black px-3.5 py-2 rounded-xl text-xs sm:text-sm">▶️ Phát</button>
              <button onclick="pauseLectureMedia()" class="btn-3d bg-amber-500 hover:bg-amber-400 text-white font-black px-3.5 py-2 rounded-xl text-xs sm:text-sm">⏸️ Tạm dừng</button>
              <button onclick="restartLectureMedia()" class="btn-3d bg-sky-600 hover:bg-sky-500 text-white font-black px-3.5 py-2 rounded-xl text-xs sm:text-sm">🔄 Phát lại từ đầu</button>
            </div>
          </div>

          <div class="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div id="lectureProgressBar" class="bg-indigo-600 h-full transition-all duration-300" style="width: ${lectureProgress}%"></div>
          </div>

          <!-- Visual Diagram + Interactive Comma Shifter -->
          <div class="bg-white p-4 rounded-2xl border border-slate-200 space-y-3">
            ${currentLecture.interactiveCommaDemo ? renderInteractiveCommaWidget() : ''}
            ${currentLecture.svg}
          </div>

          <!-- Formulas & Example -->
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="p-4 rounded-2xl bg-amber-50 border-2 border-amber-300">
              <div class="font-black text-sm text-amber-900 mb-1.5">🌟 Mẹo nhớ siêu nhanh:</div>
              <pre class="whitespace-pre-wrap font-sans text-xs sm:text-sm font-bold text-slate-800 leading-relaxed">${currentLecture.formula}</pre>
            </div>
            <div class="p-4 rounded-2xl bg-sky-50 border-2 border-sky-300">
              <div class="font-black text-sm text-sky-900 mb-1.5">💡 Xem ví dụ dễ hiểu:</div>
              <pre class="whitespace-pre-wrap font-sans text-xs sm:text-sm font-bold text-slate-800 leading-relaxed">${currentLecture.example}</pre>
            </div>
          </div>

          <div class="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div class="text-xs font-black text-emerald-800 uppercase">✍️ Nhiệm vụ thực hành sau bài giảng (+2 ⭐ khi ba mẹ chấm):</div>
              <div class="font-bold text-sm text-slate-800 mt-0.5">${currentLecture.practiceTask}</div>
            </div>
            <button onclick="submitPracticeTask('${escapeAttr(currentLecture.id)}', '${escapeAttr(currentLecture.practiceTask)}')" class="btn-3d bg-emerald-600 hover:bg-emerald-500 text-white font-black px-4 py-2.5 rounded-xl text-xs sm:text-sm shrink-0">
              📤 Báo Cáo Đã Làm Xong
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function stopLectureMedia() {
  stopAllSpeech();
  lecturePlaying = false;
  lectureProgress = 0;
  clearInterval(lectureAnimTimer);
}

export function registerRoadmapActions({ getActiveStudent, markDailyTaskCompleted, renderAll, playSound }) {
  window.setTopicFilter = (sub) => {
    stopLectureMedia();
    topicFilterSubject = sub;
    selectedTopicIdx = 0;
    renderAll();
  };

  window.selectLectureTopic = (idx) => {
    stopLectureMedia();
    selectedTopicIdx = idx;
    renderAll();
  };

  window.playLectureMedia = () => {
    const st = getActiveStudent();
    const data = getCurriculumForStudent(st);
    const filteredTopics = topicFilterSubject === 'ALL'
      ? data.topics
      : data.topics.filter(t => t.subject.toLowerCase().includes(topicFilterSubject.toLowerCase()));
    const lec = filteredTopics[selectedTopicIdx] || data.topics[0];

    markDailyTaskCompleted('lecture');

    if (fallbackAudioEl && fallbackAudioEl.paused && lecturePlaying) {
      fallbackAudioEl.play().catch(() => {});
    } else if ('speechSynthesis' in window && window.speechSynthesis.paused && lecturePlaying) {
      window.speechSynthesis.resume();
    } else {
      lectureProgress = 8;
      const lectureAudioUrl = (lec.voiceLang || 'vi') === 'vi' ? `/audio/lectures/${lec.id}.mp3` : null;
      speakText(lec.voiceScript, lec.voiceLang || 'vi', () => {
        lecturePlaying = false;
        lectureProgress = 100;
        const bar = document.getElementById('lectureProgressBar');
        if (bar) bar.style.width = '100%';
        clearInterval(lectureAnimTimer);
      }, lectureAudioUrl);
    }
    lecturePlaying = true;
    clearInterval(lectureAnimTimer);
    lectureAnimTimer = setInterval(() => {
      if (!lecturePlaying) return;
      lectureProgress = Math.min(95, lectureProgress + 3);
      const bar = document.getElementById('lectureProgressBar');
      if (bar) bar.style.width = lectureProgress + '%';
    }, 400);
  };

  window.pauseLectureMedia = () => {
    if ('speechSynthesis' in window && window.speechSynthesis.speaking) {
      window.speechSynthesis.pause();
    }
    if (fallbackAudioEl) fallbackAudioEl.pause();
    lecturePlaying = false;
    clearInterval(lectureAnimTimer);
  };

  window.restartLectureMedia = () => {
    stopLectureMedia();
    window.playLectureMedia();
  };

  window.setCommaDemoMode = (mode) => {
    commaDemoMode = mode;
    renderAll();
  };

  window.submitPracticeTask = (lessonId, title) => {
    const st = getActiveStudent();
    markDailyTaskCompleted('practice');
    window.appState.pendingApprovals.unshift({
      id: 'prac_' + Date.now(),
      studentId: st.id,
      category: 'practice',
      title,
      stars: 2,
      createdAt: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' ' + new Date().toLocaleDateString('vi-VN')
    });
    playSound('star');
    saveStateToCloud({ studentId: st.id, includeFamily: true });
    renderAll();
    showToast('Đã gửi bài thực hành sang Góc Phụ Huynh chờ ba mẹ chấm điểm (+2⭐)!', 'emerald');
  };
}
