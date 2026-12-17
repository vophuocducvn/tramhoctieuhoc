import { getStudentCompanionVisual } from '../../data/curriculum.js';
import { speakText } from '../../utils/audio.js';
import { randInt, showToast } from '../../utils/helpers.js';
import { saveStateToCloud } from '../../firebase/sync.js';

export function renderCompareTab(activeSt) {
  const thinh = window.appState.profiles.thinh;
  const vy = window.appState.profiles.vy;
  const thinhVis = getStudentCompanionVisual(thinh);
  const vyVis = getStudentCompanionVisual(vy);
  const sg = window.appState.sharedGoal;

  const totalContrib = (sg.thinhContributed || 0) + (sg.vyContributed || 0);
  const target = Math.max(1, sg.targetStars || 100);
  const thinhPct = Math.min(100, Math.round(((sg.thinhContributed || 0) / target) * 100));
  const vyPct = Math.min(100 - thinhPct, Math.round(((sg.vyContributed || 0) / target) * 100));
  const totalPct = Math.min(100, Math.round((totalContrib / target) * 100));
  const isGoalReached = totalContrib >= target;

  const maxStars = Math.max(thinh.stars, vy.stars, 1);
  const maxMoney = Math.max(thinh.piggyBalance, vy.piggyBalance, 1);

  return `
    <div class="space-y-6">
      <div class="notebook-card p-5 sm:p-6 bg-gradient-to-r from-amber-50 via-white to-sky-50 border-amber-400 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span class="px-3 py-1 rounded-full text-xs font-black bg-amber-500 text-white">🤝 MỤC TIÊU CHUNG ĐOÀN KẾT CỦA HAI ANH EM</span>
            <h3 class="text-xl sm:text-2xl font-black text-slate-800 mt-1.5">🎁 ${sg.title}</h3>
            <p class="text-xs sm:text-sm font-bold text-slate-600 mt-0.5">
              Hai anh em cùng góp Sao từ quỹ cá nhân để đạt mốc <strong class="text-amber-700">${target} ⭐</strong> và nhận phần thưởng lớn cùng cả gia đình!
            </p>
          </div>
          <div class="text-right bg-white px-4 py-2.5 rounded-2xl border-2 border-amber-300 shadow-sm">
            <div class="text-xs font-extrabold text-slate-500">Quỹ Chung Hiện Tại</div>
            <div class="text-2xl font-black text-amber-600">${totalContrib} / ${target} ⭐ (${totalPct}%)</div>
          </div>
        </div>

        <div class="space-y-2">
          <div class="w-full h-7 bg-slate-200 rounded-full overflow-hidden flex border-2 border-slate-300 shadow-inner">
            <div class="bg-sky-500 h-full transition-all duration-500 flex items-center justify-center text-white text-xs font-black" style="width: ${thinhPct}%">
              ${sg.thinhContributed > 0 ? `Thịnh: ${sg.thinhContributed}⭐` : ''}
            </div>
            <div class="bg-rose-500 h-full transition-all duration-500 flex items-center justify-center text-white text-xs font-black" style="width: ${vyPct}%">
              ${sg.vyContributed > 0 ? `Ái Vy: ${sg.vyContributed}⭐` : ''}
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between text-xs font-extrabold">
            <span class="text-sky-700">🔵 Anh ${thinh.name} đã góp: <strong>${sg.thinhContributed || 0} ⭐</strong> (Còn ${thinh.stars} ⭐ cá nhân)</span>
            <span class="text-rose-700">🌸 Em ${vy.name} đã góp: <strong>${sg.vyContributed || 0} ⭐</strong> (Còn ${vy.stars} ⭐ cá nhân)</span>
          </div>
        </div>

        <div class="bg-white p-4 rounded-2xl border-2 border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div class="flex items-center gap-2.5">
            <span class="text-2xl">${activeSt.id === 'thinh' ? '🚀' : '🦄'}</span>
            <div>
              <div class="font-black text-sm sm:text-base text-slate-800">Đang chọn: <span class="${activeSt.id === 'thinh' ? 'text-sky-700' : 'text-rose-700'}">${activeSt.name}</span> (Quỹ riêng: ${activeSt.stars} ⭐)</div>
              <div class="text-xs font-bold text-slate-500">Bấm nút bên cạnh để góp Sao vào mục tiêu chung đoàn kết:</div>
            </div>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            ${[1, 3, 5].map(amt => `
              <button onclick="contributeToSharedGoal(${amt})" class="btn-3d ${activeSt.id === 'thinh' ? 'bg-sky-600 hover:bg-sky-500' : 'bg-rose-600 hover:bg-rose-500'} text-white font-black px-4 py-2.5 rounded-xl text-sm">
                + Góp ${amt} ⭐
              </button>
            `).join('')}

            ${isGoalReached ? `
              <button onclick="claimSharedGoalReward()" class="btn-3d bg-emerald-600 hover:bg-emerald-500 text-white font-black px-5 py-2.5 rounded-xl text-sm animate-bounce">
                🎉 Nhận Thưởng Chung Ngay!
              </button>
            ` : ''}
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div class="notebook-card p-6 border-sky-400 bg-sky-50/40 space-y-4">
          <div class="flex items-center gap-4 border-b-2 border-sky-200 pb-4">
            <div class="w-16 h-16 rounded-2xl bg-sky-600 text-white flex items-center justify-center text-4xl shadow">${thinhVis.stage.icon}</div>
            <div>
              <span class="px-3 py-0.5 rounded-full text-xs font-black bg-sky-600 text-white">ANH HAI • LỚP ${thinh.className}</span>
              <h4 class="text-2xl font-black text-slate-800 mt-1">${thinh.name}</h4>
              <div class="text-xs font-extrabold text-sky-700">🏅 Bảng Vàng: Kiện Tướng Số Thập Phân & Anh Hai Gương Mẫu</div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div class="bg-white p-3.5 rounded-2xl border border-sky-200">
              <div class="text-xs font-extrabold text-slate-500">Tổng Sao hiện có</div>
              <div class="text-2xl font-black text-amber-500">${thinh.stars} ⭐</div>
            </div>
            <div class="bg-white p-3.5 rounded-2xl border border-sky-200">
              <div class="text-xs font-extrabold text-slate-500">Heo Đất lũy kế</div>
              <div class="text-xl font-black text-emerald-600">${thinh.piggyBalance.toLocaleString('vi-VN')}đ</div>
            </div>
            <div class="bg-white p-3.5 rounded-2xl border border-sky-200">
              <div class="text-xs font-extrabold text-slate-500">Chuỗi Streak</div>
              <div class="text-xl font-black text-rose-600">🔥 ${thinh.streak} ngày</div>
            </div>
            <div class="bg-white p-3.5 rounded-2xl border border-sky-200">
              <div class="text-xs font-extrabold text-slate-500">Số câu đã luyện</div>
              <div class="text-xl font-black text-indigo-600">${thinh.totalQuestionsAnswered} câu</div>
            </div>
          </div>
        </div>

        <div class="notebook-card p-6 border-rose-400 bg-rose-50/40 space-y-4">
          <div class="flex items-center gap-4 border-b-2 border-rose-200 pb-4">
            <div class="w-16 h-16 rounded-2xl bg-rose-600 text-white flex items-center justify-center text-4xl shadow">${vyVis.stage.icon}</div>
            <div>
              <span class="px-3 py-0.5 rounded-full text-xs font-black bg-rose-600 text-white">EM ÚT • LỚP ${vy.className}</span>
              <h4 class="text-2xl font-black text-slate-800 mt-1">${vy.name}</h4>
              <div class="text-xs font-extrabold text-rose-700">🌸 Bảng Vàng: Ong Chăm Chỉ Việc Nhà & Bông Hoa Chữ Đẹp</div>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-3">
            <div class="bg-white p-3.5 rounded-2xl border border-rose-200">
              <div class="text-xs font-extrabold text-slate-500">Tổng Sao hiện có</div>
              <div class="text-2xl font-black text-amber-500">${vy.stars} ⭐</div>
            </div>
            <div class="bg-white p-3.5 rounded-2xl border border-rose-200">
              <div class="text-xs font-extrabold text-slate-500">Heo Đất lũy kế</div>
              <div class="text-xl font-black text-emerald-600">${vy.piggyBalance.toLocaleString('vi-VN')}đ</div>
            </div>
            <div class="bg-white p-3.5 rounded-2xl border border-rose-200">
              <div class="text-xs font-extrabold text-slate-500">Chuỗi Streak</div>
              <div class="text-xl font-black text-rose-600">🔥 ${vy.streak} ngày</div>
            </div>
            <div class="bg-white p-3.5 rounded-2xl border border-rose-200">
              <div class="text-xs font-extrabold text-slate-500">Số câu đã luyện</div>
              <div class="text-xl font-black text-indigo-600">${vy.totalQuestionsAnswered} câu</div>
            </div>
          </div>
        </div>
      </div>

      <div class="notebook-card p-5 space-y-5">
        <h4 class="text-lg sm:text-xl font-black text-slate-800">📊 Biểu Đồ Thi Đua Trực Quan</h4>
        <div class="space-y-2">
          <div class="font-extrabold text-sm text-slate-700">⭐ So sánh Sao tích lũy</div>
          <div class="space-y-1.5">
            <div class="flex items-center gap-3">
              <span class="w-32 text-xs font-black text-sky-700">${thinh.name}</span>
              <div class="flex-1 bg-slate-100 h-5 rounded-full overflow-hidden">
                <div class="bg-sky-500 h-full rounded-full" style="width: ${Math.round((thinh.stars / maxStars) * 100)}%"></div>
              </div>
              <span class="w-16 text-right font-black text-sm text-amber-600">${thinh.stars} ⭐</span>
            </div>
            <div class="flex items-center gap-3">
              <span class="w-32 text-xs font-black text-rose-700">${vy.name}</span>
              <div class="flex-1 bg-slate-100 h-5 rounded-full overflow-hidden">
                <div class="bg-rose-500 h-full rounded-full" style="width: ${Math.round((vy.stars / maxStars) * 100)}%"></div>
              </div>
              <span class="w-16 text-right font-black text-sm text-amber-600">${vy.stars} ⭐</span>
            </div>
          </div>
        </div>

        <div class="space-y-2 pt-2 border-t border-slate-200">
          <div class="font-extrabold text-sm text-slate-700">🐷 So sánh Sổ Tiền Tiết Kiệm Lũy Kế</div>
          <div class="space-y-1.5">
            <div class="flex items-center gap-3">
              <span class="w-32 text-xs font-black text-sky-700">${thinh.name}</span>
              <div class="flex-1 bg-slate-100 h-5 rounded-full overflow-hidden">
                <div class="bg-emerald-500 h-full rounded-full" style="width: ${Math.round((thinh.piggyBalance / maxMoney) * 100)}%"></div>
              </div>
              <span class="w-28 text-right font-black text-sm text-emerald-700">${thinh.piggyBalance.toLocaleString('vi-VN')}đ</span>
            </div>
            <div class="flex items-center gap-3">
              <span class="w-32 text-xs font-black text-rose-700">${vy.name}</span>
              <div class="flex-1 bg-slate-100 h-5 rounded-full overflow-hidden">
                <div class="bg-teal-500 h-full rounded-full" style="width: ${Math.round((vy.piggyBalance / maxMoney) * 100)}%"></div>
              </div>
              <span class="w-28 text-right font-black text-sm text-emerald-700">${vy.piggyBalance.toLocaleString('vi-VN')}đ</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function registerCompareActions({ getActiveStudent, renderAll, playSound }) {
  window.contributeToSharedGoal = (amount) => {
    const st = getActiveStudent();
    if (st.stars < amount) {
      showToast(`${st.name} hiện có ${st.stars} ⭐, chưa đủ ${amount} ⭐ để góp nhé!`, 'amber');
      return;
    }

    st.stars -= amount;
    st.starLogs.unshift({
      id: 'sg_' + Date.now(),
      delta: -amount,
      reason: `Góp ${amount} ⭐ vào Mục tiêu chung đoàn kết hai anh em`,
      date: new Date().toLocaleDateString('vi-VN'),
      by: st.name
    });

    const sg = window.appState.sharedGoal;
    if (st.id === 'thinh') sg.thinhContributed = (sg.thinhContributed || 0) + amount;
    else sg.vyContributed = (sg.vyContributed || 0) + amount;

    playSound('star');
    const totalNow = (sg.thinhContributed || 0) + (sg.vyContributed || 0);
    if (totalNow >= sg.targetStars) {
      speakText('Hoan hô! Hai anh em Phước Thịnh và Ái Vy đã đồng lòng đạt 100% mục tiêu chung rồi!', 'vi');
      showToast(`🎉 CHÚC MỪNG! Hai anh em đã đạt đủ ${sg.targetStars} ⭐ cho mục tiêu chung!`, 'emerald');
    } else {
      speakText(`Tuyệt vời! ${st.name} đã góp ${amount} ngôi sao vào quỹ chung của hai anh em!`, 'vi');
      showToast(`🤝 ${st.name} đã góp +${amount} ⭐ vào Quỹ Chung hai anh em!`, 'emerald');
    }

    saveStateToCloud({ studentId: st.id, includeFamily: true });
    renderAll();
  };

  window.claimSharedGoalReward = () => {
    const sg = window.appState.sharedGoal;
    const total = (sg.thinhContributed || 0) + (sg.vyContributed || 0);
    if (total < sg.targetStars) return;

    const voucherCode = 'CHUNG-' + randInt(1000, 9999);
    const rewardName = `[Quà Đoàn Kết 2 Anh Em] ${sg.title}`;

    window.appState.profiles.thinh.redeemedRewards.unshift({
      code: voucherCode,
      name: rewardName,
      cost: sg.thinhContributed || 0,
      date: new Date().toLocaleDateString('vi-VN')
    });
    window.appState.profiles.vy.redeemedRewards.unshift({
      code: voucherCode,
      name: rewardName,
      cost: sg.vyContributed || 0,
      date: new Date().toLocaleDateString('vi-VN')
    });

    sg.thinhContributed = 0;
    sg.vyContributed = 0;
    sg.completedCount = (sg.completedCount || 0) + 1;

    playSound('star');
    speakText('Chúc mừng hai anh em đã nhận phiếu phần thưởng chung đoàn kết!', 'vi');
    saveStateToCloud({ bothStudents: true, includeFamily: true });
    renderAll();
    showToast(`🎁 Đã xuất Phiếu Thưởng Chung (${voucherCode}) cho cả hai anh em!`, 'emerald');
  };
}
