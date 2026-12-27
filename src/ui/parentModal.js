import { showToast, escapeHtml } from '../utils/helpers.js';
import { saveStateToCloud, verifyAndMigratePin, updateParentPin, addStudentProfile, deleteStudentProfile } from '../firebase/sync.js';

let activeParentTab = 'approvals';

export function renderParentTab() {
  const countEl = document.getElementById('pTabPendingCount');
  if (countEl) countEl.textContent = (window.appState.pendingApprovals || []).length;

  document.querySelectorAll('.ptab-btn').forEach(btn => {
    if (btn.getAttribute('data-ptab') === activeParentTab) {
      btn.className = 'ptab-btn px-3.5 py-2 rounded-xl font-extrabold text-xs sm:text-sm bg-sky-600 text-white';
    } else {
      btn.className = 'ptab-btn px-3.5 py-2 rounded-xl font-extrabold text-xs sm:text-sm bg-white border border-slate-300 text-slate-700 hover:bg-slate-100';
    }
  });

  const container = document.getElementById('parentTabContent');
  if (!container) return;
  const allStudents = Object.values(window.appState.profiles || {});

  if (activeParentTab === 'approvals') {
    const list = window.appState.pendingApprovals || [];
    const rewards = window.appState.rewardsCatalog || [];
    const defaultCost = rewards[0]?.cost || 10;

    container.innerHTML = `
      <div class="space-y-5">
        <div class="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
          <h4 class="text-lg font-black text-slate-800">✅ Duyệt Đổi Quà, Bài Thực Hành, Việc Nhà & Tiền Tiết Kiệm (${list.length})</h4>
          ${list.length === 0 ? `
            <p class="text-sm font-bold text-slate-500 py-5 text-center bg-slate-50 rounded-2xl">Hiện không có yêu cầu nào đang chờ duyệt.</p>
          ` : `
            <div class="space-y-3">
              ${list.map(item => {
                const child = window.appState.profiles[item.studentId] || { name: item.studentId };
                const isPiggy = item.category === 'piggy';
                const isReward = item.category === 'reward';
                const desc = isPiggy
                  ? `🐷 Gửi Heo đất: ${Number(item.amount).toLocaleString('vi-VN')}đ (${escapeHtml(item.source)} - ${escapeHtml(item.note)})`
                  : isReward
                  ? `🎁 Yêu cầu đổi quà: ${escapeHtml(item.title)} ${item.voucherCode ? `(Mã: ${escapeHtml(item.voucherCode)})` : ''}`
                  : escapeHtml(item.title);
                const btnLabel = isPiggy
                  ? `✔ Đã nhận ${Number(item.amount).toLocaleString('vi-VN')}đ`
                  : isReward
                  ? `✔ Duyệt & Trừ ${item.stars}⭐`
                  : `✔ Duyệt (+${item.stars}⭐)`;
                return `
                  <div class="p-4 rounded-2xl border-2 ${isReward ? 'border-amber-300 bg-amber-50/60' : 'border-slate-200 bg-slate-50'} flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span class="px-2.5 py-0.5 rounded-full text-xs font-black ${item.studentId === 'vy' ? 'bg-rose-600' : 'bg-sky-600'} text-white">${escapeHtml(child.name)}</span>
                      <span class="text-xs font-bold text-slate-500 ml-2">${item.createdAt}</span>
                      <div class="font-black text-sm sm:text-base text-slate-800 mt-1">${desc}</div>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                      <button onclick="approvePendingItem('${item.id}')" class="${isReward ? 'bg-amber-500 hover:bg-amber-400' : 'bg-emerald-600 hover:bg-emerald-500'} text-white font-black px-4 py-2 rounded-xl text-sm">
                        ${btnLabel}
                      </button>
                      <button onclick="rejectPendingItem('${item.id}')" class="bg-rose-100 hover:bg-rose-200 text-rose-700 font-black px-3 py-2 rounded-xl text-sm">✕ Từ chối</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </div>

        <div class="bg-white p-5 rounded-2xl border border-amber-200 space-y-4">
          <div>
            <h4 class="text-lg font-black text-slate-800">🎁 Ghi Nhận & Trừ Sao Đổi Quà Trực Tiếp</h4>
            <p class="text-xs font-bold text-slate-500">Dùng khi con đã nhận quà thực tế (VD: Rubik, Truyện tranh...) để trừ Sao và lưu phiếu đối chiếu.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label class="block text-xs font-black text-slate-600 uppercase mb-1">Chọn bé</label>
              <select id="pDirectRewChild" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2.5 font-extrabold bg-white text-sm">
                ${allStudents.map(p => `<option value="${p.id}">${p.name} (${p.stars} ⭐)</option>`).join('')}
              </select>
            </div>
            <div class="sm:col-span-2">
              <label class="block text-xs font-black text-slate-600 uppercase mb-1">Chọn quà hoặc nhập tên quà</label>
              <select id="pDirectRewSelect" onchange="onDirectRewardSelectChange()" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2.5 font-bold bg-white text-sm mb-2">
                ${rewards.map(r => `<option value="${r.id}">${r.icon} ${escapeHtml(r.name)} (${r.cost}⭐)</option>`).join('')}
                <option value="custom">✏️ Tự nhập tên món quà khác...</option>
              </select>
              <input type="text" id="pDirectRewCustomName" placeholder="Nhập tên quà (VD: Khối Rubik / Truyện tranh)" class="hidden w-full border-2 border-slate-300 rounded-xl px-3 py-2 font-bold text-sm" />
            </div>
            <div>
              <label class="block text-xs font-black text-slate-600 uppercase mb-1">Số Sao trừ</label>
              <input type="number" id="pDirectRewCost" min="1" value="${defaultCost}" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2.5 font-black text-sm" />
            </div>
          </div>
          <button onclick="applyDirectRewardRedemption()" class="bg-amber-500 hover:bg-amber-400 text-white font-black px-5 py-2.5 rounded-xl text-sm">
            ✔ Xác Nhận Đổi Quà & Trừ Sao
          </button>
        </div>
      </div>
    `;
  }

  else if (activeParentTab === 'examHistory') {
    container.innerHTML = `
      <div class="bg-white p-5 rounded-2xl border border-slate-200 space-y-5">
        <div>
          <h4 class="text-lg font-black text-slate-800">📊 Bảng Điểm & Lịch Sử Thi Thử Của Các Con</h4>
          <p class="text-xs font-bold text-slate-500">Theo dõi chi tiết từng đề thi, số câu đúng và thời gian làm bài của từng bé.</p>
        </div>
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
          ${allStudents.map(p => {
            const hist = p.examHistory || [];
            return `
              <div class="p-4 rounded-2xl border-2 ${p.id === 'vy' ? 'border-rose-200 bg-rose-50/30' : 'border-sky-200 bg-sky-50/30'} space-y-3">
                <div class="flex items-center justify-between">
                  <span class="font-black text-base text-slate-800">🎓 ${escapeHtml(p.name)} (${escapeHtml(p.className)})</span>
                  <span class="text-xs font-black px-2.5 py-0.5 rounded-full bg-white border border-slate-300">${hist.length} lần làm bài</span>
                </div>
                ${hist.length === 0 ? `
                  <p class="text-xs font-bold text-slate-500 py-4 text-center bg-white rounded-xl">Chưa có lịch sử làm bài thi thử.</p>
                ` : `
                  <div class="space-y-2 max-h-80 overflow-y-auto pr-1">
                    ${hist.map(h => {
                      const pct = h.autoCount > 0 ? Math.round((h.score / h.autoCount) * 100) : 100;
                      const mins = Math.floor((h.durationSec || 0) / 60);
                      const secs = (h.durationSec || 0) % 60;
                      return `
                        <div class="p-3 rounded-xl bg-white border border-slate-200 flex items-center justify-between gap-2">
                          <div class="text-xs">
                            <div class="font-black text-slate-800">${escapeHtml(h.title)}</div>
                            <div class="text-[11px] text-slate-500">${h.subject} • ${h.time || ''} ${h.date} • ⏱️ ${mins}p${secs}s</div>
                          </div>
                          <div class="text-right shrink-0">
                            <div class="font-black text-sm ${pct >= 80 ? 'text-emerald-600' : pct >= 50 ? 'text-amber-600' : 'text-rose-600'}">${h.score}/${h.autoCount} (${pct}%)</div>
                            <div class="text-[11px] font-bold text-amber-600">+${h.earnedStars} ⭐</div>
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                `}
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
  }

  else if (activeParentTab === 'starControl') {
    container.innerHTML = `
      <div class="bg-white p-5 rounded-2xl border border-slate-200 space-y-5">
        <div>
          <h4 class="text-lg font-black text-slate-800">⭐ Cộng Sao Con Ngoan / Trừ Sao Nhắc Nhở Thủ Công</h4>
          <p class="text-xs font-bold text-slate-500">Số dư hiện tại: ${allStudents.map(p => `<strong>${escapeHtml(p.name)}: ${p.stars} ⭐</strong>`).join(' | ')}</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label class="block text-xs font-black text-slate-600 uppercase mb-1">1. Chọn bé</label>
            <select id="pStarChild" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2.5 font-extrabold bg-white">
              ${allStudents.map(p => `<option value="${p.id}">${escapeHtml(p.name)} (${escapeHtml(p.className)})</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-black text-slate-600 uppercase mb-1">2. Mức Sao mẫu (+ Thưởng / - Trừ)</label>
            <select id="pStarDelta" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2.5 font-extrabold bg-white">
              <option value="1">+1 ⭐ (Con ngoan / Lễ phép)</option>
              <option value="2" selected>+2 ⭐ (Tự giác / Giúp đỡ ba mẹ)</option>
              <option value="5">+5 ⭐ (Thành tích xuất sắc / Điểm 10)</option>
              <option value="10">+10 ⭐ (Phần thưởng đặc biệt)</option>
              <option value="-1">-1 ⭐ (Nhắc nhở nhẹ)</option>
              <option value="-2">-2 ⭐ (Chưa vâng lời / Quên làm bài)</option>
              <option value="-5">-5 ⭐ (Xem tivi quá giờ quy định)</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-black text-slate-600 uppercase mb-1">3. Nhập số Sao tùy ý (nếu khác mẫu)</label>
            <input type="number" id="pStarCustomNum" placeholder="VD: 3 hoặc -3" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2.5 font-black text-sm" />
          </div>
        </div>
        <div>
          <label class="block text-xs font-black text-slate-600 uppercase mb-1">4. Lý do thưởng / trừ Sao</label>
          <input type="text" id="pStarReason" placeholder="VD: Hôm nay con tự giác học bài và nhường em..." class="w-full border-2 border-slate-300 rounded-xl px-3 py-2.5 font-bold text-sm" />
        </div>
        <button onclick="applyManualStarChange()" class="bg-sky-600 hover:bg-sky-500 text-white font-black px-6 py-3 rounded-xl text-sm">
          ⭐ Xác Nhận Cập Nhật Sao
        </button>
      </div>
    `;
  }

  else if (activeParentTab === 'sharedGoalMgmt') {
    const sg = window.appState.sharedGoal;
    container.innerHTML = `
      <div class="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
        <h4 class="text-lg font-black text-slate-800">🤝 Thiết Lập Mục Tiêu Chung Đoàn Kết Của Gia Đình</h4>
        <p class="text-xs font-bold text-slate-500">
          Hiện tại: <strong>Anh Thịnh góp ${sg.thinhContributed || 0} ⭐</strong> + <strong>Em Ái Vy góp ${sg.vyContributed || 0} ⭐</strong> = <strong>${(sg.thinhContributed || 0) + (sg.vyContributed || 0)} / ${sg.targetStars} ⭐</strong>.
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div class="sm:col-span-2">
            <label class="block text-xs font-black text-slate-600 uppercase mb-1">Tên phần thưởng / chuyến đi chung</label>
            <input type="text" id="sgTitleInput" value="${escapeHtml(sg.title)}" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2.5 font-bold text-sm" />
          </div>
          <div>
            <label class="block text-xs font-black text-slate-600 uppercase mb-1">Tổng số Sao mục tiêu</label>
            <input type="number" id="sgTargetInput" min="10" max="500" value="${sg.targetStars}" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2.5 font-black text-sm" />
          </div>
        </div>
        <button onclick="saveSharedGoalSettings()" class="bg-amber-500 hover:bg-amber-400 text-white font-black px-6 py-3 rounded-xl text-sm">
          💾 Lưu Mục Tiêu Chung
        </button>
      </div>
    `;
  }

  else if (activeParentTab === 'piggyControl') {
    container.innerHTML = `
      <div class="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
        <div>
          <h4 class="text-lg font-black text-slate-800">🐷 Điều Chỉnh Thủ Công / Gửi & Rút Tiền Tiết Kiệm Cho Con</h4>
          <p class="text-xs font-bold text-slate-500 mt-0.5">Số dư hiện tại: ${allStudents.map(p => `<strong>${escapeHtml(p.name)}: ${(p.piggyBalance || 0).toLocaleString('vi-VN')}đ</strong>`).join(' | ')}</p>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label class="block text-xs font-black text-slate-600 uppercase mb-1">Chọn bé</label>
            <select id="pPiggyChild" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2.5 font-extrabold bg-white">
              ${allStudents.map(p => `<option value="${p.id}">${escapeHtml(p.name)} (${(p.piggyBalance || 0).toLocaleString('vi-VN')}đ)</option>`).join('')}
            </select>
          </div>
          <div>
            <label class="block text-xs font-black text-slate-600 uppercase mb-1">Loại thao tác</label>
            <select id="pPiggyType" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2.5 font-extrabold bg-white">
              <option value="deposit">➕ Gửi thêm vào sổ</option>
              <option value="withdraw">➖ Rút tiền mua quà mục tiêu</option>
              <option value="set">⚖️ Điều chỉnh số dư hiện tại thành...</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-black text-slate-600 uppercase mb-1">Số tiền (VNĐ)</label>
            <input type="number" id="pPiggyAmount" min="0" step="1000" placeholder="VD: 250000" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2.5 font-black" />
          </div>
          <div>
            <label class="block text-xs font-black text-slate-600 uppercase mb-1">Lý do / Ghi chú</label>
            <input type="text" id="pPiggyNote" placeholder="VD: Điều chỉnh khớp tiền thực tế" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2.5 font-bold" />
          </div>
        </div>
        <button onclick="applyParentPiggyTransaction()" class="bg-emerald-600 hover:bg-emerald-500 text-white font-black px-6 py-3 rounded-xl text-sm">
          🐷 Cập Nhật Sổ Tiết Kiệm
        </button>
      </div>
    `;
  }

  else if (activeParentTab === 'rewardsMgmt') {
    const list = window.appState.rewardsCatalog || [];
    container.innerHTML = `
      <div class="bg-white p-5 rounded-2xl border border-slate-200 space-y-5">
        <h4 class="text-lg font-black text-slate-800">🎁 Tùy Chỉnh Tên & Số Sao Các Phần Thưởng</h4>
        <div class="grid grid-cols-1 sm:grid-cols-4 gap-2.5 bg-amber-50 p-3.5 rounded-2xl border border-amber-300">
          <input type="text" id="newRewIcon" placeholder="Icon (VD: 🚲)" value="🎁" class="border-2 border-slate-300 rounded-xl px-3 py-2 font-bold text-sm" />
          <input type="text" id="newRewName" placeholder="Tên phần quà mới..." class="border-2 border-slate-300 rounded-xl px-3 py-2 font-bold text-sm sm:col-span-2" />
          <div class="flex gap-2">
            <input type="number" id="newRewCost" placeholder="Sao" value="20" class="w-20 border-2 border-slate-300 rounded-xl px-2 py-2 font-black text-sm" />
            <button onclick="addNewRewardItem()" class="flex-1 bg-amber-500 hover:bg-amber-400 text-white font-black rounded-xl text-xs px-3">+ Thêm</button>
          </div>
        </div>

        <div class="space-y-2 max-h-80 overflow-y-auto">
          ${list.map((r, idx) => `
            <div class="p-3 rounded-xl border border-slate-200 flex flex-wrap items-center justify-between gap-2 bg-slate-50">
              <div class="flex items-center gap-2 flex-1 min-w-[200px]">
                <span class="text-xl">${r.icon}</span>
                <input type="text" id="rewName_${idx}" value="${escapeHtml(r.name)}" class="flex-1 border border-slate-300 rounded-lg px-2.5 py-1.5 font-bold text-xs sm:text-sm bg-white" />
              </div>
              <div class="flex items-center gap-2">
                <input type="number" id="rewCost_${idx}" value="${r.cost}" class="w-16 border border-slate-300 rounded-lg px-2 py-1.5 font-black text-xs sm:text-sm bg-white text-center" />
                <span class="text-xs font-black text-amber-600">⭐</span>
                <button onclick="saveEditedReward(${idx})" class="bg-sky-600 text-white font-black px-3 py-1.5 rounded-lg text-xs">Lưu</button>
                <button onclick="deleteRewardItem(${idx})" class="bg-rose-100 text-rose-700 font-black px-2.5 py-1.5 rounded-lg text-xs">✕</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  else if (activeParentTab === 'profilesMgmt') {
    container.innerHTML = `
      <div class="space-y-5">
        <div class="bg-white p-5 rounded-2xl border-2 border-emerald-300 bg-emerald-50/30 space-y-4">
          <div>
            <h4 class="text-lg font-black text-emerald-900">➕ Tạo Thêm Hồ Sơ Học Sinh Mới</h4>
            <p class="text-xs font-bold text-slate-600">Thêm hồ sơ cho bé khác trong gia đình và chọn khối lớp tương ứng (Lớp 1 – Lớp 5).</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label class="block text-xs font-black text-slate-600">Tên bé *</label>
              <input type="text" id="newProfName" placeholder="VD: Võ Minh Khang" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2 font-bold text-sm bg-white" />
            </div>
            <div>
              <label class="block text-xs font-black text-slate-600">Khối lớp *</label>
              <select id="newProfGrade" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2 font-extrabold text-sm bg-white">
                <option value="1">Lớp 1</option>
                <option value="2">Lớp 2</option>
                <option value="3" selected>Lớp 3</option>
                <option value="4">Lớp 4</option>
                <option value="5">Lớp 5</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-black text-slate-600">Tên lớp (VD: 3A2)</label>
              <input type="text" id="newProfClass" placeholder="VD: 3A2" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2 font-bold text-sm bg-white" />
            </div>
            <div>
              <label class="block text-xs font-black text-slate-600">Tuổi</label>
              <input type="number" id="newProfAge" value="8" min="5" max="15" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2 font-bold text-sm bg-white" />
            </div>
            <div>
              <label class="block text-xs font-black text-slate-600">Thú cưng khởi đầu</label>
              <select id="newProfPet" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2 font-extrabold text-sm bg-white">
                <option value="robot">🤖 Robot Thông Minh</option>
                <option value="monkey">🐒 Khỉ Siêu Nhanh</option>
                <option value="mouse">🐭 Chuột Nhí Nhảnh</option>
                <option value="horse">🐴 Ngựa Thần Tốc</option>
                <option value="skeleton">💀 Hiệp Sĩ Xương</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-black text-slate-600">Màu chủ đề</label>
              <select id="newProfTheme" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2 font-extrabold text-sm bg-white">
                <option value="sky">🔵 Xanh Dương</option>
                <option value="rose">🌸 Hồng Phấn</option>
                <option value="emerald">🟢 Xanh Lá</option>
                <option value="amber">🟠 Vàng Cam</option>
                <option value="indigo">🟣 Tím Indigo</option>
              </select>
            </div>
          </div>
          <button onclick="createNewStudentProfile()" class="btn-3d bg-emerald-600 hover:bg-emerald-500 text-white font-black px-5 py-2.5 rounded-xl text-sm">
            ➕ Tạo Hồ Sơ Bé Mới
          </button>
        </div>

        <div class="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
          <h4 class="text-lg font-black text-slate-800">👧👦 Danh Sách Hồ Sơ Học Sinh (${allStudents.length} bé)</h4>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${allStudents.map(p => `
              <div class="p-4 rounded-2xl border-2 ${p.themeColor === 'rose' ? 'border-rose-300 bg-rose-50/40' : 'border-sky-300 bg-sky-50/40'} space-y-3">
                <div class="flex items-center justify-between gap-2">
                  <div class="font-black text-base text-slate-800">🎓 ${escapeHtml(p.name)}</div>
                  ${p.id !== 'thinh' && p.id !== 'vy' ? `
                    <button onclick="removeCustomStudentProfile('${p.id}')" class="text-xs font-black text-rose-600 hover:text-rose-800 px-2 py-1 rounded-lg bg-rose-100">🗑 Xóa</button>
                  ` : ''}
                </div>
                <div>
                  <label class="block text-xs font-black text-slate-600">Họ và tên</label>
                  <input type="text" id="profName_${p.id}" value="${escapeHtml(p.name)}" class="w-full border border-slate-300 rounded-xl px-3 py-2 font-bold text-sm bg-white" />
                </div>
                <div class="grid grid-cols-3 gap-2">
                  <div>
                    <label class="block text-xs font-black text-slate-600">Khối lớp</label>
                    <select id="profGrade_${p.id}" class="w-full border border-slate-300 rounded-xl px-2 py-2 font-extrabold text-sm bg-white">
                      ${[1, 2, 3, 4, 5].map(g => `<option value="${g}" ${Number(p.grade) === g ? 'selected' : ''}>Lớp ${g}</option>`).join('')}
                    </select>
                  </div>
                  <div>
                    <label class="block text-xs font-black text-slate-600">Lớp học</label>
                    <input type="text" id="profClass_${p.id}" value="${escapeHtml(p.className)}" class="w-full border border-slate-300 rounded-xl px-3 py-2 font-bold text-sm bg-white" />
                  </div>
                  <div>
                    <label class="block text-xs font-black text-slate-600">Tuổi</label>
                    <input type="number" id="profAge_${p.id}" value="${p.age || 10}" class="w-full border border-slate-300 rounded-xl px-3 py-2 font-bold text-sm bg-white" />
                  </div>
                </div>
                <div>
                  <label class="block text-xs font-black text-slate-600">Trường học</label>
                  <input type="text" id="profSchool_${p.id}" value="${escapeHtml(p.school)}" class="w-full border border-slate-300 rounded-xl px-3 py-2 font-bold text-sm bg-white" />
                </div>
                <div>
                  <label class="block text-xs font-black text-slate-600">Mục tiêu Heo Đất</label>
                  <input type="text" id="profGoal_${p.id}" value="${escapeHtml(p.piggyGoal)}" class="w-full border border-slate-300 rounded-xl px-3 py-2 font-bold text-sm bg-white" />
                </div>
                <button onclick="saveStudentProfileEdit('${p.id}')" class="w-full bg-slate-800 text-white font-black py-2 rounded-xl text-xs sm:text-sm">💾 Lưu Hồ Sơ ${escapeHtml(p.name)}</button>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }

  else if (activeParentTab === 'examUpload') {
    container.innerHTML = `
      <div class="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
        <h4 class="text-lg font-black text-slate-800">📥 Nạp Bộ Đề Thi / Đề Cương Mới Lên Đám Mây</h4>
        <p class="text-xs font-bold text-slate-600">
          Dán danh sách câu hỏi theo định dạng mỗi dòng 1 câu: <code class="bg-slate-100 px-1.5 py-0.5 rounded">Câu hỏi | Đáp án đúng | Đáp án nhiễu 1 | Đáp án nhiễu 2 | Đáp án nhiễu 3 | Giải thích</code>
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input type="text" id="upExamTitle" placeholder="Tên bộ đề (VD: Đề ôn Tiếng Việt Tuần 16)" class="border-2 border-slate-300 rounded-xl px-3 py-2.5 font-bold text-sm" />
          <select id="upExamGrade" class="border-2 border-slate-300 rounded-xl px-3 py-2.5 font-extrabold text-sm bg-white">
            ${[1, 2, 3, 4, 5].map(g => `<option value="${g}" ${g === 5 ? 'selected' : ''}>Dành cho Khối Lớp ${g}</option>`).join('')}
          </select>
          <input type="text" id="upExamSubject" placeholder="Môn học (VD: Toán / Tiếng Việt)" class="border-2 border-slate-300 rounded-xl px-3 py-2.5 font-bold text-sm" />
        </div>
        <textarea id="upExamRaw" rows="5" placeholder="Ví dụ:&#10;Số thập phân 12,5 nhân 10 bằng bao nhiêu? | 125 | 1,25 | 1250 | 12,05 | Dịch dấu phẩy sang phải 1 chữ số&#10;Từ nào viết đúng chính tả? | ghế gỗ | gế gỗ | kế gỗ | cế gỗ | Đứng trước ê viết gh" class="w-full border-2 border-slate-300 rounded-2xl p-3 font-semibold text-sm"></textarea>
        <button onclick="saveUploadedCustomExam()" class="bg-indigo-600 hover:bg-indigo-500 text-white font-black px-6 py-3 rounded-xl text-sm">
          ☁️ Lưu Bộ Đề Lên Kho Ôn Luyện
        </button>
      </div>
    `;
  }

  else if (activeParentTab === 'settings') {
    const cfg = window.appState.subjectConfig;
    const subjectsList = ['Toán', 'Tiếng Việt', 'Tiếng Anh', 'Tin học', 'Khoa học', 'Lịch sử & Địa lí', 'Công nghệ'];
    container.innerHTML = `
      <div class="bg-white p-5 rounded-2xl border border-slate-200 space-y-5">
        <h4 class="text-lg font-black text-slate-800">⚙️ Cấu Hình Hệ Thống, Gemini AI & Đổi PIN (Mã Hóa SHA-256)</h4>

        <div class="p-4 rounded-2xl bg-indigo-50 border-2 border-indigo-200 space-y-2">
          <label class="block text-xs font-black text-indigo-900 uppercase">🤖 Khóa Gemini API (Cho Thú Cưng Trợ Lý AI trả lời bé)</label>
          <input type="password" id="cfgGeminiApiKey" value="${escapeHtml(window.appState.geminiApiKey || '')}" placeholder="Dán Gemini API Key (AIzaSy...) vào đây" class="w-full border-2 border-indigo-300 rounded-xl px-3 py-2 font-mono text-sm bg-white" />
          <p class="text-[11px] font-bold text-indigo-700">Khóa được lưu riêng cho gia đình trên Firestore (không lộ lên mã nguồn GitHub). Nếu chưa nhập, thú cưng vẫn trả lời được kiến thức trọng tâm & lịch thi có sẵn.</p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          ${subjectsList.map(sub => `
            <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div class="font-black text-sm text-sky-800">${sub}</div>
              <div>
                <label class="text-[11px] font-bold text-slate-500">Số câu hỏi (2–10)</label>
                <input type="number" id="cfgCnt_${sub}" min="2" max="10" value="${cfg[sub]?.count || 4}" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 font-black text-sm bg-white" />
              </div>
              <div>
                <label class="text-[11px] font-bold text-slate-500">Số phút làm bài</label>
                <input type="number" id="cfgMin_${sub}" min="1" max="45" value="${cfg[sub]?.minutes || 5}" class="w-full border border-slate-300 rounded-lg px-2.5 py-1.5 font-black text-sm bg-white" />
              </div>
            </div>
          `).join('')}
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-200">
          <div>
            <label class="block text-xs font-black text-slate-600 uppercase mb-1">Đổi mã PIN mới (từ 4 ký tự)</label>
            <input type="password" id="cfgNewPin" maxlength="6" placeholder="Để trống nếu giữ PIN cũ" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2 font-black" />
          </div>
          <div>
            <label class="block text-xs font-black text-slate-600 uppercase mb-1">Giọng đọc Tiếng Việt</label>
            <select id="cfgVoiceRegion" class="w-full border-2 border-slate-300 rounded-xl px-3 py-2 font-extrabold bg-white">
              <option value="south" ${window.appState.voiceRegion === 'south' ? 'selected' : ''}>Miền Nam (Hoài My / Linh)</option>
              <option value="north" ${window.appState.voiceRegion === 'north' ? 'selected' : ''}>Miền Bắc (An / Minh)</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-black text-slate-600 uppercase mb-1">Kiểm tra giọng đọc</label>
            <div class="flex gap-2">
              <button onclick="speakText('Xin chào Phước Thịnh và Ái Vy! Chúc hai con học thật giỏi nhé!', 'vi', null, '/audio/lectures/sample_vi.mp3')" class="flex-1 bg-sky-100 hover:bg-sky-200 text-sky-900 font-black py-2 rounded-xl text-xs">🔊 Việt</button>
              <button onclick="speakText('Hello! Great job on your English practice today!', 'en')" class="flex-1 bg-indigo-100 hover:bg-indigo-200 text-indigo-900 font-black py-2 rounded-xl text-xs">🔊 Anh</button>
            </div>
          </div>
        </div>

        <button onclick="saveParentSettings()" class="bg-slate-800 hover:bg-slate-700 text-white font-black px-6 py-3 rounded-xl text-sm">
          💾 Lưu Toàn Bộ Cài Đặt
        </button>
      </div>
    `;
  }
}

export function registerParentActions({ renderAll, playSound }) {
  window.openParentModal = () => {
    document.getElementById('parentModal').classList.remove('hidden');
    document.getElementById('parentPinGate').classList.remove('hidden');
    document.getElementById('parentDashboardBody').classList.add('hidden');
    document.getElementById('parentPinInput').value = '';
    document.getElementById('pinErrorMsg').classList.add('hidden');
    setTimeout(() => document.getElementById('parentPinInput').focus(), 100);
  };

  window.closeParentModal = () => {
    document.getElementById('parentModal').classList.add('hidden');
  };

  window.verifyParentPin = async () => {
    const entered = document.getElementById('parentPinInput').value.trim();
    const ok = await verifyAndMigratePin(entered);
    if (ok) {
      document.getElementById('parentPinGate').classList.add('hidden');
      document.getElementById('parentDashboardBody').classList.remove('hidden');
      renderParentTab();
    } else {
      document.getElementById('pinErrorMsg').classList.remove('hidden');
      playSound('wrong');
    }
  };

  window.switchParentTab = (tabName) => {
    activeParentTab = tabName;
    renderParentTab();
  };

  window.approvePendingItem = (reqId) => {
    const idx = window.appState.pendingApprovals.findIndex(i => i.id === reqId);
    if (idx === -1) return;
    const item = window.appState.pendingApprovals[idx];
    const st = window.appState.profiles[item.studentId];

    if (item.category === 'piggy') {
      st.piggyBalance = (st.piggyBalance || 0) + Number(item.amount);
      if (!Array.isArray(st.piggyLogs)) st.piggyLogs = [];
      st.piggyLogs.unshift({
        id: 'plog_' + Date.now(),
        type: 'deposit',
        amount: Number(item.amount),
        source: item.source,
        note: item.note,
        status: 'approved',
        date: new Date().toLocaleDateString('vi-VN')
      });
      showToast(`Đã xác nhận +${Number(item.amount).toLocaleString('vi-VN')}đ vào Heo Đất của ${st.name}!`, 'emerald');
    } else if (item.category === 'reward') {
      const cost = Number(item.stars) || 0;
      if ((st.stars || 0) < cost) {
        showToast(`${st.name} hiện chỉ có ${st.stars || 0} ⭐, không đủ ${cost} ⭐ để duyệt món quà này!`, 'rose');
        return;
      }
      st.stars = Math.max(0, (st.stars || 0) - cost);
      if (!Array.isArray(st.starLogs)) st.starLogs = [];
      st.starLogs.unshift({
        id: 'slog_' + Date.now(),
        delta: -cost,
        reason: `Duyệt đổi quà: ${item.title}`,
        date: new Date().toLocaleDateString('vi-VN'),
        by: 'Ba Mẹ duyệt'
      });
      if (Array.isArray(st.redeemedRewards) && item.voucherCode) {
        const voucher = st.redeemedRewards.find(v => v.code === item.voucherCode);
        if (voucher) voucher.status = 'approved';
      }
      showToast(`Đã duyệt quà "${item.title}" và trừ ${cost}⭐ của ${st.name}!`, 'emerald');
    } else {
      st.stars = (st.stars || 0) + Number(item.stars);
      if (!Array.isArray(st.starLogs)) st.starLogs = [];
      st.starLogs.unshift({
        id: 'slog_' + Date.now(),
        delta: Number(item.stars),
        reason: item.title,
        date: new Date().toLocaleDateString('vi-VN'),
        by: 'Ba Mẹ duyệt'
      });
      showToast(`Đã duyệt +${item.stars}⭐ cho ${st.name}!`, 'emerald');
    }

    window.appState.pendingApprovals.splice(idx, 1);
    playSound('star');
    saveStateToCloud({ studentId: st.id, includeFamily: true });
    renderAll();
    renderParentTab();
  };

  window.rejectPendingItem = (reqId) => {
    const item = (window.appState.pendingApprovals || []).find(i => i.id === reqId);
    window.appState.pendingApprovals = (window.appState.pendingApprovals || []).filter(i => i.id !== reqId);
    if (item && item.category === 'reward' && item.voucherCode) {
      const st = window.appState.profiles[item.studentId];
      if (st && Array.isArray(st.redeemedRewards)) {
        st.redeemedRewards = st.redeemedRewards.filter(v => v.code !== item.voucherCode);
      }
      saveStateToCloud({ studentId: item.studentId, includeFamily: true });
    } else {
      saveStateToCloud({ includeFamily: true });
    }
    renderAll();
    renderParentTab();
    showToast('Đã từ chối yêu cầu.', 'rose');
  };

  window.onDirectRewardSelectChange = () => {
    const sel = document.getElementById('pDirectRewSelect');
    const customInput = document.getElementById('pDirectRewCustomName');
    const costInput = document.getElementById('pDirectRewCost');
    if (!sel || !customInput || !costInput) return;
    if (sel.value === 'custom') {
      customInput.classList.remove('hidden');
      customInput.focus();
    } else {
      customInput.classList.add('hidden');
      const r = (window.appState.rewardsCatalog || []).find(x => x.id === sel.value);
      if (r) costInput.value = r.cost;
    }
  };

  window.applyDirectRewardRedemption = () => {
    const childId = document.getElementById('pDirectRewChild').value;
    const selVal = document.getElementById('pDirectRewSelect').value;
    const customName = document.getElementById('pDirectRewCustomName').value.trim();
    const cost = Number(document.getElementById('pDirectRewCost').value);
    const st = window.appState.profiles[childId];
    if (!st) return;

    let rewardName = customName;
    if (selVal !== 'custom') {
      const r = (window.appState.rewardsCatalog || []).find(x => x.id === selVal);
      if (r) rewardName = r.name;
    }

    if (!rewardName) {
      showToast('Ba mẹ vui lòng nhập tên món quà!', 'rose');
      return;
    }
    if (!cost || cost <= 0) {
      showToast('Ba mẹ vui lòng nhập số Sao hợp lệ (> 0)!', 'rose');
      return;
    }
    if ((st.stars || 0) < cost) {
      showToast(`${st.name} hiện có ${st.stars || 0} ⭐, không đủ ${cost} ⭐ để trừ!`, 'rose');
      return;
    }

    const code = 'QT-' + Math.floor(1000 + Math.random() * 9000);
    const todayStr = new Date().toLocaleDateString('vi-VN');
    st.stars = Math.max(0, (st.stars || 0) - cost);
    if (!Array.isArray(st.starLogs)) st.starLogs = [];
    st.starLogs.unshift({
      id: 'dred_' + Date.now(),
      delta: -cost,
      reason: `Ba mẹ xác nhận đổi quà: ${rewardName}`,
      date: todayStr,
      by: 'Ba Mẹ duyệt'
    });
    if (!Array.isArray(st.redeemedRewards)) st.redeemedRewards = [];
    st.redeemedRewards.unshift({
      code,
      name: rewardName,
      cost,
      status: 'approved',
      date: todayStr
    });

    playSound('star');
    saveStateToCloud({ studentId: childId });
    renderAll();
    renderParentTab();
    showToast(`Đã xác nhận đổi "${rewardName}" và trừ ${cost}⭐ của ${st.name}!`, 'emerald');
  };

  window.applyManualStarChange = () => {
    const childId = document.getElementById('pStarChild').value;
    const customRaw = document.getElementById('pStarCustomNum').value.trim();
    const delta = customRaw !== '' ? Number(customRaw) : Number(document.getElementById('pStarDelta').value);
    if (!delta || isNaN(delta)) {
      showToast('Ba mẹ vui lòng chọn hoặc nhập số Sao hợp lệ!', 'rose');
      return;
    }
    const customReason = document.getElementById('pStarReason').value.trim();
    const selectText = document.getElementById('pStarDelta').selectedOptions[0].text;
    const reason = customReason || selectText;

    const st = window.appState.profiles[childId];
    st.stars = Math.max(0, st.stars + delta);
    st.starLogs.unshift({
      id: 'mstar_' + Date.now(),
      delta,
      reason,
      date: new Date().toLocaleDateString('vi-VN'),
      by: 'Ba Mẹ'
    });

    playSound(delta > 0 ? 'star' : 'wrong');
    saveStateToCloud({ studentId: childId });
    renderAll();
    renderParentTab();
    showToast(`Đã cập nhật ${delta > 0 ? '+' + delta : delta}⭐ cho ${st.name}!`, delta > 0 ? 'emerald' : 'rose');
  };

  window.saveSharedGoalSettings = () => {
    const title = document.getElementById('sgTitleInput').value.trim();
    const targetStars = Math.max(10, Number(document.getElementById('sgTargetInput').value) || 100);
    if (!title) {
      showToast('Ba mẹ vui lòng nhập tên mục tiêu chung!', 'rose');
      return;
    }
    window.appState.sharedGoal.title = title;
    window.appState.sharedGoal.targetStars = targetStars;
    saveStateToCloud({ includeFamily: true });
    renderAll();
    renderParentTab();
    showToast('Đã cập nhật Mục tiêu chung đoàn kết cho hai con!', 'emerald');
  };

  window.applyParentPiggyTransaction = () => {
    const childId = document.getElementById('pPiggyChild').value;
    const type = document.getElementById('pPiggyType').value;
    const rawAmount = document.getElementById('pPiggyAmount').value;
    const amount = Number(rawAmount);
    const customNote = document.getElementById('pPiggyNote').value.trim();

    if (rawAmount === '' || Number.isNaN(amount) || (type === 'set' ? amount < 0 : amount <= 0)) {
      showToast('Ba mẹ vui lòng nhập số tiền hợp lệ!', 'rose');
      return;
    }

    const st = window.appState.profiles[childId];
    const currentBal = Number(st.piggyBalance) || 0;

    if (type === 'withdraw' && amount > currentBal) {
      showToast('Số dư Heo Đất hiện tại không đủ để rút khoản này!', 'rose');
      return;
    }

    if (type === 'set') {
      const diff = amount - currentBal;
      st.piggyBalance = amount;
      if (!Array.isArray(st.piggyLogs)) st.piggyLogs = [];
      st.piggyLogs.unshift({
        id: 'ppig_' + Date.now(),
        type: diff >= 0 ? 'deposit' : 'withdraw',
        amount: Math.abs(diff),
        source: 'Ba mẹ điều chỉnh thủ công',
        note: customNote || `Điều chỉnh số dư từ ${currentBal.toLocaleString('vi-VN')}đ thành ${amount.toLocaleString('vi-VN')}đ`,
        status: 'approved',
        date: new Date().toLocaleDateString('vi-VN')
      });
    } else {
      const note = customNote || (type === 'deposit' ? 'Ba mẹ gửi tiết kiệm cho con' : 'Rút tiền mua quà mục tiêu');
      st.piggyBalance = currentBal + (type === 'deposit' ? amount : -amount);
      if (!Array.isArray(st.piggyLogs)) st.piggyLogs = [];
      st.piggyLogs.unshift({
        id: 'ppig_' + Date.now(),
        type,
        amount,
        source: type === 'deposit' ? 'Ba mẹ nhập trực tiếp' : 'Rút tiền tiết kiệm',
        note,
        status: 'approved',
        date: new Date().toLocaleDateString('vi-VN')
      });
    }

    playSound('star');
    saveStateToCloud({ studentId: childId });
    renderAll();
    renderParentTab();
    showToast(`Đã cập nhật sổ tiết kiệm của ${st.name}: ${st.piggyBalance.toLocaleString('vi-VN')}đ!`, 'emerald');
  };

  window.addNewRewardItem = () => {
    const icon = document.getElementById('newRewIcon').value.trim() || '🎁';
    const name = document.getElementById('newRewName').value.trim();
    const cost = Math.max(1, Number(document.getElementById('newRewCost').value) || 15);
    if (!name) {
      showToast('Ba mẹ nhập tên phần quà mới nhé!', 'rose');
      return;
    }
    window.appState.rewardsCatalog.unshift({ id: 'rc_' + Date.now(), icon, name, cost, tag: 'Gia đình' });
    saveStateToCloud({ includeFamily: true });
    renderAll();
    renderParentTab();
    showToast('Đã thêm phần quà mới vào cửa hàng!', 'emerald');
  };

  window.saveEditedReward = (idx) => {
    const name = document.getElementById(`rewName_${idx}`).value.trim();
    const cost = Math.max(1, Number(document.getElementById(`rewCost_${idx}`).value) || 10);
    if (!name) return;
    window.appState.rewardsCatalog[idx].name = name;
    window.appState.rewardsCatalog[idx].cost = cost;
    saveStateToCloud({ includeFamily: true });
    renderAll();
    renderParentTab();
    showToast('Đã cập nhật phần quà!', 'emerald');
  };

  window.deleteRewardItem = (idx) => {
    window.appState.rewardsCatalog.splice(idx, 1);
    saveStateToCloud({ includeFamily: true });
    renderAll();
    renderParentTab();
    showToast('Đã xóa phần quà.', 'amber');
  };

  window.saveStudentProfileEdit = (pid) => {
    const st = window.appState.profiles[pid];
    st.name = document.getElementById(`profName_${pid}`).value.trim() || st.name;
    const gradeEl = document.getElementById(`profGrade_${pid}`);
    if (gradeEl) st.grade = Math.max(1, Math.min(5, Number(gradeEl.value) || st.grade || 5));
    st.className = document.getElementById(`profClass_${pid}`).value.trim() || st.className;
    const rawAge = Number(document.getElementById(`profAge_${pid}`).value);
    st.age = Number.isFinite(rawAge) && rawAge > 0 ? Math.max(4, Math.min(25, Math.round(rawAge))) : (st.age || 10);
    st.school = document.getElementById(`profSchool_${pid}`).value.trim() || st.school;
    st.piggyGoal = document.getElementById(`profGoal_${pid}`).value.trim() || st.piggyGoal;
    saveStateToCloud({ studentId: pid });
    renderAll();
    renderParentTab();
    showToast(`Đã lưu hồ sơ của ${st.name}!`, 'emerald');
  };

  window.createNewStudentProfile = async () => {
    const name = document.getElementById('newProfName')?.value.trim();
    const grade = Number(document.getElementById('newProfGrade')?.value) || 3;
    const className = document.getElementById('newProfClass')?.value.trim() || `${grade}A1`;
    const age = Number(document.getElementById('newProfAge')?.value) || (grade + 5);
    const companionId = document.getElementById('newProfPet')?.value || 'robot';
    const themeColor = document.getElementById('newProfTheme')?.value || 'sky';

    if (!name) {
      showToast('Ba mẹ vui lòng nhập tên bé nhé!', 'rose');
      return;
    }

    const created = await addStudentProfile({
      name,
      age,
      className,
      grade,
      school: 'Trường Tiểu học Cái Khế',
      companionId,
      themeColor
    });
    if (created) {
      renderAll();
      renderParentTab();
      showToast(`🎉 Đã tạo hồ sơ cho ${created.name} (Lớp ${created.className})!`, 'emerald');
    }
  };

  window.removeCustomStudentProfile = async (pid) => {
    const st = window.appState.profiles[pid];
    if (!st) return;
    await deleteStudentProfile(pid);
    renderAll();
    renderParentTab();
    showToast(`Đã xóa hồ sơ ${st.name}.`, 'amber');
  };

  window.saveUploadedCustomExam = () => {
    const title = document.getElementById('upExamTitle').value.trim();
    const grade = Number(document.getElementById('upExamGrade').value);
    const subject = document.getElementById('upExamSubject').value.trim() || 'Ôn Tập Tổng Hợp';
    const raw = document.getElementById('upExamRaw').value.trim();

    if (!title || !raw) {
      showToast('Ba mẹ nhập tên bộ đề và danh sách câu hỏi nhé!', 'rose');
      return;
    }

    const lines = raw.split('\n').map(l => l.trim()).filter(Boolean);
    const questions = [];
    for (const line of lines) {
      const parts = line.split('|').map(p => p.trim());
      if (parts.length >= 3) {
        const [question, answer, ...rest] = parts;
        const explanation = rest.length >= 4 ? rest.pop() : '';
        const options = [answer, ...rest.slice(0, 3)];
        questions.push({ question, answer, options, explanation });
      }
    }

    if (questions.length === 0) {
      showToast('Định dạng câu hỏi chưa đúng (cần có dấu | ngăn cách câu hỏi và đáp án).', 'rose');
      return;
    }

    if (!Array.isArray(window.appState.customExams)) window.appState.customExams = [];
    window.appState.customExams.unshift({ id: 'cex_' + Date.now(), title, grade, subject, questions });
    saveStateToCloud({ includeFamily: true });
    renderAll();
    renderParentTab();
    showToast(`Đã nạp thành công bộ đề "${title}" (${questions.length} câu)!`, 'emerald');
  };

  window.saveParentSettings = async () => {
    const subjectsList = ['Toán', 'Tiếng Việt', 'Tiếng Anh', 'Tin học', 'Khoa học', 'Lịch sử & Địa lí', 'Công nghệ'];
    if (!window.appState.subjectConfig || typeof window.appState.subjectConfig !== 'object') {
      window.appState.subjectConfig = {};
    }
    subjectsList.forEach(sub => {
      const cntEl = document.getElementById(`cfgCnt_${sub}`);
      const minEl = document.getElementById(`cfgMin_${sub}`);
      if (cntEl && minEl) {
        const cnt = Math.max(2, Math.min(10, Number(cntEl.value) || 4));
        const min = Math.max(1, Math.min(45, Number(minEl.value) || 5));
        window.appState.subjectConfig[sub] = { count: cnt, minutes: min };
      }
    });

    const geminiEl = document.getElementById('cfgGeminiApiKey');
    if (geminiEl) window.appState.geminiApiKey = geminiEl.value.trim();

    const voiceEl = document.getElementById('cfgVoiceRegion');
    if (voiceEl) window.appState.voiceRegion = voiceEl.value;

    const newPin = document.getElementById('cfgNewPin').value.trim();
    if (newPin.length > 0 && newPin.length < 4) {
      showToast('Mã PIN mới cần từ 4 ký tự trở lên!', 'rose');
      return;
    }
    if (newPin.length >= 4) {
      await updateParentPin(newPin);
      document.getElementById('cfgNewPin').value = '';
    } else {
      await saveStateToCloud({ includeFamily: true });
    }

    renderAll();
    renderParentTab();
    showToast('Đã lưu cài đặt hệ thống và đồng bộ!', 'emerald');
  };
}
