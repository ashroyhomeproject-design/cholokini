document.getElementById('adminView').innerHTML = `
  <div class="admin-login-wrap" id="adminLoginBox">
    <div class="admin-login-card">
      <div style="text-align:center;margin-bottom:8px;"><img src="logo.png" alt="লোগো" style="height:56px;" onerror="this.style.display='none';"></div>
      <h2 style="color:var(--navy);text-align:center;">অ্যাডমিন প্যানেল</h2>
      <p style="font-size:13px;color:var(--muted);text-align:center;margin-bottom:12px;">চলো কিনি এক ঠিকানায়</p>
      <div id="adminAuthForm">
        <div class="form-group"><label>ইমেইল বা মোবাইল নম্বর</label><input type="text" id="adminEmail" placeholder="mustakim6020@gmail.com"></div>
        <div class="form-group"><label>পাসওয়ার্ড</label><input type="password" id="adminPass"></div>
        <button class="btn btn-navy" style="width:100%;justify-content:center;" onclick="loginAdmin()">লগইন করুন</button>
      </div>
      <div id="notAdminNotice" style="display:none;background:#fefce8;border:1px solid var(--gold);padding:12px;border-radius:10px;font-size:13px;">
        <strong>⚠️ অ্যাকাউন্টটি অ্যাডমিন নয়!</strong>
        <textarea id="makeAdminSql" readonly rows="2" style="width:100%;font-size:12px;padding:6px;margin:6px 0;"></textarea>
        <button class="btn btn-gold btn-sm" onclick="copyAdminSql()">কপি</button>
        <button class="btn btn-navy btn-sm" onclick="checkSessionAndRender()">রিফ্রেশ</button>
        <button class="btn btn-outline btn-sm" onclick="logoutUser()">অন্য আইডি</button>
      </div>
      <div style="text-align:center;margin-top:10px;"><a href="#" style="color:var(--navy);font-size:14px;">← শপিং সাইটে যান</a></div>
    </div>
  </div>
  <div class="admin-shell" id="adminDashboard">
    <div class="panel-topbar">
      <div class="panel-brand"><img src="logo.png" alt="লোগো" onerror="this.style.display='none';"><strong style="color:var(--gold);"><svg class="bd-flag" width="20" height="12" viewBox="0 0 22 14"><rect width="22" height="14" fill="#006a4e"/><circle cx="10" cy="7" r="4.2" fill="#f42a41"/></svg>চলো কিনি এক ঠিকানায় — অ্যাডমিন কন্ট্রোল</strong></div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <a href="#" class="btn btn-gold btn-sm">🌐 সাইট</a>
        <a href="#dashboard" class="btn btn-outline btn-sm" style="color:#fff;border-color:#fff;">📊 ড্যাশবোর্ড</a>
        <button class="btn btn-navy btn-sm" onclick="loadAdminData()">🔄 রিফ্রেশ</button>
        <button class="btn btn-red btn-sm" onclick="logoutUser()">লগআউট</button>
      </div>
    </div>
    <div class="panel-layout">
      <aside class="panel-sidebar">
        <button class="panel-nav-btn active" onclick="switchAdminTab('overview',this)">📊 সারসংক্ষেপ ও নিয়ম</button>
        <button class="panel-nav-btn" onclick="switchAdminTab('cards',this)">🎫 কার্ড ও শনিবার</button>
        <button class="panel-nav-btn" onclick="switchAdminTab('orders',this)">📦 অর্ডার</button>
        <button class="panel-nav-btn" onclick="switchAdminTab('withdrawals',this)">💸 উত্তোলন</button>
        <button class="panel-nav-btn" onclick="switchAdminTab('products',this)">🛍️ পণ্য (ক্যামেরা)</button>
        <button class="panel-nav-btn" onclick="switchAdminTab('members',this)">👥 সদস্য ও মার্চেন্ট</button>
      </aside>
      <main class="panel-main">
        <div id="tab-overview" class="admin-tab">
          <div class="stat-cards" id="adminSummaryCards"></div>
          <div class="panel-box" style="border-left:5px solid var(--gold);">
            <h3 style="color:var(--navy);margin-bottom:10px;">⚙️ সিস্টেম সেটিংস ও পেমেন্ট নম্বর</h3>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;">
              <div class="form-group"><label>গুণিতক</label><input type="number" step="0.1" id="setMultiplier"></div>
              <div class="form-group"><label>রেফার (%)</label><input type="number" step="0.5" id="setRefPct"></div>
              <div class="form-group"><label>ফান্ড (%)</label><input type="number" step="0.5" id="setPoolPct"></div>
              <div class="form-group"><label>ফান্ড ব্যালেন্স (৳)</label><input type="number" id="setPoolBal"></div>
              <div class="form-group"><label>মিনিমাম উত্তোলন</label><input type="number" id="setMinWithdraw"></div>
              <div class="form-group"><label>১ম সীমা (৳)</label><input type="number" id="setC1Max"></div>
              <div class="form-group"><label>১ম পাবে (৳)</label><input type="number" id="setC1Pay"></div>
              <div class="form-group"><label>২য় সীমা (৳)</label><input type="number" id="setC2Max"></div>
              <div class="form-group"><label>২য় পাবে (৳)</label><input type="number" id="setC2Pay"></div>
              <div class="form-group"><label>৩য় পাবে (৳)</label><input type="number" id="setC3Pay"></div>
            </div>
            <div class="form-group"><label>ক্রেতাকে দেখানোর পেমেন্ট নম্বর (বিকাশ/নগদ/রকেট)</label><input type="text" id="setPayInfo" placeholder="বিকাশ / নগদ (পার্সোনাল): ০১৭..."></div>
            <button class="btn btn-navy" onclick="adminSaveAllSettings()">💾 সব সেভ করুন</button>
          </div>
        </div>
        <div id="tab-cards" class="admin-tab" style="display:none;">
          <div class="panel-box" style="border-left:5px solid var(--green);">
            <h2 style="color:var(--navy);">📅 ২০% ফান্ড থেকে শনিবার পেআউট</h2>
            <div class="preview-grid" id="payoutPreviewBox"></div>
            <div id="payoutRatioNote" style="font-size:13px;font-weight:600;margin-bottom:8px;"></div>
            <button class="btn btn-green" onclick="runSaturdayPayout()">⚡ পেআউট পাঠান</button>
            <div id="payoutHistoryBox" style="margin-top:8px;font-size:13px;color:var(--muted);"></div>
          </div>
          <div class="panel-box">
            <h2 style="color:var(--navy);margin-bottom:8px;">🎫 রিচার্জ কার্ড তৈরি</h2>
            <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;">
              <div class="form-group" style="margin:0;"><label>মার্চেন্ট</label><input type="text" id="cardMerchantInput" value="ঢাকা অর্গানিক মার্ট"></div>
              <div class="form-group" style="margin:0;"><label>মূল্য (৳)</label><input type="number" id="cardAmountInput" placeholder="১০০০"></div>
              <button class="btn btn-gold" onclick="adminCreateCard()">+ তৈরি করুন</button>
            </div>
            <table><thead><tr><th>কোড</th><th>মার্চেন্ট</th><th>মূল্য</th><th>লিমিট</th><th>অবস্থা</th><th>অ্যাকশন</th></tr></thead><tbody id="adminCardsTable"></tbody></table>
          </div>
        </div>
        <div id="tab-orders" class="admin-tab" style="display:none;">
          <div class="panel-box"><h2 style="color:var(--navy);">সকল অর্ডার তালিকা</h2>
          <table><thead><tr><th>অর্ডার ও দোকান</th><th>ক্রেতা ও ঠিকানা</th><th>পণ্য ও মূল্য</th><th>পেমেন্ট</th><th>অবস্থা / কার্ড</th><th>অ্যাকশন</th></tr></thead><tbody id="adminOrdersTable"></tbody></table></div>
        </div>
        <div id="tab-withdrawals" class="admin-tab" style="display:none;">
          <div class="panel-box"><h2 style="color:var(--navy);">উত্তোলন আবেদন</h2>
          <table><thead><tr><th>সদস্য</th><th>মাধ্যম</th><th>নম্বর</th><th>পরিমাণ</th><th>অবস্থা</th><th>অ্যাকশন</th></tr></thead><tbody id="adminWithdrawTable"></tbody></table></div>
        </div>
        <div id="tab-products" class="admin-tab" style="display:none;">
          <div class="panel-box">
            <h2 style="color:var(--navy);margin-bottom:8px;">নতুন পণ্য যোগ করুন</h2>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;">
              <div class="form-group"><label>নাম</label><input type="text" id="newProdTitle"></div>
              <div class="form-group"><label>ক্যাটাগরি</label><select id="newProdCat"><option>গ্রোসারি</option><option>ফ্যাশন</option><option>ইলেকট্রনিক্স</option><option>কসমেটিক্স</option></select></div>
              <div class="form-group"><label>মার্চেন্ট (দোকান)</label><input type="text" id="newProdMerchant" value="ঢাকা অর্গানিক মার্ট"></div>
              <div class="form-group"><label>মূল্য</label><input type="number" id="newProdPrice"></div>
              <div class="form-group"><label>কার্ড</label><input type="number" id="newProdCardBonus" value="50"></div>
              <div class="form-group"><label>ইমোজি (ঐচ্ছিক)</label><input type="text" id="newProdIcon" value="🎁"></div>
            </div>
            <div class="form-group"><label>পণ্যের ছবি (📷 ক্যামেরা / গ্যালারি)</label>
              <input type="hidden" id="newProdImgUrl">
              <div class="cam-row"><label class="btn btn-navy btn-sm">📷 ক্যামেরা<input type="file" accept="image/*" capture="environment" hidden onchange="pickPhoto(this,'newProdImgUrl','newProdImgPrev')"></label><label class="btn btn-outline btn-sm">🖼️ গ্যালারি<input type="file" accept="image/*" hidden onchange="pickPhoto(this,'newProdImgUrl','newProdImgPrev')"></label><img id="newProdImgPrev" class="thumb-prev"></div>
            </div>
            <button class="btn btn-gold" onclick="adminAddProduct()">+ পণ্য যোগ করুন</button>
            <table><thead><tr><th>পণ্য</th><th>ক্যাটাগরি</th><th>মার্চেন্ট</th><th>মূল্য</th><th>কার্ড</th><th>অ্যাকশন</th></tr></thead><tbody id="adminProductsTable"></tbody></table>
          </div>
        </div>
        <div id="tab-members" class="admin-tab" style="display:none;">
          <div class="panel-box"><h2 style="color:var(--navy);">সদস্য ও মার্চেন্ট আইডি</h2>
          <table><thead><tr><th>আইডি</th><th>নাম ও মোবাইল</th><th>রিচার্জ / লিমিট</th><th>ওয়ালেট / রেফার</th><th>অ্যাকশন</th></tr></thead><tbody id="adminMembersTable"></tbody></table></div>
          <div class="panel-box">
            <h2 style="color:var(--navy);margin-bottom:8px;">সুপারশপ মার্চেন্ট (লোগো সহ)</h2>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;">
              <div class="form-group"><label>দোকান</label><input type="text" id="newMShop"></div>
              <div class="form-group"><label>মালিক</label><input type="text" id="newMOwner"></div>
              <div class="form-group"><label>মোবাইল</label><input type="text" id="newMPhone"></div>
              <div class="form-group"><label>ইমোজি</label><input type="text" id="newMIcon" value="🏪"></div>
            </div>
            <div class="form-group"><label>দোকানের লোগো (📷 ক্যামেরা / গ্যালারি)</label>
              <input type="hidden" id="newMImgUrl">
              <div class="cam-row"><label class="btn btn-navy btn-sm">📷 ক্যামেরা<input type="file" accept="image/*" capture="environment" hidden onchange="pickPhoto(this,'newMImgUrl','newMImgPrev')"></label><label class="btn btn-outline btn-sm">🖼️ গ্যালারি<input type="file" accept="image/*" hidden onchange="pickPhoto(this,'newMImgUrl','newMImgPrev')"></label><img id="newMImgPrev" class="thumb-prev"></div>
            </div>
            <button class="btn btn-gold" onclick="adminAddMerchantDirect()">+ মার্চেন্ট যোগ</button>
            <table><thead><tr><th>দোকান</th><th>মালিক</th><th>মোবাইল</th><th>অবস্থা</th><th>অ্যাকশন</th></tr></thead><tbody id="adminMerchantsTable"></tbody></table>
          </div>
        </div>
      </main>
    </div>
  </div>
  <div class="modal-overlay" id="adminSetPassModal"><div class="modal-box">
    <div class="modal-header"><h3>🔑 পাসওয়ার্ড সেট</h3><button class="close-btn" onclick="closeModal('adminSetPassModal')">&times;</button></div>
    <input type="hidden" id="aspUserId"><p id="aspMemberInfo" style="font-size:13px;font-weight:700;margin-bottom:8px;"></p>
    <div class="form-group"><label>নতুন পাসওয়ার্ড (৬+ অক্ষর)</label><input type="text" id="aspNewPass"></div>
    <button class="btn btn-gold" style="width:100%;justify-content:center;" onclick="saveAdminSetPassword()">সেট করুন</button>
  </div></div>
  <div class="modal-overlay" id="editProductModal"><div class="modal-box">
    <div class="modal-header"><h3>✏️ পণ্য এডিট</h3><button class="close-btn" onclick="closeModal('editProductModal')">&times;</button></div>
    <input type="hidden" id="epId">
    <div class="form-group"><label>নাম</label><input type="text" id="epTitle"></div>
    <div class="form-group"><label>ক্যাটাগরি</label><select id="epCat"><option>গ্রোসারি</option><option>ফ্যাশন</option><option>ইলেকট্রনিক্স</option><option>কসমেটিক্স</option></select></div>
    <div class="form-group"><label>মার্চেন্ট</label><input type="text" id="epMerchant"></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
      <div class="form-group"><label>মূল্য</label><input type="number" id="epPrice"></div>
      <div class="form-group"><label>আগের মূল্য</label><input type="number" id="epOldPrice"></div>
      <div class="form-group"><label>কার্ড</label><input type="number" id="epBonus"></div>
      <div class="form-group"><label>ইমোজি</label><input type="text" id="epIcon"></div>
    </div>
    <div class="form-group"><label>ছবি বদলান (📷 ক্যামেরা / গ্যালারি)</label>
      <input type="hidden" id="epImgUrl">
      <div class="cam-row"><label class="btn btn-navy btn-sm">📷 ক্যামেরা<input type="file" accept="image/*" capture="environment" hidden onchange="pickPhoto(this,'epImgUrl','epImgPrev')"></label><label class="btn btn-outline btn-sm">🖼️ গ্যালারি<input type="file" accept="image/*" hidden onchange="pickPhoto(this,'epImgUrl','epImgPrev')"></label><img id="epImgPrev" class="thumb-prev"></div>
    </div>
    <button class="btn btn-navy" style="width:100%;justify-content:center;" onclick="saveEditProduct()">সেভ</button>
  </div></div>
  <div class="modal-overlay" id="editCardModal"><div class="modal-box">
    <div class="modal-header"><h3>✏️ কার্ড এডিট</h3><button class="close-btn" onclick="closeModal('editCardModal')">&times;</button></div>
    <input type="hidden" id="ecId"><div class="form-group"><label>মার্চেন্ট</label><input type="text" id="ecMerchant"></div><div class="form-group"><label>মূল্য</label><input type="number" id="ecAmount"></div><div class="form-group"><label>অবস্থা</label><select id="ecUsed"><option value="false">সক্রিয়</option><option value="true">ব্যবহৃত</option></select></div>
    <button class="btn btn-navy" style="width:100%;justify-content:center;" onclick="saveEditCard()">সেভ</button>
  </div></div>
  <div class="modal-overlay" id="editMemberModal"><div class="modal-box">
    <div class="modal-header"><h3>✏️ সদস্য ও দোকান এডিট</h3><button class="close-btn" onclick="closeModal('editMemberModal')">&times;</button></div>
    <input type="hidden" id="emId"><div class="form-group"><label>নাম</label><input type="text" id="emName"></div><div class="form-group"><label>মোবাইল</label><input type="text" id="emPhone"></div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;"><div class="form-group"><label>রিচার্জ</label><input type="number" id="emRecharge"></div><div class="form-group"><label>লিমিট</label><input type="number" id="emLimit"></div><div class="form-group"><label>ওয়ালেট</label><input type="number" id="emWallet"></div></div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;"><div class="form-group"><label>ভূমিকা</label><select id="emMerchant"><option value="false">ক্রেতা</option><option value="true">মার্চেন্ট (M-)</option></select></div><div class="form-group"><label>অ্যাডমিন</label><select id="emAdmin"><option value="false">না</option><option value="true">হ্যাঁ</option></select></div></div>
    <div class="form-group"><label>দোকানের নাম (মার্চেন্ট হলে লিখুন, যেমন: টাইগার টেলিকম)</label><input type="text" id="emShopName" placeholder="দোকানের নাম"></div>
    <button class="btn btn-navy" style="width:100%;justify-content:center;" onclick="saveEditMember()">সেভ</button>
  </div></div>
  <div class="modal-overlay" id="editMerchantModal"><div class="modal-box">
    <div class="modal-header"><h3>✏️ মার্চেন্ট এডিট</h3><button class="close-btn" onclick="closeModal('editMerchantModal')">&times;</button></div>
    <input type="hidden" id="emrId"><div class="form-group"><label>দোকান</label><input type="text" id="emrShop"></div><div class="form-group"><label>মালিক</label><input type="text" id="emrOwner"></div><div class="form-group"><label>মোবাইল</label><input type="text" id="emrPhone"></div><div class="form-group"><label>ইমোজি</label><input type="text" id="emrIcon"></div>
    <div class="form-group"><label>দোকানের লোগো বদলান (📷 ক্যামেরা / গ্যালারি)</label>
      <input type="hidden" id="emrImgUrl">
      <div class="cam-row"><label class="btn btn-navy btn-sm">📷 ক্যামেরা<input type="file" accept="image/*" capture="environment" hidden onchange="pickPhoto(this,'emrImgUrl','emrImgPrev')"></label><label class="btn btn-outline btn-sm">🖼️ গ্যালারি<input type="file" accept="image/*" hidden onchange="pickPhoto(this,'emrImgUrl','emrImgPrev')"></label><img id="emrImgPrev" class="thumb-prev"></div>
    </div>
    <div class="form-group"><label>অবস্থা</label><select id="emrStatus"><option value="অনুমোদিত">অনুমোদিত</option><option value="পেন্ডিং">পেন্ডিং</option></select></div>
    <button class="btn btn-navy" style="width:100%;justify-content:center;" onclick="saveEditMerchant()">সেভ</button>
  </div></div>
`;

function renderAdminView() {
  const isAdmin = currentProfile && currentProfile.is_admin === true;
  document.getElementById('adminLoginBox').style.display = isAdmin ? 'none' : 'flex';
  document.getElementById('adminDashboard').style.display = isAdmin ? 'block' : 'none';
  if (!isAdmin) {
    if (currentUser) {
      document.getElementById('adminAuthForm').style.display='none'; document.getElementById('notAdminNotice').style.display='block';
      document.getElementById('makeAdminSql').value = `UPDATE public.profiles SET is_admin = true WHERE email = '${currentUser.email}';`;
    } else { document.getElementById('adminAuthForm').style.display='block'; document.getElementById('notAdminNotice').style.display='none'; }
  } else loadAdminData();
}
async function loginAdmin() {
  const email=toAuthEmail(document.getElementById('adminEmail').value), password=document.getElementById('adminPass').value;
  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) return showToast('ভুল তথ্য!');
  await checkSessionAndRender();
}
function copyAdminSql() { const e=document.getElementById('makeAdminSql'); e.select(); navigator.clipboard?.writeText(e.value); showToast('কপি হয়েছে!'); }
function switchAdminTab(tab, btn) {
  document.querySelectorAll('.admin-tab').forEach(t=>t.style.display='none'); document.getElementById('tab-'+tab).style.display='block';
  document.querySelectorAll('#adminView .panel-nav-btn').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); loadAdminData();
}
async function loadAdminData() {
  const [sRes,mRes,cRes,oRes,wRes,pRes,merchRes,logRes,prevRes] = await Promise.all([
    sb.from('app_settings').select('*').eq('id',1).maybeSingle(), sb.from('profiles').select('*').order('created_at',{ascending:false}),
    sb.from('recharge_cards').select('*').order('id',{ascending:false}), sb.from('orders').select('*').order('id',{ascending:false}),
    sb.from('withdrawals').select('*').order('id',{ascending:false}), sb.from('products').select('*').order('id',{ascending:false}),
    sb.from('merchants').select('*').order('id',{ascending:false}), sb.from('payout_logs').select('*').order('id',{ascending:false}).limit(3),
    sb.rpc('admin_preview_saturday_payout')
  ]);
  if (sRes.data) settings = { ...settings, ...sRes.data };
  ['setMultiplier','setRefPct','setPoolPct','setPoolBal','setMinWithdraw','setC1Max','setC1Pay','setC2Max','setC2Pay','setC3Pay'].forEach((id,i)=>{
    const keys=['multiplier','referral_percent','pool_percent','pool_balance','min_withdraw','cat1_max','cat1_payout','cat2_max','cat2_payout','cat3_payout'];
    document.getElementById(id).value = settings[keys[i]];
  });
  document.getElementById('setPayInfo').value = settings.payment_info || '';
  adminCache = { members:mRes.data||[], cards:cRes.data||[], orders:oRes.data||[], withdrawals:wRes.data||[], products:pRes.data||[], merchants:merchRes.data||[] };
  const totalLimit=adminCache.members.reduce((s,m)=>s+Number(m.limit_balance),0), totalMain=adminCache.members.reduce((s,m)=>s+Number(m.main_wallet),0);
  document.getElementById('adminSummaryCards').innerHTML = `
    <div class="stat-card"><small>মোট সদস্য</small><h3>${toBn(adminCache.members.length)} জন</h3></div>
    <div class="stat-card gold-top"><small>মোট লিমিট</small><h3>৳ ${toBn(totalLimit)}</h3></div>
    <div class="stat-card"><small>মেইন ওয়ালেট</small><h3>৳ ${toBn(totalMain)}</h3></div>
    <div class="stat-card gold-top"><small>২০% ফান্ড</small><h3>৳ ${toBn(settings.pool_balance)}</h3></div>`;

  const pv = prevRes.data || { c1_count:0,c2_count:0,c3_count:0,total_demand:0,pool_balance:settings.pool_balance,ratio:1,c1_actual:0,c2_actual:0,c3_actual:0 };
  document.getElementById('payoutPreviewBox').innerHTML = `
    <div class="preview-item"><strong>২০% ফান্ড:</strong><br><strong style="color:var(--green);font-size:17px;">৳ ${toBn(pv.pool_balance)}</strong></div>
    <div class="preview-item"><strong>১ম (${toBn(pv.c1_count)} জন):</strong><br>পাবে: ৳ ${toBn(pv.c1_actual)}</div>
    <div class="preview-item"><strong>২য় (${toBn(pv.c2_count)} জন):</strong><br>পাবে: ৳ ${toBn(pv.c2_actual)}</div>
    <div class="preview-item"><strong>৩য় (${toBn(pv.c3_count)} জন):</strong><br>পাবে: ৳ ${toBn(pv.c3_actual)}</div>`;
  document.getElementById('payoutRatioNote').innerText = pv.total_demand===0 ? 'সক্রিয় লিমিট নেই।' : Number(pv.pool_balance)>=Number(pv.total_demand) ? `✅ চাহিদা ৳${toBn(pv.total_demand)} — সবাই পূর্ণ টাকা পাবে!` : `ℹ️ চাহিদা ৳${toBn(pv.total_demand)}, ফান্ড ৳${toBn(pv.pool_balance)} (${toBn(Math.round(pv.ratio*100))}% হারে ভাগ হবে)`;
  document.getElementById('payoutHistoryBox').innerHTML = (logRes.data||[]).map(l=>`[৳${toBn(l.total_paid)} — ${esc(l.note||'')}]`).join(' • ');

  document.getElementById('adminCardsTable').innerHTML = adminCache.cards.map(c => `<tr><td><strong>${esc(c.card_code)}</strong></td><td>${esc(c.merchant_name)}</td><td>৳ ${toBn(c.amount)}</td><td>৳ ${toBn(Math.round(c.amount*settings.multiplier))}</td><td><span class="badge ${c.is_used?'badge-rejected':'badge-done'}">${c.is_used?'ব্যবহৃত':'সক্রিয়'}</span></td><td class="actions-cell"><button class="btn btn-navy btn-sm" onclick="openEditCard(${c.id})">✏️</button><button class="btn btn-red btn-sm" onclick="deleteCard(${c.id})">🗑️</button></td></tr>`).join('');
  document.getElementById('adminOrdersTable').innerHTML = adminCache.orders.map(o => `<tr><td><strong>${esc(o.order_code)}</strong><br><small>🏪 ${esc(o.merchant_name||'—')}</small></td><td><strong>${esc(o.member_name)}</strong><br><small>📱 ${esc(o.customer_phone||'—')}</small><br><small>📍 ${esc(o.delivery_address||'—')}</small></td><td>${esc(o.items_text)}<br><strong>৳ ${toBn(o.total_price)}</strong> (কার্ড: ৳${toBn(o.card_bonus)})</td><td>${esc(o.payment_method||'ক্যাশ অন ডেলিভারি')}${o.payment_trx?`<br><small>Trx: ${esc(o.payment_trx)}</small>`:''}</td><td>${o.issued_card_code?`<span class="badge badge-done">${esc(o.issued_card_code)}</span>`:`<span class="badge ${o.status==='বাতিল'?'badge-rejected':'badge-pending'}">${esc(o.status)}</span>`}</td><td class="actions-cell">${o.status==='পেন্ডিং'?`<button class="btn btn-green btn-sm" onclick="adminCompleteOrder(${o.id})">✅ কার্ড দিন</button><button class="btn btn-outline btn-sm" onclick="cancelOrder(${o.id})">বাতিল</button>`:''}<button class="btn btn-red btn-sm" onclick="deleteOrder(${o.id})">🗑️</button></td></tr>`).join('');
  document.getElementById('adminWithdrawTable').innerHTML = adminCache.withdrawals.map(w => `<tr><td>${esc(w.member_name)}</td><td>${esc(w.method)}</td><td>${esc(w.phone)}</td><td>৳ ${toBn(w.amount)}</td><td><span class="badge ${w.status==='অনুমোদিত'?'badge-done':w.status==='বাতিল'?'badge-rejected':'badge-pending'}">${esc(w.status)}</span></td><td class="actions-cell">${w.status==='পেন্ডিং'?`<button class="btn btn-green btn-sm" onclick="adminHandleWithdraw(${w.id},'অনুমোদিত')">✅</button><button class="btn btn-outline btn-sm" onclick="adminHandleWithdraw(${w.id},'বাতিল')">বাতিল</button>`:''}<button class="btn btn-red btn-sm" onclick="deleteWithdrawal(${w.id})">🗑️</button></td></tr>`).join('');
  document.getElementById('adminProductsTable').innerHTML = adminCache.products.map(p => { const img=safeImg(p.image_url); return `<tr><td>${img?`<img src="${img}" class="tbl-thumb">`:esc(p.icon)+' '}${esc(p.title)}</td><td>${esc(p.category)}</td><td>${esc(p.merchant_name)}</td><td>৳ ${toBn(p.price)}</td><td>৳ ${toBn(p.card_bonus)}</td><td class="actions-cell"><button class="btn btn-navy btn-sm" onclick="openEditProduct(${p.id})">✏️</button><button class="btn btn-red btn-sm" onclick="adminDeleteProduct(${p.id})">🗑️</button></td></tr>`; }).join('');
  document.getElementById('adminMembersTable').innerHTML = adminCache.members.map(m => `<tr><td><strong>${esc(m.member_code)}</strong>${m.is_merchant?`<br><span class="badge badge-pending">🏪 ${esc(m.merchant_code||'মার্চেন্ট')}${m.shop_name?' ('+esc(m.shop_name)+')':''}</span>`:''}${m.is_admin?'<br><span class="badge badge-done">অ্যাডমিন</span>':''}</td><td><strong>${esc(m.full_name)}</strong><br><small>📱 ${esc(m.phone)} | রেফারার: ${esc(m.referred_by_code||'—')}</small></td><td>৳ ${toBn(m.total_recharge)} / <strong>৳ ${toBn(m.limit_balance)}</strong></td><td><strong>৳ ${toBn(m.main_wallet)}</strong><br><small>রেফার: ৳ ${toBn(m.referral_earned||0)}</small></td><td class="actions-cell"><button class="btn btn-navy btn-sm" onclick="openEditMember('${esc(m.id)}')">✏️</button><button class="btn btn-gold btn-sm" onclick="openSetPassModal('${esc(m.id)}')">🔑 পাস</button><button class="btn btn-red btn-sm" onclick="deleteMember('${esc(m.id)}')">🗑️</button></td></tr>`).join('');
  document.getElementById('adminMerchantsTable').innerHTML = adminCache.merchants.map(m => { const img=safeImg(m.image_url); return `<tr><td>${img?`<img src="${img}" class="tbl-thumb">`:esc(m.icon)+' '}${esc(m.shop_name)}</td><td>${esc(m.owner_name)}</td><td>${esc(m.phone)}</td><td><span class="badge ${m.status==='অনুমোদিত'?'badge-done':'badge-pending'}">${esc(m.status)}</span></td><td class="actions-cell">${m.status==='পেন্ডিং'?`<button class="btn btn-green btn-sm" onclick="adminApproveMerchant(${m.id})">✅</button>`:''}<button class="btn btn-navy btn-sm" onclick="openEditMerchant(${m.id})">✏️</button><button class="btn btn-red btn-sm" onclick="deleteMerchant(${m.id})">🗑️</button></td></tr>`; }).join('');
}

function openSetPassModal(id){ const m=adminCache.members.find(x=>x.id===id); if(!m)return; document.getElementById('aspUserId').value=m.id; document.getElementById('aspMemberInfo').innerText=`${m.full_name} (${m.phone})`; document.getElementById('aspNewPass').value=''; openModal('adminSetPassModal'); }
async function saveAdminSetPassword(){ const p_user_id=document.getElementById('aspUserId').value, p_new_pass=document.getElementById('aspNewPass').value.trim(); const {error}=await sb.rpc('admin_set_member_password',{p_user_id,p_new_pass}); if(error)return showToast('❌ '+error.message); closeModal('adminSetPassModal'); showToast('পাসওয়ার্ড সেট হয়েছে!'); }
async function adminSaveAllSettings(){
  const g=id=>parseFloat(document.getElementById(id).value);
  const {error}=await sb.rpc('admin_update_full_settings_v2',{p_mult:g('setMultiplier'),p_min:parseInt(g('setMinWithdraw'),10),p_ref_pct:g('setRefPct'),p_pool_pct:g('setPoolPct'),p_pool_bal:g('setPoolBal')||0,p_c1_max:g('setC1Max'),p_c1_pay:g('setC1Pay'),p_c2_max:g('setC2Max'),p_c2_pay:g('setC2Pay'),p_c3_pay:g('setC3Pay'),p_pay_info:document.getElementById('setPayInfo').value.trim()});
  if(error)return showToast('❌ '+error.message); await loadPublicData(); await loadAdminData(); showToast('সেটিংস সেভ হয়েছে!');
}
async function adminCreateCard(){ const m=document.getElementById('cardMerchantInput').value.trim(), a=parseInt(document.getElementById('cardAmountInput').value,10); if(!a)return; const {data,error}=await sb.rpc('admin_create_card',{p_merchant:m,p_amount:a}); if(error)return showToast('❌ '+error.message); document.getElementById('cardAmountInput').value=''; await loadAdminData(); showToast('কার্ড তৈরি: '+data); }
function openEditCard(id){ const c=adminCache.cards.find(x=>x.id===id); if(!c)return; document.getElementById('ecId').value=c.id; document.getElementById('ecMerchant').value=c.merchant_name; document.getElementById('ecAmount').value=c.amount; document.getElementById('ecUsed').value=String(Boolean(c.is_used)); openModal('editCardModal'); }
async function saveEditCard(){ const {error}=await sb.rpc('admin_edit_card',{p_id:+document.getElementById('ecId').value,p_merchant:document.getElementById('ecMerchant').value,p_amount:+document.getElementById('ecAmount').value,p_used:document.getElementById('ecUsed').value==='true'}); if(error)return showToast('❌ '+error.message); closeModal('editCardModal'); await loadAdminData(); showToast('আপডেট হয়েছে!'); }
async function deleteCard(id){ if(!confirm('মুছবেন?'))return; const {error}=await sb.rpc('admin_delete_card',{p_id:id}); if(error)return showToast('❌ '+error.message); await loadAdminData(); }
async function runSaturdayPayout(){ if(!confirm('পেআউট পাঠাবেন?'))return; const {data,error}=await sb.rpc('admin_run_saturday_payout'); if(error)return showToast('❌ '+error.message); await loadAdminData(); showToast(`মোট ৳ ${toBn(data)} প্রদান হয়েছে!`); }
async function adminCompleteOrder(id){ const {data,error}=await sb.rpc('admin_complete_order',{p_order_id:id}); if(error)return showToast('❌ '+error.message); await loadAdminData(); showToast('অর্ডার সম্পন্ন! কার্ড: '+data); }
async function cancelOrder(id){ await sb.rpc('admin_cancel_order',{p_order_id:id}); await loadAdminData(); }
async function deleteOrder(id){ if(!confirm('মুছবেন?'))return; await sb.rpc('admin_delete_order',{p_order_id:id}); await loadAdminData(); }
async function adminHandleWithdraw(id,s){ await sb.rpc('admin_handle_withdrawal',{p_id:id,p_status:s}); await loadAdminData(); }
async function deleteWithdrawal(id){ if(!confirm('মুছবেন?'))return; await sb.rpc('admin_delete_withdrawal',{p_id:id}); await loadAdminData(); }
async function adminAddProduct(){ const {error}=await sb.rpc('admin_add_product_v2',{p_title:document.getElementById('newProdTitle').value,p_cat:document.getElementById('newProdCat').value,p_merchant:document.getElementById('newProdMerchant').value,p_price:+document.getElementById('newProdPrice').value,p_bonus:+document.getElementById('newProdCardBonus').value||50,p_icon:document.getElementById('newProdIcon').value||'🎁',p_image_url:document.getElementById('newProdImgUrl').value}); if(error)return showToast('❌ '+error.message); document.getElementById('newProdTitle').value=''; document.getElementById('newProdImgUrl').value=''; document.getElementById('newProdImgPrev').style.display='none'; await loadPublicData(); await loadAdminData(); showToast('পণ্য যুক্ত হয়েছে!'); }
function openEditProduct(id){ const p=adminCache.products.find(x=>x.id===id); if(!p)return; document.getElementById('epId').value=p.id; document.getElementById('epTitle').value=p.title; document.getElementById('epCat').value=p.category; document.getElementById('epMerchant').value=p.merchant_name; document.getElementById('epPrice').value=p.price; document.getElementById('epOldPrice').value=p.old_price||p.price+150; document.getElementById('epBonus').value=p.card_bonus; document.getElementById('epIcon').value=p.icon; document.getElementById('epImgUrl').value=''; const prev=document.getElementById('epImgPrev'); if(safeImg(p.image_url)){prev.src=p.image_url;prev.style.display='block';}else prev.style.display='none'; openModal('editProductModal'); }
async function saveEditProduct(){ const {error}=await sb.rpc('admin_edit_product_v2',{p_id:+document.getElementById('epId').value,p_title:document.getElementById('epTitle').value,p_cat:document.getElementById('epCat').value,p_merchant:document.getElementById('epMerchant').value,p_price:+document.getElementById('epPrice').value,p_old_price:+document.getElementById('epOldPrice').value,p_bonus:+document.getElementById('epBonus').value,p_icon:document.getElementById('epIcon').value,p_image_url:document.getElementById('epImgUrl').value}); if(error)return showToast('❌ '+error.message); closeModal('editProductModal'); await loadPublicData(); await loadAdminData(); showToast('আপডেট হয়েছে!'); }
async function adminDeleteProduct(id){ if(!confirm('মুছবেন?'))return; await sb.rpc('admin_delete_product',{p_id:id}); await loadPublicData(); await loadAdminData(); }
function openEditMember(id){ const m=adminCache.members.find(x=>x.id===id); if(!m)return; document.getElementById('emId').value=m.id; document.getElementById('emName').value=m.full_name; document.getElementById('emPhone').value=m.phone; document.getElementById('emRecharge').value=m.total_recharge; document.getElementById('emLimit').value=m.limit_balance; document.getElementById('emWallet').value=m.main_wallet; document.getElementById('emMerchant').value=String(Boolean(m.is_merchant)); document.getElementById('emAdmin').value=String(Boolean(m.is_admin)); document.getElementById('emShopName').value=m.shop_name||''; openModal('editMemberModal'); }
async function saveEditMember(){ const {error}=await sb.rpc('admin_edit_member_v3',{p_id:document.getElementById('emId').value,p_name:document.getElementById('emName').value,p_phone:document.getElementById('emPhone').value,p_recharge:+document.getElementById('emRecharge').value||0,p_limit:+document.getElementById('emLimit').value||0,p_wallet:+document.getElementById('emWallet').value||0,p_is_admin:document.getElementById('emAdmin').value==='true',p_is_merchant:document.getElementById('emMerchant').value==='true',p_shop_name:document.getElementById('emShopName').value.trim()}); if(error)return showToast('❌ '+error.message); closeModal('editMemberModal'); await loadAdminData(); showToast('আপডেট হয়েছে!'); }
async function deleteMember(id){ if(!confirm('মুছবেন?'))return; const {error}=await sb.rpc('admin_delete_member',{p_id:id}); if(error)return showToast('❌ '+error.message); await loadAdminData(); }
async function adminAddMerchantDirect(){ await sb.rpc('admin_add_merchant_v2',{p_shop:document.getElementById('newMShop').value,p_owner:document.getElementById('newMOwner').value,p_phone:document.getElementById('newMPhone').value,p_icon:document.getElementById('newMIcon').value||'🏪',p_status:'অনুমোদিত',p_image_url:document.getElementById('newMImgUrl').value}); document.getElementById('newMShop').value=''; document.getElementById('newMImgUrl').value=''; document.getElementById('newMImgPrev').style.display='none'; await loadPublicData(); await loadAdminData(); showToast('মার্চেন্ট যুক্ত হয়েছে!'); }
function openEditMerchant(id){ const m=adminCache.merchants.find(x=>x.id===id); if(!m)return; document.getElementById('emrId').value=m.id; document.getElementById('emrShop').value=m.shop_name; document.getElementById('emrOwner').value=m.owner_name; document.getElementById('emrPhone').value=m.phone; document.getElementById('emrIcon').value=m.icon||'🏪'; document.getElementById('emrStatus').value=m.status; document.getElementById('emrImgUrl').value=''; const prev=document.getElementById('emrImgPrev'); if(safeImg(m.image_url)){prev.src=m.image_url;prev.style.display='block';}else prev.style.display='none'; openModal('editMerchantModal'); }
async function saveEditMerchant(){ await sb.rpc('admin_edit_merchant_v2',{p_id:+document.getElementById('emrId').value,p_shop:document.getElementById('emrShop').value,p_owner:document.getElementById('emrOwner').value,p_phone:document.getElementById('emrPhone').value,p_icon:document.getElementById('emrIcon').value,p_status:document.getElementById('emrStatus').value,p_image_url:document.getElementById('emrImgUrl').value}); closeModal('editMerchantModal'); await loadPublicData(); await loadAdminData(); showToast('আপডেট হয়েছে!'); }
async function adminApproveMerchant(id){ await sb.rpc('admin_approve_merchant',{p_id:id}); await loadPublicData(); await loadAdminData(); }
async function deleteMerchant(id){ if(!confirm('মুছবেন?'))return; await sb.rpc('admin_delete_merchant',{p_id:id}); await loadPublicData(); await loadAdminData(); }

initApp();
