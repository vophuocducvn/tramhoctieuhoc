import { getStudentCompanionVisual } from '../data/curriculum.js';
import { playSound, speakText } from '../utils/audio.js';
import { showToast, startRealTimeExamCountdown } from '../utils/helpers.js';
import { createInitialAppState, initCloudSync, saveStateToCloud } from '../firebase/sync.js';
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
import { renderSkillsTab, registerSkillsActions } from './tabs/skills.js';
import { renderHabitsAndPiggyTab, registerHabitsPiggyActions } from './tabs/habitsPiggy.js';
import { renderCompareTab, registerCompareActions } from './tabs/compare.js';
import { renderRewardsTab, registerRewardsActions } from './tabs/rewards.js';
import { registerParentActions } from './parentModal.js';

window.appState = createInitialAppState();
window.playSound = playSound;
window.speakText = speakText;
window.showToast = showToast;
window.saveStateToCloud = saveStateToCloud;

export function getActiveStudent() {
  return window.appState.profiles[window.appState.activeStudentId] || window.appState.profiles.thinh;
}

export function markDailyTaskCompleted(taskKey) {
  const st = getActiveStudent();
  const todayStr = new Date().toISOString().slice(0, 10);
  if (!st.dailyTasks || st.dailyTasks.date !== todayStr) {
    st.dailyTasks = { date: todayStr, lecture: false, quiz: false, practice: false, bonusAwarded: false };
  }
  st.dailyTasks[taskKey] = true;

  if (st.dailyTasks.lecture && st.dailyTasks.quiz && st.dailyTasks.practice && !st.dailyTasks.bonusAwarded) {
    st.dailyTasks.bonusAwarded = true;
    st.streak = (st.streak || 1) + 1;
    st.stars += 2;
    st.starLogs.unshift({
      id: 'daily_' + Date.now(),
      delta: 2,
      reason: 'Hoàn thành 3/3 Mục tiêu học tập ngày (+1 Streak & +2⭐)',
      date: new Date().toLocaleDateString('vi-VN'),
      by: 'Hệ thống'
    });
    playSound('star');
    showToast(`🔥 Tuyệt vời! ${st.name} đạt 3/3 Mục tiêu ngày: +1 Streak & +2⭐!`, 'emerald');
  }
  saveStateToCloud({ studentId: st.id });
}

export function renderAll() {
  const st = getActiveStudent();
  const thinh = window.appState.profiles.thinh;
  const vy = window.appState.profiles.vy;
  const thinhVis = getStudentCompanionVisual(thinh);
  const vyVis = getStudentCompanionVisual(vy);
  const activeVis = getStudentCompanionVisual(st);

  document.getElementById('hdrAvatarThinh').textContent = thinhVis.stage.icon;
  document.getElementById('hdrNameThinh').textContent = thinh.name;
  document.getElementById('hdrClassThinh').textContent = thinh.className;
  document.getElementById('headerStarsThinh').textContent = thinh.stars;
  document.getElementById('headerStreakThinh').textContent = thinh.streak;

  document.getElementById('hdrAvatarVy').textContent = vyVis.stage.icon;
  document.getElementById('hdrNameVy').textContent = vy.name;
  document.getElementById('hdrClassVy').textContent = vy.className;
  document.getElementById('headerStarsVy').textContent = vy.stars;
  document.getElementById('headerStreakVy').textContent = vy.streak;

  const btnThinh = document.getElementById('btnProfileThinh');
  const btnVy = document.getElementById('btnProfileVy');
  if (st.id === 'thinh') {
    btnThinh.className = 'flex items-center gap-2 px-3 py-1.5 rounded-xl font-extrabold text-xs sm:text-sm transition-all bg-sky-600 text-white shadow';
    btnVy.className = 'flex items-center gap-2 px-3 py-1.5 rounded-xl font-extrabold text-xs sm:text-sm transition-all text-slate-700 hover:bg-white';
  } else {
    btnVy.className = 'flex items-center gap-2 px-3 py-1.5 rounded-xl font-extrabold text-xs sm:text-sm transition-all bg-rose-600 text-white shadow';
    btnThinh.className = 'flex items-center gap-2 px-3 py-1.5 rounded-xl font-extrabold text-xs sm:text-sm transition-all text-slate-700 hover:bg-white';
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

  document.querySelectorAll('#mainNavBar .nav-pill').forEach(btn => {
    const tab = btn.getAttribute('data-tab');
    if (tab === window.appState.activeTab) {
      btn.className = `nav-pill w-full text-center flex items-center justify-center gap-1.5 ${st.id === 'thinh' ? 'active-thinh' : 'active-vy'}`;
    } else {
      btn.className = 'nav-pill w-full text-center flex items-center justify-center gap-1.5 inactive';
    }
  });

  const heroBanner = document.getElementById('heroBanner');
  heroBanner.className = `notebook-card p-4 sm:p-5 bg-gradient-to-r ${st.id === 'thinh' ? 'from-sky-50 via-white to-indigo-50 border-sky-300' : 'from-rose-50 via-white to-amber-50 border-rose-300'} flex flex-col lg:flex-row items-center justify-between gap-4`;
  document.getElementById('heroAvatar').textContent = activeVis.stage.icon;
  document.getElementById('heroCompLevelBadge').textContent = `Cấp ${activeVis.unlockedLvl}`;
  document.getElementById('heroClassBadge').textContent = `LỚP ${st.className} • ${st.school.toUpperCase()}`;
  document.getElementById('heroCompTitleBadge').textContent = `${activeVis.stage.icon} ${activeVis.stage.title}`;
  document.getElementById('heroStreak').textContent = st.streak;
  document.getElementById('heroFreezes').textContent = st.freezes || 0;
  document.getElementById('heroGreeting').textContent = `Chào ${st.name}! Hôm nay con sẵn sàng chinh phục kiến thức chưa?`;
  document.getElementById('heroAnsweredCount').textContent = st.totalQuestionsAnswered || 0;
  const acc = st.totalQuestionsAnswered > 0 ? Math.round((st.totalCorrectAnswers / st.totalQuestionsAnswered) * 100) : 100;
  document.getElementById('heroAccuracy').textContent = acc + '%';
  document.getElementById('heroWrongPoolCount').textContent = (st.wrongQuestions || []).length;

  const main = document.getElementById('mainContent');
  switch (window.appState.activeTab) {
    case 'roadmap': main.innerHTML = renderRoadmapTab(st); break;
    case 'exambank': main.innerHTML = renderExamBankTab(st); break;
    case 'practice': main.innerHTML = renderPracticeTab(st); break;
    case 'skills': main.innerHTML = renderSkillsTab(st); break;
    case 'habitsPiggy': main.innerHTML = renderHabitsAndPiggyTab(st); break;
    case 'compare': main.innerHTML = renderCompareTab(st); break;
    case 'rewards': main.innerHTML = renderRewardsTab(st); break;
  }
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
    renderAll();
    const st = getActiveStudent();
    showToast(`Đã chuyển sang góc học tập của ${st.name} (Lớp ${st.className})`, studentId === 'thinh' ? 'sky' : 'rose');
  };

  window.switchTab = (tabName) => {
    const ps = getPracticeSession();
    if (tabName !== 'practice' && ps && !ps.submitted) cancelPracticeSession(true);
    if (tabName !== 'roadmap') stopLectureMedia();
    window.appState.activeTab = tabName;
    renderAll();
  };

  registerRoadmapActions(deps);
  registerExamBankActions({
    launchTimedQuiz: (subject, title, qs, mins, bonus, isWrong, extra) => launchTimedQuiz(subject, title, qs, mins, bonus, isWrong, extra, deps),
    renderAll,
    setPracticeRetryConfig
  });
  registerPracticeActions(deps);
  registerSkillsActions(deps);
  registerHabitsPiggyActions(deps);
  registerCompareActions(deps);
  registerRewardsActions(deps);
  registerParentActions(deps);

  startRealTimeExamCountdown();
  renderAll();
  initCloudSync(renderAll);
}
