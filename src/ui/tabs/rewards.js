import { COMPANIONS, renderPetEvolutionSVG, getPetImageUrl } from '../../data/curriculum.js';
import { randInt, showToast } from '../../utils/helpers.js';
import { saveStateToCloud } from '../../firebase/sync.js';

let previewPetId = 'robot';

export function renderRewardsTab(st) {
  const rewards = window.appState.rewardsCatalog || [];
  const selectedPet = COMPANIONS.find(c => c.id === previewPetId) || COMPANIONS[0];
  const unlockedLvlForPreview = (st.companionLevels && st.companionLevels[selectedPet.id]) || 1;

  return `
    <div class="space-y-6">
      <div class="notebook-card p-5 sm:p-6 bg-gradient-to-r from-indigo-50 via-white to-purple-50 border-indigo-300 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span class="px-3 py-0.5 rounded-full text-xs font-black bg-indigo-600 text-white">CHỌN & NÂNG CẤP THÚ CƯNG</span>
            <h3 class="text-xl sm:text-2xl font-black text-slate-800 mt-1">🦸 Bạn Đồng Hành 3D Siêu Ngầu</h3>
            <p class="text-xs sm:text-sm font-bold text-slate-600">Bấm chọn nhân vật để xem hình dạng tiến hóa Cấp 2 và Cấp 3 nhé!</p>
          </div>
          <div class="flex items-center gap-2 bg-sky-100 border border-sky-300 px-3.5 py-2 rounded-2xl">
            <span class="text-sm font-black text-sky-900">❄️ Thẻ Freeze: ${st.freezes || 0}/3</span>
            <button onclick="buyStreakFreeze()" class="btn-3d bg-sky-600 hover:bg-sky-500 text-white text-xs font-black px-3 py-1.5 rounded-xl">
              + Mua (15⭐)
            </button>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          ${COMPANIONS.map(c => {
            const isEquipped = (st.companionId || 'robot') === c.id;
            const isPreviewing = previewPetId === c.id;
            const lvl = (st.companionLevels && st.companionLevels[c.id]) || 1;
            return `
              <button onclick="selectPetForPreview('${c.id}')" class="p-3 rounded-2xl border-2 text-center transition-all flex flex-col items-center ${isPreviewing ? 'bg-indigo-600 text-white border-indigo-900 shadow-md scale-[1.02]' : 'bg-white text-slate-800 border-slate-300 hover:bg-indigo-50'}">
                <img src="${getPetImageUrl(c.id, lvl)}" alt="${c.name}" class="w-14 h-14 rounded-2xl object-cover mb-1.5 border-2 ${isPreviewing ? 'border-amber-300' : 'border-slate-200'}" loading="lazy" />
                <div class="font-black text-xs sm:text-sm leading-tight">${c.name}</div>
                <div class="text-[11px] font-bold mt-0.5 ${isPreviewing ? 'text-amber-300' : 'text-indigo-600'}">Cấp ${lvl} ${isEquipped ? '• ✓' : ''}</div>
              </button>
            `;
          }).join('')}
        </div>

        <div class="bg-white rounded-3xl border-2 border-indigo-200 p-4 sm:p-5 space-y-4 shadow-inner">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
            <div>
              <h4 class="text-lg sm:text-xl font-black text-indigo-900">✨ Bảng Xem Trước Tiến Hóa: ${selectedPet.name}</h4>
              <p class="text-xs font-bold text-slate-500">Hệ sức mạnh: ${selectedPet.powerTheme}</p>
            </div>
            ${(st.companionId || 'robot') !== selectedPet.id ? `
              <button onclick="equipCompanion('${selectedPet.id}')" class="btn-3d bg-indigo-600 hover:bg-indigo-500 text-white font-black px-4 py-2 rounded-xl text-xs sm:text-sm">
                🤝 Chọn ${selectedPet.name} Làm Bạn Đồng Hành
              </button>
            ` : `<span class="px-3.5 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 font-black text-xs">✓ Đang đồng hành cùng ${st.name}</span>`}
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            ${selectedPet.levels.map(stg => {
              const isUnlocked = unlockedLvlForPreview >= stg.level;
              const isNextToBuy = unlockedLvlForPreview + 1 === stg.level;
              const cardBorder = stg.level === 3 ? 'border-amber-400 bg-gradient-to-b from-amber-50/80 to-white' : stg.level === 2 ? 'border-sky-400 bg-gradient-to-b from-sky-50/80 to-white' : 'border-slate-300 bg-slate-50/60';
              return `
                <div class="p-4 rounded-2xl border-2 ${cardBorder} flex flex-col justify-between text-center">
                  <div>
                    <div class="flex items-center justify-between mb-1">
                      <span class="px-2.5 py-0.5 rounded-full text-xs font-black ${stg.level === 3 ? 'bg-amber-500 text-white' : stg.level === 2 ? 'bg-sky-600 text-white' : 'bg-slate-600 text-white'}">
                        Cấp ${stg.level}
                      </span>
                      <span class="text-xs font-black ${isUnlocked ? 'text-emerald-600' : 'text-amber-600'}">
                        ${isUnlocked ? '✔ Đã mở khóa' : `Giá: ${stg.cost} ⭐`}
                      </span>
                    </div>
                    <div class="my-2">${renderPetEvolutionSVG(selectedPet.id, stg.level)}</div>
                    <h5 class="text-base sm:text-lg font-black text-slate-800">${stg.icon} ${stg.title}</h5>
                    <div class="inline-block mt-1 px-2.5 py-0.5 rounded-lg bg-indigo-100 text-indigo-900 text-[11px] font-black">${stg.power}</div>
                    <p class="text-xs font-bold text-slate-600 mt-2">${stg.desc}</p>
                  </div>
                  <div class="mt-4">
                    ${isUnlocked ? `
                      <div class="py-2 rounded-xl bg-emerald-100 text-emerald-800 font-black text-xs">🌟 Đã sở hữu diện mạo này</div>
                    ` : isNextToBuy ? `
                      <button onclick="upgradeCompanion('${selectedPet.id}', ${stg.level}, ${stg.cost})" class="btn-3d w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-white font-black text-xs sm:text-sm">
                        ⬆️ Tiến Hóa Lên Cấp ${stg.level} (${stg.cost} ⭐)
                      </button>
                    ` : `
                      <div class="py-2 rounded-xl bg-slate-200 text-slate-500 font-black text-xs">🔒 Mở khóa Cấp 2 trước (${stg.cost} ⭐)</div>
                    `}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>

      <div class="notebook-card p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="text-xl font-black text-slate-800">🎁 Cửa Hàng Đổi Quà Của ${st.name} (${rewards.length} phần quà)</h3>
            <p class="text-xs sm:text-sm font-bold text-slate-600">Đổi Sao chăm ngoan lấy phiếu quà tặng thực tế do ba mẹ trao thưởng!</p>
          </div>
          <div class="bg-amber-50 px-4 py-2 rounded-2xl border-2 border-amber-400 font-black text-lg text-amber-600">
            Số dư: ${st.stars} ⭐
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          ${rewards.map(r => {
            const canAfford = st.stars >= r.cost;
            return `
              <div class="p-4 rounded-2xl border-2 border-slate-200 bg-slate-50/60 hover:bg-white flex flex-col justify-between transition-all">
                <div>
                  <div class="flex items-center justify-between mb-2">
                    <span class="text-3xl">${r.icon}</span>
                    <span class="px-2 py-0.5 rounded-full text-[11px] font-black bg-slate-200 text-slate-700">${r.tag}</span>
                  </div>
                  <h4 class="text-sm sm:text-base font-black text-slate-800">${r.name}</h4>
                </div>
                <button onclick="redeemReward('${r.id}')" class="btn-3d mt-3 w-full ${canAfford ? 'bg-amber-500 hover:bg-amber-400 text-white' : 'bg-slate-200 text-slate-500'} font-black py-2 rounded-xl text-xs sm:text-sm">
                  Đổi ${r.cost} ⭐
                </button>
              </div>
            `;
          }).join('')}
        </div>

        ${st.redeemedRewards.length > 0 ? `
          <div class="pt-4 border-t border-slate-200 space-y-2">
            <h4 class="text-base font-black text-slate-800">🎟️ Phiếu Đổi Quà Của ${st.name} (Đưa ba mẹ đối chiếu)</h4>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${st.redeemedRewards.map(v => `
                <div class="p-3 rounded-2xl ${v.status === 'pending' ? 'bg-sky-50 border-2 border-sky-300' : 'bg-amber-50 border-2 border-amber-300'} flex items-center justify-between gap-2">
                  <div>
                    <div class="font-black text-sm text-slate-800">${v.name}</div>
                    <div class="text-xs font-bold text-slate-500">Mã phiếu: ${v.code} • ${v.date}</div>
                  </div>
                  <span class="px-2.5 py-1 rounded-xl ${v.status === 'pending' ? 'bg-amber-500 text-white' : 'bg-emerald-600 text-white'} text-xs font-black shrink-0">
                    ${v.status === 'pending' ? `⏳ Chờ duyệt (-${v.cost}⭐)` : `✅ Đã duyệt (-${v.cost}⭐)`}
                  </span>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

export function registerRewardsActions({ getActiveStudent, renderAll, playSound }) {
  window.selectPetForPreview = (compId) => {
    previewPetId = compId;
    renderAll();
  };

  window.equipCompanion = (compId) => {
    const st = getActiveStudent();
    st.companionId = compId;
    saveStateToCloud({ studentId: st.id });
    renderAll();
    showToast('Đã đổi nhân vật đồng hành!', 'sky');
  };

  window.upgradeCompanion = (compId, nextLevel, cost) => {
    const st = getActiveStudent();
    if (st.stars < cost) {
      showToast(`Con cần thêm ${cost - st.stars} ⭐ để nâng cấp ngoại hình nhân vật này nhé!`, 'amber');
      return;
    }
    st.stars -= cost;
    if (!st.companionLevels) st.companionLevels = {};
    st.companionLevels[compId] = nextLevel;
    st.companionId = compId;
    st.starLogs.unshift({
      id: 'upg_' + Date.now(),
      delta: -cost,
      reason: `Nâng cấp nhân vật đồng hành lên Cấp ${nextLevel}`,
      date: new Date().toLocaleDateString('vi-VN'),
      by: st.name
    });
    playSound('star');
    saveStateToCloud({ studentId: st.id });
    renderAll();
    showToast(`Chúc mừng! Nhân vật đã tiến hóa lên Cấp ${nextLevel}!`, 'emerald');
  };

  window.buyStreakFreeze = () => {
    const st = getActiveStudent();
    if ((st.freezes || 0) >= 3) {
      showToast('Con đã có tối đa 3 thẻ Freeze bảo vệ chuỗi Streak rồi!', 'sky');
      return;
    }
    if (st.stars < 15) {
      showToast('Cần 15 ⭐ để mua 1 thẻ Freeze đóng băng ngày học!', 'amber');
      return;
    }
    st.stars -= 15;
    st.freezes = (st.freezes || 0) + 1;
    st.starLogs.unshift({
      id: 'frz_' + Date.now(),
      delta: -15,
      reason: 'Mua 1 thẻ Freeze bảo vệ chuỗi ngày học (Streak)',
      date: new Date().toLocaleDateString('vi-VN'),
      by: st.name
    });
    playSound('star');
    saveStateToCloud({ studentId: st.id });
    renderAll();
    showToast('Đã mua thành công 1 thẻ ❄️ Freeze!', 'sky');
  };

  window.redeemReward = (rewardId) => {
    const r = (window.appState.rewardsCatalog || []).find(item => item.id === rewardId);
    const st = getActiveStudent();
    if (!r) return;

    const pendingStars = (window.appState.pendingApprovals || [])
      .filter(p => p.studentId === st.id && p.category === 'reward')
      .reduce((sum, p) => sum + (Number(p.stars) || 0), 0);
    const availableStars = (st.stars || 0) - pendingStars;

    if (availableStars < r.cost) {
      showToast(`Con đang có ${st.stars} ⭐ (${pendingStars} ⭐ chờ duyệt quà khác), cần thêm ${r.cost - availableStars} ⭐ nữa để đổi món quà này nhé!`, 'amber');
      return;
    }

    let rewardTitle = r.name;
    if (r.id === 'r19') {
      const surprises = [
        'Rương Bí Ẩn: Vé đi ăn kem tự chọn cùng ba mẹ!',
        'Rương Bí Ẩn: Thêm 45 phút đọc truyện / chơi Lego cuối tuần!',
        'Rương Bí Ẩn: Được chọn món ăn tối yêu thích cho cả nhà!'
      ];
      rewardTitle = surprises[randInt(0, surprises.length - 1)];
    }

    const code = 'QT-' + randInt(1000, 9999);
    const todayStr = new Date().toLocaleDateString('vi-VN');
    if (!Array.isArray(window.appState.pendingApprovals)) window.appState.pendingApprovals = [];
    window.appState.pendingApprovals.unshift({
      id: 'rew_' + Date.now(),
      studentId: st.id,
      category: 'reward',
      title: rewardTitle,
      stars: r.cost,
      voucherCode: code,
      createdAt: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' ' + todayStr
    });

    if (!Array.isArray(st.redeemedRewards)) st.redeemedRewards = [];
    st.redeemedRewards.unshift({
      code,
      name: rewardTitle,
      cost: r.cost,
      status: 'pending',
      date: todayStr
    });

    playSound('star');
    saveStateToCloud({ studentId: st.id, includeFamily: true });
    renderAll();
    showToast(`Đã gửi yêu cầu đổi "${rewardTitle}" sang Góc Ba Mẹ chờ duyệt & trừ ${r.cost}⭐!`, 'emerald');
  };
}
