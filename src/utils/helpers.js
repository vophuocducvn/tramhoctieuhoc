export function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function fmtVN(num, maxDec = 4) {
  const rounded = Number(num.toFixed(maxDec));
  return String(rounded).replace('.', ',');
}

export function escapeAttr(str) {
  return String(str).replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function showToast(msg, color = 'sky') {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  const el = document.createElement('div');
  const styles = {
    sky: 'bg-sky-600 text-white border-sky-800',
    emerald: 'bg-emerald-600 text-white border-emerald-800',
    amber: 'bg-amber-500 text-white border-amber-700',
    rose: 'bg-rose-600 text-white border-rose-800'
  };
  el.className = `${styles[color] || styles.sky} border-b-4 px-4 py-3 rounded-2xl shadow-xl font-extrabold text-sm pointer-events-auto transition-all`;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 300);
  }, 3600);
}

export const OFFICIAL_EXAM_SCHEDULE = [
  { date: '2026-12-28T07:30:00+07:00', dayLabel: 'Thứ Hai 28/12', session: 'Sáng 07:30 – 08:10', subject: 'Tiếng Anh', title: 'Tiếng Anh lớp 5', grades: [5], duration: '40 phút' },
  { date: '2026-12-28T14:00:00+07:00', dayLabel: 'Thứ Hai 28/12', session: 'Chiều 14:00 – 14:40', subject: 'Lịch sử & Địa lí', title: 'Lịch sử và Địa lí lớp 4, 5', grades: [5], duration: '40 phút' },
  { date: '2026-12-29T14:00:00+07:00', dayLabel: 'Thứ Ba 29/12', session: 'Chiều 14:00 – 14:40', subject: 'Khoa học', title: 'Khoa học lớp 4, 5', grades: [5], duration: '40 phút' },
  { date: '2026-12-30T14:00:00+07:00', dayLabel: 'Thứ Tư 30/12', session: 'Chiều 14:00 – 14:40', subject: 'Công nghệ', title: 'Công nghệ lớp 3, 4, 5', grades: [5], duration: '40 phút' },
  { date: '2026-12-31T07:30:00+07:00', dayLabel: 'Thứ Năm 31/12', session: 'Sáng 07:30 – 08:10', subject: 'Tin học', title: 'Tin học lớp 3, 4, 5 (Lý thuyết)', grades: [5], duration: '40 phút' },
  { date: '2026-12-31T14:00:00+07:00', dayLabel: 'Thứ Năm 31/12', session: 'Chiều 14:00 – 15:00', subject: 'Tiếng Việt', title: 'Tiếng Việt (Đọc thành tiếng)', grades: [1, 5], duration: 'Theo danh sách' },
  { date: '2027-01-05T07:30:00+07:00', dayLabel: 'Thứ Ba 05/01', session: 'Sáng 07:30 – 08:10', subject: 'Tiếng Việt', title: 'Tiếng Việt (Đọc hiểu)', grades: [1, 5], duration: '40 phút' },
  { date: '2027-01-05T09:00:00+07:00', dayLabel: 'Thứ Ba 05/01', session: 'Sáng 09:00 – 09:40', subject: 'Tiếng Việt', title: 'Tiếng Việt (Tập làm văn)', grades: [1, 5], duration: '40 phút' },
  { date: '2027-01-06T07:30:00+07:00', dayLabel: 'Thứ Tư 06/01', session: 'Sáng 07:30 – 08:10', subject: 'Toán', title: 'Toán lớp 1 – 5', grades: [1, 5], duration: '40 phút' }
];

export function getNextExamForGrade(grade) {
  const now = Date.now();
  const list = OFFICIAL_EXAM_SCHEDULE.filter(e => e.grades.includes(grade));
  return list.find(e => new Date(e.date).getTime() > now) || list[list.length - 1];
}

export function startRealTimeExamCountdown() {
  const tick = () => {
    const grade = window.appState?.profiles?.[window.appState?.activeStudentId]?.grade || 5;
    const nextExam = getNextExamForGrade(grade);
    const targetMs = new Date(nextExam.date).getTime();
    const diff = Math.max(0, targetMs - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const lblEl = document.getElementById('cdExamLabel');
    const dEl = document.getElementById('cdDays');
    const hEl = document.getElementById('cdHours');
    const mEl = document.getElementById('cdMinutes');
    const sEl = document.getElementById('cdSeconds');
    if (lblEl) lblEl.textContent = `⏳ Thi ${nextExam.subject} (${nextExam.dayLabel.split(' ')[2] || nextExam.dayLabel}):`;
    if (dEl) dEl.textContent = String(days);
    if (hEl) hEl.textContent = String(hours).padStart(2, '0');
    if (mEl) mEl.textContent = String(minutes).padStart(2, '0');
    if (sEl) sEl.textContent = String(seconds).padStart(2, '0');
  };
  tick();
  setInterval(tick, 1000);
}

export async function hashPin(pin) {
  const data = new TextEncoder().encode(`tramhoctieuhoc_salt_2026_${String(pin).trim()}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

export function normalizeAnswerText(val) {
  return String(val ?? '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/\s*,\s*/g, ',')
    .replace(/(\d)\s+(\d)/g, '$1$2');
}

export function getLocalDateStr(dateObj = new Date()) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function shiftLocalDateStr(dateStr, deltaDays) {
  const base = new Date(`${dateStr}T00:00:00`);
  base.setDate(base.getDate() + deltaDays);
  return getLocalDateStr(base);
}
