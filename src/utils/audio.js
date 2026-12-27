let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx && typeof window !== 'undefined') {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  return audioCtx;
}

export function playSound(type) {
  try {
    const ctx = getAudioCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const now = ctx.currentTime;

    if (type === 'correct') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.1);
      osc.frequency.setValueAtTime(783.99, now + 0.2);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.45);
    } else if (type === 'wrong') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.setValueAtTime(180, now + 0.15);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      osc.start(now);
      osc.stop(now + 0.35);
    } else if (type === 'star') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(587.33, now);
      osc.frequency.setValueAtTime(880, now + 0.12);
      osc.frequency.setValueAtTime(1174.66, now + 0.24);
      gain.gain.setValueAtTime(0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.55);
      osc.start(now);
      osc.stop(now + 0.55);
    } else if (type === 'warning') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, now);
      osc.frequency.setValueAtTime(880, now + 0.2);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
    }
  } catch (e) {}
}

let cachedVoices = [];
export let fallbackAudioEl = null;

export function loadBrowserVoices() {
  if ('speechSynthesis' in window) {
    cachedVoices = window.speechSynthesis.getVoices();
  }
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadBrowserVoices();
  window.speechSynthesis.onvoiceschanged = loadBrowserVoices;
}

function normalizeVietnameseMathSpeech(text) {
  return String(text)
    .replace(/(\d+),(\d+)/g, '$1 phẩy $2')
    .replace(/km²/g, 'ki-lô-mét vuông')
    .replace(/m²/g, 'mét vuông')
    .replace(/dm²/g, 'đề-xi-mét vuông')
    .replace(/cm²/g, 'xăng-ti-mét vuông')
    .replace(/ha\b/g, 'héc-ta')
    .replace(/Scratch/gi, 'Sờ-cờ-rát')
    .replace(/\s*:\s*/g, ' chia ')
    .replace(/\s*×\s*/g, ' nhân ')
    .replace(/\s*=\s*/g, ' bằng ');
}

let activeSegmentTimer = null;
let speechSessionId = 0;

export function stopAllSpeech() {
  speechSessionId++;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
  if (activeSegmentTimer) {
    clearInterval(activeSegmentTimer);
    activeSegmentTimer = null;
  }
  if (fallbackAudioEl) {
    try {
      fallbackAudioEl.pause();
      fallbackAudioEl.currentTime = 0;
      fallbackAudioEl.src = '';
    } catch (e) {}
    fallbackAudioEl.ontimeupdate = null;
    fallbackAudioEl.onended = null;
    fallbackAudioEl.onerror = null;
    fallbackAudioEl.onloadedmetadata = null;
    fallbackAudioEl = null;
  }
}

export function playAudioSegment(url, { startSec = 0, endSec = null, onEnd = null } = {}) {
  stopAllSpeech();
  const mySession = speechSessionId;
  try {
    const audio = new Audio(url);
    fallbackAudioEl = audio;
    const finish = () => {
      if (activeSegmentTimer) {
        clearInterval(activeSegmentTimer);
        activeSegmentTimer = null;
      }
      if (fallbackAudioEl === audio) {
        audio.pause();
        fallbackAudioEl = null;
      }
      if (mySession === speechSessionId && onEnd) onEnd();
    };
    audio.onended = finish;
    audio.onerror = finish;
    const beginPlay = () => {
      if (mySession !== speechSessionId) {
        audio.pause();
        return;
      }
      if (startSec > 0) {
        try { audio.currentTime = startSec; } catch (e) {}
      }
      if (endSec !== null && endSec > startSec) {
        activeSegmentTimer = setInterval(() => {
          if (mySession !== speechSessionId || fallbackAudioEl !== audio) {
            clearInterval(activeSegmentTimer);
            activeSegmentTimer = null;
            return;
          }
          if (audio.currentTime >= endSec) {
            finish();
          }
        }, 120);
      }
      audio.play().catch(finish);
    };
    if (audio.readyState >= 1) {
      beginPlay();
    } else {
      audio.onloadedmetadata = beginPlay;
    }
  } catch (e) {
    if (mySession === speechSessionId && onEnd) onEnd();
  }
}

function playGoogleTTSFallback(cleanText, langCode, onEndCallback, mySession = speechSessionId) {
  try {
    const chunks = cleanText.match(/.{1,170}(\s|$|,|\.)/g) || [cleanText];
    let idx = 0;
    const playNext = () => {
      if (mySession !== speechSessionId) return;
      if (idx >= chunks.length) {
        if (onEndCallback) onEndCallback();
        return;
      }
      const part = encodeURIComponent(chunks[idx].trim());
      idx++;
      const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=${langCode}&q=${part}`;
      const audio = new Audio(url);
      fallbackAudioEl = audio;
      audio.onended = () => { if (mySession === speechSessionId) playNext(); };
      audio.onerror = () => { if (mySession === speechSessionId && onEndCallback) onEndCallback(); };
      audio.play().catch(() => { if (mySession === speechSessionId && onEndCallback) onEndCallback(); });
    };
    playNext();
  } catch (e) {
    if (mySession === speechSessionId && onEndCallback) onEndCallback();
  }
}

export function speakText(rawText, lang = 'vi', onEndCallback = null, audioUrl = null) {
  stopAllSpeech();
  const mySession = speechSessionId;
  if (audioUrl) {
    try {
      const audio = new Audio(audioUrl);
      fallbackAudioEl = audio;
      audio.onended = () => {
        if (fallbackAudioEl === audio) fallbackAudioEl = null;
        if (mySession === speechSessionId && onEndCallback) onEndCallback();
      };
      audio.onerror = () => {
        if (fallbackAudioEl === audio) fallbackAudioEl = null;
        if (mySession === speechSessionId) speakText(rawText, lang, onEndCallback, null);
      };
      audio.play().catch(() => {
        if (fallbackAudioEl === audio) fallbackAudioEl = null;
        if (mySession === speechSessionId) speakText(rawText, lang, onEndCallback, null);
      });
      return;
    } catch (e) {}
  }

  const text = lang === 'vi' ? normalizeVietnameseMathSpeech(rawText) : rawText;

  if (!('speechSynthesis' in window)) {
    playGoogleTTSFallback(text, lang === 'en' ? 'en-US' : 'vi', onEndCallback, mySession);
    return;
  }

  loadBrowserVoices();
  const utterance = new SpeechSynthesisUtterance(text);

  if (lang === 'en') {
    utterance.lang = 'en-US';
    utterance.rate = 0.92;
    const enVoice = cachedVoices.find(v => v.lang === 'en-US' && (v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Jenny')))
      || cachedVoices.find(v => v.lang.startsWith('en'));
    if (enVoice) utterance.voice = enVoice;
    utterance.onend = () => { if (mySession === speechSessionId && onEndCallback) onEndCallback(); };
    utterance.onerror = () => { if (mySession === speechSessionId) playGoogleTTSFallback(text, 'en-US', onEndCallback, mySession); };
    window.speechSynthesis.speak(utterance);
  } else {
    utterance.lang = 'vi-VN';
    utterance.rate = 0.95;
    utterance.pitch = 1.05;
    const viVoices = cachedVoices.filter(v => v.lang.toLowerCase().includes('vi'));
    if (viVoices.length > 0) {
      const region = window.appState?.voiceRegion || 'south';
      const southVoice = region === 'north'
        ? viVoices.find(v => /an|minh|north|bắc/i.test(v.name)) || viVoices[0]
        : viVoices.find(v => /hoaimy|linh|mai|southern|nam|google/i.test(v.name)) || viVoices[0];
      utterance.voice = southVoice;
      utterance.onend = () => { if (mySession === speechSessionId && onEndCallback) onEndCallback(); };
      utterance.onerror = () => { if (mySession === speechSessionId) playGoogleTTSFallback(text, 'vi', onEndCallback, mySession); };
      window.speechSynthesis.speak(utterance);
    } else {
      playGoogleTTSFallback(text, 'vi', onEndCallback, mySession);
    }
  }
}

export function speakWithVoiceStyle(rawText, voiceStyle = 'south_female', onStart = null, onEnd = null) {
  stopAllSpeech();
  const mySession = speechSessionId;
  const isEn = voiceStyle === 'english';
  const text = isEn ? String(rawText || '') : normalizeVietnameseMathSpeech(rawText);
  if (!text.trim()) {
    if (onEnd) onEnd();
    return;
  }

  if (!('speechSynthesis' in window)) {
    if (onStart) onStart();
    playGoogleTTSFallback(text, isEn ? 'en-US' : 'vi', onEnd, mySession);
    return;
  }

  loadBrowserVoices();
  const utterance = new SpeechSynthesisUtterance(text);
  if (isEn) {
    utterance.lang = 'en-US';
    utterance.rate = 0.94;
    utterance.pitch = 1.05;
    const enVoice = cachedVoices.find(v => v.lang === 'en-US' && (v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Jenny')))
      || cachedVoices.find(v => v.lang.startsWith('en'));
    if (enVoice) utterance.voice = enVoice;
  } else {
    utterance.lang = 'vi-VN';
    const viVoices = cachedVoices.filter(v => v.lang.toLowerCase().includes('vi'));
    if (voiceStyle === 'north_female') {
      utterance.rate = 0.98;
      utterance.pitch = 1.0;
      const northV = viVoices.find(v => /an|minh|north|bắc/i.test(v.name)) || viVoices[0];
      if (northV) utterance.voice = northV;
    } else if (voiceStyle === 'pet_cute') {
      utterance.rate = 1.1;
      utterance.pitch = 1.38;
      const cuteV = viVoices.find(v => /hoaimy|linh|mai|southern|nam|google/i.test(v.name)) || viVoices[0];
      if (cuteV) utterance.voice = cuteV;
    } else {
      utterance.rate = 0.96;
      utterance.pitch = 1.08;
      const southV = viVoices.find(v => /hoaimy|linh|mai|southern|nam|google/i.test(v.name)) || viVoices[0];
      if (southV) utterance.voice = southV;
    }
  }

  let ended = false;
  const finish = () => {
    if (ended) return;
    ended = true;
    if (mySession === speechSessionId && onEnd) onEnd();
  };
  utterance.onstart = () => { if (mySession === speechSessionId && onStart) onStart(); };
  utterance.onend = finish;
  utterance.onerror = () => {
    if (mySession !== speechSessionId) return;
    if (onStart) onStart();
    playGoogleTTSFallback(text, isEn ? 'en-US' : 'vi', finish, mySession);
  };
  if (onStart) onStart();
  window.speechSynthesis.speak(utterance);
}
