import { getStudentCompanionVisual } from '../data/curriculum.js';
import { playSound, speakText } from '../utils/audio.js';
import { showToast, startRealTimeExamCountdown, getLocalDateStr } from '../utils/helpers.js';
import { createInitialAppState, initCloudSync, saveStateToCloud, evaluateDailyStreak, loadLocalBackup } from '../firebase/sync.js';
import { renderRoadmapTab, stopLectureMedia, registerRoadmapActions } from './tabs/roadmap.js';
import { renderExamBankTab, registerExamBankActions } from './tabs/exambank.js';
import {
  renderPracticeTab,
  getPracticeSession,
  launchTimedQuiz,
  cancelPracticeSession,
  setPracticeRetryConfig,
  registerPracticeActions
} from './tabs/practice.js';
import { renderRewardsHubTab, registerRewardsHubActions } from './tabs/rewardsHub.js';
import { registerHabitsPiggyActions } from './tabs/habitsPiggy.js';
import { registerCompareActions } from './tabs/compare.js';
import { registerRewardsActions } from './tabs/rewards.js';
import { registerParentActions } from './parentModal.js';
import { renderProfileGate, getStudentAvatarSrc, registerProfileGateActions } from './profileGate.js';
import { renderPetAssistant, registerPetAssistantActions } from './petAssistant.js';

window.appState = createInitialAppState();
loadLocalBackup();
window.playSound = playSound;
window.speakText = speakText;
window.showToast = showToast;
window.saveStateToCloud = saveStateToCloud;
window.getActivePracticeSession = getPracticeSession;

export function getActiveStudent() {
  const profiles = window.appState.profiles || {};
  return profiles[window.appState.activeStudentId] || profiles.thinh || Object.values(profiles)[0];
}

export function markDailyTaskCompleted(taskKey) {
  const st = getActiveStudent();
  evaluateDailyStreak(st);
  const todayStr = getLocalDateStr();
  if (!st.dailyTasks || st.dailyTasks.date !== todayStr) {
    st.dailyTasks = { date: todayStr, lecture: false, quiz: false, practice: false, bonusAwarded: false };
  }
  st.dailyTasks[taskKey] = true;

  // Duolingo-style: học bất kỳ 1 bài mới/làm bài mỗi ngày -> +1 ngày Streak (1 lần/ngày)
  if (st.lastStreakDate !== todayStr) {
    st.streak = (st.streak || 0) + 1;
    st.lastStreakDate = todayStr;
    st.lastActiveDate = todayStr;
    playSound('star');
    showToast(`🔥 Tuyệt vời! ${st.name} đã học bài hôm nay: Chuỗi Streak tăng lên ${st.streak} ngày!`, 'emerald');
  }

  if (st.dailyTasks.lecture && st.dailyTasks.quiz && st.dailyTasks.practice && !st.dailyTasks.bonusAwarded) {
    st.dailyTasks.bonusAwarded = true;
    st.stars = (st.stars || 0) + 2;
    st.starLogs.unshift({
      id: 'daily_' + Date.now(),
      delta: 2,
      reason: 'Hoàn thành 3/3 Mục tiêu học tập ngày (+2⭐ thưởng)',
      date: new Date().toLocaleDateString('vi-VN'),
      by: 'Hệ thống'
    });
    playSound('star');
    showToast(`🌟 Xuất sắc! ${st.name} đạt 3/3 Mục tiêu ngày: nhận thêm +2⭐!`, 'emerald');
  }
  saveStateToCloud({ studentId: st.id });
  renderAll();
}

export function renderAll() {
  renderProfileGate();

  const st = getActiveStudent();
  if (!st) return;
  const activeVis = getStudentCompanionVisual(st);
  const avatarSrc = getStudentAvatarSrc(st);
  const isRose = (st.themeColor || (st.id === 'vy' ? 'rose' : 'sky')) === 'rose';

  // Dynamic Active Student Header Switcher
  const hdrImg = document.getElementById('hdrAvatarImgActive');
  if (hdrImg) hdrImg.src = avatarSrc;
  const hdrName = document.getElementById('hdrNameActive');
  if (hdrName) hdrName.textContent = st.name;
  const hdrClass = document.getElementById('hdrClassActive');
  if (hdrClass) hdrClass.textContent = st.className;
  const hdrStars = document.getElementById('headerStarsActive');
  if (hdrStars) hdrStars.textContent = st.stars;
  const hdrBtn = document.getElementById('hdrActiveProfileBtn');
  if (hdrBtn) {
    hdrBtn.className = `flex items-center gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl font-extrabold text-xs sm:text-sm transition-all ${isRose ? 'bg-rose-600' : 'bg-sky-600'} text-white shadow`;
  }

  document.getElementById('activeStarsDisplay').textContent = st.stars;
  document.getElementById('activeStreakDisplay').textContent = st.streak;
  document.getElementById('activeFreezeDisplay').textContent = st.freezes || 0;
  document.getElementById('activeMoneyDisplay').textContent = (st.piggyBalance || 0).toLocaleString('vi-VN');

  const pCount = (window.appState.pendingApprovals || []).length;
  const pBadge = document.getElementById('pendingBadgeCount');
  if (pCount > 0) {
    pBadge.textContent = pCount;
    pBadge.classList.remove('hidden');
  } else {
    pBadge.classList.add('hidden');
  }

  // Focus Mode: hide nav & hero strip during active quiz/exam
  const isFocusQuiz = window.appState.activeTab === 'practice' && Boolean(getPracticeSession());
  const deskNav = document.getElementById('desktopNavWrap');
  const mobNav = document.getElementById('mobileBottomNav');
  const heroWrap = document.getElementById('heroStripWrap');
  if (deskNav) deskNav.classList.toggle('md:hidden', isFocusQuiz);
  if (mobNav) mobNav.classList.toggle('hidden', isFocusQuiz);
  if (heroWrap) heroWrap.classList.toggle('hidden', isFocusQuiz);

  // Active tab highlight (treat 'practice' as part of 'exambank' if ever shown)
  const activeNavKey = window.appState.activeTab === 'practice' ? 'exambank' : window.appState.activeTab;

  document.querySelectorAll('#mainNavBar .nav-pill').forEach(btn => {
    const tab = btn.getAttribute('data-tab');
    if (tab === activeNavKey) {
      btn.className = `nav-pill w-full text-center flex items-center justify-center gap-2 ${isRose ? 'active-vy' : 'active-thinh'}`;
    } else {
      btn.className = 'nav-pill w-full text-center flex items-center justify-center gap-2 inactive';
    }
  });

  document.querySelectorAll('#mobileBottomNav .mnav-pill').forEach(btn => {
    const tab = btn.getAttribute('data-mtab');
    if (tab === activeNavKey) {
      btn.className = `mnav-pill flex flex-col items-center justify-center py-1.5 rounded-xl font-black text-xs ${isRose ? 'bg-rose-600' : 'bg-sky-600'} text-white shadow`;
    } else {
      btn.className = 'mnav-pill flex flex-col items-center justify-center py-1.5 rounded-xl font-black text-xs text-slate-600 hover:bg-slate-100';
    }
  });

  // Compact Hero Strip
  const heroBanner = document.getElementById('heroBanner');
  heroBanner.className = `notebook-card px-4 py-3 bg-gradient-to-r ${isRose ? 'from-rose-50 via-white to-amber-50 border-rose-300' : 'from-sky-50 via-white to-indigo-50 border-sky-300'} flex flex-wrap items-center justify-between gap-3`;
  const heroImg = document.getElementById('heroAvatarImg');
  if (heroImg) heroImg.src = avatarSrc;
  document.getElementById('heroCompLevelBadge').textContent = `Cấp ${activeVis.unlockedLvl}`;
  document.getElementById('heroClassBadge').textContent = `LỚP ${st.className}`;
  document.getElementById('heroStreak').textContent = st.streak;
  document.getElementById('heroFreezes').textContent = st.freezes || 0;
  document.getElementById('heroGreeting').textContent = `Chào ${st.name}! Hôm nay mình cùng học nhé!`;

  const main = document.getElementById('mainContent');
  switch (window.appState.activeTab) {
    case 'roadmap': main.innerHTML = renderRoadmapTab(st); break;
    case 'exambank': main.innerHTML = renderExamBankTab(st); break;
    case 'practice': main.innerHTML = renderPracticeTab(st); break;
    case 'rewardsHub': main.innerHTML = renderRewardsHubTab(st); break;
    default:
      window.appState.activeTab = 'roadmap';
      main.innerHTML = renderRoadmapTab(st);
  }
  renderPetAssistant();
}

export function initApp() {
  const deps = {
    getActiveStudent,
    markDailyTaskCompleted,
    renderAll,
    playSound
  };

  window.switchProfile = (studentId) => {
    const ps = getPracticeSession();
    if (ps && !ps.submitted) cancelPracticeSession(true);
    stopLectureMedia();
    window.appState.activeStudentId = studentId;
    window.appState.profileSelected = true;
    renderAll();
    const st = getActiveStudent();
    showToast(`Đã chuyển sang góc học tập của ${st.name} (Lớp ${st.className})`, st.themeColor || 'sky');
  };

  window.switchTab = (tabName) => {
    const ps = getPracticeSession();
    if (tabName !== 'practice' && ps && !ps.submitted) cancelPracticeSession(true);
    if (tabName !== 'roadmap') stopLectureMedia();
    window.appState.activeTab = tabName;
    renderAll();
  };

  registerProfileGateActions(deps);
  registerPetAssistantActions(deps);
  registerRoadmapActions(deps);
  registerExamBankActions({
    launchTimedQuiz: (subject, title, qs, mins, bonus, isWrong, extra) => launchTimedQuiz(subject, title, qs, mins, bonus, isWrong, extra, deps),
    renderAll,
    setPracticeRetryConfig
  });
  registerPracticeActions(deps);
  registerRewardsHubActions(deps);
  registerHabitsPiggyActions(deps);
  registerCompareActions(deps);
  registerRewardsActions(deps);
  registerParentActions(deps);

  startRealTimeExamCountdown();
  renderAll();
  initCloudSync(renderAll);
}
