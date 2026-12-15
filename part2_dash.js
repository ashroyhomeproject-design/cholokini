document.getElementById('dashboardView').innerHTML = `
  <div class="panel-topbar">
    <div class="panel-brand">
      <img src="logo.png" alt="লোগো" onerror="this.style.display='none';">
      <div><strong style="color:var(--gold);"><svg class="bd-flag" width="18" height="11" viewBox="0 0 22 14"><rect width="22" height="14" fill="#006a4e"/><circle cx="10" cy="7" r="4.2" fill="#f42a41"/></svg>চলো কিনি এক ঠিকানায়</strong><br><small style="color:#cbd5e1;" id="dashHeaderRole">সদস্য ড্যাশবোর্ড</small></div>
    </div>
    <div style="display:flex;gap:6px;flex-wrap:wrap;">
      <a href="#" class="btn btn-gold btn-sm">🛒 শপিং সাইট</a>
      <button class="btn btn-navy btn-sm" onclick="loadMemberDashboard()">🔄 রিফ্রেশ</button>
      <button class="btn btn-red btn-sm" onclick="logoutUser()">লগআউট</button>
    </div>
  </div>
  <div class="panel-layout">
    <aside class="panel-sidebar">
      <button class="panel-nav-btn active" id="dnav-overview" onclick="switchDashTab('overview',this)">📊 ড্যাশবোর্ড</button>
      <button class="panel-nav-btn" id="dnav-shoporders" style="display:none;" onclick="switchDashTab('shoporders',this)">📬 দোকানের অর্ডার</button>
      <button class="panel-nav-btn" id="dnav-addprod" style="display:none;" onclick="switchDashTab('addprod',this)">🛍️ পণ্য আপলোড (ক্যামেরা)</button>
      <button class="panel-nav-btn" id="dnav-register" onclick="switchDashTab('register',this)">➕ নতুন রেজিস্ট্রেশন</button>
      <button class="panel-nav-btn" id="dnav-recharge" onclick="switchDashTab('recharge',this)">🎫 রিচার্জ ও স্টেটমেন্ট</button>
      <button class="panel-nav-btn" id="dnav-withdraw" onclick="switchDashTab('withdraw',this)">💸 উইথড্র ও স্টেটমেন্ট</button>
      <button class="panel-nav-btn" id="dnav-transactions" onclick="switchDashTab('transactions',this)">📜 সকল লেনদেন</button>
      <button class="panel-nav-btn" id="dnav-referrals" onclick="switchDashTab('referrals',this)">🤝 রেফার ও অর্ডার</button>
      <button class="panel-nav-btn" id="dnav-profile" onclick="switchDashTab('profile',this)">🔐 প্রোফাইল ও পাসওয়ার্ড</button>
    </aside>
    <main class="panel-main">
      <div id="dtab-overview" class="dash-tab">
        <div class="panel-box" style="background:linear-gradient(125deg,var(--navy-dark),var(--navy));color:#fff;">
          <h2 style="color:var(--gold);" id="dashWelcomeName">স্বাগতম!</h2>
          <p style="font-size:13px;color:#cbd5e1;" id="dashWelcomeMeta"></p>
          <p style="font-size:13px;color:var(--gold);margin-top:4px;">ক্যাটাগরি: <strong id="dashCategoryLabel">—</strong></p>
        </div>
        <div class="stat-cards">
          <div class="stat-card"><small>মোট রিচার্জ</small><h3>৳ <span id="dTotalRecharge">০</span></h3></div>
          <div class="stat-card gold-top"><small>বর্তমান লিমিট (২.৫x)</small><h3>৳ <span id="dLimitBalance">০</span></h3></div>
          <div class="stat-card green-top"><small>মেইন ওয়ালেট</small><h3>৳ <span id="dMainWallet">০</span></h3></div>
          <div class="stat-card"><small>রেফারেল আয় (<span id="dRefPct">৫</span>%)</small><h3>৳ <span id="dRefEarned">০</span></h3></div>
          <div class="stat-card gold-top"><small>মোট উত্তোলন</small><h3>৳ <span id="dTotalWithdrawn">০</span></h3></div>
        </div>
        <div class="panel-box" style="border-left:5px solid var(--gold);">
          <h3 style="color:var(--navy);">🤝 আপনার রেফারেল কোড ও লিংক (<span id="dRefPct2">৫</span>% বোনাস)</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px;">
            <span style="background:var(--navy);color:var(--gold);padding:6px 12px;border-radius:8px;font-weight:700;" id="dMyRefCode">—</span>
            <input type="text" id="dMyRefLink" readonly style="flex:1;min-width:180px;padding:7px;border:1px solid var(--border);border-radius:8px;">
            <button class="btn btn-navy" onclick="copyDashRefLink()">📋 কপি</button>
          </div>
        </div>
      </div>

      <div id="dtab-shoporders" class="dash-tab" style="display:none;">
        <div class="panel-box">
          <h2 style="color:var(--navy);margin-bottom:6px;">📬 আপনার দোকানের অর্ডারসমূহ</h2>
          <p style="font-size:13px;color:var(--muted);margin-bottom:10px;">ক্রেতার কাছে পণ্য ডেলিভারি করার পর <strong>“✅ ডেলিভারি সম্পন্ন ও কার্ড দিন”</strong> বাটনে চাপ দিন—সাথে সাথে ক্রেতার আইডিতে রিচার্জ কার্ড চলে যাবে।</p>
          <table><thead><tr><th>তারিখ ও অর্ডার</th><th>ক্রেতা ও ঠিকানা</th><th>পণ্য ও মূল্য</th><th>পেমেন্ট</th><th>অবস্থা</th><th>অ্যাকশন</th></tr></thead><tbody id="dashShopOrdersTable"></tbody></table>
        </div>
      </div>

      <div id="dtab-register" class="dash-tab" style="display:none;">
        <div class="panel-box" style="max-width:520px;">
          <h2 style="color:var(--navy);margin-bottom:6px;">➕ নতুন ক্রেতা রেজিস্ট্রেশন</h2>
          <p style="font-size:13px;color:var(--muted);margin-bottom:10px;">আপনার রেফারে (<strong id="dRegRefBadge"></strong>) নতুন অ্যাকাউন্ট খুলুন:</p>
          <div class="form-group"><label>ক্রেতার পূর্ণ নাম *</label><input type="text" id="dRegName" placeholder="নাম লিখুন"></div>
          <div class="form-group"><label>মোবাইল নম্বর * (১১ সংখ্যা)</label><input type="text" id="dRegPhone" placeholder="০১৭XXXXXXXX"></div>
          <div class="form-group"><label>ইমেইল (ফর্মালিটি / ঐচ্ছিক)</label><input type="email" id="dRegEmail" placeholder="example@gmail.com"></div>
          <div class="form-group"><label>রেফার কোড</label><input type="text" id="dRegRefCode" readonly style="background:#f8fafc;font-weight:700;"></div>
          <div class="form-group"><label>পাসওয়ার্ড * (কমপক্ষে ৬ অক্ষর)</label><input type="text" id="dRegPass" placeholder="123456"></div>
          <button class="btn btn-gold" id="dRegBtn" style="width:100%;justify-content:center;" onclick="dashRegisterCustomer()">✅ অ্যাকাউন্ট তৈরি করুন</button>
        </div>
      </div>

      <div id="dtab-addprod" class="dash-tab" style="display:none;">
        <div class="panel-box" style="max-width:540px;">
          <h2 style="color:var(--navy);margin-bottom:8px;">🛍️ মার্চেন্টের নিজস্ব পণ্য আপলোড</h2>
          <div class="form-group"><label>পণ্যের নাম *</label><input type="text" id="dmProdTitle" placeholder="যেমন: খাঁটি মধু"></div>
          <div class="form-group"><label>ক্যাটাগরি</label><select id="dmProdCat"><option>গ্রোসারি</option><option>ফ্যাশন</option><option>ইলেকট্রনিক্স</option><option>কসমেটিক্স</option></select></div>
          <div class="form-group"><label>দোকানের নাম (সাইটের দোকান নামের সাথে মিল রাখুন)</label><input type="text" id="dmProdShop" placeholder="যেমন: টাইগার টেলিকম"></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div class="form-group"><label>বিক্রয় মূল্য (৳) *</label><input type="number" id="dmProdPrice" placeholder="৫০০"></div>
            <div class="form-group"><label>কার্ড বোনাস (৳)</label><input type="number" id="dmProdBonus" value="50"></div>
          </div>
          <div class="form-group"><label>পণ্যের ছবি (📷 ক্যামেরা / গ্যালারি)</label>
            <input type="hidden" id="dmProdImg">
            <div class="cam-row"><label class="btn btn-navy btn-sm">📷 ক্যামেরা<input type="file" accept="image/*" capture="environment" hidden onchange="pickPhoto(this,'dmProdImg','dmProdPrev')"></label><label class="btn btn-outline btn-sm">🖼️ গ্যালারি<input type="file" accept="image/*" hidden onchange="pickPhoto(this,'dmProdImg','dmProdPrev')"></label><img id="dmProdPrev" class="thumb-prev"></div>
          </div>
          <button class="btn btn-gold" style="width:100%;justify-content:center;" onclick="merchantAddOwnProduct()">✅ পণ্য প্রকাশ করুন</button>
        </div>
      </div>

      <div id="dtab-recharge" class="dash-tab" style="display:none;">
        <div class="panel-box">
          <div id="dashClaimableCardsBox" style="display:none;background:#dcfce7;border:1.5px solid var(--green);padding:12px;border-radius:10px;margin-bottom:14px;"></div>
          <h2 style="color:var(--navy);margin-bottom:10px;">🎫 রিচার্জ কার্ড ব্যবহার করুন</h2>
          <div class="recharge-box"><div style="display:flex;gap:8px;flex-wrap:wrap;"><input type="text" id="dashCardInput" placeholder="কার্ড কোড (যেমন: CARD-1000)" style="flex:1;min-width:180px;padding:9px;border:1.5px solid var(--navy);border-radius:8px;"><button class="btn btn-navy" onclick="dashRedeemCard()">⚡ রিচার্জ করুন</button></div></div>
          <h3 style="color:var(--navy);">📋 রিচার্জ স্টেটমেন্ট</h3>
          <table><thead><tr><th>তারিখ</th><th>কার্ড কোড</th><th>মার্চেন্ট</th><th>মূল্য</th><th>লিমিট (২.৫x)</th><th>অবস্থা</th></tr></thead><tbody id="dashRechargeTable"></tbody></table>
        </div>
      </div>

      <div id="dtab-withdraw" class="dash-tab" style="display:none;">
        <div class="panel-box">
          <h2 style="color:var(--navy);margin-bottom:6px;">💸 মেইন ওয়ালেট থেকে উইথড্র</h2>
          <p id="dashWithdrawStatusMsg" style="font-size:13px;font-weight:600;margin-bottom:10px;"></p>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;">
            <div class="form-group"><label>মাধ্যম</label><select id="dWMethod"><option>বিকাশ (bKash)</option><option>নগদ (Nagad)</option><option>রকেট (Rocket)</option></select></div>
            <div class="form-group"><label>পরিমাণ (৳)</label><input type="number" id="dWAmount" placeholder="৫০০"></div>
            <div class="form-group"><label>নম্বর</label><input type="text" id="dWPhone" placeholder="০১৭XXXXXXXX"></div>
          </div>
          <button class="btn btn-gold" id="dWBtn" onclick="dashSubmitWithdraw()">💸 উইথড্র আবেদন পাঠান</button>
          <h3 style="color:var(--navy);margin-top:18px;">📋 উইথড্র স্টেটমেন্ট</h3>
          <table><thead><tr><th>তারিখ</th><th>মাধ্যম</th><th>নম্বর</th><th>পরিমাণ</th><th>অবস্থা</th></tr></thead><tbody id="dashWithdrawTable"></tbody></table>
        </div>
      </div>

      <div id="dtab-transactions" class="dash-tab" style="display:none;">
        <div class="panel-box"><h2 style="color:var(--navy);">📜 সকল লেনদেন স্টেটমেন্ট</h2><table><thead><tr><th>তারিখ</th><th>ধরন</th><th>পরিমাণ</th><th>বিবরণ</th></tr></thead><tbody id="dashTxTable"></tbody></table></div>
      </div>

      <div id="dtab-referrals" class="dash-tab" style="display:none;">
        <div class="panel-box"><h2 style="color:var(--navy);">🤝 আমার রেফার করা সদস্য তালিকা</h2><table><thead><tr><th>আইডি</th><th>নাম</th><th>মোবাইল</th><th>মোট রিচার্জ</th><th>তারিখ</th></tr></thead><tbody id="dashRefListTable"></tbody></table></div>
        <div class="panel-box"><h2 style="color:var(--navy);">📦 আমার অর্ডার ও প্রাপ্ত কার্ড</h2><table><thead><tr><th>তারিখ ও অর্ডার</th><th>পণ্য ও ঠিকানা</th><th>মূল্য ও পেমেন্ট</th><th>অবস্থা / প্রাপ্ত কার্ড</th></tr></thead><tbody id="dashOrdersTable"></tbody></table></div>
      </div>

      <div id="dtab-profile" class="dash-tab" style="display:none;">
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;">
          <div class="panel-box"><h2 style="color:var(--navy);margin-bottom:10px;">👤 প্রোফাইল তথ্য</h2><div class="form-group"><label>আইডি</label><input type="text" id="dProfCode" readonly style="background:#f8fafc;"></div><div class="form-group"><label>মোবাইল নম্বর</label><input type="text" id="dProfPhone" readonly style="background:#f8fafc;"></div><div class="form-group"><label>আপনার নাম</label><input type="text" id="dProfName"></div><div class="form-group"><label>ইমেইল</label><input type="email" id="dProfEmail"></div><button class="btn btn-navy" onclick="dashUpdateProfile()">💾 সেভ করুন</button></div>
          <div class="panel-box" style="border-left:5px solid var(--gold);"><h2 style="color:var(--navy);margin-bottom:10px;">🔐 পাসওয়ার্ড পরিবর্তন</h2><div class="form-group"><label>নতুন পাসওয়ার্ড (৬+ অক্ষর)</label><input type="password" id="dNewPass1" placeholder="******"></div><div class="form-group"><label>আবার লিখুন</label><input type="password" id="dNewPass2" placeholder="******"></div><button class="btn btn-gold" onclick="dashChangePassword()">🔑 পাসওয়ার্ড বদলান</button></div>
        </div>
      </div>
    </main>
  </div>
`;

function switchDashTab(tab, btn) {
  pendingDashTab = tab;
  document.querySelectorAll('.dash-tab').forEach(t => t.style.display='none');
  document.getElementById('dtab-'+tab).style.display='block';
  document.querySelectorAll('#dashboardView .panel-nav-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  loadMemberDashboard();
}

async function loadMemberDashboard() {
  if (!currentUser) return;
  const [pRes, rcRes, wdRes, txRes, allOrdRes, refRes] = await Promise.all([
    sb.from('profiles').select('*').eq('id', currentUser.id).maybeSingle(),
    sb.from('recharge_cards').select('*').eq('used_by', currentUser.id).order('used_at',{ascending:false}),
    sb.from('withdrawals').select('*').eq('user_id', currentUser.id).order('id',{ascending:false}),
    sb.from('wallet_transactions').select('*').eq('user_id', currentUser.id).order('id',{ascending:false}),
    sb.from('orders').select('*').order('id',{ascending:false}),
    sb.rpc('get_my_referrals')
  ]);
  if (pRes.data) currentProfile = pRes.data;
  if (!currentProfile) return;

  const isMerch = currentProfile.is_merchant && currentProfile.merchant_code;
  const myCode = isMerch ? currentProfile.merchant_code : currentProfile.member_code;
  const canMerch = Boolean(currentProfile.is_merchant || currentProfile.is_admin);
  document.getElementById('dnav-addprod').style.display = canMerch ? 'block' : 'none';
  document.getElementById('dnav-shoporders').style.display = canMerch ? 'block' : 'none';

  const myShopObj = merchants.find(m => normalizePhone(m.phone) === normalizePhone(currentProfile.phone));
  const myShopName = currentProfile.shop_name || (myShopObj ? myShopObj.shop_name : currentProfile.full_name);
  document.getElementById('dmProdShop').value = myShopName;

  document.getElementById('dashHeaderRole').innerText = (isMerch ? 'মার্চেন্ট ড্যাশবোর্ড' : 'সদস্য ড্যাশবোর্ড') + ` (${myCode})`;
  document.getElementById('dashWelcomeName').innerText = `স্বাগতম, ${currentProfile.full_name}!`;
  document.getElementById('dashWelcomeMeta').innerText = `আইডি: ${myCode} | 📱 ${currentProfile.phone}`;

  const lim = Number(currentProfile.limit_balance);
  let catText = lim>=5 && lim<=settings.cat1_max ? `১ম ক্যাটাগরি (শনিবারে ৳${toBn(settings.cat1_payout)})`
    : lim>settings.cat1_max && lim<=settings.cat2_max ? `২য় ক্যাটাগরি (শনিবারে ৳${toBn(settings.cat2_payout)})`
    : lim>settings.cat2_max ? `৩য় ক্যাটাগরি (শনিবারে ৳${toBn(settings.cat3_payout)})` : 'কোনো লিমিট নেই';
  document.getElementById('dashCategoryLabel').innerText = catText;

  document.getElementById('dTotalRecharge').innerText = toBn(currentProfile.total_recharge);
  document.getElementById('dLimitBalance').innerText = toBn(currentProfile.limit_balance);
  document.getElementById('dMainWallet').innerText = toBn(currentProfile.main_wallet);
  document.getElementById('dRefEarned').innerText = toBn(currentProfile.referral_earned);
  document.getElementById('dTotalWithdrawn').innerText = toBn(currentProfile.total_withdrawn);
  document.getElementById('dRefPct').innerText = toBn(settings.referral_percent);
  document.getElementById('dRefPct2').innerText = toBn(settings.referral_percent);
  document.getElementById('dMyRefCode').innerText = myCode;
  document.getElementById('dMyRefLink').value = `${location.origin}${location.pathname}?ref=${myCode}`;
  document.getElementById('dRegRefBadge').innerText = myCode;
  document.getElementById('dRegRefCode').value = myCode;

  const cards = rcRes.data || [];
  const usedSet = new Set(cards.map(c => String(c.card_code).toUpperCase()));
  const allOrds = allOrdRes.data || [];
  const myOrds = allOrds.filter(o => o.user_id === currentUser.id);
  const shopOrds = allOrds.filter(o => {
    const mn = String(o.merchant_name || '').trim().toLowerCase();
    return mn && (mn === myShopName.trim().toLowerCase() || mn === String(currentProfile.full_name || '').trim().toLowerCase() || currentProfile.is_admin);
  });

  // প্রাপ্ত নতুন রিচার্জ কার্ড (১-ক্লিক রিচার্জ)
  const claimable = myOrds.filter(o => o.issued_card_code && !usedSet.has(String(o.issued_card_code).toUpperCase()));
  const cBox = document.getElementById('dashClaimableCardsBox');
  if (claimable.length > 0) {
    cBox.style.display = 'block';
    cBox.innerHTML = `<strong style="color:var(--green);">🎁 ডেলিভারি সম্পন্ন হওয়ায় আপনার আইডিতে নতুন রিচার্জ কার্ড এসেছে!</strong>` +
      claimable.map(o => `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-top:8px;background:#fff;padding:8px 10px;border-radius:8px;border:1px solid #bbf7d0;"><span>🎫 কার্ড: <strong>${esc(o.issued_card_code)}</strong> (মূল্য ৳ ${toBn(o.card_bonus)} → লিমিট ৳ ${toBn(Math.round(o.card_bonus*settings.multiplier))})</span><button class="btn btn-green btn-sm" onclick="quickRedeemCode('${esc(o.issued_card_code)}')">⚡ এখনই রিচার্জ করুন</button></div>`).join('');
  } else cBox.style.display = 'none';

  // মার্চেন্ট দোকানের অর্ডার টেবিল
  document.getElementById('dashShopOrdersTable').innerHTML = shopOrds.length === 0
    ? '<tr><td colspan="6">আপনার দোকানে এখনো কোনো অর্ডার আসেনি।</td></tr>'
    : shopOrds.map(o => `
      <tr>
        <td>${formatBnDate(o.created_at)}<br><strong>${esc(o.order_code)}</strong></td>
        <td><strong>${esc(o.member_name)}</strong><br><small>📱 ${esc(o.customer_phone||'—')}</small><br><small>📍 ${esc(o.delivery_address||'—')}</small></td>
        <td>${esc(o.items_text)}<br><strong>৳ ${toBn(o.total_price)}</strong> <small>(কার্ড: ৳${toBn(o.card_bonus)})</small></td>
        <td>${esc(o.payment_method||'ক্যাশ অন ডেলিভারি')}${o.payment_trx?`<br><small>Trx: ${esc(o.payment_trx)}</small>`:''}</td>
        <td>${o.issued_card_code?`<span class="badge badge-done">সম্পন্ন (${esc(o.issued_card_code)})</span>`:`<span class="badge ${o.status==='বাতিল'?'badge-rejected':'badge-pending'}">${esc(o.status)}</span>`}</td>
        <td class="actions-cell">${o.status==='পেন্ডিং'?`<button class="btn btn-green btn-sm" onclick="merchantCompleteOrder(${o.id})">✅ ডেলিভারি সম্পন্ন ও কার্ড দিন</button><button class="btn btn-red btn-sm" onclick="merchantCancelOrder(${o.id})">বাতিল</button>`:'—'}</td>
      </tr>
    `).join('');

  document.getElementById('dashRechargeTable').innerHTML = cards.length===0 ? '<tr><td colspan="6">কোনো রিচার্জ নেই।</td></tr>' : cards.map(c =>
    `<tr><td>${formatBnDate(c.used_at||c.created_at)}</td><td><strong>${esc(c.card_code)}</strong></td><td>${esc(c.merchant_name)}</td><td>৳ ${toBn(c.amount)}</td><td style="color:var(--green);font-weight:700;">+৳ ${toBn(Math.round(c.amount*settings.multiplier))}</td><td><span class="badge badge-done">সফল</span></td></tr>`).join('');

  const wMsg = document.getElementById('dashWithdrawStatusMsg'), wBtn = document.getElementById('dWBtn');
  if (Number(currentProfile.main_wallet) < settings.min_withdraw) {
    wMsg.innerText = `⚠️ উত্তোলনের জন্য ন্যূনতম ৳ ${toBn(settings.min_withdraw)} প্রয়োজন। (বর্তমান: ৳ ${toBn(currentProfile.main_wallet)})`;
    wMsg.style.color = 'var(--red)'; wBtn.disabled = true;
  } else {
    wMsg.innerText = `✅ আপনি ৳ ${toBn(settings.min_withdraw)} থেকে ৳ ${toBn(currentProfile.main_wallet)} পর্যন্ত তুলতে পারবেন।`;
    wMsg.style.color = 'var(--green)'; wBtn.disabled = false;
  }
  const wds = wdRes.data || [];
  document.getElementById('dashWithdrawTable').innerHTML = wds.length===0 ? '<tr><td colspan="5">কোনো উত্তোলন আবেদন নেই।</td></tr>' : wds.map(w =>
    `<tr><td>${formatBnDate(w.created_at)}</td><td>${esc(w.method)}</td><td>${esc(w.phone)}</td><td><strong>৳ ${toBn(w.amount)}</strong></td><td><span class="badge ${w.status==='অনুমোদিত'?'badge-done':w.status==='বাতিল'?'badge-rejected':'badge-pending'}">${esc(w.status)}</span></td></tr>`).join('');

  const txs = txRes.data || [];
  document.getElementById('dashTxTable').innerHTML = txs.length===0 ? '<tr><td colspan="4">কোনো লেনদেন নেই।</td></tr>' : txs.map(t => {
    const neg = Number(t.amount)<0;
    return `<tr><td>${formatBnDate(t.created_at)}</td><td><strong>${esc(t.tx_type)}</strong></td><td style="color:${neg?'var(--red)':'var(--green)'};font-weight:700;">${neg?'-':'+'} ৳ ${toBn(Math.abs(t.amount))}</td><td>${esc(t.note||'—')}</td></tr>`;
  }).join('');

  const refs = refRes.data || [];
  document.getElementById('dashRefListTable').innerHTML = refs.length===0 ? '<tr><td colspan="5">রেফারে কেউ জয়েন করেনি।</td></tr>' : refs.map(r =>
    `<tr><td><strong>${esc(r.member_code)}</strong></td><td>${esc(r.full_name)}</td><td>${esc(r.phone)}</td><td>৳ ${toBn(r.total_recharge)}</td><td>${formatBnDate(r.created_at)}</td></tr>`).join('');

  document.getElementById('dashOrdersTable').innerHTML = myOrds.length===0 ? '<tr><td colspan="4">কোনো অর্ডার নেই।</td></tr>' : myOrds.map(o => {
    const unclaimed = o.issued_card_code && !usedSet.has(String(o.issued_card_code).toUpperCase());
    return `<tr><td>${formatBnDate(o.created_at)}<br><strong>${esc(o.order_code)}</strong></td><td>${esc(o.items_text)}<br><small>🏪 ${esc(o.merchant_name||'—')} | 📍 ${esc(o.delivery_address||'—')}</small></td><td>৳ ${toBn(o.total_price)}<br><small>${esc(o.payment_method||'')}</small></td><td>${o.issued_card_code?`<span class="badge badge-done">কার্ড: ${esc(o.issued_card_code)}</span>${unclaimed?` <button class="btn btn-green btn-sm" onclick="quickRedeemCode('${esc(o.issued_card_code)}')">⚡ রিচার্জ</button>`:' (ব্যবহৃত)'}`:`<span class="badge ${o.status==='বাতিল'?'badge-rejected':'badge-pending'}">${esc(o.status)}</span>`}</td></tr>`;
  }).join('');

  document.getElementById('dProfCode').value = myCode;
  document.getElementById('dProfPhone').value = currentProfile.phone;
  document.getElementById('dProfName').value = currentProfile.full_name;
  document.getElementById('dProfEmail').value = currentProfile.email || '';
}

function copyDashRefLink() { const e=document.getElementById('dMyRefLink'); e.select(); navigator.clipboard?.writeText(e.value); showToast('রেফারেল লিংক কপি হয়েছে!'); }

async function merchantCompleteOrder(id) {
  if (!confirm('ডেলিভারি সম্পন্ন করে ক্রেতাকে রিচার্জ কার্ড পাঠাবেন?')) return;
  const { data: code, error } = await sb.rpc('merchant_complete_order', { p_order_id: id });
  if (error) return showToast('❌ ' + error.message);
  await loadMemberDashboard();
  showToast(`✅ ডেলিভারি সম্পন্ন! ক্রেতার আইডিতে কার্ড (${code}) পাঠানো হয়েছে!`);
}
async function merchantCancelOrder(id) {
  if (!confirm('অর্ডারটি বাতিল করবেন?')) return;
  const { error } = await sb.rpc('merchant_cancel_order', { p_order_id: id });
  if (error) return showToast('❌ ' + error.message);
  await loadMemberDashboard(); showToast('অর্ডার বাতিল করা হয়েছে।');
}
async function quickRedeemCode(code) {
  const { data, error } = await sb.rpc('redeem_recharge_card', { p_code: code });
  if (error) return showToast('❌ ' + error.message);
  await loadMemberDashboard();
  showToast(`🎉 ৳ ${toBn(data.amount)} রিচার্জ সফল! ৳ ${toBn(data.added_limit)} লিমিট যুক্ত হয়েছে!`);
}

async function dashRegisterCustomer() {
  const full_name=document.getElementById('dRegName').value.trim(), normPhone=normalizePhone(document.getElementById('dRegPhone').value);
  const contact_email=document.getElementById('dRegEmail').value.trim(), referral_code=document.getElementById('dRegRefCode').value.trim(), password=document.getElementById('dRegPass').value;
  if (!full_name || normPhone.length<10 || password.length<6) return showToast('নাম, ১১ সংখ্যার নম্বর ও ৬+ অক্ষরের পাসওয়ার্ড দিন।');
  const btn=document.getElementById('dRegBtn'); btn.disabled=true;
  const { error } = await sbRegister.auth.signUp({ email:normPhone+'@cholokini.app', password, options:{ data:{ full_name, phone:normPhone, contact_email, referral_code } } });
  btn.disabled=false;
  if (error) return showToast(error.message.toLowerCase().includes('already') ? '❌ এই নম্বরে আগেই অ্যাকাউন্ট আছে!' : '❌ '+error.message);
  ['dRegName','dRegPhone','dRegEmail','dRegPass'].forEach(i=>document.getElementById(i).value='');
  await loadMemberDashboard(); showToast(`🎉 ক্রেতা "${full_name}" (${normPhone}) সফলভাবে রেজিস্ট্রেশন হয়েছে!`);
}

async function merchantAddOwnProduct() {
  const p_title=document.getElementById('dmProdTitle').value.trim(), p_cat=document.getElementById('dmProdCat').value;
  const p_merchant=document.getElementById('dmProdShop').value.trim(), p_price=+document.getElementById('dmProdPrice').value;
  const p_bonus=+document.getElementById('dmProdBonus').value||50, p_image_url=document.getElementById('dmProdImg').value;
  if(!p_title||!p_price) return showToast('পণ্যের নাম ও মূল্য দিন।');
  const {error}=await sb.rpc('merchant_add_product',{p_title,p_cat,p_merchant,p_price,p_bonus,p_image_url});
  if(error) return showToast('❌ '+error.message);
  document.getElementById('dmProdTitle').value=''; document.getElementById('dmProdPrice').value='';
  document.getElementById('dmProdImg').value=''; document.getElementById('dmProdPrev').style.display='none';
  await loadPublicData(); showToast('✅ আপনার পণ্য দোকানে প্রকাশ হয়েছে!');
}

async function dashRedeemCard() {
  const code=document.getElementById('dashCardInput').value.trim();
  if (!code) return showToast('কার্ড কোড লিখুন।');
  await quickRedeemCode(code);
  document.getElementById('dashCardInput').value='';
}

async function dashSubmitWithdraw() {
  const method=document.getElementById('dWMethod').value, amount=parseInt(document.getElementById('dWAmount').value,10), phone=document.getElementById('dWPhone').value.trim();
  if (!amount || !phone) return showToast('পরিমাণ ও নম্বর দিন।');
  const { error } = await sb.rpc('request_withdrawal',{ p_method:method, p_phone:phone, p_amount:amount });
  if (error) return showToast('❌ '+error.message);
  document.getElementById('dWAmount').value=''; await loadMemberDashboard(); showToast('✅ উত্তোলনের আবেদন পাঠানো হয়েছে!');
}

async function dashUpdateProfile() {
  const p_name=document.getElementById('dProfName').value.trim(), p_email=document.getElementById('dProfEmail').value.trim();
  if (!p_name) return showToast('নাম লিখুন।');
  const { error } = await sb.rpc('update_my_profile',{ p_name, p_email });
  if (error) return showToast('❌ '+error.message);
  await loadMemberDashboard(); showToast('✅ প্রোফাইল আপডেট হয়েছে!');
}

async function dashChangePassword() {
  const p1=document.getElementById('dNewPass1').value, p2=document.getElementById('dNewPass2').value;
  if (p1.length<6) return showToast('৬+ অক্ষরের পাসওয়ার্ড দিন।');
  if (p1!==p2) return showToast('❌ পাসওয়ার্ড মিলেনি!');
  const { error } = await sb.auth.updateUser({ password:p1 });
  if (error) return showToast('❌ '+error.message);
  document.getElementById('dNewPass1').value=''; document.getElementById('dNewPass2').value='';
  showToast('🔑 পাসওয়ার্ড পরিবর্তন হয়েছে!');
}
