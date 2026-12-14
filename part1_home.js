document.getElementById('memberView').innerHTML = `
  <div class="top-bar">
    <span><svg class="bd-flag" width="22" height="14" viewBox="0 0 22 14"><rect width="22" height="14" fill="#006a4e"/><circle cx="10" cy="7" r="4.2" fill="#f42a41"/></svg>চলো কিনি এক ঠিকানায় — <span id="topMultText">২.৫</span>x লিমিট ও <span id="topRefPct">৫</span>% রেফার বোনাস!</span>
    <div><span id="topUserBadge" style="margin-right:8px;">👤 অতিথি</span> <a href="#dashboard">📊 ড্যাশবোর্ড</a> <a href="#admin">🔐 অ্যাডমিন</a></div>
  </div>
  <div class="ref-top-banner" id="refTopBanner"></div>
  <header>
    <div class="nav-container">
      <a href="#" class="brand"><img src="logo.png" alt="চলো কিনি এক ঠিকানায়" onerror="this.style.display='none';"></a>
      <div class="search-box"><input type="search" id="searchInput" name="ck_search_box" autocomplete="off" readonly onfocus="this.removeAttribute('readonly')" placeholder="পণ্য বা দোকান খুঁজুন..." oninput="renderProducts()"><button onclick="renderProducts()">খুঁজুন</button></div>
      <div class="header-actions">
        <button class="btn btn-gold" onclick="goDashboard('overview')">📊 ড্যাশবোর্ড (৳ <span id="topMainWallet">০</span>)</button>
        <button class="btn btn-outline" id="authBtn" onclick="openAuthOrLogout()">👤 লগইন / রেজিস্ট্রেশন</button>
        <button class="btn btn-navy" onclick="openCartModal()">🛒 কার্ট (<span id="cartCount">০</span>)</button>
        <button class="btn btn-green" id="installAppBtn" onclick="installPWA()">📲 অ্যাপ ডাউনলোড</button>
      </div>
    </div>
    <div class="sub-nav"><div class="sub-nav-inner">
      <a href="#">হোম</a><a href="#products-section">মার্চেন্ট পণ্য</a>
      <a href="#" onclick="goDashboard('recharge');return false;">রিচার্জ ও স্টেটমেন্ট</a>
      <a href="#" onclick="goDashboard('withdraw');return false;">উইথড্র ও স্টেটমেন্ট</a>
      <a href="#" onclick="goDashboard('register');return false;">নতুন রেজিস্ট্রেশন</a>
      <a href="#merchants-section">মার্চেন্ট শপ</a><a href="#admin">অ্যাডমিন</a>
    </div></div>
  </header>
  <section class="hero"><div class="hero-inner">
    <div>
      <h1>চলো কিনি এক ঠিকানায় — <span>রিচার্জ কার্ডে <span id="heroMultText">২.৫</span> গুণ লিমিট!</span></h1>
      <p style="color:#cbd5e1;margin-bottom:16px;">মোবাইল নম্বরে অ্যাকাউন্ট খুলে রিচার্জ করুন, স্টেটমেন্ট দেখুন এবং রেফার করে ৫% কমিশন আয় করুন।</p>
      <div style="display:flex;gap:10px;flex-wrap:wrap;"><button class="btn btn-gold" onclick="goDashboard('overview')">📊 ড্যাশবোর্ডে প্রবেশ করুন</button><a href="#products-section" class="btn btn-outline" style="border-color:#eab308;color:#eab308;">পণ্য দেখুন</a></div>
    </div>
    <div class="hero-card">
      <h3 style="color:var(--gold);margin-bottom:10px;">৩ ক্যাটাগরিতে শনিবার আয়:</h3>
      <div class="step-item"><div class="step-num">১</div><div><strong>৳৫ – ৳<span id="hC1Max">৩,০০০</span>:</strong> শনিবারে ৳<span id="hC1Pay">১৫</span> পর্যন্ত</div></div>
      <div class="step-item"><div class="step-num">২</div><div><strong>৳৩,০০১ – ৳<span id="hC2Max">১৫,০০০</span>:</strong> শনিবারে ৳<span id="hC2Pay">৫৫</span> পর্যন্ত</div></div>
      <div class="step-item"><div class="step-num">৩</div><div><strong>৳১৫,০০১+:</strong> শনিবারে ৳<span id="hC3Pay">১৩৫</span> পর্যন্ত</div></div>
      <div class="step-item" style="margin-bottom:0;"><div class="step-num">✓</div><div>উত্তোলন ন্যূনতম <strong>৳<span id="heroMinWithdraw">৫০০</span></strong> | রেফার <strong><span id="hRefPct">৫</span>%</strong></div></div>
    </div>
  </div></section>
  <main class="container" id="products-section">
    <div class="section-title"><h2>মার্চেন্টদের নিজস্ব পণ্য</h2></div>
    <div class="categories">
      <button class="cat-btn active" onclick="filterCategory('সব',this)">সব</button>
      <button class="cat-btn" onclick="filterCategory('গ্রোসারি',this)">🛒 গ্রোসারি</button>
      <button class="cat-btn" onclick="filterCategory('ফ্যাশন',this)">👕 ফ্যাশন</button>
      <button class="cat-btn" onclick="filterCategory('ইলেকট্রনিক্স',this)">🎧 ইলেকট্রনিক্স</button>
      <button class="cat-btn" onclick="filterCategory('কসমেটিক্স',this)">✨ কসমেটিক্স</button>
    </div>
    <div class="shop-filter-bar" id="activeShopFilter"></div>
    <div class="product-grid" id="productGrid"><p style="padding:16px;">লোড হচ্ছে...</p></div>
    <section id="merchants-section" style="margin-top:34px;">
      <div class="section-title"><h2>মার্চেন্ট সুপারশপ (পণ্য দেখতে দোকানে ক্লিক করুন)</h2><button class="btn btn-outline" onclick="openModal('sellerModal')">বিক্রেতা হোন</button></div>
      <div class="merchant-grid" id="publicMerchantGrid"></div>
    </section>
  </main>
  <footer>© ২০২৬ চলো কিনি এক ঠিকানায় | <a href="#dashboard" style="color:var(--gold);">ড্যাশবোর্ড</a> | <a href="#admin" style="color:var(--gold);">অ্যাডমিন</a></footer>
`;

document.getElementById('modalsHost').innerHTML = `
  <div class="modal-overlay" id="authModal"><div class="modal-box">
    <div class="modal-header"><h3>👤 লগইন বা নতুন অ্যাকাউন্ট</h3><button class="close-btn" onclick="closeModal('authModal')">&times;</button></div>
    <div class="auth-tabs"><button class="auth-tab active" id="tabBtnLogin" onclick="switchAuthMode('login')">লগইন</button><button class="auth-tab" id="tabBtnSignup" onclick="switchAuthMode('signup')">নতুন অ্যাকাউন্ট</button><button class="auth-tab" id="tabBtnForgot" onclick="switchAuthMode('forgot')">পাসওয়ার্ড ভুলে গেছেন?</button></div>
    <div id="signupFields" style="display:none;"><div class="form-group"><label>পূর্ণ নাম *</label><input type="text" id="authName"></div><div class="form-group"><label>মোবাইল নম্বর *</label><input type="text" id="authRegPhone" placeholder="০১৭XXXXXXXX"></div><div class="form-group"><label>ইমেইল (ঐচ্ছিক)</label><input type="email" id="authRegEmail"></div><div class="form-group"><label>রেফার কোড (M- বা CK- ঐচ্ছিক)</label><input type="text" id="authRefCode"></div></div>
    <div id="loginFields"><div class="form-group"><label>মোবাইল নম্বর (বা অ্যাডমিন ইমেইল)</label><input type="text" id="authLoginId" placeholder="০১৭XXXXXXXX"></div></div>
    <div id="forgotInfoBox" style="display:none;background:#fefce8;padding:10px;border-radius:8px;font-size:13px;margin-bottom:10px;">মোবাইল নম্বরের পাসওয়ার্ড ভুলে গেলে অ্যাডমিনকে জানান। ইমেইল অ্যাকাউন্ট হলে নিচে ইমেইল দিন:<input type="email" id="forgotEmailInput" placeholder="your@email.com" style="width:100%;padding:7px;margin-top:6px;border:1px solid var(--border);border-radius:6px;"></div>
    <div class="form-group" id="authPassGroup"><label>পাসওয়ার্ড (৬+ অক্ষর)</label><input type="password" id="authPass"></div>
    <button class="btn btn-navy" id="authSubmitBtn" style="width:100%;justify-content:center;" onclick="submitAuth()">লগইন করুন</button>
  </div></div>
  <div class="modal-overlay" id="resetPassModal"><div class="modal-box">
    <div class="modal-header"><h3>🔑 নতুন পাসওয়ার্ড</h3><button class="close-btn" onclick="closeModal('resetPassModal')">&times;</button></div>
    <div class="form-group"><label>নতুন পাসওয়ার্ড</label><input type="password" id="newResetPassword"></div>
    <button class="btn btn-gold" style="width:100%;justify-content:center;" onclick="saveNewRecoveredPassword()">সেভ করুন</button>
  </div></div>
  <div class="modal-overlay" id="cartModal"><div class="modal-box">
    <div class="modal-header"><h3>🛒 শপিং কার্ট ও ডেলিভারি তথ্য</h3><button class="close-btn" onclick="closeModal('cartModal')">&times;</button></div>
    <div id="cartItemsContainer"></div>
    <div style="background:#f8fafc;padding:10px;border-radius:8px;margin:10px 0;"><div><strong>মোট মূল্য:</strong> ৳ <span id="cartTotalPrice">০</span> | <strong>রিচার্জ কার্ড পাবেন:</strong> ৳ <span id="cartTotalBonus">০</span></div></div>
    <div class="form-group"><label>আপনার নাম *</label><input type="text" id="coName" placeholder="পূর্ণ নাম লিখুন"></div>
    <div class="form-group"><label>মোবাইল নম্বর *</label><input type="text" id="coPhone" placeholder="০১৭XXXXXXXX"></div>
    <div class="form-group"><label>ডেলিভারি ঠিকানা (গ্রাম/বাজার, থানা, জেলা) *</label><input type="text" id="coAddress" placeholder="যেমন: মধুপুর বাজার, টাঙ্গাইল"></div>
    <div class="form-group"><label>পেমেন্ট মাধ্যম *</label>
      <select id="coPayment" onchange="togglePayBox()"><option value="ক্যাশ অন ডেলিভারি">ক্যাশ অন ডেলিভারি (পণ্য হাতে পেয়ে টাকা)</option><option value="বিকাশ (bKash)">বিকাশ (bKash)</option><option value="নগদ (Nagad)">নগদ (Nagad)</option><option value="রকেট (Rocket)">রকেট (Rocket)</option></select>
    </div>
    <div id="coPayDetailsBox" style="display:none;background:#fefce8;border:1px solid var(--gold);padding:10px;border-radius:8px;margin-bottom:10px;font-size:13px;">
      <div style="font-weight:700;color:var(--navy);margin-bottom:6px;" id="coPayInfoText"></div>
      <div class="form-group" style="margin:0;"><label>ট্রানজেকশন আইডি (TrxID) বা প্রেরক নম্বর</label><input type="text" id="coTrx" placeholder="যেমন: 9A7BC123 বা ০১৭..."></div>
    </div>
    <button class="btn btn-navy" style="width:100%;justify-content:center;" onclick="checkoutOrder()">✅ অর্ডার কনফার্ম করুন</button>
  </div></div>
  <div class="modal-overlay" id="sellerModal"><div class="modal-box">
    <div class="modal-header"><h3>🏪 মার্চেন্ট আবেদন</h3><button class="close-btn" onclick="closeModal('sellerModal')">&times;</button></div>
    <div class="form-group"><label>দোকানের নাম</label><input type="text" id="mShopName"></div>
    <div class="form-group"><label>মালিকের নাম</label><input type="text" id="mOwnerName"></div>
    <div class="form-group"><label>মোবাইল নম্বর</label><input type="text" id="mPhone"></div>
    <div class="form-group"><label>দোকানের লোগো / ছবি (📷 ক্যামেরা / গ্যালারি)</label>
      <input type="hidden" id="mShopImgUrl">
      <div class="cam-row"><label class="btn btn-navy btn-sm">📷 ক্যামেরা<input type="file" accept="image/*" capture="environment" hidden onchange="pickPhoto(this,'mShopImgUrl','mShopImgPrev')"></label><label class="btn btn-outline btn-sm">🖼️ গ্যালারি<input type="file" accept="image/*" hidden onchange="pickPhoto(this,'mShopImgUrl','mShopImgPrev')"></label><img id="mShopImgPrev" class="thumb-prev"></div>
    </div>
    <button class="btn btn-gold" style="width:100%;justify-content:center;" onclick="submitMerchantApply()">আবেদন পাঠান</button>
  </div></div>
`;

const SUPABASE_URL = 'https://ydcbadhfahkoqfewlzgj.supabase.co';
const SUPABASE_KEY = 'sb_publishable_XIHW46kzrL5iKkLKZOFaaQ_jbdXdjoX';
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const sbRegister = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: 'ck-reg-temp' }
});

let settings = { multiplier:2.5, min_withdraw:500, referral_percent:5, pool_percent:20, pool_balance:0, cat1_max:3000, cat1_payout:15, cat2_max:15000, cat2_payout:55, cat3_payout:135, payment_info:'বিকাশ / নগদ (পার্সোনাল): ০১৭০০-০০০০০০' };
let products=[], merchants=[], cart=[], selectedCategory='সব', selectedMerchant='', currentUser=null, currentProfile=null, authMode='login', pendingDashTab='overview';
let adminCache = { members:[], cards:[], orders:[], withdrawals:[], products:[], merchants:[] };

const toBn = n => Number(n||0).toLocaleString('en-US').replace(/\d/g, d => '০১২৩৪৫৬৭৮৯'[d]);
const formatBnDate = iso => { try { return iso ? new Date(iso).toLocaleDateString('bn-BD',{day:'numeric',month:'short',year:'numeric'}) : '—'; } catch(e){ return '—'; } };
const esc = s => String(s||'').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const safeImg = u => (u && (/^data:image\/(png|jpe?g|webp|gif);base64,/i.test(u) || /^https:\/\//i.test(u))) ? u : '';
const normalizePhone = str => {
  let s = String(str||'').replace(/[০-৯]/g, c => '0123456789'['০১২৩৪৫৬৭৮৯'.indexOf(c)]).replace(/[\s\-()]/g,'');
  if (s.startsWith('+88')) s = s.slice(3); else if (s.startsWith('8801')) s = s.slice(2);
  return s;
};
const toAuthEmail = val => { const v=String(val||'').trim(); if(v.includes('@')) return v; const p=normalizePhone(v); return p.length<6 ? '' : p+'@cholokini.app'; };
const showToast = msg => { const t=document.getElementById('toastBox'); t.innerText=msg; t.style.display='block'; setTimeout(()=>t.style.display='none', 4000); };
const openModal = id => document.getElementById(id).classList.add('open');
const closeModal = id => document.getElementById(id).classList.remove('open');

async function pickPhoto(inputEl, hiddenId, previewId) {
  const file = inputEl.files && inputEl.files[0]; if (!file) return;
  try {
    showToast('ছবি প্রস্তুত হচ্ছে...');
    const dataUrl = await new Promise((res, rej) => {
      const r = new FileReader(); r.onerror = () => rej('ছবি পড়া যায়নি');
      r.onload = ev => {
        const img = new Image(); img.onerror = () => rej('সঠিক ছবি নয়');
        img.onload = () => {
          let w = img.width, h = img.height, max = 480;
          if (w > max || h > max) { if (w > h) { h = Math.round(h * max / w); w = max; } else { w = Math.round(w * max / h); h = max; } }
          const c = document.createElement('canvas'); c.width = w; c.height = h;
          c.getContext('2d').drawImage(img, 0, 0, w, h);
          res(c.toDataURL('image/jpeg', 0.78));
        };
        img.src = ev.target.result;
      };
      r.readAsDataURL(file);
    });
    document.getElementById(hiddenId).value = dataUrl;
    const prev = document.getElementById(previewId);
    if (prev) { prev.src = dataUrl; prev.style.display = 'block'; }
    showToast('✅ ছবি যুক্ত হয়েছে!');
  } catch (e) { showToast('❌ ' + e); }
}

let deferredPrompt=null;
if('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(()=>{});
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;});
function installPWA(){
  if(deferredPrompt){deferredPrompt.prompt();deferredPrompt=null;}
  else alert('অ্যাপটি ইনস্টল করতে ব্রাউজারের ডান কোণার ⋮ (অথবা Share) মেনু থেকে "Install app" বা "Add to Home screen" চাপুন!');
}
if(window.matchMedia('(display-mode: standalone)').matches){const b=document.getElementById('installAppBtn');if(b)b.style.display='none';}
sb.auth.onAuthStateChange(e => { if(e==='PASSWORD_RECOVERY') openModal('resetPassModal'); });

async function initApp() {
  document.getElementById('searchInput').value = '';
  const refParam = new URLSearchParams(location.search).get('ref');
  if (refParam) {
    document.getElementById('authRefCode').value = refParam.trim().toUpperCase();
    const rb = document.getElementById('refTopBanner'); rb.style.display='block';
    rb.innerText = `🤝 আপনি রেফার কোড (${refParam.trim().toUpperCase()}) দিয়ে এসেছেন!`;
  }
  await loadPublicData();
  await checkSessionAndRender();
}
async function loadPublicData() {
  const { data: sData } = await sb.from('app_settings').select('*').eq('id',1).maybeSingle();
  if (sData) settings = { ...settings, ...sData };
  document.getElementById('topMultText').innerText = toBn(settings.multiplier);
  document.getElementById('topRefPct').innerText = toBn(settings.referral_percent);
  document.getElementById('heroMultText').innerText = toBn(settings.multiplier);
  document.getElementById('hC1Max').innerText = toBn(settings.cat1_max);
  document.getElementById('hC1Pay').innerText = toBn(settings.cat1_payout);
  document.getElementById('hC2Max').innerText = toBn(settings.cat2_max);
  document.getElementById('hC2Pay').innerText = toBn(settings.cat2_payout);
  document.getElementById('hC3Pay').innerText = toBn(settings.cat3_payout);
  document.getElementById('heroMinWithdraw').innerText = toBn(settings.min_withdraw);
  document.getElementById('hRefPct').innerText = toBn(settings.referral_percent);
  const { data: pData, error: pErr } = await sb.from('products').select('*').order('id',{ascending:false});
  if (pErr) document.getElementById('productGrid').innerHTML = '<p style="color:red;padding:16px;">ডেটাবেজ লোড হতে সমস্যা হচ্ছে!</p>';
  else { products = pData || []; renderProducts(); }
  const { data: mData } = await sb.from('merchants').select('*').eq('status','অনুমোদিত').order('id',{ascending:true});
  merchants = mData || []; renderPublicMerchants();
}
async function checkSessionAndRender() {
  const { data: { session } } = await sb.auth.getSession();
  currentUser = session ? session.user : null; currentProfile = null;
  if (currentUser) { const { data: prof } = await sb.from('profiles').select('*').eq('id', currentUser.id).maybeSingle(); currentProfile = prof; }
  handleRoute();
}
function goDashboard(tab) {
  pendingDashTab = tab || 'overview';
  if (!currentUser) { showToast('ড্যাশবোর্ডে যেতে আগে লগইন করুন!'); openModal('authModal'); return; }
  if (location.hash === '#dashboard') switchDashTab(pendingDashTab, document.getElementById('dnav-'+pendingDashTab));
  else location.hash = '#dashboard';
}
function handleRoute() {
  const h = location.hash, isAdmin = h === '#admin', isDash = h === '#dashboard';
  document.getElementById('memberView').style.display = (!isAdmin && !isDash) ? 'block' : 'none';
  document.getElementById('dashboardView').style.display = isDash ? 'block' : 'none';
  document.getElementById('adminView').style.display = isAdmin ? 'block' : 'none';
  if (isAdmin) renderAdminView();
  else if (isDash) {
    if (!currentUser) { location.hash = ''; showToast('আগে লগইন করুন!'); openModal('authModal'); }
    else switchDashTab(pendingDashTab, document.getElementById('dnav-'+pendingDashTab));
  } else { syncMemberUI(); updateCartUI(); }
}
window.addEventListener('hashchange', handleRoute);

function syncMemberUI() {
  const badge = document.getElementById('topUserBadge'), authBtn = document.getElementById('authBtn'), wSpan = document.getElementById('topMainWallet');
  if (currentProfile) {
    const code = currentProfile.is_merchant && currentProfile.merchant_code ? currentProfile.merchant_code : currentProfile.member_code;
    badge.innerHTML = `👤 <strong>${esc(currentProfile.full_name)}</strong> (${esc(code)})`;
    authBtn.innerText = '🚪 লগআউট'; wSpan.innerText = toBn(currentProfile.main_wallet);
  } else { badge.innerText = '👤 অতিথি'; authBtn.innerText = '👤 লগইন / রেজিস্ট্রেশন'; wSpan.innerText = '০'; }
}
function openAuthOrLogout() { currentUser ? logoutUser() : openModal('authModal'); }
function switchAuthMode(mode) {
  authMode = mode;
  ['Login','Signup','Forgot'].forEach((n,i) => document.getElementById('tabBtn'+n).classList.toggle('active', mode===['login','signup','forgot'][i]));
  document.getElementById('signupFields').style.display = mode==='signup'?'block':'none';
  document.getElementById('loginFields').style.display = mode==='login'?'block':'none';
  document.getElementById('forgotInfoBox').style.display = mode==='forgot'?'block':'none';
  document.getElementById('authPassGroup').style.display = mode==='forgot'?'none':'block';
  document.getElementById('authSubmitBtn').innerText = mode==='signup'?'নতুন অ্যাকাউন্ট খুলুন':mode==='forgot'?'রিসেট লিংক পাঠান':'লগইন করুন';
}
async function submitAuth() {
  if (authMode === 'forgot') {
    const email = document.getElementById('forgotEmailInput').value.trim();
    if (!email.includes('@')) return showToast('সঠিক ইমেইল দিন।');
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname });
    if (error) return showToast('❌ '+error.message);
    closeModal('authModal'); return showToast('রিসেট লিংক পাঠানো হয়েছে!');
  }
  const password = document.getElementById('authPass').value;
  if (!password || password.length < 6) return showToast('৬+ অক্ষরের পাসওয়ার্ড দিন।');
  if (authMode === 'signup') {
    const full_name = document.getElementById('authName').value.trim(), normPhone = normalizePhone(document.getElementById('authRegPhone').value);
    const contact_email = document.getElementById('authRegEmail').value.trim(), referral_code = document.getElementById('authRefCode').value.trim().toUpperCase();
    if (!full_name || normPhone.length < 10) return showToast('নাম ও ১১ সংখ্যার মোবাইল দিন।');
    const { data, error } = await sb.auth.signUp({ email: normPhone+'@cholokini.app', password, options:{ data:{ full_name, phone:normPhone, contact_email, referral_code } } });
    if (error) return showToast(error.message.toLowerCase().includes('already') ? 'এই নম্বরে আগেই অ্যাকাউন্ট আছে!' : '❌ '+error.message);
    closeModal('authModal');
    if (!data.session) showToast('অ্যাকাউন্ট হয়েছে! ইমেইল কনফার্ম বন্ধ রাখলে সরাসরি লগইন হবে।');
    else { await checkSessionAndRender(); location.hash='#dashboard'; showToast('স্বাগতম!'); }
  } else {
    const email = toAuthEmail(document.getElementById('authLoginId').value);
    if (!email) return showToast('সঠিক মোবাইল বা ইমেইল দিন।');
    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) return showToast('ভুল মোবাইল/ইমেইল বা পাসওয়ার্ড!');
    closeModal('authModal'); await checkSessionAndRender(); location.hash='#dashboard'; showToast('লগইন সফল!');
  }
}
async function saveNewRecoveredPassword() {
  const password = document.getElementById('newResetPassword').value;
  if (password.length < 6) return showToast('৬+ অক্ষরের পাসওয়ার্ড দিন।');
  const { error } = await sb.auth.updateUser({ password });
  if (error) return showToast('❌ '+error.message);
  closeModal('resetPassModal'); showToast('পাসওয়ার্ড পরিবর্তন হয়েছে!'); await checkSessionAndRender();
}
async function logoutUser() { await sb.auth.signOut(); currentUser=null; currentProfile=null; location.hash=''; handleRoute(); showToast('লগআউট হয়েছে।'); }

function filterCategory(cat, btn) { selectedCategory=cat; document.querySelectorAll('.cat-btn').forEach(b=>b.classList.remove('active')); btn.classList.add('active'); renderProducts(); }
function filterByMerchantByIdx(idx) {
  const m = merchants[idx]; if (!m) return;
  selectedMerchant = m.shop_name; selectedCategory = 'সব';
  document.getElementById('searchInput').value = '';
  document.querySelectorAll('.cat-btn').forEach((b,i)=>b.classList.toggle('active', i===0));
  renderProducts(); document.getElementById('products-section').scrollIntoView({ behavior:'smooth' });
}
function clearMerchantFilter() { selectedMerchant=''; renderProducts(); }
function renderProducts() {
  const q=document.getElementById('searchInput').value.trim().toLowerCase(), asf=document.getElementById('activeShopFilter');
  if (selectedMerchant) { asf.style.display='flex'; asf.innerHTML=`<span>🏪 দোকান: <strong>${esc(selectedMerchant)}</strong>-এর পণ্যসমূহ</span> <button class="btn btn-navy btn-sm" onclick="clearMerchantFilter()">✕ সব দোকানের পণ্য দেখুন</button>`; }
  else asf.style.display='none';
  const fl=products.filter(p => (selectedCategory==='সব'||p.category===selectedCategory) && (!selectedMerchant||p.merchant_name.trim().toLowerCase()===selectedMerchant.trim().toLowerCase()) && (!q||p.title.toLowerCase().includes(q)||p.merchant_name.toLowerCase().includes(q)));
  document.getElementById('productGrid').innerHTML = fl.length===0 ? '<p style="padding:20px;">এই দোকানে বা ক্যাটাগরিতে এখনো কোনো পণ্য নেই।</p>' : fl.map(p => {
    const img = safeImg(p.image_url);
    return `<div class="product-card"><div class="product-img">${img?`<img src="${img}" alt="${esc(p.title)}">`:`<span>${esc(p.icon)}</span>`}<span class="cashback-tag">🎫 কার্ড: ৳ ${toBn(p.card_bonus)}</span></div>
    <div class="product-body"><small style="color:var(--muted);">🏪 ${esc(p.merchant_name)}</small><div style="font-weight:700;color:var(--navy);margin:4px 0 8px;">${esc(p.title)}</div>
    <div style="margin-top:auto;margin-bottom:10px;"><strong style="font-size:18px;color:var(--navy);">৳ ${toBn(p.price)}</strong> <small style="text-decoration:line-through;color:var(--muted);">৳ ${toBn(p.old_price||p.price+150)}</small></div>
    <button class="btn btn-navy" style="width:100%;justify-content:center;" onclick="addToCart(${p.id})">কার্টে যোগ করুন</button></div></div>`;
  }).join('');
}
function renderPublicMerchants() {
  document.getElementById('publicMerchantGrid').innerHTML = merchants.map((m, idx) => {
    const img = safeImg(m.image_url);
    return `<div class="merchant-card" onclick="filterByMerchantByIdx(${idx})">${img?`<img src="${img}" class="shop-logo-img" alt="${esc(m.shop_name)}">`:`<div style="font-size:28px;">${esc(m.icon||'🏪')}</div>`}<h4>${esc(m.shop_name)}</h4><small style="color:var(--navy-light);font-weight:600;">পণ্য দেখুন →</small></div>`;
  }).join('');
}
function addToCart(id) { const p=products.find(x=>x.id===id); if(!p)return; const ex=cart.find(x=>x.id===id); if(ex)ex.qty++; else cart.push({...p,qty:1}); updateCartUI(); showToast(`"${p.title}" কার্টে যোগ হয়েছে!`); }
function updateCartUI() {
  document.getElementById('cartCount').innerText = toBn(cart.reduce((s,i)=>s+i.qty,0));
  document.getElementById('cartTotalPrice').innerText = toBn(cart.reduce((s,i)=>s+i.price*i.qty,0));
  document.getElementById('cartTotalBonus').innerText = toBn(cart.reduce((s,i)=>s+i.card_bonus*i.qty,0));
  document.getElementById('cartItemsContainer').innerHTML = cart.length===0 ? '<p style="text-align:center;color:var(--muted);padding:12px;">কার্ট খালি।</p>' : cart.map(i =>
    `<div class="cart-item"><div><strong>${esc(i.title)}</strong> (${toBn(i.qty)}টি)<br><small>🏪 ${esc(i.merchant_name)} | ৳ ${toBn(i.price*i.qty)}</small></div><button class="btn btn-outline btn-sm" onclick="cart=cart.filter(x=>x.id!==${i.id});updateCartUI();">বাদ</button></div>`).join('');
}
function openCartModal() {
  if (currentProfile) {
    if (!document.getElementById('coName').value) document.getElementById('coName').value = currentProfile.full_name || '';
    if (!document.getElementById('coPhone').value) document.getElementById('coPhone').value = currentProfile.phone || '';
  }
  document.getElementById('coPayInfoText').innerText = 'পেমেন্ট পাঠান: ' + (settings.payment_info || 'বিকাশ / নগদ (পার্সোনাল): ০১৭০০-০০০০০০');
  togglePayBox();
  openModal('cartModal');
}
function togglePayBox() {
  const pm = document.getElementById('coPayment').value;
  document.getElementById('coPayDetailsBox').style.display = pm === 'ক্যাশ অন ডেলিভারি' ? 'none' : 'block';
}
async function checkoutOrder() {
  if (!cart.length) return showToast('কার্টে পণ্য দিন!');
  if (!currentUser) { closeModal('cartModal'); showToast('আগে লগইন করুন!'); openModal('authModal'); return; }
  const p_name=document.getElementById('coName').value.trim(), p_phone=document.getElementById('coPhone').value.trim();
  const p_address=document.getElementById('coAddress').value.trim(), p_payment=document.getElementById('coPayment').value;
  const p_trx=document.getElementById('coTrx').value.trim();
  if (!p_name || !p_phone || !p_address) return showToast('আপনার নাম, মোবাইল নম্বর ও ঠিকানা লিখুন!');
  const { data, error } = await sb.rpc('place_order_v2',{ p_items:cart.map(i=>({id:i.id,qty:i.qty})), p_name, p_phone, p_address, p_payment, p_trx });
  if (error) return showToast('❌ '+error.message);
  cart=[]; document.getElementById('coTrx').value=''; updateCartUI(); closeModal('cartModal');
  showToast(`🎉 অর্ডার (${data}) সম্পন্ন! ডেলিভারির পর আপনার ড্যাশবোর্ডে রিচার্জ কার্ড পাবেন।`);
}
async function submitMerchantApply() {
  const shop_name=document.getElementById('mShopName').value.trim(), owner_name=document.getElementById('mOwnerName').value.trim(), phone=document.getElementById('mPhone').value.trim(), image_url=document.getElementById('mShopImgUrl').value;
  if (!shop_name||!owner_name||!phone) return showToast('সব তথ্য দিন।');
  const { error } = await sb.from('merchants').insert({ shop_name, owner_name, phone, icon:'🏪', status:'পেন্ডিং', image_url: image_url||null });
  if (error) return showToast('❌ '+error.message);
  document.getElementById('mShopImgUrl').value=''; document.getElementById('mShopImgPrev').style.display='none';
  closeModal('sellerModal'); showToast('আবেদন জমা হয়েছে!');
}
