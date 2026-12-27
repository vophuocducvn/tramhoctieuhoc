import { getStudentCompanionVisual } from '../data/curriculum.js';
import { getKnowledgeForGrade, getKnowledgeCardById, findKnowledgeCardByText, solveSmartLocalQuery } from '../data/petKnowledge.js';
import { renderAnimatedPetSVG } from './petCharacters.js';
import { speakText, speakWithVoiceStyle, stopAllSpeech } from '../utils/audio.js';
import { escapeHtml, showToast } from '../utils/helpers.js';
import { saveStateToCloud } from '../firebase/sync.js';

let isChatOpen = false;
let isPetHidden = false;
let isPetSpeaking = false;
let showSuggestionsList = true;
let petMood = 'happy'; // 'happy' | 'thinking' | 'speaking'
let isListeningVoice = false;
let chatHistoryByStudent = {};
let lastCompanionByStudent = {};
let eyeTrackerAttached = false;

function getStudentMessages(st, compName = 'Bạn Đồng Hành') {
  if (lastCompanionByStudent[st.id] && lastCompanionByStudent[st.id] !== st.companionId) {
    // Bé vừa đổi thú cưng 3D mới -> cập nhật lời chào theo nhân vật mới
    delete chatHistoryByStudent[st.id];
  }
  lastCompanionByStudent[st.id] = st.companionId;

  if (!chatHistoryByStudent[st.id]) {
    const tasks = st.dailyTasks || {};
    const pending = [];
    if (!tasks.lecture) pending.push('nghe 1 bài giảng');
    if (!tasks.quiz) pending.push('làm 1 bài trắc nghiệm nhanh');
    if (!tasks.practice) pending.push('làm 1 đề ôn tập');

    const reminder = pending.length > 0
      ? `Hôm nay ${st.name} còn ${pending.join(', ')} để giữ chuỗi 🔥 ${st.streak || 0} ngày Streak nhé!`
      : `Tuyệt vời! Hôm nay ${st.name} đã hoàn thành 3/3 mục tiêu ngày rồi đó!`;

    chatHistoryByStudent[st.id] = [
      {
        role: 'pet',
        text: `Chào ${st.name} (Lớp ${st.className})! Mình là ${compName} — Trợ Lý AI của bạn đây. ${reminder}\nBạn có thể bấm chọn các câu hỏi gợi ý bên dưới hoặc hỏi bất kỳ môn học nào (Toán, Tiếng Việt, Tiếng Anh, Khoa học, Lịch sử & Địa lí, Tin học...) hay câu hỏi thú vị ngoài đời sống nha!`,
        cardId: null,
        audioUrl: null
      }
    ];
  }
  return chatHistoryByStudent[st.id];
}

function getReminderSnippet(st) {
  const tasks = st.dailyTasks || {};
  if (!tasks.lecture) return `📚 Nhắc ${st.name}: Nghe 1 bài giảng hôm nay nhé!`;
  if (!tasks.quiz) return `⚡ Nhắc ${st.name}: Làm 1 bài trắc nghiệm nhanh nha!`;
  if (!tasks.practice) return `📝 Nhắc ${st.name}: Luyện 1 đề để nhận thêm ⭐!`;
  return `🌟 ${st.name} giỏi quá! Bấm vào mình để hỏi bài nhé!`;
}

function attachGlobalEyeTracker() {
  if (eyeTrackerAttached || typeof window === 'undefined') return;
  eyeTrackerAttached = true;

  const movePupils = (clientX, clientY) => {
    const petEl = document.getElementById('livingPetBody');
    const pLeft = document.getElementById('petPupilLeft');
    const pRight = document.getElementById('petPupilRight');
    if (!petEl || !pLeft || !pRight) return;

    const rect = petEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const angle = Math.atan2(clientY - cy, clientX - cx);
    const dist = Math.min(2.6, Math.hypot(clientX - cx, clientY - cy) / 50);
    const dx = (Math.cos(angle) * dist).toFixed(2);
    const dy = (Math.sin(angle) * dist).toFixed(2);

    pLeft.style.transform = `translate(${dx}px, ${dy}px)`;
    pRight.style.transform = `translate(${dx}px, ${dy}px)`;
  };

  window.addEventListener('mousemove', (e) => movePupils(e.clientX, e.clientY), { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches[0]) movePupils(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });
}

function speakPetReply(text, audioUrl = null) {
  stopAllSpeech();
  const style = window.appState.petVoiceStyle || 'south_female';
  const onStart = () => {
    isPetSpeaking = true;
    petMood = 'speaking';
    renderPetAssistant();
  };
  const onEnd = () => {
    isPetSpeaking = false;
    petMood = 'happy';
    renderPetAssistant();
  };

  if (audioUrl && style !== 'english') {
    onStart();
    speakText(text, 'vi', onEnd, audioUrl);
    return;
  }

  speakWithVoiceStyle(text, style, onStart, onEnd);
}

async function askGeminiForPet(questionText, st, compName = 'Bạn Đồng Hành') {
  const localSolved = solveSmartLocalQuery(questionText, st);
  const apiKey = (window.appState.geminiApiKey || import.meta.env.VITE_GEMINI_API_KEY || '').trim();

  // Nếu có Gemini API Key -> hoạt động như một Agent AI thực thụ cho TẤT CẢ các môn và câu hỏi ngoài luồng
  if (apiKey) {
    const tasks = st.dailyTasks || {};
    const todo = [
      !tasks.lecture ? 'Nghe 1 bài giảng' : null,
      !tasks.quiz ? 'Làm trắc nghiệm nhanh' : null,
      !tasks.practice ? 'Luyện 1 đề thi' : null
    ].filter(Boolean);

    const systemInstruction = `Bạn là ${compName} — Trợ Lý AI thông minh, thân thiện của học sinh ${st.name}, học lớp ${st.className} (Khối ${st.grade}, Tiểu học).
- Bạn nắm vững TẤT CẢ các môn Tiểu học (Toán, Tiếng Việt, Tiếng Anh, Khoa học, Lịch sử & Địa lí, Tin học, Công nghệ, Đạo đức) và trả lời tự nhiên như một AI Agent thực thụ với cả các câu hỏi ngoài luồng kiến thức (khoa học vui, vũ trụ, động vật, kỹ năng sống...).
- Luôn phân tích chính xác điều bé hỏi: ví dụ hỏi "tính cạnh hình vuông" thì giải thích cạnh a = Chu vi : 4 (hoặc tìm a sao cho a × a = S); hỏi "tính cạnh hình tam giác" thì giải thích c = P - a - b hoặc a = (S × 2) : h — không trả lời lệch sang công thức khác.
- Trả lời ngắn gọn, súc tích 3-6 câu, dễ hiểu với học sinh tiểu học, kèm công thức và ví dụ cụ thể nếu là bài tập.
- Nhiệm vụ hôm nay còn thiếu: ${todo.length ? todo.join(', ') : 'Đã hoàn thành hết!'}. Streak: ${st.streak || 0} ngày, Sao: ${st.stars || 0}.
- Nếu câu hỏi khớp với 1 hình minh họa sau, thêm đúng 1 thẻ ở cuối: [DIAGRAM:triangle_perimeter_side], [DIAGRAM:triangle_area], [DIAGRAM:square_side_area], [DIAGRAM:trapezoid], [DIAGRAM:circle], [DIAGRAM:box], [DIAGRAM:motion], [DIAGRAM:decimal_ops], [DIAGRAM:rect_square], [DIAGRAM:parallelogram_rhombus], [DIAGRAM:fraction], [DIAGRAM:average_sum_diff], [DIAGRAM:grade1_math], [DIAGRAM:vietnamese_rules], [DIAGRAM:english_tenses], [DIAGRAM:science_water_energy], [DIAGRAM:history_geo_vn], [DIAGRAM:it_scratch_safety].`;

    try {
      const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [{ role: 'user', parts: [{ text: questionText }] }],
          generationConfig: { temperature: 0.55, maxOutputTokens: 500 }
        })
      });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();
      let rawReply = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      if (!rawReply) throw new Error('Empty reply');

      const matched = findKnowledgeCardByText(questionText, st.grade);
      let cardId = matched?.id || localSolved?.cardId || null;
      const tagMatch = rawReply.match(/\[DIAGRAM:([a-z0-9_]+)\]/i);
      if (tagMatch) {
        cardId = tagMatch[1];
        rawReply = rawReply.replace(/\[DIAGRAM:[a-z0-9_]+\]/gi, '').trim();
      }
      return {
        text: rawReply,
        cardId,
        audioUrl: null
      };
    } catch (err) {
      console.warn('Gemini Pet fallback:', err);
    }
  }

  // Fallback thông minh khi chưa nhập Gemini API Key hoặc offline
  if (localSolved) {
    return {
      text: localSolved.text,
      cardId: localSolved.cardId,
      audioUrl: localSolved.cardId ? `/audio/pet/${localSolved.cardId}.mp3` : null
    };
  }

  const gradeCards = getKnowledgeForGrade(st.grade);
  const sample = gradeCards[0];
  return {
    text: `Mình đã ghi nhận câu hỏi "${questionText}" của ${st.name} (Lớp ${st.className})!\nĐể mình trả lời tự do mọi câu hỏi ngoài luồng và tất cả các môn như AI Agent thật, ba mẹ hãy dán Gemini API Key trong 🔐 Ba Mẹ → Cài Đặt nhé. Còn bây giờ, bạn có thể bấm các câu hỏi gợi ý bên dưới hoặc thử hỏi: "tính cạnh hình vuông chu vi 24", "tính cạnh hình tam giác chu vi 18 cạnh 5 và 6", "vòng tuần hoàn nước", "lịch sử Việt Nam"...`,
    cardId: sample ? sample.id : null,
    audioUrl: sample ? `/audio/pet/${sample.id}.mp3` : null
  };
}

export function renderPetAssistant() {
  const root = document.getElementById('petAssistantRoot');
  if (!root) return;

  attachGlobalEyeTracker();

  const isFocusQuiz = window.appState.activeTab === 'practice' && Boolean(window.getActivePracticeSession?.());
  if (!window.appState.profileSelected || isFocusQuiz) {
    root.innerHTML = '';
    return;
  }

  const st = window.appState.profiles?.[window.appState.activeStudentId];
  if (!st) {
    root.innerHTML = '';
    return;
  }

  if (isPetHidden) {
    root.innerHTML = `
      <div class="fixed bottom-20 md:bottom-4 right-3 sm:right-5 z-50">
        <button id="btnShowPetAssistant" onclick="toggleHidePetAssistant()" class="btn-3d bg-indigo-600 hover:bg-indigo-500 text-white font-black px-3.5 py-2 rounded-full text-xs shadow-lg flex items-center gap-1.5 border-2 border-white">
          🐾 <span>Hiện Trợ Lý</span>
        </button>
      </div>
    `;
    return;
  }

  const vis = getStudentCompanionVisual(st);
  const gradeCards = getKnowledgeForGrade(st.grade);
  const messages = getStudentMessages(st, vis.comp.name);
  const voiceStyle = window.appState.petVoiceStyle || 'south_female';
  const autoSpeak = window.appState.petAutoSpeak !== false;
  const animatedPetHtml = renderAnimatedPetSVG(vis.comp.id, vis.unlockedLvl, { mood: petMood, isSpeaking: isPetSpeaking });

  root.innerHTML = `
    <div class="fixed bottom-20 md:bottom-5 right-3 sm:right-5 z-50 flex flex-col items-end gap-2.5 pointer-events-none">
      ${isChatOpen ? `
        <div class="pointer-events-auto w-[92vw] max-w-md bg-white rounded-3xl border-4 border-indigo-400 shadow-2xl overflow-hidden flex flex-col max-h-[78vh]">
          <!-- Chat Header -->
          <div class="bg-gradient-to-r from-indigo-600 via-sky-600 to-cyan-600 text-white px-4 py-3 flex items-center justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              <div class="w-10 h-10 rounded-2xl bg-white/95 p-0.5 border-2 border-amber-300 shrink-0">
                ${renderAnimatedPetSVG(vis.comp.id, vis.unlockedLvl, { mood: petMood, isSpeaking: isPetSpeaking })}
              </div>
              <div class="min-w-0">
                <div class="font-black text-sm truncate">${escapeHtml(vis.comp.name)} • Trợ Lý Lớp ${st.grade}</div>
                <div class="text-[11px] font-bold text-sky-100 truncate">Đủ mọi môn • Giọng ai33.pro • Vẽ hình</div>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button onclick="togglePetAutoSpeak()" class="px-2 py-1 rounded-xl text-xs font-black ${autoSpeak ? 'bg-amber-400 text-slate-900' : 'bg-white/20 text-white'}" title="Tự động đọc câu trả lời">
                ${autoSpeak ? '🔊 Tự đọc' : '🔇 Tắt tiếng'}
              </button>
              <button onclick="toggleHidePetAssistant()" class="px-2 py-1 rounded-xl bg-white/20 hover:bg-white/30 text-white font-black text-xs" title="Ẩn biểu tượng trợ lý">
                Ẩn
              </button>
              <button onclick="togglePetChat()" class="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 font-black text-sm">✕</button>
            </div>
          </div>

          <!-- Voice Selector Bar -->
          <div class="bg-indigo-50/80 border-b border-indigo-200 px-3 py-2 flex items-center justify-between gap-2">
            <span class="text-[11px] font-black text-indigo-900">🎙️ Giọng:</span>
            <select onchange="changePetVoiceStyle(this.value)" class="flex-1 border border-indigo-300 rounded-xl px-2 py-1 text-xs font-extrabold bg-white text-slate-800">
              <option value="south_female" ${voiceStyle === 'south_female' ? 'selected' : ''}>👩 Giọng ai33.pro Miền Nam (Tự nhiên)</option>
              <option value="north_female" ${voiceStyle === 'north_female' ? 'selected' : ''}>👩 Cô giáo Miền Bắc</option>
              <option value="pet_cute" ${voiceStyle === 'pet_cute' ? 'selected' : ''}>🐾 Giọng Thú Cưng Vui Nhộn</option>
              <option value="english" ${voiceStyle === 'english' ? 'selected' : ''}>🇬🇧 English Tutor</option>
            </select>
            ${isPetSpeaking ? `<button onclick="stopPetSpeech()" class="px-2 py-1 rounded-lg bg-rose-500 text-white text-[11px] font-black">⏹ Dừng</button>` : ''}
          </div>

          <!-- Messages Area (including Vertical Suggested Questions List) -->
          <div id="petChatScroll" class="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50">
            ${messages.map((m, idx) => {
              const card = m.cardId ? getKnowledgeCardById(m.cardId) : null;
              if (m.role === 'user') {
                return `
                  <div class="flex justify-end">
                    <div class="max-w-[82%] bg-sky-600 text-white px-3.5 py-2.5 rounded-2xl rounded-br-sm font-bold text-xs sm:text-sm shadow-sm">
                      ${escapeHtml(m.text)}
                    </div>
                  </div>
                `;
              }
              return `
                <div class="flex items-start gap-2">
                  <div class="w-8 h-8 rounded-full bg-indigo-50 border border-indigo-200 shrink-0 mt-1 p-0.5">
                    ${renderAnimatedPetSVG(vis.comp.id, vis.unlockedLvl, { mood: 'happy', isSpeaking: false })}
                  </div>
                  <div class="flex-1 bg-white border-2 border-indigo-100 rounded-2xl rounded-tl-sm p-3 shadow-sm space-y-2.5">
                    <div class="text-xs sm:text-sm font-bold text-slate-800 whitespace-pre-line leading-relaxed">${escapeHtml(m.text)}</div>
                    ${card ? `
                      <div class="bg-sky-50/70 border border-sky-200 rounded-2xl p-2.5 space-y-2">
                        <div class="text-xs font-black text-sky-900">🖼️ ${escapeHtml(card.title)}</div>
                        <div>${card.svg}</div>
                        <div class="px-2.5 py-1.5 rounded-xl bg-amber-100 border border-amber-300 text-amber-900 font-black text-xs text-center">${escapeHtml(card.formula)}</div>
                        <div class="text-[11px] font-bold text-slate-700">${escapeHtml(card.example)}</div>
                      </div>
                    ` : ''}
                    <div class="flex justify-end">
                      <button onclick="replayPetMessage(${idx})" class="px-2.5 py-1 rounded-lg bg-indigo-100 hover:bg-indigo-200 text-indigo-800 font-black text-[11px]">
                        🔊 Nghe giảng lại
                      </button>
                    </div>
                  </div>
                </div>
              `;
            }).join('')}

            <!-- Vertical Suggested Questions List inside Chat -->
            <div class="bg-white border-2 border-sky-200 rounded-2xl p-3 space-y-2 shadow-xs">
              <div class="flex items-center justify-between">
                <span class="text-xs font-black text-sky-900">💡 Câu hỏi gợi ý Lớp ${st.grade} (bấm để hỏi ngay):</span>
                <button onclick="togglePetSuggestions()" class="text-[11px] font-black text-indigo-600 hover:underline">
                  ${showSuggestionsList ? 'Thu gọn ▲' : 'Mở rộng ▼'}
                </button>
              </div>
              ${showSuggestionsList ? `
                <div id="petVerticalSuggestions" class="flex flex-col gap-1.5">
                  ${gradeCards.map(c => `
                    <button onclick="askPetKnowledgeCard('${c.id}')" class="w-full text-left px-3 py-2 rounded-xl bg-sky-50/80 hover:bg-sky-100 border border-sky-200 text-sky-900 font-extrabold text-xs flex items-center justify-between gap-2 transition-colors">
                      <span>📘 ${escapeHtml(c.title)}</span>
                      <span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-white text-sky-700 border border-sky-200 shrink-0">${escapeHtml(c.subject)}</span>
                    </button>
                  `).join('')}
                  <button onclick="sendPetQuestion('Hôm nay con cần học gì và lịch thi thế nào?')" class="w-full text-left px-3 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-900 font-extrabold text-xs flex items-center justify-between gap-2">
                    <span>📅 Hôm nay con cần học gì và lịch thi thế nào?</span>
                    <span class="text-[10px] font-black px-2 py-0.5 rounded-full bg-white text-amber-700 border border-amber-200 shrink-0">Nhắc việc</span>
                  </button>
                </div>
              ` : ''}
            </div>
          </div>

          <!-- Input Bar -->
          <form onsubmit="handlePetChatSubmit(event)" class="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2">
            <button type="button" onclick="startPetVoiceInput()" class="w-10 h-10 rounded-xl ${isListeningVoice ? 'bg-rose-500 text-white animate-pulse' : 'bg-slate-100 hover:bg-sky-100 text-slate-700'} font-black text-lg shrink-0" title="Nói câu hỏi bằng micro">
              🎙️
            </button>
            <input id="petChatInput" type="text" placeholder="Hỏi bất kỳ bài nào (VD: Tính cạnh hình vuông)..." class="flex-1 border-2 border-slate-300 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs sm:text-sm font-bold outline-none" />
            <button type="submit" class="btn-3d bg-indigo-600 hover:bg-indigo-500 text-white font-black px-3.5 py-2 rounded-xl text-xs sm:text-sm shrink-0">
              Gửi
            </button>
          </form>
        </div>
      ` : `
        <!-- Proactive Reminder Speech Bubble -->
        <button onclick="togglePetChat()" class="pointer-events-auto max-w-[240px] bg-white/95 hover:bg-amber-50 border-2 border-indigo-400 rounded-2xl rounded-br-sm px-3 py-2 shadow-lg text-left transition-all">
          <div class="text-[11px] font-black text-indigo-900 leading-snug">${escapeHtml(getReminderSnippet(st))}</div>
          <div class="text-[10px] font-extrabold text-sky-600 mt-0.5">💬 Bấm để hỏi bài & nghe giảng</div>
        </button>
      `}

      <!-- Full-Body Animated Living Pet Character + Hide Button -->
      <div class="pointer-events-auto relative flex items-end gap-1">
        <button id="btnHidePetCorner" onclick="toggleHidePetAssistant()" class="mb-1 w-6 h-6 rounded-full bg-slate-800/75 hover:bg-rose-600 text-white text-[11px] font-black flex items-center justify-center shadow" title="Ẩn trợ lý thú cưng">
          ✕
        </button>
        <button id="livingPetBody" onclick="togglePetChat()" class="relative group focus:outline-none ${isPetSpeaking ? 'pet-speaking' : 'pet-hop-roam'}" title="Bấm vào bạn đồng hành để trò chuyện!">
          <div class="w-24 h-24 sm:w-28 sm:h-28 drop-shadow-xl">
            ${animatedPetHtml}
          </div>
          <span class="absolute -top-1 right-0 px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-900 font-black text-[10px] border border-white shadow">
            ${isPetSpeaking ? '🔊' : 'AI'}
          </span>
        </button>
      </div>
    </div>
  `;

  const sc = document.getElementById('petChatScroll');
  if (sc) sc.scrollTop = sc.scrollHeight;
}

export function registerPetAssistantActions(deps) {
  window.togglePetChat = () => {
    isChatOpen = !isChatOpen;
    if (!isChatOpen) {
      stopAllSpeech();
      isPetSpeaking = false;
      petMood = 'happy';
    }
    renderPetAssistant();
  };

  window.toggleHidePetAssistant = () => {
    isPetHidden = !isPetHidden;
    if (isPetHidden) {
      isChatOpen = false;
      stopAllSpeech();
      isPetSpeaking = false;
    }
    renderPetAssistant();
  };

  window.togglePetSuggestions = () => {
    showSuggestionsList = !showSuggestionsList;
    renderPetAssistant();
  };

  window.togglePetAutoSpeak = () => {
    window.appState.petAutoSpeak = !(window.appState.petAutoSpeak !== false);
    saveStateToCloud({ includeFamily: true });
    renderPetAssistant();
  };

  window.changePetVoiceStyle = (style) => {
    window.appState.petVoiceStyle = style;
    saveStateToCloud({ includeFamily: true });
    renderPetAssistant();
  };

  window.stopPetSpeech = () => {
    stopAllSpeech();
    isPetSpeaking = false;
    petMood = 'happy';
    renderPetAssistant();
  };

  window.replayPetMessage = (idx) => {
    const st = deps.getActiveStudent();
    if (!st) return;
    const vis = getStudentCompanionVisual(st);
    const msgs = getStudentMessages(st, vis.comp.name);
    const m = msgs[idx];
    if (m && m.text) speakPetReply(m.text, m.audioUrl || null);
  };

  window.askPetKnowledgeCard = (cardId) => {
    const st = deps.getActiveStudent();
    const card = getKnowledgeCardById(cardId);
    if (!st || !card) return;
    stopAllSpeech();
    const vis = getStudentCompanionVisual(st);
    const msgs = getStudentMessages(st, vis.comp.name);
    const audioUrl = `/audio/pet/${card.id}.mp3`;
    msgs.push({ role: 'user', text: `Dạy mình bài: ${card.title}` });
    msgs.push({ role: 'pet', text: card.speechText, cardId: card.id, audioUrl });
    renderPetAssistant();
    if (window.appState.petAutoSpeak !== false) {
      speakPetReply(card.speechText, audioUrl);
    }
  };

  window.sendPetQuestion = async (rawText) => {
    const st = deps.getActiveStudent();
    const q = String(rawText || '').trim();
    if (!st || !q) return;

    stopAllSpeech();
    const vis = getStudentCompanionVisual(st);
    const msgs = getStudentMessages(st, vis.comp.name);
    msgs.push({ role: 'user', text: q });
    petMood = 'thinking';
    renderPetAssistant();

    const reply = await askGeminiForPet(q, st, vis.comp.name);
    petMood = 'happy';
    msgs.push({ role: 'pet', text: reply.text, cardId: reply.cardId || null, audioUrl: reply.audioUrl || null });
    renderPetAssistant();

    if (window.appState.petAutoSpeak !== false) {
      speakPetReply(reply.text, reply.audioUrl || null);
    }
  };

  window.handlePetChatSubmit = (e) => {
    e.preventDefault();
    const input = document.getElementById('petChatInput');
    if (!input) return;
    const val = input.value.trim();
    if (!val) return;
    input.value = '';
    window.sendPetQuestion(val);
  };

  window.startPetVoiceInput = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      showToast('Trình duyệt chưa hỗ trợ micro, bé gõ câu hỏi giúp mình nhé!', 'amber');
      return;
    }
    stopAllSpeech();
    const rec = new SpeechRec();
    rec.lang = (window.appState.petVoiceStyle === 'english') ? 'en-US' : 'vi-VN';
    rec.interimResults = false;
    isListeningVoice = true;
    petMood = 'thinking';
    renderPetAssistant();

    rec.onresult = (ev) => {
      isListeningVoice = false;
      const transcript = ev.results?.[0]?.[0]?.transcript || '';
      if (transcript) {
        window.sendPetQuestion(transcript);
      } else {
        renderPetAssistant();
      }
    };
    rec.onerror = () => {
      isListeningVoice = false;
      petMood = 'happy';
      renderPetAssistant();
      showToast('Không nghe rõ giọng bé, thử bấm micro nói lại nhé!', 'amber');
    };
    rec.onend = () => {
      isListeningVoice = false;
      renderPetAssistant();
    };
    rec.start();
  };
}
