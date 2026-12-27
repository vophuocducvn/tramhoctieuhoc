import { getStudentCompanionVisual } from '../data/curriculum.js';
import { getKnowledgeForGrade, findKnowledgeCardByText, getKnowledgeCardById } from '../data/petKnowledge.js';
import { speakWithVoiceStyle, stopAllSpeech } from '../utils/audio.js';
import { escapeHtml, showToast } from '../utils/helpers.js';
import { saveStateToCloud } from '../firebase/sync.js';

let isChatOpen = false;
let isPetSpeaking = false;
let petMood = 'happy'; // 'happy' | 'thinking' | 'speaking'
let isListeningVoice = false;
let chatHistoryByStudent = {};
let eyeTrackerAttached = false;

function getStudentMessages(st) {
  if (!chatHistoryByStudent[st.id]) {
    const tasks = st.dailyTasks || {};
    const pending = [];
    if (!tasks.lecture) pending.push('nghe 1 bài giảng');
    if (!tasks.quiz) pending.push('làm 1 bài trắc nghiệm nhanh');
    if (!tasks.practice) pending.push('làm 1 đề ôn tập');

    const reminder = pending.length > 0
      ? `Hôm nay ${st.name} còn ${pending.join(', ')} để giữ chuỗi 🔥 ${st.streak || 0} ngày Streak nhé!`
      : `Tuyệt vời! Hôm nay ${st.name} đã hoàn thành 3/3 mục tiêu ngày rồi đó!`;

    const gradeTopics = getKnowledgeForGrade(st.grade).map(c => c.title).slice(0, 3).join(', ');
    chatHistoryByStudent[st.id] = [
      {
        role: 'pet',
        text: `Chào ${st.name} (Lớp ${st.className})! Mình là bạn đồng hành AI của bạn đây. ${reminder}\nBạn có thể hỏi mình bất cứ bài học nào (${gradeTopics}...) hoặc bấm các nút gợi ý bên trên nha!`,
        cardId: null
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
    const dist = Math.min(3.2, Math.hypot(clientX - cx, clientY - cy) / 45);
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

function renderSoulfulEyesOverlay() {
  const starEyes = petMood === 'speaking';
  return `
    <svg id="petEyesOverlay" viewBox="0 0 80 34" class="w-14 h-6 drop-shadow-sm pointer-events-none">
      <!-- Left Eye -->
      <g class="pet-eye-blink">
        <ellipse cx="22" cy="15" rx="10" ry="11" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <g id="petPupilLeft" style="transition: transform 0.08s ease-out;">
          <circle cx="22" cy="15" r="5.5" fill="${petMood === 'thinking' ? '#4338ca' : '#0f172a'}"/>
          <circle cx="24" cy="12.5" r="2" fill="#ffffff"/>
          ${starEyes ? '<circle cx="20" cy="17.5" r="1.2" fill="#fde047"/>' : ''}
        </g>
      </g>
      <!-- Right Eye -->
      <g class="pet-eye-blink">
        <ellipse cx="58" cy="15" rx="10" ry="11" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <g id="petPupilRight" style="transition: transform 0.08s ease-out;">
          <circle cx="58" cy="15" r="5.5" fill="${petMood === 'thinking' ? '#4338ca' : '#0f172a'}"/>
          <circle cx="60" cy="12.5" r="2" fill="#ffffff"/>
          ${starEyes ? '<circle cx="56" cy="17.5" r="1.2" fill="#fde047"/>' : ''}
        </g>
      </g>
      <!-- Expressive Mouth -->
      ${isPetSpeaking ? `
        <ellipse cx="40" cy="27" rx="6" ry="4.5" fill="#e11d48" stroke="#0f172a" stroke-width="1.5"/>
        <ellipse cx="40" cy="28.5" rx="3" ry="1.8" fill="#fda4af"/>
      ` : `
        <path d="M 33 25 Q 40 31 47 25" fill="none" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round"/>
      `}
    </svg>
  `;
}

function speakPetReply(text, voiceStyleOverride = null) {
  const style = voiceStyleOverride || window.appState.petVoiceStyle || 'south_female';
  speakWithVoiceStyle(
    text,
    style,
    () => {
      isPetSpeaking = true;
      petMood = 'speaking';
      renderPetAssistant();
    },
    () => {
      isPetSpeaking = false;
      petMood = 'happy';
      renderPetAssistant();
    }
  );
}

async function askGeminiForPet(questionText, st) {
  const apiKey = (window.appState.geminiApiKey || import.meta.env.VITE_GEMINI_API_KEY || '').trim();
  const matchedCard = findKnowledgeCardByText(questionText, st.grade);

  if (!apiKey) {
    // Smart offline / no-key fallback
    if (matchedCard) {
      return { text: matchedCard.speechText, cardId: matchedCard.id };
    }
    const lower = questionText.toLowerCase();
    if (lower.includes('lịch thi') || lower.includes('thi')) {
      return {
        text: `📅 Lịch kiểm tra Cuối Kì I của ${st.name} (Lớp ${st.className}):\n- Toán & Tiếng Việt: Theo lịch nhà trường cuối tháng 12.\n- Tiếng Anh & Tin học: Hãy vào mục "📝 Làm Đề & Luyện Tập" để làm thử đề mới nhất nha!`,
        cardId: null
      };
    }
    const gradeCards = getKnowledgeForGrade(st.grade);
    const sample = gradeCards[0];
    return {
      text: `Mình đã ghi nhận câu hỏi "${questionText}" của ${st.name} (Lớp ${st.className})! Ba mẹ có thể nhập Gemini API Key trong mục 🔐 Ba Mẹ → Cài Đặt để mình trả lời mọi câu hỏi mở nhé. Còn bây giờ, bạn xem thử kiến thức trọng tâm Lớp ${st.grade} dưới đây nha:`,
      cardId: sample ? sample.id : null
    };
  }

  const tasks = st.dailyTasks || {};
  const todo = [
    !tasks.lecture ? 'Nghe 1 bài giảng' : null,
    !tasks.quiz ? 'Làm trắc nghiệm nhanh' : null,
    !tasks.practice ? 'Luyện 1 đề thi' : null
  ].filter(Boolean);

  const systemInstruction = `Bạn là Thú Cưng Trợ Lý AI dễ thương, nhiệt tình của học sinh ${st.name}, học lớp ${st.className} (Khối ${st.grade}, Tiểu học).
- Luôn xưng hô thân thiện (mình - ${st.name} hoặc bạn), trả lời ngắn gọn 3-5 câu, dễ hiểu với trẻ tiểu học, có ví dụ cụ thể.
- Nhiệm vụ hôm nay còn thiếu: ${todo.length ? todo.join(', ') : 'Đã hoàn thành hết!'}. Streak hiện tại: ${st.streak || 0} ngày, Sao: ${st.stars || 0}.
- Nếu câu hỏi liên quan đến hình học/kiến thức trong danh sách sau, hãy thêm đúng 1 thẻ ở cuối câu trả lời: [DIAGRAM:triangle], [DIAGRAM:trapezoid], [DIAGRAM:circle], [DIAGRAM:box], [DIAGRAM:rect_square], [DIAGRAM:fraction], [DIAGRAM:grade1_math], [DIAGRAM:vietnamese_rules].`;

  try {
    const resp = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: 'user', parts: [{ text: questionText }] }],
        generationConfig: { temperature: 0.6, maxOutputTokens: 450 }
      })
    });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    const data = await resp.json();
    let rawReply = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    if (!rawReply) throw new Error('Empty reply');

    let cardId = matchedCard ? matchedCard.id : null;
    const tagMatch = rawReply.match(/\[DIAGRAM:([a-z0-9_]+)\]/i);
    if (tagMatch) {
      cardId = tagMatch[1];
      rawReply = rawReply.replace(/\[DIAGRAM:[a-z0-9_]+\]/gi, '').trim();
    }
    return { text: rawReply, cardId };
  } catch (err) {
    console.warn('Gemini Pet fallback:', err);
    if (matchedCard) {
      return { text: matchedCard.speechText, cardId: matchedCard.id };
    }
    return {
      text: `Ui, mạng hơi chậm một chút! ${st.name} thử hỏi lại hoặc bấm các chủ đề kiến thức Lớp ${st.grade} ở phía trên để mình giảng và vẽ hình cho xem nhé!`,
      cardId: null
    };
  }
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

  const vis = getStudentCompanionVisual(st);
  const gradeCards = getKnowledgeForGrade(st.grade);
  const messages = getStudentMessages(st);
  const voiceStyle = window.appState.petVoiceStyle || 'south_female';
  const autoSpeak = window.appState.petAutoSpeak !== false;

  root.innerHTML = `
    <div class="fixed bottom-20 md:bottom-5 right-3 sm:right-5 z-50 flex flex-col items-end gap-2.5 pointer-events-none">
      ${isChatOpen ? `
        <div class="pointer-events-auto w-[92vw] max-w-md bg-white rounded-3xl border-4 border-indigo-400 shadow-2xl overflow-hidden flex flex-col max-h-[75vh]">
          <!-- Chat Header -->
          <div class="bg-gradient-to-r from-indigo-600 via-sky-600 to-cyan-600 text-white px-4 py-3 flex items-center justify-between gap-2">
            <div class="flex items-center gap-2.5 min-w-0">
              <img src="${escapeHtml(vis.imageUrl)}" alt="${escapeHtml(vis.comp.name)}" class="w-10 h-10 rounded-2xl object-cover border-2 border-amber-300 bg-white shrink-0" />
              <div class="min-w-0">
                <div class="font-black text-sm truncate">${escapeHtml(vis.comp.name)} • Trợ Lý Lớp ${st.grade}</div>
                <div class="text-[11px] font-bold text-sky-100 truncate">Giảng bài • Vẽ hình • Nhắc lịch thi</div>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0">
              <button onclick="togglePetAutoSpeak()" class="px-2 py-1 rounded-xl text-xs font-black ${autoSpeak ? 'bg-amber-400 text-slate-900' : 'bg-white/20 text-white'}" title="Tự động đọc câu trả lời">
                ${autoSpeak ? '🔊 Tự đọc' : '🔇 Tắt tiếng'}
              </button>
              <button onclick="togglePetChat()" class="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 font-black text-sm">✕</button>
            </div>
          </div>

          <!-- Voice Selector & Quick Knowledge Chips -->
          <div class="bg-indigo-50/80 border-b border-indigo-200 px-3 py-2 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-black text-indigo-900">🎙️ Giọng đọc:</span>
              <select onchange="changePetVoiceStyle(this.value)" class="flex-1 border border-indigo-300 rounded-xl px-2 py-1 text-xs font-extrabold bg-white text-slate-800">
                <option value="south_female" ${voiceStyle === 'south_female' ? 'selected' : ''}>👩 Cô giáo Miền Nam</option>
                <option value="north_female" ${voiceStyle === 'north_female' ? 'selected' : ''}>👩 Cô giáo Miền Bắc</option>
                <option value="pet_cute" ${voiceStyle === 'pet_cute' ? 'selected' : ''}>🐾 Giọng Thú Cưng Vui Nhộn</option>
                <option value="english" ${voiceStyle === 'english' ? 'selected' : ''}>🇬🇧 English Tutor</option>
              </select>
              ${isPetSpeaking ? `<button onclick="stopPetSpeech()" class="px-2 py-1 rounded-lg bg-rose-500 text-white text-[11px] font-black">⏹ Dừng</button>` : ''}
            </div>

            <div class="flex items-center gap-1.5 overflow-x-auto pb-0.5">
              ${gradeCards.map(c => `
                <button onclick="askPetKnowledgeCard('${c.id}')" class="shrink-0 px-2.5 py-1 rounded-xl bg-white hover:bg-sky-100 border border-sky-300 text-sky-900 font-black text-[11px] shadow-xs">
                  📘 ${escapeHtml(c.title.split('(')[0].trim())}
                </button>
              `).join('')}
              <button onclick="sendPetQuestion('Hôm nay con cần học gì và lịch thi thế nào?')" class="shrink-0 px-2.5 py-1 rounded-xl bg-amber-100 hover:bg-amber-200 border border-amber-300 text-amber-900 font-black text-[11px]">
                📅 Nhắc học & Lịch thi
              </button>
            </div>
          </div>

          <!-- Messages Area -->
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
                  <img src="${escapeHtml(vis.imageUrl)}" class="w-7 h-7 rounded-full object-cover border border-indigo-300 shrink-0 mt-1" />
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
          </div>

          <!-- Input Bar -->
          <form onsubmit="handlePetChatSubmit(event)" class="p-2.5 bg-white border-t border-slate-200 flex items-center gap-2">
            <button type="button" onclick="startPetVoiceInput()" class="w-10 h-10 rounded-xl ${isListeningVoice ? 'bg-rose-500 text-white animate-pulse' : 'bg-slate-100 hover:bg-sky-100 text-slate-700'} font-black text-lg shrink-0" title="Nói câu hỏi bằng micro">
              🎙️
            </button>
            <input id="petChatInput" type="text" placeholder="Hỏi bài Lớp ${st.grade} (VD: Diện tích tam giác)..." class="flex-1 border-2 border-slate-300 focus:border-indigo-500 rounded-xl px-3 py-2 text-xs sm:text-sm font-bold outline-none" />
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

      <!-- Living Hopping Pet Character with Soulful Eyes -->
      <button id="livingPetBody" onclick="togglePetChat()" class="pointer-events-auto relative group focus:outline-none ${isPetSpeaking ? 'pet-speaking' : 'pet-hop-roam'}" title="Bấm vào bạn đồng hành để trò chuyện!">
        <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-full p-1 bg-gradient-to-br from-amber-300 via-sky-400 to-indigo-500 shadow-2xl border-2 border-white relative">
          <img src="${escapeHtml(vis.imageUrl)}" alt="${escapeHtml(vis.comp.name)}" class="w-full h-full rounded-full object-cover bg-white" />
          <!-- Soulful Interactive Eyes & Mouth Overlay -->
          <div class="absolute inset-x-0 bottom-2 flex justify-center">
            <div class="bg-white/90 backdrop-blur-xs rounded-full px-1.5 py-0.5 border border-indigo-200 shadow-md">
              ${renderSoulfulEyesOverlay()}
            </div>
          </div>
          <span class="absolute -top-1 -left-1 px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-900 font-black text-[10px] border border-white shadow">
            ${isPetSpeaking ? '🔊' : '🤖 AI'}
          </span>
        </div>
      </button>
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
    const msgs = getStudentMessages(st);
    const m = msgs[idx];
    if (m && m.text) speakPetReply(m.text);
  };

  window.askPetKnowledgeCard = (cardId) => {
    const st = deps.getActiveStudent();
    const card = getKnowledgeCardById(cardId);
    if (!st || !card) return;
    const msgs = getStudentMessages(st);
    msgs.push({ role: 'user', text: `Dạy mình bài: ${card.title}` });
    msgs.push({ role: 'pet', text: card.speechText, cardId: card.id });
    renderPetAssistant();
    if (window.appState.petAutoSpeak !== false) {
      speakPetReply(card.speechText);
    }
  };

  window.sendPetQuestion = async (rawText) => {
    const st = deps.getActiveStudent();
    const q = String(rawText || '').trim();
    if (!st || !q) return;

    const msgs = getStudentMessages(st);
    msgs.push({ role: 'user', text: q });
    petMood = 'thinking';
    renderPetAssistant();

    const reply = await askGeminiForPet(q, st);
    petMood = 'happy';
    msgs.push({ role: 'pet', text: reply.text, cardId: reply.cardId || null });
    renderPetAssistant();

    if (window.appState.petAutoSpeak !== false) {
      speakPetReply(reply.text);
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
