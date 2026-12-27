import { initializeApp } from 'firebase/app';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteField,
  onSnapshot
} from 'firebase/firestore';
import { DEFAULT_REWARDS } from '../data/curriculum.js';
import { hashPin, showToast, getLocalDateStr, shiftLocalDateStr } from '../utils/helpers.js';

const LOCAL_BACKUP_KEY = 'tramhoctieuhoc_backup_v2';

const firebaseConfig = {
  apiKey: "AIzaSyDaq20QdunfiT5z3ordSUCj5Q7S-nirNVY",
  authDomain: "tramhoctieuhoc.firebaseapp.com",
  projectId: "tramhoctieuhoc",
  storageBucket: "tramhoctieuhoc.firebasestorage.app",
  messagingSenderId: "202079007079",
  appId: "1:202079007079:web:1dc94e741cb3efca82ffc2",
  measurementId: "G-1FBQ2N2V2D"
};

let db = null;
let familyDocRef = null;
let studentDocRefs = {};
let activeStudentListeners = new Set();
let isRemoteUpdating = false;
let onStateUpdateCallback = null;

function getStudentDocRef(studentId) {
  if (!db || !studentId) return null;
  if (!studentDocRefs[studentId]) {
    studentDocRefs[studentId] = doc(db, 'families', 'gia_dinh_duc_vo', 'students', studentId);
  }
  return studentDocRefs[studentId];
}

try {
  const app = initializeApp(firebaseConfig);
  db = getFirestore(app);
  familyDocRef = doc(db, 'families', 'gia_dinh_duc_vo');
  getStudentDocRef('thinh');
  getStudentDocRef('vy');
} catch (e) {
  console.error('Firebase init error:', e);
}

export function createDefaultStudent(id, name, age, className, grade, school, companionId = 'robot', themeColor = '') {
  const todayStr = getLocalDateStr();
  const isLegacyThinh = id === 'thinh';
  const isLegacyVy = id === 'vy';
  return {
    id,
    name,
    age: Number(age) || (Number(grade) + 5) || 8,
    className: className || `${grade || 5}A1`,
    grade: Number(grade) || 5,
    school: school || 'Trường Tiểu học Cái Khế',
    themeColor: themeColor || (isLegacyVy ? 'rose' : 'sky'),
    avatarUrl: '',
    stars: isLegacyThinh ? 28 : isLegacyVy ? 10 : 5,
    streak: isLegacyThinh ? 2 : isLegacyVy ? 1 : 0,
    freezes: 2,
    lastActiveDate: todayStr,
    lastStreakDate: '',
    companionId: companionId || 'robot',
    companionLevels: {
      robot: 1,
      monkey: 1,
      mouse: 1,
      horse: 1,
      skeleton: 1
    },
    dailyTasks: {
      date: todayStr,
      lecture: false,
      quiz: false,
      practice: false,
      bonusAwarded: false
    },
    totalQuestionsAnswered: 0,
    totalCorrectAnswers: 0,
    wrongQuestions: [],
    essays: [],
    examHistory: [],
    starLogs: [
      {
        id: 'init_' + id,
        delta: isLegacyThinh ? 28 : isLegacyVy ? 10 : 5,
        reason: isLegacyThinh
          ? 'Bảo toàn số Sao tích lũy hiện có'
          : isLegacyVy
          ? 'Sao khởi đầu năm học mới Lớp 1A8'
          : `Sao chào mừng hồ sơ mới (${className || `Lớp ${grade}`})`,
        date: new Date().toLocaleDateString('vi-VN'),
        by: 'Hệ thống'
      }
    ],
    piggyBalance: isLegacyThinh ? 200000 : isLegacyVy ? 150000 : 0,
    piggyGoal: isLegacyThinh ? 'Mua bộ lắp ráp Kỹ thuật STEM' : isLegacyVy ? 'Mua bộ bút màu vẽ sáng tạo' : 'Mục tiêu tiết kiệm của bé',
    piggyLogs: (isLegacyThinh || isLegacyVy) ? [
      {
        id: 'pinit_' + id,
        type: 'deposit',
        amount: isLegacyThinh ? 200000 : 150000,
        source: 'Tiền lì xì đầu năm',
        note: 'Số dư ban đầu ba mẹ giữ hộ',
        status: 'approved',
        date: new Date().toLocaleDateString('vi-VN')
      }
    ] : [],
    redeemedRewards: []
  };
}

export function createInitialAppState() {
  return {
    activeStudentId: 'thinh',
    profileSelected: false,
    activeTab: 'roadmap',
    parentPinHash: '', // Sẽ được khởi tạo mặc định nếu chưa có trên Cloud
    legacyParentPin: '1990',
    voiceRegion: 'south',
    petVoiceStyle: 'south_female',
    petAutoSpeak: true,
    geminiApiKey: '',
    studentIds: ['thinh', 'vy'],
    subjectConfig: {
      'Toán': { count: 4, minutes: 6 },
      'Tiếng Việt': { count: 4, minutes: 5 },
      'Tiếng Anh': { count: 4, minutes: 5 },
      'Tin học': { count: 4, minutes: 4 },
      'Khoa học': { count: 4, minutes: 5 },
      'Lịch sử & Địa lí': { count: 4, minutes: 5 },
      'Công nghệ': { count: 4, minutes: 5 }
    },
    profiles: {
      thinh: createDefaultStudent('thinh', 'Võ Phước Thịnh', 10, '5E1', 5, 'Trường Tiểu học Cái Khế', 'robot', 'sky'),
      vy: createDefaultStudent('vy', 'Võ Ái Vy', 6, '1A8', 1, 'Trường Tiểu học Cái Khế', 'horse', 'rose')
    },
    rewardsCatalog: DEFAULT_REWARDS,
    sharedGoal: {
      title: 'Đi nhà sách & ăn kem cuối tuần cùng cả gia đình',
      targetStars: 100,
      thinhContributed: 15,
      vyContributed: 10,
      completedCount: 0,
      logs: [
        { id: 'sg_init1', childId: 'thinh', stars: 15, date: new Date().toLocaleDateString('vi-VN') },
        { id: 'sg_init2', childId: 'vy', stars: 10, date: new Date().toLocaleDateString('vi-VN') }
      ]
    },
    pendingApprovals: [],
    customExams: []
  };
}

export function resetDailyTasksIfNeeded(student) {
  const todayStr = getLocalDateStr();
  if (!student.dailyTasks || student.dailyTasks.date !== todayStr) {
    student.dailyTasks = {
      date: todayStr,
      lecture: false,
      quiz: false,
      practice: false,
      bonusAwarded: false
    };
  }
}

export function evaluateDailyStreak(student) {
  resetDailyTasksIfNeeded(student);
  const todayStr = getLocalDateStr();
  const anchorStr = student.lastStreakDate || student.lastActiveDate;
  if (!anchorStr) {
    student.lastActiveDate = todayStr;
    return false;
  }
  if (anchorStr === todayStr) return false;

  const lastDate = new Date(`${anchorStr}T00:00:00`);
  const todayDate = new Date(`${todayStr}T00:00:00`);
  if (Number.isNaN(lastDate.getTime())) {
    student.lastActiveDate = todayStr;
    return false;
  }
  const diffDays = Math.round((todayDate - lastDate) / (1000 * 60 * 60 * 24));
  if (diffDays <= 1) return false; // Hôm qua mới học, hôm nay chưa hết ngày nên giữ nguyên streak

  const missedDays = diffDays - 1;
  const yesterdayStr = shiftLocalDateStr(todayStr, -1);
  if ((student.freezes || 0) >= missedDays) {
    student.freezes = (student.freezes || 0) - missedDays;
    student.lastActiveDate = yesterdayStr;
    student.lastStreakDate = yesterdayStr;
    setTimeout(() => showToast(`❄️ Đã dùng ${missedDays} thẻ Freeze bảo vệ chuỗi ${student.streak} ngày Streak của ${student.name}!`, 'sky'), 1200);
    return true;
  }

  student.freezes = 0;
  student.streak = 0;
  student.lastActiveDate = yesterdayStr;
  student.lastStreakDate = yesterdayStr;
  setTimeout(() => showToast(`💔 ${student.name} đã nghỉ ${missedDays} ngày và hết thẻ Freeze nên Streak về 0. Học 1 bài hôm nay để bắt đầu lại nhé!`, 'rose'), 1200);
  return true;
}

function mergeStudentSafely(studentId, data) {
  if (!data) return;
  const fallback = createDefaultStudent(
    studentId,
    data.name || 'Học sinh',
    data.age || 8,
    data.className || '1A1',
    data.grade || 1,
    data.school || 'Trường Tiểu học Cái Khế',
    data.companionId || 'robot',
    data.themeColor || 'sky'
  );
  const current = window.appState.profiles[studentId] || fallback;
  window.appState.profiles[studentId] = {
    ...current,
    ...data,
    id: studentId,
    companionLevels: {
      ...(current.companionLevels || {}),
      ...(data.companionLevels || {})
    },
    dailyTasks: {
      ...(current.dailyTasks || {}),
      ...(data.dailyTasks || {})
    },
    examHistory: Array.isArray(data.examHistory) ? data.examHistory : (current.examHistory || []),
    wrongQuestions: Array.isArray(data.wrongQuestions) ? data.wrongQuestions : (current.wrongQuestions || []),
    essays: Array.isArray(data.essays) ? data.essays : (current.essays || []),
    starLogs: Array.isArray(data.starLogs) ? data.starLogs : (current.starLogs || []),
    piggyLogs: Array.isArray(data.piggyLogs) ? data.piggyLogs : (current.piggyLogs || []),
    redeemedRewards: Array.isArray(data.redeemedRewards) ? data.redeemedRewards : (current.redeemedRewards || [])
  };
  if (!window.appState.studentIds.includes(studentId)) {
    window.appState.studentIds.push(studentId);
  }
}

function mergeFamilyConfigSafely(data) {
  if (!data) return;
  if (data.parentPinHash) window.appState.parentPinHash = data.parentPinHash;
  if (data.parentPin) window.appState.legacyParentPin = data.parentPin;
  if (data.voiceRegion) window.appState.voiceRegion = data.voiceRegion;
  if (data.petVoiceStyle) window.appState.petVoiceStyle = data.petVoiceStyle;
  if (typeof data.petAutoSpeak === 'boolean') window.appState.petAutoSpeak = data.petAutoSpeak;
  if (typeof data.geminiApiKey === 'string') window.appState.geminiApiKey = data.geminiApiKey;
  if (Array.isArray(data.studentIds) && data.studentIds.length > 0) {
    const merged = Array.from(new Set([...data.studentIds]));
    window.appState.studentIds = merged;
  }
  if (data.subjectConfig) window.appState.subjectConfig = { ...window.appState.subjectConfig, ...data.subjectConfig };
  if (Array.isArray(data.rewardsCatalog) && data.rewardsCatalog.length > 0) window.appState.rewardsCatalog = data.rewardsCatalog;
  if (data.sharedGoal) window.appState.sharedGoal = { ...window.appState.sharedGoal, ...data.sharedGoal };
  if (Array.isArray(data.pendingApprovals)) window.appState.pendingApprovals = data.pendingApprovals;
  if (Array.isArray(data.customExams)) window.appState.customExams = data.customExams;
}

export function saveLocalBackup() {
  try {
    const st = window.appState;
    if (!st) return;
    const backup = {
      activeStudentId: st.activeStudentId,
      parentPinHash: st.parentPinHash || '',
      voiceRegion: st.voiceRegion,
      petVoiceStyle: st.petVoiceStyle,
      petAutoSpeak: st.petAutoSpeak,
      geminiApiKey: st.geminiApiKey || '',
      studentIds: st.studentIds || Object.keys(st.profiles),
      subjectConfig: st.subjectConfig,
      rewardsCatalog: st.rewardsCatalog,
      sharedGoal: st.sharedGoal,
      pendingApprovals: st.pendingApprovals,
      customExams: st.customExams,
      profiles: st.profiles
    };
    localStorage.setItem(LOCAL_BACKUP_KEY, JSON.stringify(backup));
  } catch (e) {}
}

export function loadLocalBackup() {
  try {
    const raw = localStorage.getItem(LOCAL_BACKUP_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return;
    mergeFamilyConfigSafely(parsed);
    if (parsed.profiles && typeof parsed.profiles === 'object') {
      Object.entries(parsed.profiles).forEach(([sid, pData]) => {
        mergeStudentSafely(sid, pData);
      });
    }
    if (parsed.activeStudentId && window.appState.profiles[parsed.activeStudentId]) {
      window.appState.activeStudentId = parsed.activeStudentId;
    }
  } catch (e) {}
}

// Lưu riêng dữ liệu của 1 bé lên subcollection students/{studentId} -> Không bao giờ ghi đè bé kia!
export async function saveStudentToCloud(studentId) {
  saveLocalBackup();
  const ref = getStudentDocRef(studentId);
  if (!ref || isRemoteUpdating || !window.appState.profiles[studentId]) return;
  try {
    const payload = JSON.parse(JSON.stringify(window.appState.profiles[studentId]));
    payload.stars = Math.max(0, Number(payload.stars) || 0);
    payload.streak = Math.max(0, Number(payload.streak) || 0);
    payload.freezes = Math.max(0, Number(payload.freezes) || 0);
    payload.piggyBalance = Math.max(0, Number(payload.piggyBalance) || 0);
    // Giới hạn độ dài log để Firestore document luôn nhẹ
    if (Array.isArray(payload.starLogs)) payload.starLogs = payload.starLogs.slice(0, 60);
    if (Array.isArray(payload.examHistory)) payload.examHistory = payload.examHistory.slice(0, 50);
    if (Array.isArray(payload.piggyLogs)) payload.piggyLogs = payload.piggyLogs.slice(0, 60);
    await setDoc(ref, payload, { merge: true });
  } catch (err) {
    console.error(`Firestore sync error (${studentId}):`, err);
    showToast('⚠️ Chưa đồng bộ được lên Cloud (đã lưu tạm trên máy). Hãy kiểm tra mạng hoặc cập nhật Firestore Rules.', 'amber');
  }
}

// Lưu riêng cấu hình chung của gia đình lên families/gia_dinh_duc_vo
export async function saveFamilyConfigToCloud() {
  saveLocalBackup();
  if (!familyDocRef || isRemoteUpdating) return;
  try {
    const st = window.appState;
    const payload = {
      voiceRegion: st.voiceRegion || 'south',
      petVoiceStyle: st.petVoiceStyle || 'south_female',
      petAutoSpeak: st.petAutoSpeak !== false,
      geminiApiKey: st.geminiApiKey || '',
      studentIds: st.studentIds || Object.keys(st.profiles),
      subjectConfig: st.subjectConfig,
      rewardsCatalog: st.rewardsCatalog,
      sharedGoal: st.sharedGoal,
      pendingApprovals: st.pendingApprovals,
      customExams: st.customExams
    };
    if (st.parentPinHash && /^[0-9a-fA-F]{64}$/.test(st.parentPinHash)) {
      payload.parentPinHash = st.parentPinHash;
    }
    await setDoc(familyDocRef, payload, { merge: true });
  } catch (err) {
    console.error('Firestore family config sync error:', err);
    showToast('⚠️ Chưa lưu được cấu hình lên Cloud (đã lưu tạm trên máy).', 'amber');
  }
}

// Lưu đồng bộ (chỉ lưu bé đang active hoặc bé được chỉ định + cấu hình chung nếu cần)
export async function saveStateToCloud(options = {}) {
  const { studentId = window.appState.activeStudentId, includeFamily = false, bothStudents = false } = options;
  saveLocalBackup();
  if (isRemoteUpdating) return;
  const tasks = [];
  if (bothStudents) {
    Object.keys(window.appState.profiles).forEach(sid => {
      tasks.push(saveStudentToCloud(sid));
    });
  } else if (studentId) {
    tasks.push(saveStudentToCloud(studentId));
  }
  if (includeFamily) {
    tasks.push(saveFamilyConfigToCloud());
  }
  await Promise.all(tasks);
}

export async function verifyAndMigratePin(enteredPin) {
  const enteredHash = await hashPin(enteredPin);
  if (window.appState.parentPinHash) {
    return enteredHash === window.appState.parentPinHash;
  }
  // Fallback legacy plain-text PIN (ví dụ 1990) -> Tự động nâng cấp lên SHA-256 hash
  const legacyPin = window.appState.legacyParentPin || '1990';
  if (String(enteredPin).trim() === String(legacyPin).trim()) {
    window.appState.parentPinHash = enteredHash;
    delete window.appState.legacyParentPin;
    saveLocalBackup();
    if (familyDocRef) {
      updateDoc(familyDocRef, {
        parentPinHash: enteredHash,
        parentPin: deleteField()
      }).catch(() => saveFamilyConfigToCloud());
    }
    return true;
  }
  return false;
}

export async function updateParentPin(newPin) {
  const newHash = await hashPin(newPin);
  window.appState.parentPinHash = newHash;
  delete window.appState.legacyParentPin;
  saveLocalBackup();
  saveFamilyConfigToCloud();
}

function attachStudentListener(studentId, markSynced) {
  const ref = getStudentDocRef(studentId);
  if (!ref || activeStudentListeners.has(studentId)) return;
  activeStudentListeners.add(studentId);
  onSnapshot(ref, (snap) => {
    if (snap.exists()) {
      isRemoteUpdating = true;
      mergeStudentSafely(studentId, snap.data());
      saveLocalBackup();
      if (markSynced) markSynced();
      if (onStateUpdateCallback) onStateUpdateCallback();
      isRemoteUpdating = false;
    }
  });
}

export async function addStudentProfile({ name, age, className, grade, school, companionId = 'robot', themeColor = 'indigo' }) {
  const cleanName = String(name || '').trim();
  if (!cleanName) return null;
  const id = 'stu_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 5);
  const student = createDefaultStudent(id, cleanName, age, className, grade, school, companionId, themeColor);
  window.appState.profiles[id] = student;
  if (!window.appState.studentIds.includes(id)) {
    window.appState.studentIds.push(id);
  }
  saveLocalBackup();
  attachStudentListener(id);
  saveStateToCloud({ studentId: id, includeFamily: true });
  return student;
}

export async function deleteStudentProfile(studentId) {
  if (!studentId || studentId === 'thinh' || studentId === 'vy') return false;
  delete window.appState.profiles[studentId];
  window.appState.studentIds = (window.appState.studentIds || []).filter(id => id !== studentId);
  if (window.appState.activeStudentId === studentId) {
    window.appState.activeStudentId = window.appState.studentIds[0] || 'thinh';
  }
  await saveFamilyConfigToCloud();
  return true;
}

export async function initCloudSync(onRender) {
  onStateUpdateCallback = onRender;
  const indicator = document.getElementById('syncIndicator');
  loadLocalBackup();

  if (!familyDocRef) {
    if (indicator) indicator.innerHTML = `<span class="w-2 h-2 rounded-full bg-rose-500"></span> Offline`;
    Object.values(window.appState.profiles).forEach(st => evaluateDailyStreak(st));
    saveLocalBackup();
    onRender();
    return;
  }

  try {
    const famSnap = await getDoc(familyDocRef);
    const famData = famSnap.exists() ? famSnap.data() : null;
    if (famData) {
      mergeFamilyConfigSafely(famData);
      if (!famData.parentPinHash && famData.parentPin) {
        window.appState.parentPinHash = await hashPin(famData.parentPin);
        try {
          await updateDoc(familyDocRef, {
            parentPinHash: window.appState.parentPinHash,
            parentPin: deleteField()
          });
        } catch (e) {}
      }
    }

    const allIds = Array.from(new Set(['thinh', 'vy', ...(window.appState.studentIds || [])]));
    window.appState.studentIds = allIds;

    const studentSnaps = await Promise.all(allIds.map(id => getDoc(getStudentDocRef(id))));
    for (let i = 0; i < allIds.length; i++) {
      const sid = allIds[i];
      const snap = studentSnaps[i];
      if (snap.exists()) {
        mergeStudentSafely(sid, snap.data());
      } else if (famData?.profiles?.[sid]) {
        mergeStudentSafely(sid, famData.profiles[sid]);
      } else if (sid === 'thinh' && famData && typeof famData.stars === 'number') {
        window.appState.profiles.thinh.stars = famData.stars;
        if (typeof famData.streak === 'number') window.appState.profiles.thinh.streak = Math.max(2, famData.streak);
        if (typeof famData.freezes === 'number') window.appState.profiles.thinh.freezes = famData.freezes;
      }
    }

    if (!window.appState.parentPinHash) {
      window.appState.parentPinHash = await hashPin(window.appState.legacyParentPin || '1234');
    }

    for (let i = 0; i < allIds.length; i++) {
      const sid = allIds[i];
      const snap = studentSnaps[i];
      const st = window.appState.profiles[sid];
      if (!st) continue;
      const streakChanged = evaluateDailyStreak(st);
      if (!snap.exists() || streakChanged) {
        await saveStudentToCloud(sid);
      }
    }

    if (!famSnap.exists()) await saveFamilyConfigToCloud();
    saveLocalBackup();

    const markSynced = () => {
      if (!indicator) return;
      const count = Object.keys(window.appState.profiles).length;
      indicator.className = 'inline-flex items-center gap-1 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-300';
      indicator.innerHTML = `<span class="w-2 h-2 rounded-full bg-emerald-500"></span> Cloud (${count} bé)`;
    };

    onSnapshot(familyDocRef, (snap) => {
      if (snap.exists()) {
        isRemoteUpdating = true;
        mergeFamilyConfigSafely(snap.data());
        (window.appState.studentIds || []).forEach(sid => {
          if (!activeStudentListeners.has(sid)) {
            attachStudentListener(sid, markSynced);
          }
        });
        saveLocalBackup();
        markSynced();
        if (onStateUpdateCallback) onStateUpdateCallback();
        isRemoteUpdating = false;
      }
    }, () => {
      if (indicator) indicator.innerHTML = `<span class="w-2 h-2 rounded-full bg-amber-500"></span> Lưu cục bộ`;
    });

    allIds.forEach(sid => attachStudentListener(sid, markSynced));

    markSynced();
    onRender();
  } catch (e) {
    console.warn('Cloud init fallback:', e);
    if (indicator) indicator.innerHTML = `<span class="w-2 h-2 rounded-full bg-amber-500"></span> Lưu cục bộ`;
    Object.values(window.appState.profiles).forEach(st => evaluateDailyStreak(st));
    saveLocalBackup();
    onRender();
  }
}
