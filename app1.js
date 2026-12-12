const SUPABASE_URL = 'https://ydcbadhfahkoqfewlzgj.supabase.co';
const SUPABASE_KEY = 'sb_publishable_XIHW46kzrL5iKkLKZOFaaQ_jbdXdjoX';
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
const sbRegister = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false, storageKey: 'ck-reg-temp' }
});

let settings = { multiplier:2.5, min_withdraw:500, referral_percent:5, pool_percent:20, pool_balance:0, cat1_max:3000, cat1_payout:15, cat2_max:15000, cat2_payout:55, cat3_payout:135 };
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
  currentUser = session ? session.user : null;
  currentProfile = null;
  if (currentUser) {
    const { data: prof } = await sb.from('profiles').select('*').eq('id', currentUser.id).maybeSingle();
    currentProfile = prof;
  }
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
  } else {
    badge.innerText = '👤 অতিথি'; authBtn.innerText = '👤 লগইন / রেজিস্ট্রেশন'; wSpan.innerText = '০';
  }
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
  const [pRes, rcRes, wdRes, txRes, ordRes, refRes] = await Promise.all([
    sb.from('profiles').select('*').eq('id', currentUser.id).maybeSingle(),
    sb.from('recharge_cards').select('*').eq('used_by', currentUser.id).order('used_at',{ascending:false}),
    sb.from('withdrawals').select('*').eq('user_id', currentUser.id).order('id',{ascending:false}),
    sb.from('wallet_transactions').select('*').eq('user_id', currentUser.id).order('id',{ascending:false}),
    sb.from('orders').select('*').eq('user_id', currentUser.id).order('id',{ascending:false}),
    sb.rpc('get_my_referrals')
  ]);
  if (pRes.data) currentProfile = pRes.data;
  if (!currentProfile) return;
  const isMerch = currentProfile.is_merchant && currentProfile.merchant_code;
  const myCode = isMerch ? currentProfile.merchant_code : currentProfile.member_code;
  document.getElementById('dnav-addprod').style.display = (currentProfile.is_merchant || currentProfile.is_admin) ? 'block' : 'none';
  const myShop = merchants.find(m => normalizePhone(m.phone) === normalizePhone(currentProfile.phone));
  document.getElementById('dmProdShop').value = myShop ? myShop.shop_name : currentProfile.full_name;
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

  const ords = ordRes.data || [];
  document.getElementById('dashOrdersTable').innerHTML = ords.length===0 ? '<tr><td colspan="5">কোনো অর্ডার নেই।</td></tr>' : ords.map(o =>
    `<tr><td>${formatBnDate(o.created_at)}</td><td><strong>${esc(o.order_code)}</strong></td><td>${esc(o.items_text)}</td><td>৳ ${toBn(o.total_price)}</td><td>${o.issued_card_code?`<span class="badge badge-done">কার্ড: ${esc(o.issued_card_code)}</span>`:`<span class="badge badge-pending">${esc(o.status)}</span>`}</td></tr>`).join('');

  document.getElementById('dProfCode').value = myCode;
  document.getElementById('dProfPhone').value = currentProfile.phone;
  document.getElementById('dProfName').value = currentProfile.full_name;
  document.getElementById('dProfEmail').value = currentProfile.email || '';
}

function copyDashRefLink() { const e=document.getElementById('dMyRefLink'); e.select(); navigator.clipboard?.writeText(e.value); showToast('রেফারেল লিংক কপি হয়েছে!'); }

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

async function dashRedeem
