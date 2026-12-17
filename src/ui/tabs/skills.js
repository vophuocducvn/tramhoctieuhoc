import { SPEAKING_PROMPTS } from '../../data/curriculum.js';
import { showToast } from '../../utils/helpers.js';
import { saveStateToCloud } from '../../firebase/sync.js';

let speakingIdx = 0;
let lastSpokenTranscript = '';
let lastSpeakingScore = null;

export function renderSkillsTab(st) {
  const wrongList = st.wrongQuestions || [];
  const prompts = SPEAKING_PROMPTS[st.grade] || SPEAKING_PROMPTS[5];
  const currentPrompt = prompts[speakingIdx % prompts.length];

  return `
    <div class="space-y-6">
      <div class="notebook-card p-5 border-rose-300 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-lg sm:text-xl font-black text-slate-800">📕 Sổ Tay Lỗi Sai & Nhắc Ôn Ngắt Quãng 1–3–7 Ngày (${wrongList.length} câu)</h3>
            <p class="text-xs sm:text-sm font-bold text-slate-600">Mỗi câu làm sai được tự động lưu tại đây. Ôn luyện lại đúng để xóa sổ lỗi sai và nhận +2 ⭐!</p>
          </div>
          ${wrongList.length > 0 ? `
            <button onclick="startWrongQuestionsReview()" class="btn-3d bg-amber-500 hover:bg-amber-400 text-white font-black px-5 py-2.5 rounded-xl text-sm">
              🔄 Luyện Lại Câu Sai Ngay (+2⭐)
            </button>
          ` : ''}
        </div>
        ${wrongList.length === 0 ? `
          <p class="text-sm font-bold text-emerald-700 bg-emerald-50 p-3.5 rounded-2xl border border-emerald-200">🎉 Tuyệt vời! Sổ tay lỗi sai của ${st.name} hiện đang trống.</p>
        ` : `
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            ${wrongList.slice(0, 6).map(w => `
              <div class="p-3.5 rounded-2xl bg-rose-50/70 border border-rose-200 text-sm">
                <div class="flex items-center justify-between text-xs font-black text-rose-700">
                  <span>[${w.subject}]</span>
                  <span>${w.intervalTag || 'Chu kỳ 1-3-7 ngày'}</span>
                </div>
                <div class="font-bold text-slate-800 mt-1">${w.question}</div>
              </div>
            `).join('')}
          </div>
        `}
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="notebook-card p-5 border-sky-300 space-y-4">
          <div>
            <span class="px-3 py-0.5 rounded-full text-xs font-black bg-sky-600 text-white">SỔ TẬP LÀM VĂN & PHIẾU ĐỌC SÁCH</span>
            <h4 class="text-lg sm:text-xl font-black text-slate-800 mt-1">✍️ Luyện Viết Đoạn Văn 3 Phần / Phiếu Đọc Sách</h4>
          </div>
          <div class="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs font-bold text-amber-900">
            <strong>Gợi ý dàn ý 3 phần:</strong> (1) Mở đoạn: Giới thiệu sự việc/nhân vật/cuốn sách; (2) Thân đoạn: Nêu lí do, dẫn chứng hoặc chi tiết ấn tượng; (3) Kết đoạn: Nêu cảm nghĩ, bài học rút ra.
          </div>
          <input type="text" id="essayTitleInput" placeholder="Tên đề bài / Tên cuốn sách con vừa đọc..." class="w-full border-2 border-slate-300 rounded-xl px-3.5 py-2.5 font-bold text-sm" />
          <textarea id="essayBodyInput" rows="4" placeholder="Con gõ đoạn văn hoặc cảm nghĩ vào đây để gửi ba mẹ chấm thưởng Sao nhé..." class="w-full border-2 border-slate-300 rounded-2xl p-3.5 font-semibold text-sm"></textarea>
          <button onclick="submitEssayOrReadingLog()" class="btn-3d w-full bg-sky-600 hover:bg-sky-500 text-white font-black py-3 rounded-2xl text-sm">
            📤 Gửi Bài Viết Cho Ba Mẹ Chấm (+3 ⭐)
          </button>
        </div>

        <div class="notebook-card p-5 border-indigo-300 space-y-4">
          <div class="flex items-center justify-between">
            <div>
              <span class="px-3 py-0.5 rounded-full text-xs font-black bg-indigo-600 text-white">PHÒNG THU PHÁT ÂM TIẾNG ANH</span>
              <h4 class="text-lg sm:text-xl font-black text-slate-800 mt-1">🎙️ Luyện Nghe & Nói Chuẩn Bản Ngữ</h4>
            </div>
            <button onclick="nextSpeakingPrompt()" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-black text-slate-700">Đổi câu khác ↻</button>
          </div>

          <div class="p-4 rounded-2xl bg-indigo-50 border-2 border-indigo-200 text-center space-y-3">
            <p class="text-base sm:text-lg font-black text-indigo-950">“${currentPrompt}”</p>
            <div class="flex flex-wrap justify-center gap-2.5">
              <button onclick="speakText(${JSON.stringify(currentPrompt).replace(/"/g, '&quot;')}, 'en')" class="btn-3d bg-sky-600 hover:bg-sky-500 text-white font-black px-4 py-2.5 rounded-xl text-xs sm:text-sm">
                🔊 Nghe Giọng Mẫu
              </button>
              <button onclick="startEnglishSpeechRecognition()" class="btn-3d bg-rose-600 hover:bg-rose-500 text-white font-black px-4 py-2.5 rounded-xl text-xs sm:text-sm">
                🎤 Bấm Thu Âm Giọng Con
              </button>
            </div>
          </div>

          ${lastSpokenTranscript ? `
            <div class="p-4 rounded-2xl ${lastSpeakingScore >= 75 ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-amber-50 border-amber-300 text-amber-900'} border-2 text-sm font-bold space-y-1">
              <div>🗣️ Hệ thống nghe được: <em>"${lastSpokenTranscript}"</em></div>
              <div class="text-base font-black">🎯 Điểm phát âm: ${lastSpeakingScore}/100 điểm ${lastSpeakingScore >= 75 ? '(Đạt chuẩn +2 ⭐!)' : '(Con thử đọc chậm rõ lại nhé!)'}</div>
            </div>
          ` : `
            <p class="text-xs font-bold text-slate-500 text-center">Bấm nút 🔊 nghe mẫu trước, sau đó bấm 🎤 và đọc to câu Tiếng Anh vào micro để nhận +2 ⭐!</p>
          `}
        </div>
      </div>
    </div>
  `;
}

export function registerSkillsActions({ getActiveStudent, markDailyTaskCompleted, renderAll, playSound }) {
  window.submitEssayOrReadingLog = () => {
    const title = document.getElementById('essayTitleInput').value.trim();
    const body = document.getElementById('essayBodyInput').value.trim();
    if (!title || body.length < 15) {
      showToast('Con hãy nhập tiêu đề và viết đoạn văn ít nhất 2 câu nhé!', 'amber');
      return;
    }
    const st = getActiveStudent();
    markDailyTaskCompleted('practice');
    st.essays.unshift({ title, body, date: new Date().toLocaleDateString('vi-VN') });
    window.appState.pendingApprovals.unshift({
      id: 'essay_' + Date.now(),
      studentId: st.id,
      category: 'practice',
      title: `Bài viết / Phiếu đọc sách: "${title}" — Nội dung: ${body.slice(0, 90)}...`,
      stars: 3,
      createdAt: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' ' + new Date().toLocaleDateString('vi-VN')
    });
    playSound('star');
    saveStateToCloud({ studentId: st.id, includeFamily: true });
    renderAll();
    showToast('Đã gửi bài viết sang Góc Phụ Huynh chờ ba mẹ chấm (+3⭐)!', 'emerald');
  };

  window.nextSpeakingPrompt = () => {
    speakingIdx++;
    lastSpokenTranscript = '';
    lastSpeakingScore = null;
    renderAll();
  };

  window.startEnglishSpeechRecognition = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast('Trình duyệt hiện tại chưa hỗ trợ thu âm giọng nói. Con thử dùng Chrome hoặc Safari nhé!', 'amber');
      return;
    }
    const st = getActiveStudent();
    const prompts = SPEAKING_PROMPTS[st.grade] || SPEAKING_PROMPTS[5];
    const target = prompts[speakingIdx % prompts.length].toLowerCase().replace(/[^a-z\s]/g, '');

    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.interimResults = false;
    showToast('🎤 Đang nghe... Con hãy đọc to câu Tiếng Anh nhé!', 'sky');

    rec.onresult = (e) => {
      const spoken = e.results[0][0].transcript;
      lastSpokenTranscript = spoken;
      const cleanSpoken = spoken.toLowerCase().replace(/[^a-z\s]/g, '');
      const targetWords = target.split(/\s+/).filter(Boolean);
      const spokenWords = cleanSpoken.split(/\s+/).filter(Boolean);
      let matched = 0;
      targetWords.forEach(w => { if (spokenWords.includes(w)) matched++; });
      const score = Math.min(100, Math.round((matched / Math.max(1, targetWords.length)) * 100));
      lastSpeakingScore = score;

      if (score >= 75) {
        st.stars += 2;
        st.starLogs.unshift({
          id: 'spk_' + Date.now(),
          delta: 2,
          reason: `Luyện phát âm Tiếng Anh đạt ${score}/100 điểm`,
          date: new Date().toLocaleDateString('vi-VN'),
          by: 'Phòng Thu AI'
        });
        playSound('star');
        showToast(`🎉 Xuất sắc! Đạt ${score}/100 điểm phát âm (+2⭐)!`, 'emerald');
        saveStateToCloud({ studentId: st.id });
      } else {
        playSound('wrong');
      }
      renderAll();
    };
    rec.onerror = () => showToast('Chưa thu rõ giọng con, con bấm 🎤 thử lại nhé!', 'amber');
    rec.start();
  };
}
