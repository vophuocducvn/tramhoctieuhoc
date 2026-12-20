import { showToast, escapeAttr } from '../../utils/helpers.js';
import { saveStateToCloud } from '../../firebase/sync.js';

export function renderHabitsAndPiggyTab(st) {
  const dailyChores = [
    { icon: '🧹', title: 'Quét nhà / Rửa bát phụ ba mẹ', stars: 2 },
    { icon: '🏃', title: 'Tập thể dục / Chạy bộ 20 phút', stars: 2 },
    { icon: '📚', title: 'Tự giác dọn bàn học & chuẩn bị cặp sách', stars: 1 },
    { icon: '📖', title: 'Đọc sách / truyện 15 phút trước khi ngủ', stars: 1 }
  ];

  const pendingForChild = (window.appState.pendingApprovals || []).filter(p => p.studentId === st.id);

  return `
    <div class="space-y-8">
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-2 notebook-card p-5 border-amber-300 space-y-4">
          <div>
            <span class="px-3 py-0.5 rounded-full text-xs font-black bg-amber-500 text-white">RÈN LUYỆN NẾP SỐNG & KỶ LUẬT</span>
            <h3 class="text-xl font-black text-slate-800 mt-1">🌟 Báo Cáo Việc Nhà & Thể Dục Hằng Ngày</h3>
            <p class="text-xs sm:text-sm font-bold text-slate-600">Hoàn thành việc tốt bên dưới và bấm báo cáo để ba mẹ xác nhận cộng Sao thật nhé!</p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            ${dailyChores.map(ch => `
              <div class="p-4 rounded-2xl bg-amber-50/70 border-2 border-amber-200 flex flex-col justify-between gap-3">
                <div class="flex items-center gap-3">
                  <span class="text-3xl">${ch.icon}</span>
                  <div>
                    <div class="font-black text-sm sm:text-base text-slate-800">${ch.title}</div>
                    <span class="text-xs font-black text-amber-700">+${ch.stars} ⭐ khi ba mẹ duyệt</span>
                  </div>
                </div>
                <button onclick="reportHabitDone('${escapeAttr(ch.title)}', ${ch.stars})" class="btn-3d w-full bg-amber-500 hover:bg-amber-400 text-white font-black py-2 rounded-xl text-xs sm:text-sm">
                  ✋ Con Đã Làm Xong
                </button>
              </div>
            `).join('')}
          </div>

          ${pendingForChild.length > 0 ? `
            <div class="p-3.5 rounded-2xl bg-sky-50 border border-sky-200 space-y-1.5">
              <div class="text-xs font-black text-sky-800 uppercase">⏳ Đang chờ ba mẹ duyệt (${pendingForChild.length}):</div>
              ${pendingForChild.map(p => `
                <div class="text-xs font-bold text-slate-700 flex justify-between">
                  <span>• ${p.category === 'piggy' ? `Gửi Heo đất ${Number(p.amount).toLocaleString('vi-VN')}đ (${p.source})` : p.category === 'reward' ? `Đổi quà: ${p.title}` : p.title}</span>
                  <span class="${p.category === 'reward' ? 'text-rose-600' : 'text-amber-700'} font-black">${p.category === 'piggy' ? 'Chờ nhận tiền' : p.category === 'reward' ? `-${p.stars}⭐` : `+${p.stars}⭐`}</span>
                </div>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <div class="notebook-card p-5 space-y-3">
          <h4 class="text-lg font-black text-slate-800">📜 Lịch Sử Biến Động Sao</h4>
          <div class="space-y-2 max-h-80 overflow-y-auto pr-1">
            ${(st.starLogs || []).slice(0, 15).map(log => `
              <div class="p-2.5 rounded-xl border ${log.delta >= 0 ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'} flex items-center justify-between gap-2">
                <div class="text-xs">
                  <div class="font-bold text-slate-800">${log.reason}</div>
                  <div class="text-[11px] text-slate-500">${log.date} • ${log.by}</div>
                </div>
                <span class="font-black text-sm shrink-0 ${log.delta >= 0 ? 'text-emerald-600' : 'text-rose-600'}">
                  ${log.delta >= 0 ? '+' + log.delta : log.delta} ⭐
                </span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 border-t-4 border-dashed border-emerald-300 pt-6">
        <div class="lg:col-span-2 notebook-card p-5 border-emerald-400 bg-gradient-to-br from-emerald-50/70 to-white space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span class="px-3 py-0.5 rounded-full text-xs font-black bg-emerald-600 text-white">SỔ TIỀN TIẾT KIỆM LŨY KẾ (TÁCH BIỆT VỚI SAO)</span>
              <h3 class="text-xl sm:text-2xl font-black text-slate-800 mt-1">🐷 Heo Đất Tiết Kiệm Của ${st.name}</h3>
              <p class="text-xs sm:text-sm font-bold text-slate-600">🎯 Mục tiêu tiết kiệm: <strong class="text-emerald-700">${st.piggyGoal}</strong></p>
            </div>
            <div class="bg-white px-4 py-2.5 rounded-2xl border-2 border-emerald-400 text-right shadow-sm">
              <div class="text-[11px] font-extrabold text-slate-500">Tổng Lũy Kế Đã Duyệt</div>
              <div class="text-2xl font-black text-emerald-600">${(st.piggyBalance || 0).toLocaleString('vi-VN')}đ</div>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-white p-4 rounded-2xl border border-emerald-200">
            <div>
              <label class="block text-xs font-black text-slate-600 mb-1">Số tiền con tiết kiệm (VNĐ)</label>
              <input type="number" id="piggyAmountInput" step="1000" min="1000" placeholder="VD: 20000" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2.5 font-black text-sm" />
            </div>
            <div>
              <label class="block text-xs font-black text-slate-600 mb-1">Nguồn tiền</label>
              <select id="piggySourceInput" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2.5 font-extrabold text-sm bg-white">
                <option value="Tiền lì xì">🧧 Tiền lì xì</option>
                <option value="Tiền thưởng học giỏi">🏅 Tiền thưởng học giỏi</option>
                <option value="Bán giấy vụn / Kế hoạch nhỏ">♻️ Bán giấy vụn / Kế hoạch nhỏ</option>
                <option value="Tiền tiêu vặt tiết kiệm">💰 Tiền tiêu vặt tiết kiệm</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-black text-slate-600 mb-1">Ghi chú mục tiêu</label>
              <input type="text" id="piggyNoteInput" placeholder="VD: Bỏ ống heo ngày chủ nhật" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2.5 font-bold text-sm" />
            </div>
          </div>

          <button onclick="submitPiggyDepositRequest()" class="btn-3d bg-emerald-600 hover:bg-emerald-500 text-white font-black px-6 py-3 rounded-2xl text-sm">
            🐷 Gửi Ba Mẹ Xác Nhận Tiền Mặt & Cộng Lũy Kế
          </button>
        </div>

        <div class="notebook-card p-5 space-y-3">
          <h4 class="text-lg font-black text-slate-800">📒 Lịch Sử Sổ Tiết Kiệm</h4>
          <div class="space-y-2 max-h-72 overflow-y-auto pr-1">
            ${(st.piggyLogs || []).map(pl => `
              <div class="p-2.5 rounded-xl border ${pl.type === 'deposit' ? 'bg-emerald-50/70 border-emerald-200' : 'bg-amber-50 border-amber-200'} flex items-center justify-between gap-2">
                <div class="text-xs">
                  <div class="font-bold text-slate-800">${pl.source}</div>
                  <div class="text-[11px] text-slate-500">${pl.note} • ${pl.date}</div>
                </div>
                <span class="font-black text-sm shrink-0 ${pl.type === 'deposit' ? 'text-emerald-600' : 'text-rose-600'}">
                  ${pl.type === 'deposit' ? '+' : '-'}${Number(pl.amount).toLocaleString('vi-VN')}đ
                </span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
}

export function registerHabitsPiggyActions({ getActiveStudent, renderAll, playSound }) {
  window.reportHabitDone = (title, stars) => {
    const st = getActiveStudent();
    window.appState.pendingApprovals.unshift({
      id: 'hab_' + Date.now(),
      studentId: st.id,
      category: 'habit',
      title,
      stars,
      createdAt: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' ' + new Date().toLocaleDateString('vi-VN')
    });
    playSound('star');
    saveStateToCloud({ includeFamily: true });
    renderAll();
    showToast(`Đã gửi báo cáo "${title}" sang Góc Phụ Huynh chờ ba mẹ duyệt (+${stars}⭐)!`, 'emerald');
  };

  window.submitPiggyDepositRequest = () => {
    const amount = Number(document.getElementById('piggyAmountInput').value);
    const source = document.getElementById('piggySourceInput').value;
    const note = document.getElementById('piggyNoteInput').value.trim() || 'Con gửi ba mẹ giữ hộ vào Heo đất';

    if (!amount || amount < 1000) {
      showToast('Con hãy nhập số tiền hợp lệ (từ 1.000đ trở lên) nhé!', 'amber');
      return;
    }

    const st = getActiveStudent();
    window.appState.pendingApprovals.unshift({
      id: 'pig_' + Date.now(),
      studentId: st.id,
      category: 'piggy',
      amount,
      source,
      note,
      createdAt: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }) + ' ' + new Date().toLocaleDateString('vi-VN')
    });

    playSound('star');
    saveStateToCloud({ includeFamily: true });
    renderAll();
    showToast(`Đã gửi yêu cầu gửi ${amount.toLocaleString('vi-VN')}đ chờ ba mẹ xác nhận tiền mặt!`, 'emerald');
  };
}
