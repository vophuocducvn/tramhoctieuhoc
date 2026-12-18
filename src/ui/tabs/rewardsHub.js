import { getStudentCompanionVisual } from '../../data/curriculum.js';
import { renderRewardsTab } from './rewards.js';
import { renderHabitsAndPiggyTab } from './habitsPiggy.js';
import { renderCompareTab } from './compare.js';

let activeRewardsSubTab = 'petsAndRewards'; // 'petsAndRewards' | 'habitsPiggy' | 'compare'

export function renderRewardsHubTab(st) {
  const vis = getStudentCompanionVisual(st);
  const subTabs = [
    { id: 'petsAndRewards', label: '🦸 Thú Cưng & Đổi Quà' },
    { id: 'habitsPiggy', label: '🐷 Việc Tốt & Heo Đất' },
    { id: 'compare', label: '🏆 Thi Đua 2 Anh Em' }
  ];

  let bodyHtml = '';
  if (activeRewardsSubTab === 'petsAndRewards') bodyHtml = renderRewardsTab(st);
  else if (activeRewardsSubTab === 'habitsPiggy') bodyHtml = renderHabitsAndPiggyTab(st);
  else bodyHtml = renderCompareTab(st);

  return `
    <div class="space-y-5">
      <!-- Sub-navigation pills -->
      <div class="flex flex-wrap items-center justify-between gap-3 bg-white p-3 rounded-2xl border-2 border-slate-200 shadow-sm">
        <div class="flex flex-wrap gap-2">
          ${subTabs.map(t => `
            <button onclick="setRewardsSubTab('${t.id}')" class="px-4 py-2 rounded-xl font-black text-xs sm:text-sm transition-all ${activeRewardsSubTab === t.id ? (st.id === 'thinh' ? 'bg-sky-600 text-white shadow' : 'bg-rose-600 text-white shadow') : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}">
              ${t.label}
            </button>
          `).join('')}
        </div>
        <div class="flex items-center gap-2 text-xs font-black bg-amber-50 border border-amber-300 px-3 py-1.5 rounded-xl">
          <img src="${vis.imageUrl}" alt="Pet" class="w-6 h-6 rounded-full object-cover" />
          <span class="text-amber-700">${st.stars} ⭐</span>
          <span class="text-slate-300">•</span>
          <span class="text-emerald-700">${(st.piggyBalance || 0).toLocaleString('vi-VN')}đ</span>
        </div>
      </div>

      ${bodyHtml}
    </div>
  `;
}

export function registerRewardsHubActions({ renderAll }) {
  window.setRewardsSubTab = (sub) => {
    activeRewardsSubTab = sub;
    renderAll();
  };
}
