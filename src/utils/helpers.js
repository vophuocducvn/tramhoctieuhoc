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

const EXAM_TARGET_DATE = new Date('2027-01-05T07:30:00+07:00').getTime();

export function startRealTimeExamCountdown() {
  const tick = () => {
    const now = Date.now();
    const diff = Math.max(0, EXAM_TARGET_DATE - now);
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    const dEl = document.getElementById('cdDays');
    const hEl = document.getElementById('cdHours');
    const mEl = document.getElementById('cdMinutes');
    const sEl = document.getElementById('cdSeconds');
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
