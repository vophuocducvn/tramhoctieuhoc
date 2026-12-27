import { getStudentCompanionVisual, COMPANIONS, getPetImageUrl } from '../data/curriculum.js';
import { escapeHtml, showToast } from '../utils/helpers.js';
import { saveStateToCloud } from '../firebase/sync.js';

const PRESET_AVATAR_EMOJIS = [
  { id: 'astronaut', label: 'Phi hành gia', bg: 'from-sky-400 to-indigo-600', emoji: '🧑‍🚀' },
  { id: 'princess', label: 'Công chúa', bg: 'from-rose-400 to-pink-600', emoji: '👸' },
  { id: 'superhero', label: 'Siêu anh hùng', bg: 'from-amber-400 to-orange-600', emoji: '🦸' },
  { id: 'scientist', label: 'Nhà khoa học', bg: 'from-emerald-400 to-teal-600', emoji: '🧑‍🔬' },
  { id: 'artist', label: 'Họa sĩ nhí', bg: 'from-purple-400 to-fuchsia-600', emoji: '🧑‍🎨' },
  { id: 'wizard', label: 'Phù thủy thông thái', bg: 'from-indigo-500 to-violet-700', emoji: '🧙' }
];

function emojiToDataUrl(emoji, bgStart = '#38bdf8', bgEnd = '#4f46e5') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgStart}"/>
        <stop offset="100%" stop-color="${bgEnd}"/>
      </linearGradient>
    </defs>
    <rect width="160" height="160" rx="40" fill="url(#g)"/>
    <text x="80" y="106" font-size="84" text-anchor="middle">${emoji}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

const PRESET_COLOR_MAP = {
  astronaut: ['#38bdf8', '#4f46e5'],
  princess: ['#fb7185', '#db2777'],
  superhero: ['#fbbf24', '#ea580c'],
  scientist: ['#34d399', '#0d9488'],
  artist: ['#c084fc', '#c026d3'],
  wizard: ['#6366f1', '#6d28d9']
};

export function getStudentAvatarSrc(st) {
  if (st?.avatarUrl) return st.avatarUrl;
  const vis = getStudentCompanionVisual(st);
  return vis.imageUrl;
}

function getThemeCardClasses(st) {
  const color = st?.themeColor || (st?.id === 'vy' ? 'rose' : 'sky');
  if (color === 'rose') {
    return {
      border: 'border-rose-300 hover:border-rose-500',
      bg: 'from-rose-50 via-white to-pink-50',
      badge: 'bg-rose-600 text-white',
      btn: 'bg-rose-600 hover:bg-rose-500 text-white'
    };
  }
  if (color === 'emerald') {
    return {
      border: 'border-emerald-300 hover:border-emerald-500',
      bg: 'from-emerald-50 via-white to-teal-50',
      badge: 'bg-emerald-600 text-white',
      btn: 'bg-emerald-600 hover:bg-emerald-500 text-white'
    };
  }
  if (color === 'amber') {
    return {
      border: 'border-amber-300 hover:border-amber-500',
      bg: 'from-amber-50 via-white to-orange-50',
      badge: 'bg-amber-500 text-white',
      btn: 'bg-amber-500 hover:bg-amber-400 text-white'
    };
  }
  if (color === 'indigo' || color === 'purple') {
    return {
      border: 'border-indigo-300 hover:border-indigo-500',
      bg: 'from-indigo-50 via-white to-purple-50',
      badge: 'bg-indigo-600 text-white',
      btn: 'bg-indigo-600 hover:bg-indigo-500 text-white'
    };
  }
  return {
    border: 'border-sky-300 hover:border-sky-500',
    bg: 'from-sky-50 via-white to-indigo-50',
    badge: 'bg-sky-600 text-white',
    btn: 'bg-sky-600 hover:bg-sky-500 text-white'
  };
}

export function renderProfileGate() {
  const gate = document.getElementById('profileGateOverlay');
  if (!gate) return;

  if (window.appState.profileSelected) {
    gate.classList.add('hidden');
    gate.innerHTML = '';
    return;
  }

  gate.classList.remove('hidden');
  const students = Object.values(window.appState.profiles || {});

  gate.innerHTML = `
    <div class="min-h-screen w-full bg-gradient-to-br from-sky-100 via-indigo-50 to-amber-50 flex flex-col items-center justify-center p-4 sm:p-8 relative overflow-y-auto">
      <div class="max-w-5xl w-full space-y-6 my-auto">
        <div class="flex flex-wrap items-center justify-between gap-3 bg-white/90 backdrop-blur-md px-5 py-4 rounded-3xl border-2 border-sky-200 shadow-sm">
          <div class="flex items-center gap-3">
            <div class="w-12 h-12 rounded-2xl bg-sky-600 text-white flex items-center justify-center text-2xl shadow">🏫</div>
            <div>
              <h1 class="text-xl sm:text-2xl font-black text-slate-800">TRẠM HỌC TẬP THÔNG MINH</h1>
              <p class="text-xs sm:text-sm font-bold text-slate-500">Hôm nay bé nào vào học nhỉ? Hãy bấm chọn hồ sơ của mình nhé!</p>
            </div>
          </div>
          <button onclick="openParentModal()" class="btn-3d bg-slate-800 hover:bg-slate-700 text-white font-black px-4 py-2.5 rounded-2xl text-xs sm:text-sm flex items-center gap-2">
            🔐 Ba Mẹ (Thêm Bé / Cài Đặt)
          </button>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-${Math.min(3, Math.max(2, students.length))} gap-5">
          ${students.map(st => {
            const vis = getStudentCompanionVisual(st);
            const avatarSrc = getStudentAvatarSrc(st);
            const cls = getThemeCardClasses(st);
            return `
              <div class="group bg-gradient-to-b ${cls.bg} rounded-3xl border-4 ${cls.border} p-5 sm:p-6 shadow-lg hover:shadow-2xl transition-all flex flex-col items-center text-center relative">
                <button onclick="event.stopPropagation(); openAvatarEditor('${st.id}')" class="absolute top-3 right-3 px-3 py-1.5 rounded-xl bg-white/95 hover:bg-amber-100 border border-slate-300 text-slate-700 font-black text-xs shadow-sm flex items-center gap-1" title="Đổi ảnh đại diện">
                  ✏️ Đổi ảnh
                </button>

                <button onclick="selectStudentAndEnter('${st.id}')" class="w-full flex flex-col items-center text-center focus:outline-none">
                  <div class="relative mt-2 mb-4">
                    <img src="${escapeHtml(avatarSrc)}" alt="${escapeHtml(st.name)}" class="w-32 h-32 sm:w-36 sm:h-36 rounded-full object-cover border-4 border-white shadow-xl group-hover:scale-105 transition-transform bg-white" />
                    <img src="${escapeHtml(vis.imageUrl)}" alt="${escapeHtml(vis.comp.name)}" class="w-12 h-12 rounded-2xl object-cover border-2 border-amber-400 shadow-md absolute -bottom-1 -right-2 bg-white" title="${escapeHtml(vis.comp.name)} Cấp ${vis.unlockedLvl}" />
                  </div>

                  <span class="px-3.5 py-1 rounded-full text-xs font-black ${cls.badge} shadow-sm">
                    LỚP ${escapeHtml(st.className)} • Khối ${st.grade}
                  </span>

                  <h2 class="text-2xl font-black text-slate-800 mt-2.5">${escapeHtml(st.name)}</h2>
                  <p class="text-xs font-bold text-slate-500 mt-0.5">${escapeHtml(st.school || 'Tiểu học Cái Khế')}</p>

                  <div class="flex items-center justify-center gap-2.5 mt-4 flex-wrap">
                    <span class="px-3 py-1.5 rounded-2xl bg-amber-100 border border-amber-300 text-amber-800 font-black text-sm">⭐ ${st.stars || 0} Sao</span>
                    <span class="px-3 py-1.5 rounded-2xl bg-rose-100 border border-rose-300 text-rose-700 font-black text-sm">🔥 ${st.streak || 0} ngày</span>
                  </div>

                  <div class="mt-5 w-full py-3 rounded-2xl ${cls.btn} font-black text-base shadow-md group-hover:brightness-110 transition-all">
                    🚀 Bắt Đầu Học Ngay!
                  </div>
                </button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

function compressImageFile(file, maxSize = 220) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Không đọc được ảnh'));
    reader.onload = (ev) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Ảnh không hợp lệ'));
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = Math.min(maxSize / img.width, maxSize / img.height, 1);
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  });
}

export function openAvatarEditor(studentId) {
  const st = window.appState.profiles[studentId];
  if (!st) return;

  let modal = document.getElementById('avatarEditorModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'avatarEditorModal';
    modal.className = 'fixed inset-0 z-[70] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4';
    document.body.appendChild(modal);
  }
  modal.classList.remove('hidden');

  const currentSrc = getStudentAvatarSrc(st);
  modal.innerHTML = `
    <div class="bg-white w-full max-w-lg rounded-3xl border-4 border-sky-300 shadow-2xl p-5 sm:p-6 space-y-5 max-h-[90vh] overflow-y-auto">
      <div class="flex items-center justify-between border-b border-slate-200 pb-3">
        <div>
          <h3 class="text-lg sm:text-xl font-black text-slate-800">📸 Đổi Ảnh Đại Diện: ${escapeHtml(st.name)}</h3>
          <p class="text-xs font-bold text-slate-500">Bé có thể tải ảnh thật của mình hoặc chọn nhân vật yêu thích!</p>
        </div>
        <button onclick="closeAvatarEditor()" class="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 font-black text-slate-600">✕</button>
      </div>

      <div class="flex flex-col items-center gap-3">
        <img id="avatarPreviewImg" src="${escapeHtml(currentSrc)}" alt="Avatar preview" class="w-28 h-28 rounded-full object-cover border-4 border-sky-400 shadow-lg bg-slate-50" />
        <label class="cursor-pointer btn-3d bg-sky-600 hover:bg-sky-500 text-white font-black px-5 py-2.5 rounded-2xl text-sm inline-flex items-center gap-2">
          📁 Tải Ảnh Từ Máy / Chụp Ảnh
          <input type="file" accept="image/*" class="hidden" onchange="handleAvatarFileUpload(event, '${st.id}')" />
        </label>
      </div>

      <div>
        <div class="text-xs font-black text-slate-500 uppercase mb-2">✨ Hoặc chọn nhanh Avatar vui nhộn:</div>
        <div class="grid grid-cols-3 sm:grid-cols-6 gap-2">
          ${PRESET_AVATAR_EMOJIS.map(item => `
            <button onclick="applyPresetEmojiAvatar('${st.id}', '${item.id}', '${item.emoji}')" class="p-2 rounded-2xl border-2 border-slate-200 hover:border-sky-500 bg-slate-50 hover:bg-sky-50 flex flex-col items-center gap-1 transition-all">
              <span class="text-2xl">${item.emoji}</span>
              <span class="text-[10px] font-extrabold text-slate-600 leading-tight">${item.label}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div>
        <div class="text-xs font-black text-slate-500 uppercase mb-2">🐾 Hoặc dùng ảnh Thú Cưng 3D:</div>
        <div class="grid grid-cols-5 gap-2">
          ${COMPANIONS.map(c => {
            const lvl = (st.companionLevels && st.companionLevels[c.id]) || 1;
            const imgUrl = getPetImageUrl(c.id, lvl);
            return `
              <button onclick="applyCustomAvatarUrl('${st.id}', '${escapeHtml(imgUrl)}')" class="p-1.5 rounded-2xl border-2 border-slate-200 hover:border-indigo-500 bg-white flex flex-col items-center gap-1">
                <img src="${escapeHtml(imgUrl)}" alt="${escapeHtml(c.name)}" class="w-11 h-11 rounded-xl object-cover" />
                <span class="text-[10px] font-extrabold text-slate-700 truncate w-full text-center">${escapeHtml(c.name.split(' ')[0])}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

export function registerProfileGateActions(deps) {
  window.selectStudentAndEnter = (studentId) => {
    if (!window.appState.profiles[studentId]) return;
    window.appState.activeStudentId = studentId;
    window.appState.profileSelected = true;
    deps.renderAll();
    const st = window.appState.profiles[studentId];
    showToast(`Chào mừng ${st.name} (Lớp ${st.className}) đã quay trở lại! 🚀`, st.themeColor || 'sky');
  };

  window.openProfileGate = () => {
    window.appState.profileSelected = false;
    deps.renderAll();
  };

  window.openAvatarEditor = (studentId) => openAvatarEditor(studentId);

  window.closeAvatarEditor = () => {
    const modal = document.getElementById('avatarEditorModal');
    if (modal) modal.classList.add('hidden');
  };

  window.handleAvatarFileUpload = async (event, studentId) => {
    const file = event?.target?.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 220);
      const st = window.appState.profiles[studentId];
      if (!st) return;
      st.avatarUrl = dataUrl;
      window.closeAvatarEditor();
      deps.renderAll();
      showToast(`📸 Đã cập nhật ảnh đại diện mới cho ${st.name}!`, 'emerald');
      saveStateToCloud({ studentId });
    } catch (err) {
      showToast('⚠️ Không thể xử lý ảnh này, bé thử ảnh khác nhé!', 'rose');
    }
  };

  window.applyPresetEmojiAvatar = async (studentId, presetId, emoji) => {
    const colors = PRESET_COLOR_MAP[presetId] || ['#38bdf8', '#4f46e5'];
    const dataUrl = emojiToDataUrl(emoji, colors[0], colors[1]);
    await window.applyCustomAvatarUrl(studentId, dataUrl);
  };

  window.applyCustomAvatarUrl = async (studentId, url) => {
    const st = window.appState.profiles[studentId];
    if (!st) return;
    st.avatarUrl = url;
    window.closeAvatarEditor();
    deps.renderAll();
    showToast(`✨ Đã đổi ảnh đại diện cho ${st.name}!`, 'emerald');
    saveStateToCloud({ studentId });
  };
}
