// منهجي — install gate
// Android browser → full-screen gate: download the APK with a live progress bar, then «افتح الملف» steps (skippable).
// PC (Chrome/Edge) → branded install card using the browser's own PWA install prompt.
// iPhone/iPad → «Share → Add to Home Screen» guide.
// Inside the Android app (UA has ManhajiApp) or an installed PWA → nothing is shown.
(() => {
  const UA = navigator.userAgent, IN_APP = /ManhajiApp/i.test(UA);
  const STANDALONE = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ANDROID = /Android/i.test(UA), IOS = /iPhone|iPad|iPod/i.test(UA) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const APK = new URL('../downloads/manhaji.apk', location.href).href, SKIP_DAYS = 3;
  const skipped = () => +(localStorage.getItem('mz_skip') || 0) > Date.now();
  const skip = d => localStorage.setItem('mz_skip', Date.now() + d * 864e5);
  let bip = null, apkOk = null, apkSize = 0;

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => { }));
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); bip = e; markBtns(); if (!skipped() && (!ANDROID || apkOk === false) && mzInteracted) setTimeout(card, 25000) });
  addEventListener('appinstalled', () => { bip = null; close(); toast('تم تثبيت منهجي ✓ هتلاقيه على سطح المكتب'); markBtns() });

  const checkApk = () => apkOk !== null ? Promise.resolve(apkOk) : fetch(APK, { method: 'HEAD', cache: 'no-store' })
    .then(r => { apkSize = +r.headers.get('content-length') || 0; return apkOk = r.ok && !/text\/html/.test(r.headers.get('content-type') || '') }).catch(() => apkOk = false);
  const mb = b => (b / 1048576).toLocaleString('en', { maximumFractionDigits: 1 });
  const ic = c => `<i class="ico">&#x${c};</i>`;

  function el(html, cls) { close(); const d = document.createElement('div'); d.className = 'ig ' + cls; d.innerHTML = html; document.body.appendChild(d); requestAnimationFrame(() => d.classList.add('in')); d.addEventListener('click', e => { const a = e.target.closest('[data-a]'); if (a) act(a.dataset.a) }); return d }
  function close() { document.querySelectorAll('.ig').forEach(d => d.remove()); document.body.classList.remove('igl') }
  function toast(t) { const d = document.createElement('div'); d.className = 'igt'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 3600) }

  const HEAD = `<div class="igh"><img src="icons/icon-192.png" alt=""><div><b>منهجي</b><small>طريقك لفهم المنهج</small></div></div>`;
  const PERKS = `<ul class="igp"><li>${ic('f0e7')}أسرع وبيفتح بلمسة من الشاشة الرئيسية</li><li>${ic('f1eb')}الدروس اللي فتحتها تشتغل من غير نت</li><li>${ic('f0f3')}كل جديد في المنهج يوصلك أول بأول</li></ul>`;

  // ---------- Android gate ----------
  function gate() {
    document.body.classList.add('igl');
    el(`<div class="igs">${HEAD}<h2>نزّل برنامج منهجي<br><span>على موبايلك</span></h2><p>نفس الشرح والمراجعة والامتحانات، بس أسرع وأريح في برنامج على الموبايل.</p>${PERKS}
      <div class="igbox" id="igbox"><button class="igb" data-a="dl">${ic('f019')} حمّل البرنامج${apkSize ? ` <em>${mb(apkSize)} م.ب</em>` : ''}</button></div>
      <button class="igk" data-a="skip">كمّل من المتصفح</button><small class="ign">ينصح بالتثبيت — البرنامج مجاني وآمن، وحجمه صغير</small></div>`, 'full');
  }
  async function download() {
    const box = document.getElementById('igbox');
    box.innerHTML = `<div class="igpr"><div class="igpt"><b id="igpc">0%</b><span id="igmb">بيبدأ التحميل…</span></div><div class="igbar"><i id="igfill"></i></div></div>`;
    const fill = document.getElementById('igfill'), pc = document.getElementById('igpc'), mbx = document.getElementById('igmb');
    try {
      const r = await fetch(APK, { cache: 'no-store' }); if (!r.ok || !r.body) throw 0;
      const total = +r.headers.get('content-length') || apkSize, rd = r.body.getReader(), parts = []; let got = 0;
      for (; ;) {
        const { done, value } = await rd.read(); if (done) break; parts.push(value); got += value.length;
        const p = total ? Math.min(100, got / total * 100) : 0;
        fill.style.width = (total ? p : (got / 1048576 * 8) % 100) + '%';
        pc.textContent = total ? Math.floor(p).toLocaleString('en') + '%' : '…'; mbx.textContent = `${mb(got)}${total ? ' من ' + mb(total) : ''} م.ب`;
      }
      const url = URL.createObjectURL(new Blob(parts, { type: 'application/vnd.android.package-archive' }));
      const a = document.createElement('a'); a.href = url; a.download = 'manhaji.apk'; document.body.appendChild(a); a.click(); a.remove();
      fill.style.width = '100%'; pc.textContent = '100%'; mbx.textContent = 'اكتمل التحميل ✓';
      setTimeout(() => steps(url), 700);
    } catch (e) { location.href = APK; setTimeout(() => steps(APK), 1200) }   // fallback: let the browser download it directly
  }
  function steps(url) {
    const S = [['f15b', 'افتح الملف', 'اضغط «فتح» من إشعار التحميل أو من التنزيلات'], ['f3ed', 'اسمح بالتثبيت', 'لو طلب إذن «مصادر غير معروفة» فعّله للمتصفح'], ['f0ad', 'تثبيت', 'اضغط «تثبيت» واستنى ثواني'], ['f04b', 'افتح منهجي', 'هتلاقيه على الشاشة الرئيسية']];
    el(`<div class="igs">${HEAD}<div class="igdone">${ic('f00c')}</div><h2>تم التحميل<br><span>فاضل خطوة التثبيت</span></h2>
      <ol class="igst">${S.map((s, i) => `<li style="--d:${i * .12}s"><em>${(i + 1).toLocaleString('en')}</em>${ic(s[0])}<div><b>${s[1]}</b><small>${s[2]}</small></div></li>`).join('')}</ol>
      <a class="igb" href="${url}" download="manhaji.apk">${ic('f15b')} افتح الملف</a><button class="igk" data-a="later">تمام، كمّل من المتصفح</button></div>`, 'full');
    document.body.classList.add('igl');
  }
  // ---------- PC card ----------
  function card() {
    if (!bip || document.querySelector('.ig')) return;
    el(`<div class="igc">${HEAD}<p>ثبّت منهجي على جهازك، يفتح في نافذة لوحده من سطح المكتب وبيشتغل من غير نت.</p><div class="igr"><button class="igb" data-a="pwa">${ic('f390')} ثبّت البرنامج</button><button class="igk" data-a="skip">بعدين</button></div></div>`, 'pc');
  }
  // ---------- iPhone ----------
  function ios() {
    if (localStorage.getItem('mz_iosbar')) return;
    el(`<div class="igbar"><span class="igbi">${ic('e09a')}</span><div><b>ضيف منهجي للشاشة الرئيسية</b><small>اضغط «مشاركة» ثم «إضافة إلى الشاشة الرئيسية»</small></div><button class="igbx" data-a="skip" aria-label="إغلاق">${ic('f00d')}</button></div>`, 'bar');
    localStorage.setItem('mz_iosbar', '1');
  }

  async function act(a) {
    if (a === 'dl') return download();
    if (a === 'skip' || a === 'later') { skip(SKIP_DAYS); return close() }
    if (a === 'pwa' && bip) { bip.prompt(); const c = await bip.userChoice; if (c.outcome !== 'accepted') { skip(1); close() } }
  }
  // public: buttons in the sidebar / «حسابي» call this
  window.mzInstall = async () => {
    if (ANDROID && await checkApk()) return gate();
    if (bip) return bip.prompt();
    if (IOS) return ios();
    toast(STANDALONE ? 'منهجي متثبت بالفعل ✓' : 'افتح القائمة ⋮ في المتصفح واختار «تثبيت منهجي»');
  };
  window.mzCanInstall = () => !IN_APP && !STANDALONE;
  function markBtns() { document.querySelectorAll('.inst').forEach(b => b.hidden = !mzCanInstall()) }
  new MutationObserver(markBtns).observe(document.documentElement, { childList: true, subtree: true });

  // ---------- first visit ----------
  if (IN_APP || STANDALONE) return;
  // MZ_GATE_DELAY: never cover the first screen — wait for a real interaction, then 25s
  const MZ_GATE_DELAY = 25000;
  let mzInteracted = false;
  ['scroll', 'click', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, () => { mzInteracted = true }, { once: true, passive: true }));
  addEventListener('load', () => {
    let tries = 0;
    const attempt = async () => {
      tries++;
      if (skipped()) return;
      if (!mzInteracted && tries < 9) return setTimeout(attempt, 10000);
      if (ANDROID) { if (await checkApk()) gate(); else if (bip) card(); }
    };
    // iPhone: slim bar once - after the first lesson is finished or 45s of browsing, never on open
    if (IOS) { const t0 = Date.now(); const tick = () => { if (localStorage.getItem('mz_iosbar')) return; const done = Object.keys(localStorage).some(k => k.indexOf('mz_done_') === 0); if (done || Date.now() - t0 >= 45000) return ios(); setTimeout(tick, 5000); }; setTimeout(tick, 5000); }
    setTimeout(attempt, MZ_GATE_DELAY);
  });
})();
