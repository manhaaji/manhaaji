// منهجي v3 — vanilla JS (same stack as the site). Reads the platform's own data/*.js files.
const P = new URLSearchParams(location.search), DATA = P.get('data') === 'live' ? 'https://manhaaji.com/data/' : (P.get('data') || (location.protocol === 'file:' ? '../../manhaaji-live/data/' : '../data/')), ROOT = DATA.replace(/data\/$/, '');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], I = c => `<i class="fa">&#x${c};</i>`;
const ST = { get: (k, d) => { try { return JSON.parse(localStorage.getItem('mz_' + k)) ?? d } catch { return d } }, set: (k, v) => localStorage.setItem('mz_' + k, JSON.stringify(v)), del: k => localStorage.removeItem('mz_' + k) };
const AR = n => typeof n === 'number' && n >= 1000 ? n.toLocaleString('en') : String(n), ORD = ['', 'الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس'];
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const SITE = { ar: 'منهجي', en: 'Manhaaji', tag: 'طريقك لفهم المنهج وإتقان العلم', url: 'manhaaji.com' };
const LINK = { about: ROOT + 'about.html', contact: ROOT + 'pages/contact.html', privacy: ROOT + 'legal/privacy.html', terms: ROOT + 'legal/terms.html', classic: ROOT + 'index.html' };
const SOC = { wa: 'https://wa.me/201019094352', fb: 'https://www.facebook.com/share/1ArXWABznv/', ig: 'https://www.instagram.com/manhaaji1', tg: 'https://t.me/Mazen_ve', mail: 'mailto:Manhaaji@gmail.com' };
const SVG = {
  fb: '<svg viewBox="0 0 24 24"><path d="M14 8.5V6.8c0-.8.5-1.3 1.4-1.3H17V2h-2.6C11.7 2 10 3.7 10 6.4v2.1H7.5V12H10v10h4V12h2.7l.5-3.5z"/></svg>',
  ig: '<svg viewBox="0 0 24 24"><path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6zm5.3-3.3a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"/></svg>',
  wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.2 14.8l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 0 1 12 4zm-3.1 3.6c-.2 0-.5 0-.7.3-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.2 5 4.3 2.4.9 2.9.8 3.4.7.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.1-1.4l-.5-.3-1.8-.9c-.3-.1-.5-.1-.7.2l-.8 1c-.2.2-.3.2-.6.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.3-.4.8-1.3.1-.2 0-.3 0-.5l-.8-2c-.2-.5-.4-.4-.6-.4z"/></svg>',
  tg: '<svg viewBox="0 0 24 24"><path d="M21.9 4.3 18.7 19.4c-.2 1-.9 1.3-1.8.8l-4.8-3.6-2.3 2.2c-.3.3-.5.5-1 .5l.3-4.9 8.9-8c.4-.4-.1-.6-.6-.2l-11 6.9-4.7-1.5c-1-.3-1-1 .2-1.5L20.6 3c.9-.3 1.6.2 1.3 1.3z"/></svg>',
  mail: '<svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm1 2.3V17h16V7.3l-8 5.4zM5.4 7 12 11.4 18.6 7z"/></svg>'
};
// ---------- catalogue ----------
const SUBJ = { ar: ['اللغة العربية', 'f02d', '#0b2c74'], arabic: ['اللغة العربية', 'f02d', '#0b2c74'], english: ['اللغة الإنجليزية', 'f1ab', '#2f7bf0'], math: ['الرياضيات', 'f698', '#0a5bd8'], science: ['العلوم', 'f0c3', '#12a5f0'], social: ['الدراسات الاجتماعية', 'f0ac', '#06235c'], religion: ['التربية الدينية', 'f66b', '#0b6fa8'], nursing: ['تمريض الباطنة والجراحة', 'f21e', '#0b6fa8'] };
const STAGES = [
  { k: 'primary', n: 'الابتدائية', s: 'الابتدائي', d: 'شرح وتدريبات لجميع الصفوف الابتدائية', i: 'f1ae', g: 6 },
  { k: 'prep', n: 'الإعدادية', s: 'الإعدادي', d: 'تأسيس قوي لمرحلة التعليم الإعدادي', i: 'f518', g: 3 },
  { k: 'sec', n: 'الثانوية العامة', d: 'مراجعات نهائية وتدريبات بنظام التقييم الحديث', i: 'f19d', soon: 1 },
  { k: 'ind', n: 'التعليم الصناعي', d: 'شرح وتدريبات الدبلوم الصناعي', i: 'f7d9', soon: 1 },
  { k: 'com', n: 'التعليم التجاري', d: 'شرح وتدريبات الدبلوم التجاري', i: 'f1ec', soon: 1 },
  { k: 'agr', n: 'التعليم الزراعي', d: 'شرح وتدريبات الدبلوم الزراعي', i: 'f722', soon: 1 },
  { k: 'nur', n: 'التمريض (فني)', s: 'التمريض الفني', d: 'شرح ومراجعات الباطنة والجراحة', i: 'f21e', g: 2 }];
const SG = k => STAGES.find(s => s.k === k);
const CAT = (window.CATALOG || []).map(c => { const m = c.key.match(/^(primary|prep)\/g(\d)\/\w+?_g\d_t(\d)_(\w+)$/) || c.key.match(/^(nursing)_g(\d)_t(\d)$/); if (!m) return null; const sub = m[4] || 'nursing'; const s = SUBJ[sub] || [sub, 'f02d', '#0a5bd8']; return { ...c, stage: m[1] === 'nursing' ? 'nur' : m[1], grade: +m[2], term: +m[3], sub, name: s[0], icon: s[1], col: s[2] } }).filter(c => c && (c.steps || c.q));
const find = k => CAT.find(c => c.key === k);
const gradeName = c => `الصف ${ORD[c.grade]} ${SG(c.stage).s}`;
const termName = t => `الترم ${ORD[t]}`;
const BASE_TITLE = 'منهجي | Manhaaji — طريقك لفهم المنهج وإتقان العلم', MAXT = 60;
const clipTitle = s => { s = String(s || '').replace(/[\u202A-\u202E\u2066-\u2069\u200E\u200F]/g, '').trim(); if (s.length <= MAXT) return s; const p = s.split('|').map(x => x.trim()).filter(Boolean); while (p.length > 1 && p.join(' | ').length > MAXT) p.shift(); return p.join(' | ').slice(0, MAXT) };
const subjTitle = (c, pt) => clipTitle(pt) || `${c.name} | ${gradeName(c)} | ${termName(c)}`;
const lessonTitle = t => { const s = clean(t).replace(/[\u202A-\u202E\u2066-\u2069\u200E\u200F]/g, ''), suf = ' | منهجي'; return (s.length + suf.length <= MAXT ? s : s.slice(0, MAXT - suf.length).trim()) + suf };
const examTitle = (c, w) => `${w} ${c.name} | ${gradeName(c)}`;
const subsOf = (st, g, t) => CAT.filter(c => c.stage === st && (g == null || c.grade === g) && (t == null || c.term === t));
const MEDIA = window.MEDIA || null, AUDIO_BASE = 'https://manhaaji.github.io/manhaaji-audio/';
const slotName = (u, s, j) => `u${u + 1}-l${s + 1}-s${j + 1}`;
const mediaFile = (key, slot, kind) => { const m = MEDIA && MEDIA[kind] && MEDIA[kind][key]; return m && m[slot] ? `${ROOT}media/${key}/${slot}.${m[slot]}` : null };
const audioOk = src => !MEDIA || !MEDIA.have || !src.startsWith(AUDIO_BASE) || MEDIA.have.includes(src.slice(AUDIO_BASE.length));
// ---------- data loading (the site's own script files) ----------
const CACHE = {};
const load = (key, rev) => { const id = key + (rev ? '_revision' : ''); if (CACHE[id] !== undefined) return Promise.resolve(CACHE[id]); const one = (srcId, tag, ms) => new Promise(ok => { const s = document.createElement('script'); let done = false; const fin = v => { if (done) return; done = true; clearTimeout(t); s.remove(); ok(v) }; s.src = DATA + srcId + '.js' + (tag ? '?r=' + tag : ''); s.onload = () => fin({ d: (rev ? window.revisionData : window.richLessonData) || null }); s.onerror = () => fin(null); const t = setTimeout(() => fin(null), ms); delete window.richLessonData; delete window.revisionData; document.head.append(s) }); return (async () => { let r = await one(id, 0, 12000); if (!r) r = await one(id, Date.now(), 20000); if (!r && rev) r = await one(key, 0, 12000); if (r) { CACHE[id] = r.d; window.__lf = 0; return r.d } window.__lf = 1; return null })() };
const loadFail = (back) => `<div class="empty">النت تقيل ومقدرناش نحمّل المادة. <button class="btn" onclick="location.reload()">حاول تاني</button></div>`;
window.imgRetry = i => { if (i.dataset.r) { i.closest('figure').classList.remove('loading'); return } i.dataset.r = 1; const u = i.src; setTimeout(() => { i.src = u + (u.includes('?') ? '&' : '?') + 'r=1' }, 1200) };
const bank = R => { const out = []; ((R && R.chapters) || []).forEach((c, ci) => c && Object.keys(c).forEach(t => { const arr = c[t]; if (!Array.isArray(arr)) return; arr.forEach(q => out.push({ ...q, type: (q.colA && q.colB) ? 'matching' : (q.options && q.options.length) ? 'mcq' : typeof q.isCorrect === 'boolean' ? 'tf' : 'text', tab: t, ch: ci })) })); return out };
const clean = t => String(t || '').replace(/^[\p{Extended_Pictographic}️\s]+/u, '').trim();
const utitle = t => clean(t).replace(/^الوحدة\s+[^:：]*[:：]\s*/, '');
// progress: done_<key> holds "unit.stepIndexInUnit" (same ids as before, progress kept)
const done = k => new Set(ST.get('done_' + k, [])), mark = (k, ids, last) => { const d = done(k); ids.forEach(x => d.add(x)); ST.set('done_' + k, [...d]); if (last) ST.set('last', { k, ...last, t: Date.now() }) };
const ring = (p, sz = 62, w = 7, col = '#7fd0ff', bg = 'rgba(255,255,255,.18)') => { const r = (sz - w) / 2, c = 2 * Math.PI * r; return `<svg viewBox="0 0 ${sz} ${sz}"><circle cx="${sz / 2}" cy="${sz / 2}" r="${r}" fill="none" stroke="${bg}" stroke-width="${w}"/><circle cx="${sz / 2}" cy="${sz / 2}" r="${r}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${c * p} ${c}"/></svg>` };
const pct = c => Math.min(1, done(c.key).size / (c.steps || 1));
const math = h => String(h || '').replace(/⁦([^⁩]{1,60})⁩/g, (m, x) => `<span class="mth">${x.replace(/([\w٠-٩.]+)\s*\/\s*([\w٠-٩.]+)/g, '<span class="fr"><i>$1</i><i>$2</i></span>')}</span>`);
const verse = h => String(h || '').replace(/﴿[^﴾]*﴾/g, m => `<span class="q">${m}</span>`);
// Answer text in the data carries review markers at its end — "(derived)" for an answer
// we worked out ourselves, "إجابة مقترحة" for a suggested one. They are real information
// for a reviewer and stay in the data, but a student must never read them, so they are
// stripped here, at display time only, and only from the end of the string.
const cleanAnswer = h => {
  // Strip review markers wherever they appear as a standalone bracketed phrase:
  // "(derived)", "(إجابة مقترحة)", "(اجتهادية)", plus a bare "إجابة مقترحة" at either end.
  // They stay in the data for reviewers; a student never needs to read them.
  const inside = /\s*\((?:derived|إجابة مقترحة|اجتهادية)(?:\s+من\s+الصورة)?\)[.،؛]?/giu;
  const edge = /^(?:إجابة مقترحة|اجتهادية)\s*/u;
  const raw = String(h || '');
  if (!/\((?:derived|إجابة مقترحة|اجتهادية)|(?:^|\s)(?:إجابة مقترحة|اجتهادية)/iu.test(raw)) return raw;
  let s = raw.replace(inside, ' ');
  s = s.replace(edge, '');
  s = s.replace(/\s*(?:إجابة مقترحة|اجتهادية)\s*$/u, '');
  return s.replace(/[ \t]{2,}/g, ' ').replace(/\s+([.،؛])/g, '$1').trim();
};


const toast = t => { $$('.toast').forEach(x => x.remove()); const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = t; document.body.append(d); setTimeout(() => d.remove(), 3400) };
const spin = t => `<div class="loading"><div class="spin"></div>${t}</div>`;
const shuffle = (a, seed) => { a = [...a]; let s = seed ?? Math.random() * 1e9; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor((seed == null ? Math.random() : r()) * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };

// ================= shell: top bar (logo + name), drawer, footer, tab bar =================
const NAV = [['#/', 'f015', 'الرئيسية'], ['#/rv', 'f2f1', 'المراجعة'], ['#/x', 'f5a2', 'الامتحانات'], ['#/me', 'f201', 'تقدّمي'], ['#/more', 'f0c9', 'المزيد']];
const brand = () => `<a class="brand" href="#/"><img src="img/lg_mark.png" alt="منهجي"><span><b>${SITE.en}</b><small>${SITE.tag}</small><small class="mar">منصة منهجي التعليمية</small></span></a>`;
function drawer() {
  return `<div class="drawer"><div class="sc" onclick="document.body.classList.remove('dr')"></div><div class="pn"><div class="ph">${brand()}<button class="tbtn" onclick="document.body.classList.remove('dr')">${I('f00d')}</button></div>
  <h6>اختار مسارك التعليمي</h6>${STAGES.map(s => s.soon ? `<a class="soon">${I(s.i)} ${s.n}<em>قريبًا</em></a>` : `<details><summary>${I(s.i)} المرحلة ${s.n}</summary><div class="gl">${[...Array(s.g)].map((_, g) => `<a href="#/go/${s.k}/${g + 1}">الصف ${ORD[g + 1]}</a>`).join('')}</div></details>`).join('')}
  <h6>المنصة</h6><a href="#/x">${I('f5a2')} الامتحانات والشهادات</a><a href="#/me">${I('f201')} تقدّمي</a><a href="#/dev">${I('f2bd')} صفحة المطور</a><a href="${LINK.contact}">${I('f0e0')} اتصل بنا</a><a href="${LINK.about}">${I('f05a')} من نحن</a><a href="#/media">${I('f87c')} ركن الوسائط (الصور والأصوات)</a><button class="inst" onclick="mzInstall()" hidden style="display:flex;align-items:center;gap:12px;padding:12px;font-weight:800">${I('f3cd')} ثبّت البرنامج</button>
  <h6>قانوني</h6><a href="${LINK.privacy}">${I('f3ed')} سياسة الخصوصية</a><a href="${LINK.terms}">${I('f15c')} شروط الاستخدام</a></div></div>`
}
function footer() {
  return `<footer class="foot"><div class="wrap"><div class="fb1"><div class="fbrand"><span><img src="img/lg_mark.png" alt=""></span><div><b>${SITE.en}</b><small>منصة ${SITE.ar} — ${SITE.tag}</small></div></div><p>المنصة التعليمية الأذكى لمراجعة المناهج والتدريب على الامتحانات التفاعلية. شرح منظم خطوة بخطوة، مراجعة ذكية، وامتحانات بشهادات تقدير.</p><div class="socials"><a href="${SOC.wa}" target="_blank" rel="noopener" aria-label="WhatsApp">${SVG.wa}</a><a href="${SOC.fb}" target="_blank" rel="noopener" aria-label="Facebook">${SVG.fb}</a><a href="${SOC.ig}" target="_blank" rel="noopener" aria-label="Instagram">${SVG.ig}</a><a href="${SOC.tg}" target="_blank" rel="noopener" aria-label="Telegram">${SVG.tg}</a><a href="${SOC.mail}" aria-label="Email">${SVG.mail}</a></div></div>
  <div><h5>المراحل</h5><ul>${STAGES.slice(0, 2).map(s => `<li><a href="#/go/${s.k}">${I(s.i)} المرحلة ${s.n}</a></li>`).join('')}<li><a href="#/x">${I('f5a2')} الامتحانات</a></li><li><a href="#/me">${I('f201')} تقدّمي</a></li></ul></div>
  <div><h5>المنصة</h5><ul><li><a href="#/dev">${I('f2bd')} المطور</a></li><li><a href="${LINK.about}">${I('f05a')} من نحن</a></li><li><a href="${LINK.contact}">${I('f0e0')} اتصل بنا</a></li><li><a href="#/more">${I('f059')} الأسئلة الشائعة</a></li></ul></div>
  <div><h5>قانوني</h5><ul><li><a href="${LINK.privacy}">${I('f3ed')} سياسة الخصوصية</a></li><li><a href="${LINK.terms}">${I('f15c')} شروط الاستخدام</a></li><li><a href="${LINK.classic}">${I('f0ac')} النسخة الكلاسيكية</a></li></ul></div>
  <div class="copy"><span>جميع الحقوق محفوظة © ${AR(new Date().getFullYear())} منصة منهجي (Manhaaji.com)</span><span>تصميم وتطوير <a href="#/dev">مازن خالد</a></span></div></div></footer>`
}
function shell(html, tab = '', o = {}) {
  document.body.classList.toggle('notab', !!o.notab); document.body.classList.remove('dr', 'ol');
  const top = o.bare ? '' : `<header class="topbar"><div class="wrap">${brand()}<nav class="tnav">${NAV.map(([h, i, t]) => `<a href="${h}" class="${h === tab ? 'on' : ''}">${I(i)} ${t}</a>`).join('')}</nav><div class="tacts"><button class="inst tinst" onclick="mzInstall()" hidden>${I('f3cd')} ثبّت البرنامج</button><a class="tbtn" href="#/x" title="الامتحانات">${I('f0f3')}${EX ? '<span class="dot"></span>' : ''}</a><button class="tbtn tmenu" onclick="document.body.classList.add('dr')" aria-label="القائمة">${I('f0c9')}</button></div></div></header>`;
  $('#app').innerHTML = `${top}<main class="main">${html}</main>${o.foot ? footer() : ''}<nav class="tabbar">${NAV.map(([h, i, t]) => `<a href="${h}" class="${h === tab ? 'on' : ''}">${I(i)}<span>${t}</span></a>`).join('')}</nav>${drawer()}`;
  if (!o.keep) scrollTo({ top: 0, behavior: 'instant' }); exFloat(); motion()
}
const crumbs = a => `<div class="crumbs"><a href="#/">${I('f015')}</a>${a.map(([h, t]) => `${I('f053')}${h ? `<a href="${h}">${t}</a>` : `<span>${t}</span>`}`).join('')}</div>`;

// ================= home =================
const FAQ = [['هل استخدام منصة منهجي مجاني؟', 'نعم، الشروحات الأساسية والمراجعات والامتحانات التفاعلية متاحة مجانًا لمساعدتك على التفوق.'],
['إزاي أبدأ أذاكر؟', 'اختار مرحلتك، وبعدها الصف، وبعدها الترم، وهتظهرلك موادك. افتح أي مادة واختار «الشرح» وهتلاقي كل وحدة متقسمة لدروس، وكل درس بيتفتح خطوة بخطوة.'],
['إزاي أمتحن وآخد شهادة تقدير؟', 'من «الامتحانات» اختار مرحلتك والترم والمادة، واكتب اسمك وبياناتك. الامتحان ٤٠ سؤال في ٢٠ دقيقة، وبعد ما تسلّم بتطلعلك النتيجة وشهادة تقدير باسمك تقدر تحمّلها وتشاركها.'],
['هل أقدر أستخدم المنصة من الموبايل أو أثبتها كبرنامج؟', 'أكيد. المنصة متوافقة مع كل الأجهزة، وتقدر تثبتها كبرنامج على الكمبيوتر أو تنزّل برنامج منهجي على موبايلك من زرار «ثبّت البرنامج».'],
['لو خرجت من الامتحان هيضيع؟', 'لا. الامتحان بيفضل شغال والوقت بيعد، وهيظهرلك إشعار فيه العداد عشان ترجع تكمّل من نفس السؤال.']];
const faqHtml = () => `<div class="faq">${FAQ.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
const founderCard = () => `<a class="founder" href="#/dev"><img src="${ROOT}images/profile.webp" alt="مازن خالد" onerror="this.src='img/lg_mark.png'"><div><small>المؤسس والمدير التنفيذي</small><h3>مازن خالد شعبان</h3><p>نسخّر فنون التصميم وقوة التكنولوجيا لابتكار تجارب تعليمية بصرية تفاعلية لا تُنسى.</p></div><span class="go">${I('f053')}</span></a>`;
function banner(o = {}) {
  const tot = CAT.reduce((a, c) => [a[0] + c.steps, a[1] + c.q], [0, 0]), pr = ST.get('prof');
  const fl = [['f698', 3, 72, 0], ['f0c3', 40, 10, 1.2], ['f1ab', 41, 80, 2.1], ['f02d', 2, 14, 3], ['f5a2', 22, 88, .6]];
  return `<section class="banner" onpointermove="bpar(event)"><div class="fx"><i class="b1"></i><i class="b2"></i><div class="grid"></div></div>${fl.map(([i, x, y, d]) => `<span class="fl" style="left:${x}%;top:${y}%;animation-delay:${d}s">${I(i)}</span>`).join('')}
  <div class="wrap"><div><span class="hi">${I('f5da')} مرحبًا بك في منصة منهجي</span><h1>ذاكر صح…<span>من الدرس للامتحان</span></h1><p class="sub">المنصة التعليمية الأذكى لمراجعة المناهج والتدريب على الامتحانات التفاعلية — شرح منظم، مراجعة ذكية، وشهادات تقدير.</p>
  ${pr ? `<div class="who">${I('f501')}<span>${gradeName({ stage: pr.st, grade: pr.g })} • ${termName(pr.t)}</span><a href="#/go">تغيير</a></div>` : ''}
  <div class="bcta"><a class="btn white" href="${pr ? `#/go/${pr.st}/${pr.g}/${pr.t}` : '#/go'}">${I('f518')} ${pr ? 'كمّل مذاكرة' : 'اختار مرحلتك وابدأ'}</a><a class="btn glass" href="#/x">${I('f5a2')} امتحن نفسك</a></div>
  <label class="search">${I('f002')}<input placeholder="ابحث عن مادة أو وحدة…" oninput="srch(this.value)"><div class="sres" id="sres" hidden></div></label></div>
  <div class="bside"><div class="bstats"><div data-i="&#xf518;"><span><b data-count="${tot[0]}">٠</b><small>خطوة شرح مبسّطة</small></span></div><div data-i="&#xf059;"><span><b data-count="${tot[1]}">٠</b><small>سؤال مراجعة وامتحان</small></span></div><div data-i="&#xf02d;"><span><b data-count="${CAT.length}">٠</b><small>مادة جاهزة</small></span></div></div></div></div></section>`
}
window.bpar = e => { const r = e.currentTarget.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; $$('.fl', e.currentTarget).forEach((f, i) => f.style.translate = `${x * (14 + i * 6)}px ${y * (14 + i * 6)}px`) };
function counters() { $$('[data-count]').forEach(b => { const n = +b.dataset.count, t0 = performance.now(); const f = t => { const p = Math.min(1, (t - t0) / 1400), v = Math.round(n * (1 - Math.pow(1 - p, 3))); b.textContent = v.toLocaleString('en'); if (p < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) }) }
const stageCard = (s, href) => `<a class="stg ${s.soon ? 'soon' : ''}" href="${href}">${I(s.i)}<h3>${s.n}</h3><small>${s.d}</small></a>`;
const card = (c, href) => `<a class="sj" style="--c:${c.col}" href="${href || `#/s/${c.key}`}"><span class="ic">${I(c.icon)}</span>${!c.steps ? '<span class="chip">مراجعة فقط</span>' : pct(c) ? `<span class="chip">${AR(Math.round(pct(c) * 100))}%</span>` : ''}<h3>${c.name}</h3><small>${c.steps ? `${AR(c.units.length)} وحدات • ${AR(c.steps)} خطوة` : `${AR(c.q)} سؤال`}</small><div class="bar"><u style="width:${pct(c) * 100}%"></u></div></a>`;
function home() {
  const pr = ST.get('prof'), last = ST.get('last'), lc = last && find(last.k);
  const mine = pr ? subsOf(pr.st, pr.g, pr.t) : [];
  shell(`${banner()}<div class="wrap">
   ${lc && last.u != null ? `<section class="sec"><a class="cont" href="#/l/${lc.key}/${last.u}/${last.s}"><span class="ring">${ring(pct(lc))}<b class="ltr">${AR(Math.round(pct(lc) * 100))}%</b></span><div><small>كمّل من حيث وقفت</small><h3>${lc.name}</h3><p>${gradeName(lc)} • ${esc(last.title || '')}</p></div><span class="go">${I('f04b')}</span></a></section>` : ''}
   ${pr ? `<section class="sec"><div class="sh"><h2>موادك</h2><a class="more" href="#/go">${gradeName({ stage: pr.st, grade: pr.g })} • ${termName(pr.t)} — تغيير</a></div>${mine.length ? `<div class="grid">${mine.map(c => card(c)).join('')}</div>` : `<div class="empty">مواد ${termName(pr.t)} لسه بتتجهز — <a href="#/go/${pr.st}/${pr.g}">اختار ترم تاني</a></div>`}</section>` : ''}
   <section class="sec"><div class="sh"><h2>${pr ? 'كل المراحل' : 'اختار مرحلتك الدراسية'}</h2><small>المرحلة ← الصف ← الترم ← المادة</small></div><div class="grid">${STAGES.map(s => stageCard(s, `#/go/${s.k}`)).join('')}</div></section>
   <section class="sec"><div class="sh"><h2>إزاي تذاكر على منهجي؟</h2></div><div class="how"><div>${I('f518')}<span><em>01</em><b>الشرح</b><p>كل وحدة متقسمة لدروس، وكل درس بيتفتح خطوة بخطوة بالصور والأصوات والأمثلة، وفي آخره سؤال سريع.</p></span></div><div>${I('f2f1')}<span><em>02</em><b>المراجعة</b><p>اختبر نفسك بتصحيح فوري، وبطاقات تقلبها، وتوصيل — من آلاف الأسئلة الحقيقية.</p></span></div><div>${I('f5a2')}<span><em>03</em><b>الامتحان والشهادة</b><p>٤٠ سؤال في ٢٠ دقيقة، ونتيجتك وشهادة تقدير باسمك تحمّلها وتشاركها.</p></span></div></div></section>
   <section class="sec"><div class="sh"><h2>الأسئلة الشائعة</h2></div>${faqHtml()}</section>
   <section class="sec"><div class="sh"><h2>من نحن</h2><a class="more" href="#/dev">صفحة المطور</a></div>${founderCard()}</section></div>`, '#/', { foot: 1 }); counters()
}
window.srch = v => { v = v.trim(); const box = $('#sres'); if (!box) return; if (!v) { box.hidden = true; return } const r = CAT.filter(c => (c.name + ' ' + gradeName(c) + ' ' + c.units.map(u => u.t).join(' ')).includes(v)).slice(0, 10); box.hidden = false; box.innerHTML = r.map(c => `<a href="#/s/${c.key}"><i class="fa" style="background:${c.col}">&#x${c.icon};</i><span><b>${c.name}</b><small>${gradeName(c)} • ${termName(c.term)}${c.units.find(u => u.t.includes(v)) ? ' • ' + esc(utitle(c.units.find(u => u.t.includes(v)).t)) : ''}</small></span></a>`).join('') || '<div class="empty" style="padding:16px">مفيش نتايج</div>' };

// ================= picker: stage → grade → term → subject (used by study and exams) =================
function picker(mode, st, g, t) {
  const base = '#/' + mode, isX = mode === 'x', isR = mode === 'rv', S = st && SG(st), root = isX ? 'الامتحانات' : isR ? 'المراجعة' : 'المراحل';
  const title = isX ? 'الامتحانات وشهادات التقدير' : isR ? 'المراجعة الذكية' : 'اختار مسارك التعليمي';
  let head = [], body = '', h1 = title, sub = isX ? 'اختار مرحلتك، والصف، والترم، والمادة — وبعدها اكتب بياناتك وابدأ.' : isR ? 'اختبر نفسك، بطاقات تقلبها، وتوصيل — اختار المادة وابدأ' : 'المرحلة ← الصف ← الترم ← المادة';
  if (!S) { body = `<div class="grid">${STAGES.map(s => stageCard(s, `${base}/${s.k}`)).join('')}</div>` }
  else if (!g) { head = [[base, root], ['', S.n]]; h1 = `المرحلة ${S.n}`; sub = 'اختار صفك'; body = `<div class="grid">${[...Array(S.g)].map((_, i) => { const n = subsOf(st, i + 1).length; return `<a class="stg ${n ? '' : 'soon'}" href="${base}/${st}/${i + 1}"><span class="ord">${AR(i + 1)}</span><h3>الصف ${ORD[i + 1]}</h3><small>${n ? `${AR(n)} مادة` : 'قريبًا'}</small></a>` }).join('')}</div>` }
  else if (!t) { head = [[base, root], [`${base}/${st}`, S.n], ['', `الصف ${ORD[g]}`]]; h1 = gradeName({ stage: st, grade: g }); sub = 'اختار الترم'; body = `<div class="grid">${[1, 2].map(k => { const n = subsOf(st, g, k).length; return `<a class="stg big ${n ? '' : 'soon'}" href="${base}/${st}/${g}/${k}">${I(k === 1 ? 'f185' : 'f186')}<h3>${termName(k)}</h3><small>${n ? `${AR(n)} مادة جاهزة` : 'قريبًا'}</small></a>` }).join('')}</div>` }
  else { if (mode === 'go') ST.set('prof', { st, g: +g, t: +t }); const L = subsOf(st, +g, +t); head = [[base, root], [`${base}/${st}`, S.n], [`${base}/${st}/${g}`, `الصف ${ORD[g]}`], ['', termName(+t)]]; h1 = `${gradeName({ stage: st, grade: +g })} — ${termName(+t)}`; sub = isX ? 'اختار المادة اللي هتمتحن فيها' : isR ? 'اختار المادة اللي هتراجعها' : 'موادك — افتح أي مادة وابدأ'; body = L.length ? `<div class="grid">${L.map(c => card(c, isX ? `#/e/${c.key}` : isR ? `#/r/${c.key}` : null)).join('')}</div>` : '<div class="empty">المواد دي لسه بتتجهز</div>' }
  shell(`<section class="pban"><i class="fa big">&#x${isX ? 'f5a2' : isR ? 'f2f1' : 'f19d'};</i><div class="wrap">${crumbs(head.length ? head : [['', root]])}<h1>${h1}</h1><p>${sub}</p></div></section><div class="wrap">${isX && EX ? `<section class="sec"><a class="cont" href="#/e/${EX.key}/run"><span class="ring">${ring(left() / EX.dur, 62, 7, '#7fd0ff')}<b class="ltr" style="font-size:12px">${mmss(left())}</b></span><div><small>عندك امتحان شغال</small><h3>${EX.c.name}</h3><p>جاوبت ${AR(Object.keys(EX.ans).length)} من ${AR(EX.qs.length)}</p></div><span class="go">${I('f04b')}</span></a></section>` : ''}<section class="sec">${body}</section>${isX && !st ? `<section class="sec"><div class="sh"><h2>نتايجك السابقة</h2><a class="more" href="#/me">الكل</a></div>${hist(4)}</section>` : ''}</div>`, isX ? '#/x' : isR ? '#/rv' : '#/', { foot: 1 })
}

// ================= subject =================
const UNVER = { nursing_g2_t2: 1 };
const unver = k => UNVER[k] ? `<div class="wrap"><div class="empty" style="font-size:13px;opacity:.75">محتوى المادة ده لسه مش متحقق من كتاب الوزارة.</div></div>` : '';
async function subject(key) {
  const c = find(key); if (!c) return home(); shell(spin('بنجهّز المادة…'), '#/');
  const L = await load(key), d = done(key), S = SG(c.stage); document.title = subjTitle(c, L && L.pageTitle);
  const head = `<section class="pban" style="--c1:${c.col};--c2:#12a5f0"><i class="fa big">&#x${c.icon};</i><div class="wrap">${crumbs([[`#/go/${c.stage}`, S.n], [`#/go/${c.stage}/${c.grade}`, `الصف ${ORD[c.grade]}`], [`#/go/${c.stage}/${c.grade}/${c.term}`, termName(c.term)]])}<h1>${c.name}</h1><div class="tags"><span>${I('f19d')} ${gradeName(c)}</span><span>${I('f073')} ${termName(c.term)}</span>${c.steps ? `<span>${I('f5fd')} ${AR(c.units.length)} وحدات</span>` : ''}<span>${I('f059')} ${AR(c.q)} سؤال</span>${L && L.edition ? `<span>${I('f02d')} ${L.edition}</span>` : ''}</div></div></section>`;
  const lastL = ST.get('last'), resume = lastL && lastL.k === key && lastL.u != null ? `#/l/${key}/${lastL.u}/${lastL.s}` : `#/l/${key}/0/0`;
  const acts = `<div class="wrap"><div class="acts">${c.steps ? `<a class="act ${L ? '' : 'off'}" href="${resume}">${I('f518')}<b>${d.size ? 'كمّل الشرح' : 'الشرح'}</b><small>${AR(c.steps)} خطوة</small></a>` : ''}<a class="act ${c.q ? '' : 'off'}" href="#/r/${key}">${I('f2f1')}<b>المراجعة</b><small>${AR(c.q)} سؤال</small></a><a class="act ${c.q ? '' : 'off'}" href="#/e/${key}">${I('f5a2')}<b>الامتحان</b><small>وشهادة تقدير</small></a></div>`;
  if (!L) return shell(head + acts + unver(key) + (window.__lf ? loadFail() : '') + '</div>', '#/', { foot: 1 });
  shell(head + acts + `<section class="sec"><div class="sh"><h2>الوحدات والدروس</h2><small>اضغط على الوحدة تشوف دروسها</small></div><div class="units">${L.units.map((u, i) => {
    let k = 0; const n = u.sections.reduce((a, s) => a + s.steps.length, 0), dn = [...Array(n)].filter((_, j) => d.has(i + '.' + j)).length;
    return `<div class="unit ${i === (lastL && lastL.k === key ? lastL.u : 0) ? 'x' : ''}"><div class="uh" onclick="this.parentNode.classList.toggle('x')"><span class="un">${AR(i + 1)}</span><div><h3>${esc(utitle(u.title))}</h3><small>${AR(u.sections.length)} دروس • ${AR(n)} خطوة • ${AR(dn)} خلصت</small></div><span class="ring">${ring(n ? dn / n : 0, 46, 6, '#0a5bd8', '#e3eefc')}<b class="ltr">${AR(n ? Math.round(dn / n * 100) : 0)}%</b></span></div>
    <div class="ud">${u.description ? `<div class="uds">${esc(u.description)}</div>` : ''}${u.goals ? `<div class="uds"><b>في نهاية هذه الوحدة يتوقع من التلميذ أن:</b><br>${u.goals.map((g, gi) => AR(gi + 1) + '. ' + esc(g)).join('<br>')}</div>` : ''}${u.vid || u.pdf ? `<div class="umedia">${u.vid ? vCard(u.vid, utitle(u.title)) : ''}${u.pdf ? pCard(u.pdf, utitle(u.title)) : ''}</div>` : ''}
    ${u.sections.map((s, j) => { const a = k; k += s.steps.length; const m = s.steps.filter((_, x) => d.has(i + '.' + (a + x))).length; return `<a class="ls ${m === s.steps.length ? 'done' : m ? 'part' : ''}" href="#/l/${key}/${i}/${j}"><s>${m === s.steps.length ? I('f00c') : AR(j + 1)}</s><span><b>${esc(clean(s.title))}</b><small>${AR(s.steps.length)} خطوة${m && m < s.steps.length ? ` • ${AR(m)} اتفتحت` : ''}</small></span><em>${I('f053')}</em></a>` }).join('')}</div></div>` }).join('')}</div></section></div>`, '#/', { foot: 1 })
}

// ================= lesson: one section; steps unlock one by one =================
let AUD = null, LS = null;
function blk(b, st, ctx) {
  const lbl = (i, t) => `<span class="lbl">${I(i)} ${t}</span>`;
  switch (b.t) {
    case 'teach': return `<div class="blk teach">${math(verse(b.html))}${b.img ? `<img class="bx" src="${ROOT + b.img}" onclick="zoom(this)" alt="">` : ''}</div>`;
    case 'audio': { if (!audioOk(b.src)) return ''; const qr = /\/quran\//.test(b.src), ay = qr && (blocksOf(st).map(x => x.html || x.q || x.text || '').join(' ').match(/﴿[^﴾]*﴾/) || [])[0]; return `<div class="blk ${qr ? 'verse' : ''}">${lbl(qr ? 'f66b' : 'f025', qr ? 'الآية الكريمة' : clean(b.label) || 'استمع للشرح')}${ay ? `<div class="vq">${ay}</div>` : ''}${player(b.src)}${qr ? '<div style="font-size:12px;opacity:.7;margin-top:8px;position:relative">بصوت الشيخ المنشاوي • استمع وردّد</div>' : ''}</div>` }
    case 'story': return `<div class="blk story"><span class="em">${b.emoji || '💬'}</span><div class="bub">${verse(b.text)}</div>${b.note ? `<small style="display:block;margin-top:6px;font-weight:700;color:#456">${b.note}</small>` : ''}</div>`;
    case 'chips': { const dual = b.items.every(x => /[a-z]/i.test(x) && /[؀-ۿ]/.test(x)); return `<div class="blk">${b.html ? b.html : lbl('f02b', 'كلمات مهمة')}<div class="kw ${dual ? 'dual' : ''}">${b.items.map(x => { if (!dual) return `<button onclick="this.classList.toggle('on')">${x}</button>`; const m = x.match(/^([^؀-ۿ]+)\s+(.+)$/); return m ? `<button onclick="this.classList.toggle('on')"><span class="ltr" style="font-family:Pop">${m[1]}</span><small>${m[2]}</small></button>` : `<button>${x}</button>` }).join('')}</div></div>` }
    case 'reveal': return `<div class="blk rv">${lbl('f059', 'سؤال')}<div class="qq">${verse(b.q)}</div><button class="btn ghost" onclick="this.parentNode.classList.add('open');buzz();this.remove()">${I('f06e')} اعرض الإجابة</button><div class="ans"><span class="al">${I('f058')} الإجابة</span>${/[✓✗]/.test(b.a) ? '<span style="font-size:11px;font-weight:800;opacity:.65;margin-inline-start:8px">✓ = الإجابة الصحيحة</span>' : ''}<div class="av">${verse(cleanAnswer(b.a))}</div>${b.exp ? `<div class="ex">${I('f0eb')} ${b.exp}</div>` : ''}</div></div>`;
    case 'think': return `<div class="blk think" onclick="this.classList.add('open')">${lbl('f0eb', 'فكّر')}<div>${verse(b.html)}</div></div>`;
    case 'bigex': { const im = b.img ? ROOT + b.img : null; return `<div class="blk bigex">${lbl('f06e', b.g || 'انظر وفكّر')}<div>${math(verse(b.html))}</div>${b.sub ? `<div style="margin-top:6px;font-size:.9em;opacity:.85">${b.sub}</div>` : ''}${im ? `<img class="bx" src="${im}" loading="lazy" decoding="async" onclick="zoom(this)" alt="">` : ''}</div>` }
    case 'nasheed': return `<div class="blk nas">${lbl('f001', 'نشيد')}<div>${(b.lines || []).join('<br>')}</div>${b.note ? `<small style="display:block;margin-top:8px;font-weight:700;color:#456">${b.note}</small>` : ''}</div>`;
    case 'img': return `<figure class="blk fig"><img src="${/^https?:/.test(b.src) ? b.src : ROOT + b.src}" alt="${esc(b.alt || '')}" loading="lazy" onclick="zoom(this)" onerror="this.closest('figure').remove()"><figcaption><b>${I('f03e')} ${b.alt || ''}</b>${b.credit ? `<a href="${b.curl || '#'}" target="_blank" rel="noopener">${b.credit}</a>` : ''}</figcaption><span class="zm">${I('f00e')}</span></figure>`;
    case 'bignum': return `<div class="blk" style="text-align:center"><b class="ltr" style="font-size:64px;color:var(--blue)">${b.num}</b><div style="font-weight:900">${b.word || ''}</div></div>`;
    case 'compare': return `<div class="blk" style="text-align:center;font-size:34px;font-weight:900">${b.left} <span style="color:var(--cyan)">${b.sym}</span> ${b.right}</div>`;
    case 'letter': return `<div class="blk" style="text-align:center"><b style="font-size:90px;color:var(--blue);line-height:1.2">${b.letter}</b><div style="font-weight:900;font-size:22px">${b.word || ''}</div>${b.note ? `<small style="display:block;margin-top:4px;font-weight:700;color:#456">${b.note}</small>` : ''}${(b.forms || []).length ? `<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin:10px 0">${b.forms.map(f => `<span style="border:1px solid #cfe0f5;border-radius:10px;padding:4px 14px;font-size:26px;font-weight:900;color:var(--blue);background:#f4f9ff">${f}</span>`).join('')}</div>` : ''}${(b.words || []).length ? `<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;margin:12px 0">${b.words.map(w => `<div style="border:1px solid #e3eefc;border-radius:14px;padding:8px 16px;min-width:92px;background:#fff"><div style="font-size:30px;line-height:1.3">${w.e || ''}</div><div style="font-weight:900;color:var(--blue)">${w.w || ''}</div></div>`).join('')}</div>` : ''}${(b.snds || []).length ? `<div style="display:flex;flex-direction:column;gap:6px;margin-top:10px">${b.snds.map(s => `<div>${lbl('f025', s[0] || '')}${player(s[1])}</div>`).join('')}</div>` : ''}</div>`;
    case 'objs': return `<div class="blk" style="text-align:center;font-size:40px;letter-spacing:6px">${(b.emoji || '⭐').repeat(Math.min(20, b.n || 1))}</div>`;
    case 'numline': return `<div class="blk" style="text-align:center;direction:ltr;font:22px Pop;letter-spacing:4px">${(b.marks || b.nums || b.items || []).join(' — ')}</div>`;
    case 'objs2': return '';
    default: return b.html || b.text ? `<div class="blk">${math(verse(b.html || b.text))}</div>` : ''
  }
}
const AUDV = '20261206c'; // bump when audio files change so browsers re-download them
const player = src => `<div class="pl" data-src="${src}${src.startsWith(AUDIO_BASE) ? '?v=' + AUDV : ''}"><button class="pbt" onclick="play(this)">${I('f04b')}</button><div class="wv" onclick="seek(event,this)">${[...Array(34)].map((_, i) => `<u style="height:${22 + 70 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * .63))}%"></u>`).join('')}</div><small>0:00</small></div>`;
window.play = btn => { const pl = btn.parentNode, src = pl.dataset.src; if (AUD && AUD.pl === pl) { if (AUD.paused) AUD.play(); else AUD.pause(); return } if (AUD) { AUD.pause(); AUD.pl.querySelector('.pbt').innerHTML = I('f04b') } AUD = new Audio(src); AUD.pl = pl; const U = $$('u', pl), T = $('small', pl), f = s => `${s / 60 | 0}:${String(Math.floor(s % 60)).padStart(2, '0')}`; AUD.ontimeupdate = () => { const p = AUD.currentTime / (AUD.duration || 1); U.forEach((u, i) => u.classList.toggle('on', i / U.length < p)); T.textContent = `${f(AUD.currentTime)} / ${f(AUD.duration || 0)}` }; AUD.onplay = () => btn.innerHTML = I('f04c'); AUD.onpause = AUD.onended = () => btn.innerHTML = I('f04b'); AUD.onerror = () => { T.textContent = 'الصوت مش متاح'; btn.innerHTML = I('f6a9') }; AUD.play().catch(() => { }) };
window.seek = (e, wv) => { const pl = wv.parentNode; if (!AUD || AUD.pl !== pl) return play($('.pbt', pl)); const r = wv.getBoundingClientRect(); AUD.currentTime = (AUD.duration || 0) * (e.clientX - r.left) / r.width };
window.zoom = img => { const z = document.createElement('div'); z.className = 'lb'; z.innerHTML = `<img src="${img.src}"><p>${esc(img.alt)}</p>`; z.onclick = () => z.remove(); document.body.append(z) };
const strip = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/\$[^$]*\$/g, ' ').replace(/\s+/g, ' ').trim();
const blocksOf = st => (st.blocks || []).filter(Boolean);
// سلوتات محتاجة صورة توضيحية فعليًا من كتاب الوزارة — كل واحدة اتأكدت بالعين على الكتاب الكامل (PDF + folio).
// القايمة الكاملة (١٨ حقيقي + ٢٣ إيجابية كاذبة) في media/needsimg.json
const NEEDIMG = new Set([
  'prep/g1/pre_g1_t1_english/u1-l2-s4',
  'primary/g1/pri_g1_t1_math/u1-l14-s2',
  'primary/g1/pri_g1_t1_math/u2-l2-s3',
  'primary/g1/pri_g1_t1_religion/u1-l2-s3',
  'primary/g1/pri_g1_t1_religion/u2-l2-s3',
  'primary/g2/pri_g2_t1_ar/u1-l3-s1',
  'primary/g2/pri_g2_t1_ar/u1-l7-s1',
  'primary/g2/pri_g2_t1_ar/u2-l3-s1',
  'primary/g2/pri_g2_t1_ar/u2-l7-s1',
  'primary/g2/pri_g2_t1_ar/u3-l3-s1',
  'primary/g2/pri_g2_t1_ar/u3-l7-s1',
  'primary/g4/pri_g4_t1_science/u1-l2-s3',
  'primary/g4/pri_g4_t1_science/u2-l3-s2',
  'primary/g4/pri_g4_t1_science/u9-l1-s1',
  'primary/g4/pri_g4_t1_social/u1-l5-s5',
  'primary/g5/pri_g5_t1_science/u5-l2-s5',
  'primary/g5/pri_g5_t1_science/u5-l2-s6',
  'primary/g6/pri_g6_t1_science/u6-l4-s1'
]);
// الكورسات اللي اتفحصت بالكامل؛ أي كورس برّه القايمة دي لسه على القاعدة القديمة (مفيش تغيير غير متحقَّق)
const CLASSIFIED = new Set([
  'prep/g1/pre_g1_t1_english',
  'prep/g2/pre_g2_t1_arabic',
  'prep/g3/pre_g3_t1_arabic',
  'primary/g1/pri_g1_t1_math',
  'primary/g1/pri_g1_t1_religion',
  'primary/g2/pri_g2_t1_ar',
  'primary/g2/pri_g2_t1_religion',
  'primary/g3/pri_g3_t1_religion',
  'primary/g4/pri_g4_t1_ar',
  'primary/g4/pri_g4_t1_math',
  'primary/g4/pri_g4_t1_science',
  'primary/g4/pri_g4_t1_social',
  'primary/g5/pri_g5_t1_ar',
  'primary/g5/pri_g5_t1_religion',
  'primary/g5/pri_g5_t1_science',
  'primary/g6/pri_g6_t1_science'
]);
const legacyNeedImg = st => blocksOf(st).some(b => b.t === 'bigex' && !b.img) || /الشكل|الصورة|لاحظ الصور|انظر/.test(blocksOf(st).map(b => b.html || '').join(' ')) && !blocksOf(st).some(b => b.t === 'img' || b.img);
const needImg = (st, key, slot) => NEEDIMG.has(key + '/' + slot) || (!CLASSIFIED.has(key) && legacyNeedImg(st));
const imgDesc = st => { const B = blocksOf(st); const b = B.find(b => b.t === 'bigex') || B.find(b => /الشكل|الصورة|انظر/.test(b.html || '')) || B.find(b => b.html); const t = strip(b && b.html) || clean(st.title); return t.length > 220 ? t.slice(0, 217) + '…' : t };
const imgSlot = (key, slot, st) => `<figure class="blk imgslot" data-slot="${slot}"><div class="isv"><i class="fa">&#xf03e;</i><span>${I('f544')} مكان صورة توضيحية — يولّدها الذكاء الاصطناعي</span></div><figcaption><b>وصف الصورة</b><p>${esc(imgDesc(st))}</p><code>media/${key}/${slot}.webp</code></figcaption></figure>`;
// ---- in-site viewers: YouTube player + PDF reader in the site's own style
const ytId = u => { const m = String(u || '').match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : null };
const drId = u => { const m = String(u || '').match(/(?:id=|\/d\/)([\w-]{20,})/); return m ? m[1] : null };
const vCard = (u, t) => { const id = ytId(u); return `<button class="vcard" data-v="${esc(u)}" data-t="${esc(t)}" onclick="vOpen(this)"><span class="th">${id ? `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy">` : ''}<span class="pb2">${I('f04b')}</span><em>${I('f144')} فيديو</em></span><span class="vi"><b>فيديو شرح الوحدة</b><small>${esc(t)}</small></span></button>` };
const pCard = (u, t) => `<button class="vcard pdf" data-p="${esc(u)}" data-t="${esc(t)}" onclick="pOpen(this)"><span class="th"><span class="pg"><i></i><i></i><i></i><i></i></span><span class="pb2">${I('f1c1')}</span><em>${I('f1c1')} PDF</em></span><span class="vi"><b>ملف الوحدة PDF</b><small>${esc(t)}</small></span></button>`;
function viewer(kind, title, body, tools) {
  const v = document.createElement('div'); v.className = 'vwr ' + kind; v.innerHTML = `<div class="vbg" onclick="vClose()"></div><div class="vbox"><div class="vtop"><span class="vlg"><img src="img/lg_mark.png" alt=""></span><div class="vtt"><small>${kind === 'yt' ? 'مشغّل منهجي' : 'قارئ منهجي'}</small><b>${esc(title)}</b></div><div class="vtl">${tools}<button onclick="vClose()" title="إغلاق">${I('f00d')}</button></div></div><div class="vstage">${body}</div></div>`;
  document.body.append(v); document.body.classList.add('vopen'); requestAnimationFrame(() => v.classList.add('on'));
}
window.vClose = () => { const v = $('.vwr'); if (!v) return; v.classList.remove('on'); document.body.classList.remove('vopen'); setTimeout(() => v.parentNode && v.parentNode.removeChild(v), 300) };
window.vFull = () => { const e = $('.vwr .vstage'); if (!e) return; if (document.fullscreenElement) document.exitFullscreen(); else (e.requestFullscreen || e.webkitRequestFullscreen || (() => { })).call(e) };
window.vOpen = b => { const u = b.dataset.v, t = b.dataset.t || 'فيديو', id = ytId(u); if (!id) return open(u, '_blank');
  viewer('yt', t, `<div class="vpost" style="background-image:url(https://i.ytimg.com/vi/${id}/maxresdefault.jpg),url(https://i.ytimg.com/vi/${id}/hqdefault.jpg)" onclick="vPlay(this,'${id}')"><span class="vplay">${I('f04b')}</span><span class="vhint">اضغط للتشغيل</span></div>`,
    `<button onclick="vFull()" title="ملء الشاشة">${I('f065')}</button><a href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" title="افتح في يوتيوب">${I('f35d')}</a>`) };
window.vPlay = (el, id) => { el.outerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&playsinline=1&hl=ar" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen title="فيديو"></iframe>` };
window.pOpen = b => { const u = b.dataset.p, t = b.dataset.t || 'ملف PDF', id = drId(u), src = id ? `https://drive.google.com/file/d/${id}/preview` : u, dl = id ? `https://drive.google.com/uc?id=${id}&export=download` : u;
  viewer('pdf', t, `<div class="vload">${I('f1c1')}<span>بنجهّز الملف…</span></div><iframe src="${src}" title="PDF" onload="this.previousElementSibling.remove()"></iframe>`,
    `<button onclick="vFull()" title="ملء الشاشة">${I('f065')}</button><a href="${dl}" target="_blank" rel="noopener" title="تحميل">${I('f019')}</a>`) };
addEventListener('keydown', e => { if (e.key === 'Escape') vClose() });
addEventListener('hashchange', () => vClose());
function stepHtml(n) {
  const { key, u, s, sec, start } = LS, st = sec.steps[n], slot = slotName(u, s, n), im = mediaFile(key, slot, 'img'), au = mediaFile(key, slot, 'aud');
  return `<div class="stp" data-n="${n}"><span class="node">${AR(n + 1)}</span><div class="scard"><div class="sth"><em>خطوة ${AR(n + 1)} <i>من ${AR(LS.n)}</i></em><h2>${esc(clean(st.title))}</h2></div>${im ? `<figure class="blk fig loading"><img src="${im}" alt="${esc(clean(st.title))}" decoding="async"${n === 0 ? ' fetchpriority="high"' : ''} onload="this.closest('figure').classList.remove('loading')" onerror="imgRetry(this)" onclick="zoom(this)"><span class="zm">${I('f00e')}</span></figure>` : needImg(st, key, slot) ? imgSlot(key, slot, st) : ''}${au ? `<div class="blk"><span class="lbl">${I('f025')} استمع للشرح</span>${player(au)}</div>` : ''}${blocksOf(st).map(b => blk(b, st)).join('')}</div></div>`
}
async function lesson(key, u, s) {
  u = +u; s = +s; const c = find(key); if (!c) return home(); if (CACHE[key] === undefined) shell(spin('بنجهّز الدرس…'), '#/', { notab: 1, bare: 1 });
  const L = await load(key); if (!L || !L.units[u] || !L.units[u].sections[s]) return subject(key);
  if (AUD) { AUD.pause(); AUD = null }
  const unit = L.units[u], sec = unit.sections[s], start = unit.sections.slice(0, s).reduce((a, x) => a + x.steps.length, 0), d = done(key);
  let k = 0; while (k < sec.steps.length && d.has(u + '.' + (start + k))) k++; k = Math.max(1, k);
  LS = { key, c, L, u, s, unit, sec, start, k, n: sec.steps.length }; document.title = lessonTitle(sec.title);
  const nxt = s + 1 < unit.sections.length ? [u, s + 1] : u + 1 < L.units.length ? [u + 1, 0] : null, prv = s ? [u, s - 1] : u ? [u - 1, L.units[u - 1].sections.length - 1] : null; LS.nxt = nxt;
  const outline = `<aside class="ol"><div class="oh"><b>${I('f0cb')} دروس المادة</b><button onclick="document.body.classList.remove('ol')">${I('f00d')}</button></div>${L.units.map((un, i) => { let a = 0; return `<div class="ou ${i === u ? 'on x' : ''}"><button onclick="this.parentNode.classList.toggle('x')"><s>${AR(i + 1)}</s>${esc(utitle(un.title))}</button><div class="ols">${un.sections.map((x, j) => { const b = a; a += x.steps.length; const m = x.steps.filter((_, y) => d.has(i + '.' + (b + y))).length; return `<a class="${i === u && j === s ? 'cur' : ''} ${m === x.steps.length ? 'done' : m ? 'part' : ''}" href="#/l/${key}/${i}/${j}"><s>${m === x.steps.length ? I('f00c') : ''}</s>${esc(clean(x.title))}</a>` }).join('')}</div></div>` }).join('')}</aside><div class="olsc" onclick="document.body.classList.remove('ol')"></div>`;
  shell(`<header class="lh"><div class="wrap"><a class="x" href="#/s/${key}" title="رجوع للمادة">${I('f00d')}</a><div class="t"><b>${esc(clean(sec.title))}</b><small>${c.name} • الوحدة ${AR(u + 1)}: ${esc(utitle(unit.title))}</small></div><div class="tools"><button onclick="fsz(-1)" title="تصغير الخط">A-</button><button onclick="fsz(1)" title="تكبير الخط">A+</button><button onclick="aiOpen()" title="المساعد الذكي">${I('f544')}</button><button class="olb" onclick="document.body.classList.add('ol')">${I('f0cb')}<span class="lbl2">الدروس</span></button></div></div><div class="pb"><u id="lpb"></u></div></header>
  <div class="lgrid">${outline}<article class="lbody ${c.sub === 'english' ? 'en' : ''}"><div class="lhero" style="--c1:${c.col}" data-n="${AR(s + 1)}"><small>${I('f5fd')} الوحدة ${AR(u + 1)} • الدرس ${AR(s + 1)} من ${AR(unit.sections.length)}</small><h1>${esc(clean(sec.title))}</h1><div class="meta"><span>${I('f0cb')} ${AR(sec.steps.length)} خطوات</span><span>${I('f017')} حوالي ${AR(Math.max(2, Math.round(sec.steps.length * 1.5)))} دقايق</span>${unit.vid && s === 0 ? `<span><button class="lvid" data-v="${esc(unit.vid)}" data-t="${esc(utitle(unit.title))}" onclick="vOpen(this)">${I('f144')} فيديو الوحدة</button></span>` : ''}</div></div>
  <div class="tl" id="tl">${[...Array(k)].map((_, i) => stepHtml(i)).join('')}</div><div id="tail"></div></article></div>
  <div class="lnav"><div class="in">${prv ? `<a class="btn ghost" href="#/l/${key}/${prv[0]}/${prv[1]}">${I('f054')} السابق</a>` : `<a class="btn ghost" href="#/s/${key}">${I('f054')} المادة</a>`}<button class="btn" id="lgo" onclick="lgo()"></button></div></div>`, '#/', { notab: 1, bare: 1 });
  document.documentElement.style.setProperty('--fs', ST.get('fs', 1));
  setTimeout(() => $$('.fig.loading').forEach(f => f.classList.remove('loading')), 10000);
  lsync(); const ol = $('.ol a.cur'), oc = $('.ol'); if (ol && oc) oc.scrollTop = ol.offsetTop - oc.clientHeight / 2
}
window.fsz = d => { const v = Math.min(1.3, Math.max(.9, +(ST.get('fs', 1) + d * .1).toFixed(1))); ST.set('fs', v); document.documentElement.style.setProperty('--fs', v) };
function lsync() {
  const { key, u, s, k, n, start, sec } = LS; mark(key, [...Array(k)].map((_, i) => u + '.' + (start + i)), { u, s, title: clean(sec.title) });
  $$('.stp').forEach((e, i) => { e.classList.toggle('seen', i < k - 1); e.classList.toggle('cur', i === k - 1 && k < n); if (k === n) e.classList.add('seen') });
  $('#lpb').style.width = (k / n * 100) + '%'; $('#tl').style.setProperty('--tp', (k === n ? 100 : (k - .5) / k * 100) + '%');
  const go = $('#lgo'), tail = $('#tail');
  if (k < n) { go.innerHTML = `كمّل ${I('f063')}`; tail.innerHTML = `<div class="more"><button class="btn" onclick="lgo()">${I('f063')} الخطوة الجاية</button><small>فاضل ${AR(n - k)} من ${AR(n)} خطوات</small></div>${sec.steps.slice(k).map((x, i) => `<div class="lock">${I('f023')} ${AR(k + i + 1)}. ${esc(clean(x.title))}</div>`).join('')}` }
  else { go.innerHTML = LS.nxt ? `${LS.nxt[0] !== LS.u ? 'الوحدة الجاية' : 'الدرس الجاي'} ${I('f053')}` : `يلا نمتحن ${I('f5a2')}`; tail.innerHTML = `<div id="chk"></div>${finish()}`; quick() }
}
window.lgo = () => { if (LS.k < LS.n) { LS.k++; $('#tl').insertAdjacentHTML('beforeend', stepHtml(LS.k - 1)); const e = $$('.stp').pop(); e.classList.add('new'); lsync(); const y = e.getBoundingClientRect().top + scrollY - 90; scrollTo({ top: y, behavior: 'smooth' }) } else location.hash = LS.nxt ? `#/l/${LS.key}/${LS.nxt[0]}/${LS.nxt[1]}` : `#/e/${LS.key}` };
function finish() { const { key, nxt, L, u, s, unit } = LS, end = s === unit.sections.length - 1; return end ? `<div class="fin unit"><div class="md">${I('f559')}</div><small class="ue">الوحدة ${AR(u + 1)} خلصت</small><h3>برافو! خلّصت «${esc(utitle(unit.title))}»</h3><p>${AR(unit.sections.length)} دروس — وقت تختبر نفسك في الوحدة كلها وتاخد شهادة تقدير</p><div class="row"><a class="btn white" href="#/e/${key}" onclick="sessionStorage.mz_exu=${u + 1}">${I('f5a2')} امتحن في الوحدة</a><a class="btn glass" href="#/r/${key}">${I('f2f1')} راجع الوحدة</a></div>` : `<div class="fin"><div class="md">${I('f00c')}</div><h3>برافو! خلّصت الدرس</h3><p>${AR(LS.n)} خطوات اتفتحت — فاضل ${AR(unit.sections.length - s - 1)} ${unit.sections.length - s - 1 === 1 ? 'درس' : 'دروس'} وتمتحن في الوحدة</p>${nxt ? `<a class="nextl" href="#/l/${key}/${nxt[0]}/${nxt[1]}"><span class="go" style="margin:0;background:var(--blue);color:#fff">${I('f053')}</span><span><small>${nxt[0] !== LS.u ? 'الوحدة الجاية' : 'الدرس الجاي'}</small><b>${esc(clean(L.units[nxt[0]].sections[nxt[1]].title))}</b></span></a>` : ''}</div>` }
async function quick() {
  const { key, u, s } = LS, R = await load(key, true), box = $('#chk'); if (!box || !R) return;
  const pool = bank(R).filter(q => q.ch === u + 1 && (q.type === 'mcq' || q.type === 'tf')); if (!pool.length) return;
  const qs = shuffle(pool, (s + 1) * 7919 + u).slice(0, 3); LS.qs = qs;
  box.innerHTML = `<div class="chk"><h3>${I('f0e7')} سؤال سريع</h3><p>اختبر فهمك للوحدة — التصحيح فوري</p>${qs.map((q, i) => `<div class="cq" data-i="${i}"><div class="qt">${AR(i + 1)}. ${verse(q.q_ar)}</div><div class="ops">${opts(q).map((o, j) => `<button onclick="qpick(${i},${j},this)">${esc(stripL(o))}</button>`).join('')}</div></div>`).join('')}</div>`
}
window.qpick = (i, j, b) => { const q = LS.qs[i], o = opts(q), w = b.closest('.cq'); if (w.dataset.d) return; w.dataset.d = 1; const ok = right(q, o[j]); b.classList.add(ok ? 'ok' : 'no'); if (!ok) $$('.ops button', w).forEach((e, x) => right(q, o[x]) && e.classList.add('ok')); buzz(); w.insertAdjacentHTML('beforeend', `<div class="why ${ok ? 'ok' : 'no'}">${ok ? tick() : `<span class="xk">${I('f00d')}</span>`}<div><b>${ok ? 'إجابة صحيحة!' : 'الإجابة الصح:'}</b>${ok ? '' : ` <span class="ra">${esc(ansText(q))}</span>`}${q.exp ? `<small>${I('f0eb')} ${q.exp}</small>` : ''}</div></div>`) };

// ================= revision =================
const norm = s => String(s ?? '').replace(/<[^>]*>/g, '').replace(/[ً-ْـ]/g, '').replace(/^[أابجدهـ]\s*[.)\-]\s*/, '').replace(/[إأآا]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace(/[.،,:؛!؟?\s]+/g, ' ').trim();
const opts = q => q.type === 'tf' ? ['صح', 'خطأ'] : q.options || [];
const stripL = o => String(o).replace(/^[أبجده]\s*[.)\-]\s*/, '');
const ansOf = q => q.a_ar ?? q.a ?? '';
const tfOf = q => typeof q.isCorrect === 'boolean' ? q.isCorrect : ['true','صح','صواب'].includes(String(q.a_ar ?? q.a ?? '').trim().toLowerCase());
const right = (q, o) => q.type === 'tf' ? ((o === 'صح') === tfOf(q)) : (() => { const n = norm(ansOf(q)), u = norm(o); return n === u || (n.split(' ').length > 1 && (' ' + u + ' ').includes(' ' + n + ' ')); })();
const ansText = q => q.type === 'tf' ? (right(q, 'صح') ? 'صح' : 'خطأ') : ansOf(q);
let RS = null;
async function revision(key) {
  const c = find(key); if (!c) return home(); shell(spin('بنجهّز المراجعة…'), '#/rv'); const R = await load(key, true), B = bank(R); document.title = examTitle(c, 'مراجعة');
  const m = ST.get('rmode', 'quiz'), pool = B.filter(q => m === 'cards' ? q.type === 'text' : m === 'match' ? q.type === 'matching' : (q.type === 'mcq' || q.type === 'tf'));
  RS = { key, c, m, pool: shuffle(pool).slice(0, 20), i: 0, ok: 0 }; rq()
}
window.rmode = m => { ST.set('rmode', m); revision(RS.key) };
function rq() {
  const { c, m, pool, i } = RS, q = pool[i], segs = [['quiz', 'f00c', 'اختبر نفسك'], ['cards', 'f2f1', 'بطاقات'], ['match', 'f0c1', 'توصيل']];
  const head = `<div class="qz"><div style="display:flex;align-items:center;gap:12px;margin-bottom:14px"><a class="back" href="#/s/${RS.key}">${I('f054')}</a><div><b style="font-size:18px;font-weight:900">مراجعة ${c.name}</b><div style="font-size:12px;color:var(--mut);font-weight:800">${gradeName(c)} • ${termName(c.term)}</div></div></div><div class="seg" style="margin-bottom:14px">${segs.map(([k, ic, t]) => `<button class="${k === m ? 'on' : ''}" onclick="rmode('${k}')">${I(ic)} ${t}</button>`).join('')}</div>`;
  if (!q) return shell(head + (pool.length ? `<div class="intro"><div class="tr">${I('f091')}</div><h2>خلّصت المراجعة!</h2><p>${m === 'quiz' ? `جاوبت ${AR(RS.ok)} صح من ${AR(pool.length)}` : 'برافو عليك'}</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button class="btn" onclick="revision('${RS.key}')">${I('f2f1')} مراجعة جديدة</button><a class="btn dark" href="#/e/${RS.key}">${I('f5a2')} ادخل الامتحان</a></div></div>` : '<div class="empty">مفيش أسئلة من النوع ده في المادة دي</div>') + '</div>', '#/rv');
  const dots = `<div class="qh"><b>${AR(i + 1)} من ${AR(pool.length)}</b>${m === 'quiz' ? `<span style="font-weight:900;color:var(--good)">${I('f00c')} ${AR(RS.ok)}</span>` : ''}</div><div class="dots">${pool.map((_, j) => `<u class="${j < i ? 'on' : j === i ? 'cur' : ''}"></u>`).join('')}</div>`;
  if (m === 'cards') return shell(head + dots + `<div class="flip qslide" onclick="this.classList.toggle('on')"><div class="in"><div class="f"><small>سؤال</small>${q.passage ? `<div style="font-weight:700;opacity:.85;margin-bottom:8px;font-size:.92em;line-height:1.9">${verse(q.passage)}</div>` : ''}${verse(q.q_ar)}<em>${I('f25a')} اضغط لعرض الإجابة</em></div><div class="b"><small>الإجابة</small>${verse(q.a_ar)}<em style="color:#bfe6ff">${q.exp || ''}</em></div></div></div><div style="display:flex;gap:10px"><button class="btn ghost" style="flex:1" onclick="RS.i++;rq()">${I('f2f1')} لسه</button><button class="btn" style="flex:1" onclick="RS.ok++;RS.i++;rq()">${I('f00c')} حفظتها</button></div></div>`, '#/rv');
  if (m === 'match') { const B = shuffle(q.colB); RS.sel = null; RS.got = 0; return shell(head + dots + `<div class="qcard qslide"><span class="tp">توصيل</span><div>${q.q_ar || 'وصّل كل عنصر بما يناسبه'}</div></div><p class="mhint">${I('f25a')} اضغط على عنصر من اليمين، وبعدين على اللي يناسبه من الشمال</p><div class="mt"><div style="display:grid;gap:10px">${q.colA.map(a => `<button data-a="${a.id}" onclick="mpick(this)">${math(a.text)}</button>`).join('')}</div><div style="display:grid;gap:10px">${B.map(b => `<button data-b="${b.id}" onclick="mpick(this)">${math(b.text)}</button>`).join('')}</div></div><div id="fb" style="margin-top:14px"></div></div>`, '#/rv') }
  shell(head + dots + `<div class="qslide"><div class="qcard"><span class="tp">${q.type === 'tf' ? 'صح أم خطأ' : 'اختر الإجابة'}</span><div>${verse(q.q_ar)}</div></div><div id="ops">${opts(q).map((o, k) => `<button class="op" onclick="rpick(this,${k})"><u>${q.type === 'tf' ? (k ? I('f00d') : I('f00c')) : 'أبجده'[k]}</u>${esc(stripL(o))}</button>`).join('')}</div><div id="fb"></div></div></div>`, '#/rv')
}
window.rpick = (b, k) => { const q = RS.pool[RS.i], o = opts(q), ok = right(q, o[k]); if ($('#ops').dataset.d) return; $('#ops').dataset.d = 1; b.classList.add(ok ? 'ok' : 'no'); if (!ok) $$('#ops .op').forEach((e, j) => right(q, o[j]) && e.classList.add('ok')); if (ok) RS.ok++; buzz(); $('#fb').innerHTML = `<div class="fbk ${ok ? 'ok' : 'no'}">${ok ? tick() : `<span class="xk">${I('f00d')}</span>`}<div><b>${ok ? 'إجابة صحيحة! برافو' : 'مش دي… الإجابة الصح:'}</b>${ok ? '' : `<span class="ra">${esc(ansText(q))}</span>`}${q.exp ? `<small>${I('f0eb')} ${q.exp}</small>` : ''}</div></div><button class="btn" style="width:100%;margin-top:12px" onclick="RS.i++;rq()">التالي ${I('f053')}</button>` };
const MC = ['#0a5bd8', '#12a5f0', '#0b2c74', '#2f7bf0', '#06235c', '#3aa0ff', '#0d7fb8'];
window.mpick = b => { const q = RS.pool[RS.i], A = q.answer || q.answers || {}; if (b.classList.contains('ok')) return; if (b.dataset.a) { $$('.mt [data-a]').forEach(e => e.classList.remove('sel')); b.classList.add('sel'); RS.sel = b; buzz(); return } if (!RS.sel) { b.animate([{ transform: 'scale(1)' }, { transform: 'scale(.96)' }, { transform: 'scale(1)' }], 200); toast('اختار من العمود اليمين الأول'); return } const a = RS.sel.dataset.a;
  if (String(A[a]).trim() === String(b.dataset.b).trim()) { const c = MC[RS.got % MC.length], n = RS.got + 1; [RS.sel, b].forEach(e => { e.classList.add('ok'); e.classList.remove('sel'); e.style.setProperty('--mc', c); e.insertAdjacentHTML('afterbegin', `<em class="pr">${n}</em>`) }); RS.sel = null; buzz(); if (++RS.got === q.colA.length) { RS.ok++; $('#fb').innerHTML = `<div class="fbk ok">${tick()}<div>وصّلت كله صح!${q.exp ? `<small>${q.exp}</small>` : ''}</div></div><button class="btn" style="width:100%;margin-top:12px" onclick="RS.i++;rq()">التالي ${I('f053')}</button>` } }
  else { b.classList.add('bad'); RS.sel.classList.add('bad'); const x = RS.sel; setTimeout(() => { b.classList.remove('bad'); x.classList.remove('bad') }, 450); b.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'translateX(0)' }], 300) } };
const buzz = () => { try { navigator.vibrate && navigator.vibrate(12) } catch (e) { } };
const tick = () => `<svg class="tk" viewBox="0 0 52 52"><circle cx="26" cy="26" r="24"/><path d="M15 27l7 7 15-16"/></svg>`;

// ================= exam: setup (name & details) → run (auto-next, can go back) → review → result + certificate =================
// rules from the site: 40 questions, 20 minutes, out of 50 (text = 2 marks)
const GOVS = ['القاهرة', 'الجيزة', 'الإسكندرية', 'القليوبية', 'الشرقية', 'الدقهلية', 'الغربية', 'المنوفية', 'البحيرة', 'كفر الشيخ', 'دمياط', 'بورسعيد', 'الإسماعيلية', 'السويس', 'الفيوم', 'بني سويف', 'المنيا', 'أسيوط', 'سوهاج', 'قنا', 'الأقصر', 'أسوان', 'البحر الأحمر', 'الوادي الجديد', 'مطروح', 'شمال سيناء', 'جنوب سيناء'];
let EX = (() => { const e = ST.get('exam'); if (!e) return null; e.c = find(e.key); return e.c ? e : null })();
const saveEx = () => { if (EX) { const { c, ...x } = EX; ST.set('exam', x) } else ST.del('exam') };
const left = () => EX ? Math.max(0, Math.round((EX.end - Date.now()) / 1000)) : 0;
const mmss = r => `${String(r / 60 | 0).padStart(2, '0')}:${String(r % 60).padStart(2, '0')}`;
const clock = (r, tot, sz = 62, light) => { const w = 6, R = (sz - w) / 2, C = 2 * Math.PI * R, p = tot ? r / tot : 0; return `<div class="clock ${r < 120 ? 'warn' : ''}" data-clock><svg viewBox="0 0 ${sz} ${sz}"><circle cx="${sz / 2}" cy="${sz / 2}" r="${R}" fill="none" stroke="${light ? 'rgba(255,255,255,.18)' : '#dcecff'}" stroke-width="${w}"/><circle cx="${sz / 2}" cy="${sz / 2}" r="${R}" fill="none" stroke="${r < 120 ? '#e0435a' : light ? '#7fd0ff' : '#0a5bd8'}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - p)}" data-c="${C}"/></svg><b>${mmss(r)}</b></div>` };
async function exSetup(key) {
  const c = find(key); if (!c) return picker('x'); if (EX && EX.key === key) { location.hash = `#/e/${key}/run`; return }
  shell(spin('بنجهّز الامتحان…'), '#/x'); const [L, R] = await Promise.all([load(key), load(key, true)]); document.title = examTitle(c, 'امتحان'); const B = bank(R).filter(q => q.type !== 'matching'), S = SG(c.stage), me = ST.get('me', {});
  const ct = R && R.chaptersTitles, units = L ? L.units : (ct ? (Array.isArray(ct) ? ct.slice(1) : Object.keys(ct).map(k => ct[k])).map(t => ({ title: t })) : []);
  shell(`<section class="pban" style="--c1:${c.col}"><i class="fa big">&#xf5a2;</i><div class="wrap">${crumbs([['#/x', 'الامتحانات'], [`#/x/${c.stage}`, S.n], [`#/x/${c.stage}/${c.grade}`, `الصف ${ORD[c.grade]}`], [`#/x/${c.stage}/${c.grade}/${c.term}`, termName(c.term)]])}<h1>امتحان ${c.name}</h1><div class="tags"><span>${I('f19d')} ${gradeName(c)}</span><span>${I('f073')} ${termName(c.term)}</span><span>${I('f059')} ${AR(B.length)} سؤال في البنك</span></div></div></section>
  <div class="wrap" style="max-width:900px"><div class="exform"><h3>${I('f2bb')} بيانات الطالب</h3><p>البيانات دي بتتكتب على شهادة التقدير — بتتحفظ على جهازك بس.</p>
  <div class="fgrid"><div class="fld full"><label>الاسم ثلاثي <em>*</em></label><input class="inp" id="f_nm" maxlength="40" placeholder="مثال: أحمد محمد علي" value="${esc(me.nm || ST.get('name', ''))}"></div>
  <div class="fld"><label>المدرسة</label><input class="inp" id="f_sc" maxlength="50" placeholder="اسم المدرسة (اختياري)" value="${esc(me.sc || '')}"></div>
  <div class="fld"><label>المحافظة</label><select class="inp" id="f_gv"><option value="">اختار المحافظة (اختياري)</option>${GOVS.map(g => `<option ${me.gv === g ? 'selected' : ''}>${g}</option>`).join('')}</select></div>
  <div class="fld full"><label>الامتحان على</label><select class="inp" id="f_rg" onchange="exQn()"><option value="all">المنهج كله</option>${units.map((u, i) => `<option value="${i + 1}">${esc(clean(u.title).split(/[:：]/)[0])}${utitle(u.title) !== clean(u.title) ? ' — ' + esc(utitle(u.title)) : ''}</option>`).join('')}</select></div></div>
  <div class="rules"><div>${I('f059')}<b id="exqn">${AR(Math.min(40, B.length))}</b><small>سؤال</small></div><div>${I('f2f2')}<b>${AR(20)}</b><small>دقيقة</small></div><div>${I('f5a2')}<b>${AR(50)}</b><small>الدرجة النهائية</small></div><div>${I('f559')}<b>${AR(25)}+</b><small>للشهادة</small></div></div>
  <p style="color:var(--mut);font-weight:700;font-size:13.5px;line-height:1.9;margin-bottom:14px">${I('f05a')} أول ما تختار الإجابة بننقلك للسؤال اللي بعده تلقائي، وتقدر ترجع لأي سؤال تعدّله قبل التسليم. لو خرجت من الامتحان الوقت بيفضل يعد وهيظهرلك إشعار ترجع منه.</p>
  ${EX ? `<p style="background:#fff0f2;color:#a3162b;border-radius:16px;padding:10px 14px;font-weight:800;margin-bottom:12px">${I('f071')} عندك امتحان ${EX.c.name} شغال — لو بدأت ده هيتلغي.</p>` : ''}
  <button class="btn" style="width:100%;height:58px;font-size:18px" onclick="exStart('${key}')">${I('f04b')} ابدأ الامتحان</button></div></div>`, '#/x', { foot: 1 }); EXB = { key, B }; const xu = sessionStorage.mz_exu; if (xu && $('#f_rg option[value="' + xu + '"]')) $('#f_rg').value = xu; delete sessionStorage.mz_exu
}
let EXB = null;
window.exQn = () => { const rg = $('#f_rg').value; let pool = EXB.B.filter(q => rg === 'all' || q.ch === rg); if (pool.length < 10) pool = EXB.B; const el = $('#exqn'); if (el) el.textContent = AR(Math.min(40, pool.length)) };
window.exStart = key => {
  const nm = $('#f_nm').value.trim().replace(/\s+/g, ' '); if (nm.length < 3 || !/[؀-ۿa-z]/i.test(nm)) { $('#f_nm').focus(); $('#f_nm').style.boxShadow = 'inset 0 0 0 3px #e0435a'; toast('اكتب اسمك عشان يتكتب على الشهادة'); return }
  const me = { nm, sc: $('#f_sc').value.trim(), gv: $('#f_gv').value }; ST.set('me', me); ST.set('name', nm.split(' ')[0]);
  const rg = $('#f_rg').value; let pool = EXB.B.filter(q => rg === 'all' || q.ch == rg); if (pool.length < 10) pool = EXB.B;
  const qs = shuffle(pool).slice(0, 40).map(q => ({ ...q, options: q.type === 'mcq' ? q.options : undefined }));
  EX = { key, c: find(key), ...me, rg, qs, i: 0, ans: {}, dur: 20 * 60, start: Date.now(), end: Date.now() + 20 * 60e3 }; saveEx(); location.hash = `#/e/${key}/run`
};
let DIR = 1;
function exRun(key) {
  if (!EX || EX.key !== key) return exSetup(key); document.body.classList.add('exon');
  const q = EX.qs[EX.i], a = EX.ans[EX.i], n = EX.qs.length, nA = Object.keys(EX.ans).filter(k => EX.ans[k] !== '' && EX.ans[k] != null).length;
  shell(`<div class="exrun"><div class="exbar"><div class="r"><a class="back" href="#/" title="خروج مؤقت — الامتحان هيفضل شغال">${I('f00d')}</a><div class="tt"><b>امتحان ${EX.c.name}</b><small>${esc(EX.nm)} • جاوبت ${AR(nA)} من ${AR(n)}</small></div>${clock(left(), EX.dur)}</div><div class="qmap" id="qmap">${EX.qs.map((_, j) => `<button class="${j === EX.i ? 'c' : ''} ${EX.ans[j] != null && EX.ans[j] !== '' ? 'a' : ''}" onclick="exGo(${j})">${AR(j + 1)}</button>`).join('')}</div></div>
  <div class="qstage"><div class="qslide ${DIR < 0 ? 'rev' : ''}" id="qs"><div class="qnum"><span>${AR(EX.i + 1)}/${AR(n)}</span>${{ mcq: 'اختر الإجابة الصحيحة', tf: 'صح أم خطأ', text: 'أكمل' }[q.type] || 'أجب'}<em>${q.type === 'text' ? 'درجتين' : 'درجة'}</em></div><div class="auto" id="auto"><u></u></div><div class="qcard">${verse(q.q_ar)}</div>
  ${q.type === 'text' ? `<input class="inp" id="tans" placeholder="اكتب إجابتك هنا…" value="${esc(a ?? '')}" oninput="EX.ans[EX.i]=this.value;saveEx()" onkeydown="if(event.key==='Enter')exGo(EX.i+1)">` : opts(q).map((o, k) => `<button class="op ${a === k ? 'sel' : ''}" onclick="exPick(${k},this,event)"><u>${q.type === 'tf' ? (k ? I('f00d') : I('f00c')) : 'أبجده'[k]}</u>${esc(stripL(o))}</button>`).join('')}</div></div></div>
  <div class="exnav"><div class="in"><button class="btn ghost" onclick="exGo(EX.i-1)" ${EX.i ? '' : 'disabled style="opacity:.4"'}>${I('f054')} السابق</button>${EX.i + 1 < n ? `<button class="btn" onclick="exGo(EX.i+1)">${a != null && a !== '' ? 'التالي' : 'تخطّي'} ${I('f053')}</button>` : `<button class="btn dark" onclick="location.hash='#/e/${key}/review'">${I('f00c')} راجع وسلّم</button>`}</div></div>`, '#/x', { notab: 1, bare: 1 });
  const c = $('#qmap .c'); if (c) c.scrollIntoView({ inline: 'center', block: 'nearest' }); if (q.type === 'text') setTimeout(() => $('#tans') && $('#tans').focus({ preventScroll: true }), 300)
}
window.exPick = (k, b, e) => {
  if (EX.lock) return; EX.ans[EX.i] = k; saveEx(); $$('.op').forEach(x => x.classList.remove('sel')); b.classList.add('sel');
  const r = b.getBoundingClientRect(), rp = document.createElement('i'), sz = Math.max(r.width, r.height); rp.className = 'rip'; rp.style.cssText = `width:${sz}px;height:${sz}px;left:${(e ? e.clientX : r.left + r.width / 2) - r.left - sz / 2}px;top:${(e ? e.clientY : r.top + r.height / 2) - r.top - sz / 2}px`; b.append(rp);
  const m = $(`#qmap button:nth-child(${EX.i + 1})`); if (m) m.classList.add('a');
  EX.lock = 1; $('#auto').classList.add('go'); setTimeout(() => { EX.lock = 0; const n = EX.qs.length; if (EX.i + 1 >= n) { location.hash = `#/e/${EX.key}/review`; return } let j = EX.i + 1; exGo(j) }, 600)
};
window.exGo = j => { if (!EX) return; j = Math.max(0, Math.min(EX.qs.length - 1, j)); if (j === EX.i && $('#qs')) return; DIR = j > EX.i ? 1 : -1; const s = $('#qs'); EX.i = j; saveEx(); if (s) { s.classList.add('out'); s.style.setProperty('--d', DIR); setTimeout(() => exRun(EX.key), 180) } else exRun(EX.key) };
function exReview(key) {
  if (!EX || EX.key !== key) return exSetup(key); const n = EX.qs.length, emp = EX.qs.map((_, j) => EX.ans[j] == null || EX.ans[j] === '').filter(Boolean).length;
  shell(`<div class="exrun"><div class="exbar"><div class="r"><a class="back" href="#/e/${key}/run">${I('f054')}</a><div class="tt"><b>راجع إجاباتك قبل التسليم</b><small>${EX.c.name}</small></div>${clock(left(), EX.dur)}</div></div>
  <div class="intro" style="margin-top:10px"><div class="tr">${I('f46c')}</div><h2>${emp ? `فاضل ${AR(emp)} سؤال من غير إجابة` : 'جاوبت على كل الأسئلة 👏'}</h2><p>اضغط على أي رقم ترجع للسؤال وتعدّله</p>
  <div class="legend" style="justify-content:center"><span><u style="background:var(--blue)"></u> متجاوب</span><span><u style="box-shadow:inset 0 0 0 2px var(--bad)"></u> من غير إجابة</span></div>
  <div class="rvgrid">${EX.qs.map((_, j) => `<button class="${EX.ans[j] == null || EX.ans[j] === '' ? 'e' : 'a'}" onclick="EX.i=${j};saveEx();location.hash='#/e/${key}/run'">${AR(j + 1)}</button>`).join('')}</div>
  <button class="btn dark" style="width:100%;height:58px;font-size:18px" onclick="exFinish()">${I('f1d8')} سلّم الامتحان</button></div></div>`, '#/x', { notab: 1, bare: 1 })
}
window.exFinish = auto => {
  if (!EX) return; let s = 0, tot = 0, g = 0, w = 0, sk = 0;
  const items = EX.qs.map((q, j) => { const p = q.type === 'text' ? 2 : 1, a = EX.ans[j], emp = a == null || a === ''; const ok = !emp && (q.type === 'text' ? (norm(a) && (norm(a) === norm(q.a_ar) || norm(q.a_ar).includes(norm(a)) && norm(a).length > 2)) : right(q, opts(q)[a])); tot += p; if (ok) { s += p; g++ } else if (emp) sk++; else w++; return { q: q.q_ar, t: q.type, y: emp ? null : q.type === 'text' ? a : stripL(opts(q)[a]), r: ansText(q), e: q.exp || '', ok: !!ok } });
  const sc = Math.round(s / tot * 50), rec = { id: Date.now().toString(36), key: EX.key, nm: EX.nm, sc: EX.sc, gv: EX.gv, score: sc, g, w, sk, n: EX.qs.length, secs: Math.round((Math.min(Date.now(), EX.end) - EX.start) / 1000), date: Date.now(), items };
  const H = ST.get('results', []); H.unshift(rec); H.forEach((r, i) => { if (i > 9) delete r.items }); ST.set('results', H.slice(0, 40));
  EX = null; saveEx(); document.body.classList.remove('exon'); $$('.exfloat').forEach(x => x.remove()); if (auto) toast(`${I('f2f2')} الوقت خلص — اتسلّم الامتحان تلقائي`); location.hash = `#/res/${rec.id}`
};
// global ticking: clocks everywhere + the floating "exam running" notice
// motion: staggered scroll reveal + count-up numbers + tab bounce + press ripple
let MIO = null;
function motion() {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const els = $$('main .sh, main .rvl, main .grid > *, main .hist a, main .pst > div, main .mst > div, main .mtiles > *, main .stg, main .act, main .how > div, main .unit, main .faq details, main .founder, main .rules > div');
  if (MIO) MIO.disconnect();
  MIO = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; const t = e.target; MIO.unobserve(t); t.classList.add('in'); $$('[data-cnt]', t).forEach(countUp) }), { rootMargin: '0px 0px -6% 0px' });
  let i = 0, top = -1; els.forEach(e => { if (e.closest('.lgrid') || e.classList.contains('mo')) return; const y = Math.round(e.getBoundingClientRect().top); if (Math.abs(y - top) > 4) { top = y; i = 0 } e.classList.add('mo'); e.style.setProperty('--d', Math.min(i++, 8) * 60 + 'ms'); MIO.observe(e) });
  const t = $('.tabbar a.on'); if (t) t.classList.add('pop');
}
function countUp(el) { if (el.dataset.done) return; el.dataset.done = 1; const n = +el.dataset.cnt, t0 = performance.now(), D = 1000; const f = now => { const p = Math.min(1, (now - t0) / D); el.textContent = AR(Math.round(n * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(f) }; requestAnimationFrame(f) }
document.addEventListener('pointerdown', e => { const b = e.target.closest('.btn, .sj, .mt2, .op, .ops button, .mt button, .tabbar a'); if (!b) return; const r = b.getBoundingClientRect(), w = document.createElement('span'); w.className = 'rip'; w.style.left = (e.clientX - r.left) + 'px'; w.style.top = (e.clientY - r.top) + 'px'; b.appendChild(w); setTimeout(() => w.parentNode && w.parentNode.removeChild(w), 650) }, { passive: true });
function exFloat() {
  const on = EX && !/^#\/e\/[^]*\/(run|review)$/.test(location.hash); let f = $('.exfloat');
  if (!on) { if (f) f.remove(); return }
  if (!f) { f = document.createElement('a'); f.className = 'exfloat'; document.body.append(f) }
  f.href = `#/e/${EX.key}/run`; const r = left(); f.classList.toggle('warn', r < 120);
  f.innerHTML = `<span class="lv"></span>${clock(r, EX.dur, 54, 1)}<span><small>امتحان شغال — الوقت بيعد</small><strong>${EX.c.name} • ${AR(Object.keys(EX.ans).length)}/${AR(EX.qs.length)}</strong></span><span class="go">${I('f04b')}</span>`
}
setInterval(() => { if (!EX) return; const r = left(); $$('[data-clock]').forEach(cl => { if (cl.closest('.exfloat')) return; const c = $('circle[data-c]', cl), C = +c.dataset.c; c.setAttribute('stroke-dashoffset', C * (1 - r / EX.dur)); cl.classList.toggle('warn', r < 120); if (r < 120) c.setAttribute('stroke', '#e0435a'); $('b', cl).textContent = mmss(r) }); exFloat(); if (!r) exFinish(1) }, 1000);
// ---------- result + certificate ----------
const level = s => s >= 45 ? 'امتياز' : s >= 38 ? 'جيد جدًا' : s >= 32 ? 'جيد' : s >= 25 ? 'مقبول' : 'محتاج مراجعة';
const fdate = t => new Date(t).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' });
function result(id) {
  const H = ST.get('results', []), r = H.find(x => x.id === id); if (!r) return picker('x'); const c = find(r.key); if (!c) return home();
  const pass = r.score >= 25, R = 85, C = 2 * Math.PI * R;
  shell(`<section class="pban" style="--c1:${pass ? '#0a5bd8' : '#9b1730'};--c2:${pass ? '#12a5f0' : '#e0435a'}"><i class="fa big">&#x${pass ? 'f091' : 'f2f1'};</i><div class="wrap">${crumbs([['#/x', 'الامتحانات'], ['', 'النتيجة']])}<h1>${pass ? `مبروك يا ${esc(r.nm.split(' ')[0])}! 🎉` : `ولا يهمك يا ${esc(r.nm.split(' ')[0])}`}</h1><p>امتحان ${c.name} • ${gradeName(c)} • ${termName(c.term)}</p></div></section>
  <div class="res"><div class="score"><div class="sring"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="${R}" fill="none" stroke="#e8f1fd" stroke-width="16"/><circle class="v" cx="100" cy="100" r="${R}" fill="none" stroke="url(#sg)" stroke-width="16" stroke-linecap="round" stroke-dasharray="0 ${C}" data-to="${C * r.score / 50} ${C}"/><defs><linearGradient id="sg"><stop offset="0" stop-color="${pass ? '#12a5f0' : '#e0435a'}"/><stop offset="1" stop-color="${pass ? '#0a5bd8' : '#9b1730'}"/></linearGradient></defs></svg><div><b data-count="${r.score}">٠</b><small>من ٥٠ درجة</small></div></div>
  <div class="lvl ${pass ? '' : 'low'}">${I(pass ? 'f005' : 'f2f1')} ${level(r.score)}</div>
  <div class="rstats"><div class="g"><b>${AR(r.g)}</b><small>سؤال صح</small></div><div class="w"><b>${AR(r.w)}</b><small>سؤال غلط</small></div><div class="s"><b>${AR(r.sk)}</b><small>سؤال متروك</small></div><div><b>${AR(mmss(r.secs))}</b><small>الوقت</small></div></div></div>
  ${pass ? `<div class="certbox" id="cert">${certSvg(r, c)}</div><div class="racts"><button class="btn" onclick="certPng('${r.id}')">${I('f019')} حمّل الشهادة صورة</button><button class="btn ghost" onclick="print()">${I('f02f')} اطبع / PDF</button>${navigator.share ? `<button class="btn dark" onclick="certShare('${r.id}')">${I('f1e0')} شارك</button>` : ''}</div>` : `<div class="intro" style="margin:18px 0"><div class="tr">${I('f559')}</div><h2>الشهادة بتطلع من ٢٥ درجة</h2><p>راجع الأسئلة اللي غلطت فيها تحت، وجرّب تاني — إنت قدها!</p></div>`}
  <div class="racts"><a class="btn" href="#/e/${r.key}">${I('f2f1')} امتحان جديد</a><a class="btn ghost" href="#/r/${r.key}">${I('f02d')} راجع المادة</a><a class="btn ghost" href="#/s/${r.key}">${I('f518')} الشرح</a></div>
  ${r.items ? `<section class="sec"><div class="sh"><h2>مراجعة الإجابات</h2><div class="mfilter" style="margin:0"><button class="on" onclick="wf(this,'x')">الغلط والمتروك</button><button onclick="wf(this,'all')">الكل</button></div></div><div class="wrong" id="wl">${r.items.every(x => x.ok) ? '<div class="empty">كل إجاباتك صح 👏 — اضغط «الكل» تشوف الأسئلة</div>' : ''}${r.items.map((it, i) => `<div class="wq" data-ok="${it.ok ? 1 : 0}" ${it.ok ? 'hidden' : ''}><div class="h"><span class="${it.ok ? 'k' : it.y == null ? 's' : 'x'}">${it.ok ? 'صح' : it.y == null ? 'متروك' : 'غلط'}</span>سؤال ${AR(i + 1)}</div><div class="qt">${verse(it.q)}</div>${it.y != null && !it.ok ? `<div class="ya">إجابتك: ${esc(it.y)}</div>` : ''}<div class="ra">الإجابة الصح: ${esc(it.r)}</div>${it.e ? `<div class="ex">${it.e}</div>` : ''}</div>`).join('')}</div></section>` : ''}</div>`, '#/x', { foot: 1 });
  requestAnimationFrame(() => setTimeout(() => { const v = $('.sring .v'); if (v) v.setAttribute('stroke-dasharray', v.dataset.to); counters() }, 120)); if (r.score >= 45 && Date.now() - r.date < 15000) confetti()
}
window.wf = (b, m) => { $$('.mfilter button').forEach(x => x.classList.toggle('on', x === b)); $$('#wl .wq').forEach(e => e.hidden = m !== 'all' && e.dataset.ok === '1') };
function certSvg(r, c) {
  const W = 1600, H = 1130, cx = 1010, nm = r.nm, nfs = Math.min(104, Math.round(1500 / Math.max(8, nm.length * 1.05))), hon = r.score >= 45, no = 'MNH-' + new Date(r.date).getFullYear() + '-' + r.id.toUpperCase().slice(-6);
  const t = (x, y, s, w, f, txt, ex = '') => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${w}" fill="${f}" text-anchor="middle" direction="rtl" font-family="Num, Cairo" ${ex}>${esc(txt)}</text>`;
  const corner = (x, y, sx, sy) => `<path transform="translate(${x} ${y}) scale(${sx} ${sy})" d="M0 70V18Q0 0 18 0H70M14 70V30Q14 14 30 14H70" fill="none" stroke="url(#cb)" stroke-width="5" stroke-linecap="round"/><circle transform="translate(${x} ${y}) scale(${sx} ${sy})" cx="34" cy="34" r="6" fill="#12a5f0"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" id="certsvg">
<defs><linearGradient id="cn" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#071431"/><stop offset=".6" stop-color="#0b2c74"/><stop offset="1" stop-color="#0a5bd8"/></linearGradient>
<linearGradient id="cb" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0a5bd8"/><stop offset="1" stop-color="#12a5f0"/></linearGradient>
<radialGradient id="cs" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#7fd0ff"/><stop offset=".55" stop-color="#12a5f0"/><stop offset="1" stop-color="#0a5bd8"/></radialGradient>
<pattern id="gu" width="60" height="30" patternUnits="userSpaceOnUse"><path d="M0 15Q15 0 30 15T60 15" fill="none" stroke="#0a5bd8" stroke-opacity=".055" stroke-width="1.6"/><path d="M0 25Q15 10 30 25T60 25" fill="none" stroke="#12a5f0" stroke-opacity=".04" stroke-width="1.2"/></pattern>
<pattern id="dt" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.6" fill="#fff" fill-opacity=".1"/></pattern>
<path id="sp" d="M210 620m-118 0a118 118 0 1 1 236 0a118 118 0 1 1-236 0"/></defs>
<rect width="${W}" height="${H}" fill="#fff"/><rect width="${W}" height="${H}" fill="url(#gu)"/>
<path d="M0 0H392C452 260 362 720 438 1130H0Z" fill="url(#cn)"/><path d="M0 0H392C452 260 362 720 438 1130H0Z" fill="url(#dt)"/>
<path d="M392 0C452 260 362 720 438 1130" fill="none" stroke="url(#cb)" stroke-width="10"/><path d="M414 0C474 260 384 720 460 1130" fill="none" stroke="#7fd0ff" stroke-width="2" stroke-opacity=".7"/>
<rect x="105" y="66" width="210" height="160" rx="34" fill="#fff"/><image href="img/lg_mark.png" x="125" y="80" width="170" height="132" preserveAspectRatio="xMidYMid meet"/>
${t(210, 290, 40, 900, '#fff', 'منصة منهجي')}<text x="210" y="330" font-size="19" fill="#7fd0ff" text-anchor="middle" font-family="Pop" letter-spacing="5">MANHAAJI.COM</text>
<circle cx="210" cy="620" r="168" fill="none" stroke="#7fd0ff" stroke-opacity=".35" stroke-width="2" stroke-dasharray="4 10"/>
<circle cx="210" cy="620" r="150" fill="url(#cs)"/><circle cx="210" cy="620" r="100" fill="#071431" fill-opacity=".25"/>
<text font-size="21" font-weight="800" fill="#fff" font-family="Cairo" letter-spacing="1"><textPath href="#sp" startOffset="0">★ منصة منهجي التعليمية ★ شهادة معتمدة ★ MANHAAJI ★ ${esc(level(r.score))} ★</textPath></text>
<text x="210" y="640" font-size="92" font-weight="900" fill="#fff" text-anchor="middle" font-family="Pop">${AR(r.score)}</text>${t(210, 685, 26, 800, '#dff3ff', 'من ٥٠ درجة')}
<rect x="80" y="808" width="260" height="62" rx="31" fill="#fff"/>${t(210, 850, 30, 900, '#0a5bd8', level(r.score))}
${t(210, 945, 20, 700, '#9fc3ee', 'تاريخ الإصدار')}${t(210, 980, 25, 800, '#fff', fdate(r.date))}<text x="210" y="1040" font-size="17" fill="#7fd0ff" text-anchor="middle" font-family="Pop" letter-spacing="2">${no}</text>
<rect x="490" y="48" width="1062" height="1034" rx="26" fill="none" stroke="#dcecff" stroke-width="3"/><rect x="510" y="68" width="1022" height="994" rx="18" fill="none" stroke="#12a5f0" stroke-opacity=".5" stroke-width="1.4"/>
${corner(526, 84, 1, 1)}${corner(1516, 84, -1, 1)}${corner(526, 1046, 1, -1)}${corner(1516, 1046, -1, -1)}
${hon ? `<g transform="translate(1390 92)"><path d="M0 0H110V150L55 120L0 150Z" fill="url(#cb)"/>${t(55, 62, 24, 900, '#fff', 'مرتبة')}${t(55, 95, 24, 900, '#fff', 'التفوق')}</g>` : ''}
${t(cx, 228, 104, 900, 'url(#cb)', 'شهادة تقدير')}<text x="${cx}" y="290" font-size="24" fill="#6c82a8" text-anchor="middle" font-family="Pop" letter-spacing="11">CERTIFICATE OF ACHIEVEMENT</text>
<path d="M${cx - 230} 330H${cx - 26}M${cx + 26} 330H${cx + 230}" stroke="url(#cb)" stroke-width="3" stroke-linecap="round"/><rect x="${cx - 13}" y="317" width="26" height="26" transform="rotate(45 ${cx} 330)" fill="#12a5f0"/>
${t(cx, 410, 32, 700, '#40557d', 'تتشرف منصة منهجي بمنح هذه الشهادة إلى')}
<text x="${cx}" y="525" font-size="${nfs}" fill="#071431" text-anchor="middle" direction="rtl" font-family="Aref Ruqaa, Cairo" font-weight="700">${esc(nm)}</text>
<path d="M${cx - 300} 568Q${cx} 548 ${cx + 300} 568" fill="none" stroke="url(#cb)" stroke-width="4" stroke-linecap="round"/>
${t(cx, 650, 34, 800, '#071431', `تقديرًا لاجتيازه امتحان ${c.name} بنجاح`)}
${t(cx, 708, 30, 800, '#0a5bd8', `${gradeName(c)} — ${termName(c.term)}`)}
${t(cx, 764, 30, 700, '#071431', `وحصوله على ${AR(r.score)} من ${AR(50)} درجة بتقدير «${level(r.score)}»`)}
${r.sc || r.gv ? t(cx, 818, 24, 700, '#6c82a8', [r.sc, r.gv].filter(Boolean).join(' — ')) : ''}
${t(cx, 868, 22, 700, '#6c82a8', 'متمنين له دوام التفوق والنجاح')}
<text x="1370" y="975" font-size="58" fill="#071431" text-anchor="middle" font-family="Aref Ruqaa, Cairo" font-weight="700">مازن خالد</text>
<path d="M1230 995H1510" stroke="#071431" stroke-width="2"/>${t(1370, 1032, 22, 800, '#6c82a8', 'المؤسس والمدير التنفيذي')}
<g transform="translate(650 960)"><circle r="56" fill="none" stroke="url(#cb)" stroke-width="4"/><circle r="44" fill="#eef5ff"/><text y="14" font-size="40" font-family="FA" font-weight="900" fill="#0a5bd8" text-anchor="middle">&#xf5a2;</text></g>
${t(820, 958, 22, 900, '#071431', 'منصة منهجي التعليمية')}<text x="820" y="992" font-size="19" fill="#0a5bd8" text-anchor="middle" font-family="Pop">manhaaji.com</text>
</svg>`
}
// PNG export: embed the fonts + logo into the SVG, draw it on a canvas
const b64 = async url => { const b = await (await fetch(url)).blob(); return await new Promise(ok => { const f = new FileReader(); f.onload = () => ok(f.result); f.readAsDataURL(b) }) };
let FONTCSS = null;
async function fontCss() {
  if (FONTCSS) return FONTCSS; let css = `@font-face{font-family:Cairo;src:url(${await b64('fonts/Cairo.ttf')});font-weight:200 1000}@font-face{font-family:Pop;src:url(${await b64('fonts/Poppins-Bold.ttf')})}@font-face{font-family:Num;src:url(${await b64('fonts/Poppins-Bold.ttf')});unicode-range:U+0025,U+002B-002F,U+0030-0039,U+003A}@font-face{font-family:FA;src:url(${await b64('fonts/fa.woff2')});font-weight:900}`;
  try { const g = await (await fetch('https://fonts.googleapis.com/css2?family=Aref+Ruqaa:wght@700&display=swap')).text(); for (const m of g.matchAll(/@font-face\s*{[^}]*}/g)) { const u = m[0].match(/url\((https:[^)]+)\)/); if (u) css += m[0].replace(u[1], await b64(u[1])) } } catch (e) { }
  return FONTCSS = css
}
async function certBlob(id) {
  toast(`${I('f110')} بنجهّز الشهادة…`); const svg = $('#certsvg').cloneNode(true); svg.setAttribute('width', 2400); svg.setAttribute('height', 1695);
  const st = document.createElementNS('http://www.w3.org/2000/svg', 'style'); st.textContent = await fontCss(); svg.prepend(st);
  const im = svg.querySelector('image'); im.setAttribute('href', await b64('img/lg_mark.png'));
  const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg)), img = new Image(); img.src = url; await img.decode(); await new Promise(r => setTimeout(r, 120));
  const cv = document.createElement('canvas'); cv.width = 2400; cv.height = 1695; const x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 2400, 1695); x.drawImage(img, 0, 0, 2400, 1695);
  return await new Promise(ok => cv.toBlob(ok, 'image/png'))
}
window.certPng = async id => { try { const b = await certBlob(id), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = `شهادة-منهجي-${id}.png`; a.click(); toast(`${I('f00c')} الشهادة اتحفظت`) } catch (e) { toast('حصلت مشكلة — جرّب «اطبع / PDF»') } };
window.certShare = async id => { try { const b = await certBlob(id), f = new File([b], 'manhaji-certificate.png', { type: 'image/png' }); await navigator.share({ files: [f], title: 'شهادة تقدير من منصة منهجي', text: 'شهادتي من منصة منهجي 🎓 manhaaji.com' }) } catch (e) { } };
function confetti() { const cv = document.createElement('canvas'); cv.className = 'confetti'; cv.width = innerWidth; cv.height = innerHeight; document.body.append(cv); const x = cv.getContext('2d'), C = ['#0a5bd8', '#12a5f0', '#7fd0ff', '#071431', '#ffffff'], P = [...Array(160)].map(() => ({ x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * .5, v: 2 + Math.random() * 4, a: Math.random() * 6, s: 6 + Math.random() * 8, c: C[Math.random() * 5 | 0], w: Math.random() * .2 - .1 })); let t = 0; const f = () => { x.clearRect(0, 0, cv.width, cv.height); P.forEach(p => { p.y += p.v; p.x += Math.sin(p.a += .05) * 1.5; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore() }); if (++t < 220) requestAnimationFrame(f); else cv.remove() }; f() }

// ================= progress, more, developer =================
const hist = n => { const H = ST.get('results', []).filter(r => find(r.key)).slice(0, n); return H.length ? `<div class="hist">${H.map(r => { const c = find(r.key); return `<a href="#/res/${r.id}"><span class="sc ${r.score >= 25 ? 'hi' : ''}">${AR(r.score)}/${AR(50)}</span><span><b>${c.name} — ${level(r.score)}</b><small>${gradeName(c)} • ${fdate(r.date)}</small></span><span class="go" style="width:38px;height:38px;background:var(--off)">${I('f053')}</span></a>` }).join('')}</div>` : '<div class="empty">لسه ما امتحنتش — ادخل «الامتحانات» وجرّب</div>' };
function me() {
  const all = CAT.filter(c => done(c.key).size), steps = all.reduce((a, c) => a + done(c.key).size, 0), H = ST.get('results', []), best = H.reduce((a, r) => Math.max(a, r.score), 0), m = ST.get('me', {});
  shell(`<section class="pban"><i class="fa big">&#xf201;</i><div class="wrap">${crumbs([['', 'تقدّمي']])}<h1>${m.nm ? esc(m.nm) : 'تقدّمك'}</h1><p>${ST.get('prof') ? (p => `${gradeName({ stage: p.st, grade: p.g })} • ${termName(p.t)}`)(ST.get('prof')) : 'اختار مرحلتك من الرئيسية'}</p></div></section>
  <div class="wrap"><div class="pst"><div><b>${AR(steps)}</b><small>خطوة شرح اتفتحت</small></div><div><b>${AR(all.length)}</b><small>مادة بدأتها</small></div><div><b>${AR(H.length)}</b><small>امتحان</small></div><div><b>${AR(best)}</b><small>أعلى درجة</small></div></div>
  <section class="sec"><div class="sh"><h2>موادك</h2></div>${all.length ? `<div class="grid">${all.map(c => card(c)).join('')}</div>` : '<div class="empty">لسه مابدأتش… افتح أي مادة</div>'}</section>
  <section class="sec"><div class="sh"><h2>نتايج الامتحانات والشهادات</h2></div>${hist(20)}</section></div>`, '#/me', { foot: 1 })
}
function more() {
  const subs = CAT.length, steps = CAT.reduce((a, c) => a + (c.steps || 0), 0), qs = CAT.reduce((a, c) => a + (c.q || 0), 0);
  const T = [['#/rv', 'f2f1', 'المراجعة الذكية', 'أسئلة، بطاقات، وتوصيل', 'linear-gradient(135deg,#0a5bd8,#12a5f0)'], ['#/x', 'f5a2', 'الامتحانات', 'وشهادة تقدير باسمك', 'linear-gradient(135deg,#0b2c74,#2f7bf0)'], ['javascript:aiOpen()', 'f544', 'المساعد الذكي', 'اسأل في أي درس', 'linear-gradient(135deg,#6a3df0,#a06bff)'], ['#/me', 'f201', 'تقدّمي', 'دروسك ونتايجك', 'linear-gradient(135deg,#0d8f6f,#2fd0a0)'], ['#/media', 'f87c', 'ركن الوسائط', 'الصور والأصوات — للمعلّم', 'linear-gradient(135deg,#d9480f,#ff922b)'], ['#/dev', 'f2bd', 'المطور', 'مازن خالد شعبان', 'linear-gradient(135deg,#06235c,#0a5bd8)']];
  const SO = [[SOC.wa, SVG.wa, '#25d366', 'واتساب'], [SOC.fb, SVG.fb, '#1877f2', 'فيسبوك'], [SOC.ig, SVG.ig, 'linear-gradient(45deg,#f9a825,#e1306c,#833ab4)', 'إنستجرام'], [SOC.tg, SVG.tg, '#229ed9', 'تيليجرام']];
  shell(`<section class="mhero"><div class="fx"><i></i><i></i><i></i></div><div class="wrap">${crumbs([['', 'المزيد']])}<div class="mh"><span class="ml"><img src="img/lg_mark.png" alt="منهجي"></span><div><h1>منصة منهجي</h1><p>${SITE.tag}</p></div></div>
  <div class="mst"><div><b data-cnt="${subs}">${AR(subs)}</b><small>مادة</small></div><div><b data-cnt="${steps}">${AR(steps)}</b><small>خطوة شرح</small></div><div><b data-cnt="${qs}">${AR(qs)}</b><small>سؤال مراجعة</small></div></div></div></section>
  <div class="wrap"><section class="sec"><div class="mtiles">${T.map(([h, i, t, d, g]) => `<a class="mt2 rvl" href="${h}" style="--g:${g}"><span class="ti">${I(i)}</span><b>${t}</b><small>${d}</small><em>${I('f053')}</em></a>`).join('')}</div>
  <button class="minst inst rvl" onclick="mzInstall()" hidden><span class="ti">${I('f3cd')}</span><span><b>ثبّت برنامج منهجي</b><small>على الموبايل أو الكمبيوتر — يفتح أسرع ومن غير متصفح</small></span><em>${I('f019')}</em></button></section>
  <section class="sec rvl"><div class="sh"><h2>تابعنا</h2></div><div class="msoc">${SO.map(([h, svg, c, n]) => `<a href="${h}" target="_blank" rel="noopener"><span style="background:${c}">${svg}</span>${n}</a>`).join('')}<a href="${SOC.mail}"><span style="background:#ea4335">${I('f0e0')}</span>إيميل</a></div></section>
  <section class="sec rvl"><div class="sh"><h2>عن المنصة</h2></div><div class="mlist"><a href="${LINK.about}">${I('f05a')}<span>من نحن<small>قصة المنصة ورؤيتها</small></span><em>${I('f053')}</em></a><a href="${LINK.contact}">${I('f0e0')}<span>اتصل بنا<small>واتساب، فيسبوك، إنستجرام، تيليجرام، إيميل</small></span><em>${I('f053')}</em></a><a href="${LINK.privacy}">${I('f3ed')}<span>سياسة الخصوصية</span><em>${I('f053')}</em></a><a href="${LINK.terms}">${I('f15c')}<span>شروط الاستخدام</span><em>${I('f053')}</em></a><a href="${LINK.classic}">${I('f0ac')}<span>النسخة الكلاسيكية من الموقع</span><em>${I('f053')}</em></a></div></section>
  <section class="sec rvl"><div class="sh"><h2>الأسئلة الشائعة</h2></div>${faqHtml()}</section><section class="sec rvl">${founderCard()}</section><p class="ver">منهجي • إصدار التطبيق 4.0 • © ${new Date().getFullYear()} جميع الحقوق محفوظة</p></div>`, '#/more', { foot: 1 })
}
function dev() {
  const TL = [['2024 - الآن', 'المؤسس والمدير التنفيذي (CEO)', 'منصة منهجي التعليمية (Manhaaji)', 'قيادة وتطوير منصة تعليمية متكاملة، برمجة واجهات المستخدم، وبناء نظام امتحانات تفاعلي ذكي يحاكي احتياجات الطالب.'],
  ['2021 - الآن', 'مصمم هويات رقمية ومواد دعائية', 'منصات الألعاب والرياضات الإلكترونية', 'تصميم شارات وبانرات للمسابقات وهويات بصرية للفرق التنافسية.'],
  ['2019 - الآن', 'مصمم جرافيك ومحرر فيديو', 'مشاريع مستقلة — OUT BUT Studio', 'هويات بصرية، إعلانات وموشن جرافيك، ودمج تقنيات الذكاء الاصطناعي في المحتوى المرئي والصوتي.'],
  ['2018 - 2022', 'صانع محتوى تعليمي', 'منصة YouTube', 'قناة تعليمية لشرح برامج التصميم والمونتاج وصلت لـ 18,000 مشترك.']];
  const SK = [['f1fc', 'Graphic Design'], ['f03d', 'Video Editing & Motion'], ['f5fd', 'UI/UX Design'], ['f121', 'Web Development'], ['f544', 'AI Content'], ['f1c3', 'Advanced Excel']];
  shell(`<section class="devh"><div class="fx" style="position:absolute;inset:0"><i class="b1" style="position:absolute;width:420px;height:420px;left:-140px;top:-180px;border-radius:50%;background:radial-gradient(circle,rgba(127,208,255,.4),transparent 70%)"></i></div><div class="wrap">${crumbs([['#/more', 'المزيد'], ['', 'المطور']])}<div class="ph" style="margin-top:14px"><img src="${ROOT}images/profile.webp" alt="مازن خالد شعبان" onerror="this.src='img/lg_mark.png'"></div><h1>مازن خالد شعبان</h1><div class="role">المؤسس والمدير التنفيذي لمنصة منهجي</div><p>مصمم جرافيك، مونتير وموشن ديزاينر، ومطور واجهات (UI/UX) من ٢٠١٨. بنيت منهجي عشان الطالب ياخد شرح مبسط ومراجعات منظمة وتدريبات ذكية — بأقل مجهود وأحسن نتيجة.</p><div class="bcta" style="justify-content:center"><a class="btn white" href="${SOC.wa}" target="_blank" rel="noopener">${I('f095')} تواصل معايا</a><a class="btn glass" href="${LINK.about}">${I('f2bb')} السيرة الكاملة</a></div></div></section>
  <div class="wrap"><div class="dstats"><div><b>+٨</b><small>سنين خبرة</small></div><div><b>١٨K</b><small>مشترك يوتيوب</small></div><div><b>١٢</b><small>شهادة دولية</small></div></div>
  <div class="dcols"><section class="sec"><div class="sh"><h2>المسيرة المهنية</h2></div><div class="tline">${TL.map(([y, b, s, p]) => `<div><em>${y}</em><b>${b}</b><small>${s}</small><p>${p}</p></div>`).join('')}</div></section>
  <div><section class="sec"><div class="sh"><h2>المهارات</h2></div><div class="skills">${SK.map(([i, t]) => `<span>${I(i)} ${t}</span>`).join('')}</div></section>
  <section class="sec"><div class="sh"><h2>تواصل</h2></div><div class="contacts"><a href="https://wa.me/201019094352" target="_blank" rel="noopener"><span style="background:#25d366">${SVG.wa}</span><div>واتساب<small>01019094352</small></div></a><a href="https://www.facebook.com/share/1EHCheb4D4/" target="_blank" rel="noopener"><span style="background:#1877f2">${SVG.fb}</span><div>فيسبوك<small>Mazen Khaled</small></div></a><a href="https://www.instagram.com/mazen.ve" target="_blank" rel="noopener"><span style="background:linear-gradient(45deg,#f9a825,#e1306c,#833ab4)">${SVG.ig}</span><div>إنستجرام<small>@mazen.ve</small></div></a><a href="https://t.me/Mazen_ve" target="_blank" rel="noopener"><span style="background:#229ed9">${SVG.tg}</span><div>تيليجرام<small>@Mazen_ve</small></div></a></div></section></div></div></div>`, '#/more', { foot: 1 })
}

// ================= media corner: where the images and sounds go =================
async function mediaPage(key) {
  if (!key) return shell(`<section class="pban"><i class="fa big">&#xf87c;</i><div class="wrap">${crumbs([['#/more', 'المزيد'], ['', 'ركن الوسائط']])}<h1>ركن الوسائط</h1><p>المكان المخصص للصور التوضيحية والأصوات — ترفعها وتظهر لوحدها في الشرح</p></div></section><div class="wrap">
  <section class="sec"><div class="mnote"><b style="color:var(--ink);font-size:16px">${I('f03e')} الصور والأصوات بتتحط إزاي؟</b><ol>
  <li>اختار المادة تحت، وهتلاقي كل خطوة محتاجة صورة أو صوت، ومكتوب جنبها <b>اسم الملف بالظبط</b> (اضغط عليه يتنسخ).</li>
  <li>ارفع الصورة (webp أو jpg أو png) أو الصوت (mp3) في ريبو <code>manhaaji/manhaaji</code> جوه فولدر <code>media/</code> بالمسار المكتوب.</li>
  <li>بعد الرفع بدقيقتين، GitHub بيحدّث الفهرس لوحده والصورة أو الصوت يظهروا في الخطوة دي.</li>
  <li>أصوات الشرح القديمة الناقصة بتترفع في ريبو <code>manhaaji/manhaaji-audio</code> بنفس المسار المكتوب.</li></ol>
  <p style="margin-top:8px">${I('f05a')} تقدر تحط صورة أو صوت لأي خطوة، مش بس المعلّمة «محتاجة صورة». اسم الخطوة: <code>u1-l2-s3</code> = الوحدة ١، الدرس ٢، الخطوة ٣.</p></div></section>
  ${STAGES.filter(s => !s.soon).map(s => `<section class="sec"><div class="sh"><h2>المرحلة ${s.n}</h2></div><div class="grid">${subsOf(s.k).filter(c => c.steps).map(c => card(c, `#/media/${c.key}`).replace(/<small>[^<]*<\/small>/, `<small>${gradeName(c)} • ${termName(c.term)}</small>`)).join('')}</div></section>`).join('')}</div>`, '#/more', { foot: 1 });
  const c = find(key); if (!c) return mediaPage(); shell(spin('بنجهّز قايمة الوسائط…'), '#/more'); const L = await load(key); if (!L) return mediaPage();
  const rows = []; L.units.forEach((u, i) => u.sections.forEach((s, j) => s.steps.forEach((st, k) => {
    const slot = slotName(i, j, k), where = `الوحدة ${AR(i + 1)} • الدرس ${AR(j + 1)} • الخطوة ${AR(k + 1)}`, href = `#/l/${key}/${i}/${j}`;
    const img = mediaFile(key, slot, 'img'), au = mediaFile(key, slot, 'aud');
    if (img || needImg(st, key, slot)) rows.push({ k: 'i', ok: !!img, t: clean(st.title), d: imgDesc(st), where, href, path: `media/${key}/${slot}.webp` });
    if (au) rows.push({ k: 'a', ok: true, t: clean(st.title), where, href, path: `media/${key}/${slot}.mp3` });
    blocksOf(st).forEach(b => { if (b.t === 'audio' && b.src.startsWith(AUDIO_BASE)) rows.push({ k: 'a', ok: audioOk(b.src), t: clean(b.label) || clean(st.title), where, href, path: b.src.slice(AUDIO_BASE.length), repo: 'manhaaji-audio' }) })
  })));
  const cnt = (k, ok) => rows.filter(r => r.k === k && r.ok === ok).length;
  shell(`<section class="pban" style="--c1:${c.col}"><i class="fa big">&#xf87c;</i><div class="wrap">${crumbs([['#/media', 'ركن الوسائط'], ['', c.name]])}<h1>وسائط ${c.name}</h1><p>${gradeName(c)} • ${termName(c.term)}</p></div></section><div class="wrap">
  <div class="mcount"><div><b style="color:var(--bad)">${AR(cnt('i', false))}</b><small>صورة ناقصة</small></div><div><b style="color:var(--good)">${AR(cnt('i', true))}</b><small>صورة موجودة</small></div><div><b style="color:var(--bad)">${AR(cnt('a', false))}</b><small>صوت ناقص</small></div><div><b style="color:var(--good)">${AR(cnt('a', true))}</b><small>صوت شغال</small></div></div>
  <div class="mfilter"><button class="on" onclick="mf(this,'no')">الناقص بس</button><button onclick="mf(this,'i')">الصور</button><button onclick="mf(this,'a')">الأصوات</button><button onclick="mf(this,'all')">الكل</button></div>
  <div id="ml">${rows.map(r => `<div class="mrow" data-k="${r.k}" data-ok="${r.ok ? 1 : 0}" ${r.ok ? 'hidden' : ''}><span class="k ${r.k}">${I(r.k === 'i' ? 'f03e' : 'f025')}</span><div><b>${esc(r.t)}</b><small>${r.where}${r.repo ? ' • ريبو manhaaji-audio' : ''} • <a href="${r.href}">افتح الخطوة</a></small>${r.d ? `<p class="mdesc">${esc(r.d)}</p>` : ''}<code onclick="navigator.clipboard&&navigator.clipboard.writeText(this.textContent);toast('اتنسخ المسار')">${r.path}</code></div><span class="st ${r.ok ? 'ok' : 'no'}">${r.ok ? 'موجود' : 'ناقص'}</span></div>`).join('') || '<div class="empty">مفيش خطوات محتاجة وسائط هنا</div>'}</div></div>`, '#/more', { foot: 1 })
}
window.mf = (b, m) => { $$('.mfilter button').forEach(x => x.classList.toggle('on', x === b)); $$('#ml .mrow').forEach(e => e.hidden = m === 'no' ? e.dataset.ok === '1' : m !== 'all' && e.dataset.k !== m) };

// ================= AI assistant (same as the old site's) =================
function aiUi() {
  if ($('.aib')) return; document.body.insertAdjacentHTML('beforeend', `<button class="aib" onclick="aiOpen()" aria-label="المساعد الذكي">${I('f544')}</button><div class="aiw"><div class="ah">${I('f544')}<div><b>المساعد الذكي</b><small>متصل الآن</small></div><button onclick="document.body.classList.remove('ai')">${I('f00d')}</button></div><div class="aim" id="aim"><div class="a">أهلاً بيك يا بطل في منصة منهجي! 🚀 أنا المساعد الذكي.. إزاي أقدر أساعدك في مذاكرتك النهاردة؟</div></div><div class="aiq">${['اعملي جدول مذاكرة', 'لخّصلي درس', 'امتحنّي في مادة'].map(t => `<button onclick="aiSend('${t}')">${t}</button>`).join('')}</div><form class="aif" onsubmit="event.preventDefault();aiSend()"><input id="aii" placeholder="اكتب سؤالك…" autocomplete="off"><button>${I('f1d8')}</button></form></div>`)
}
window.aiOpen = () => { aiUi(); document.body.classList.add('ai'); setTimeout(() => $('#aii') && $('#aii').focus(), 200) };
window.aiSend = async t => {
  const inp = $('#aii'), text = (t || inp.value).trim(); if (!text) return; inp.value = ''; const box = $('#aim'), add = (h, c) => { const d = document.createElement('div'); d.className = c; d.innerHTML = h; box.append(d); box.scrollTop = box.scrollHeight; return d };
  add(esc(text), 'u'); const ty = add('<span class="ty"><u></u><u></u><u></u></span>', 'a'); const key = window.MZ_AI_KEY;
  if (!key) { ty.innerHTML = 'المساعد مش متاح دلوقتي — جرّب بعدين أو كلّمنا من «اتصل بنا».'; return }
  const pr = ST.get('prof'), sys = `أنت المرشد الأكاديمي والمعلم الخصوصي لـ "منصة منهجي" (Manhaaji). مؤسس المنصة هو "مازن خالد". المنصة مجانية. رد بالعامية المصرية بلطف وتحفيز وباختصار. تقدر تعمل جداول مذاكرة، تلخيص دروس في نقاط، اختبارات سريعة (٣-٥ أسئلة اختيار من متعدد)، شرح مصطلحات، وشرح تصحيحي للأخطاء.${pr ? ` الطالب في ${gradeName({ stage: pr.st, grade: pr.g })} ${termName(pr.t)}.` : ''}\n\nسؤال الطالب: ${text}`;
  try { const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ contents: [{ parts: [{ text: sys }] }] }) }), d = await r.json(), out = d.candidates && d.candidates[0] && d.candidates[0].content.parts[0].text; ty.innerHTML = out ? esc(out).replace(/\*\*(.*?)\*\*/g, '<b>$1</b>').replace(/\n/g, '<br>') : 'معلش حصلت مشكلة، جرّب تاني.' } catch (e) { ty.innerHTML = 'مفيش اتصال بالنت — جرّب تاني.' } box.scrollTop = box.scrollHeight
};

// ================= router =================
function route() {
  document.title = BASE_TITLE;
  const h = location.hash.slice(2).split('/').filter(Boolean), r = h[0]; document.body.classList.remove('exon', 'ai'); if (AUD && r !== 'l') { AUD.pause(); AUD = null }
  if (r === 'go' || r === 'x' || r === 'rv') { const pr = ST.get('prof'); if (r === 'rv' && !h[1] && pr) return picker(r, pr.st, pr.g, pr.t); return picker(r, h[1], h[2] && +h[2], h[3] && +h[3]) }
  if (r === 's') return subject(h.slice(1).join('/'));
  if (r === 'l') return lesson(h.slice(1, -2).join('/'), h[h.length - 2], h[h.length - 1]);
  if (r === 'r') return revision(h.slice(1).join('/'));
  if (r === 'e') { const last = h[h.length - 1]; if (last === 'run') return exRun(h.slice(1, -1).join('/')); if (last === 'review') return exReview(h.slice(1, -1).join('/')); return exSetup(h.slice(1).join('/')) }
  if (r === 'res') return result(h[1]);
  if (r === 'me') return me(); if (r === 'more') return more(); if (r === 'dev') return dev(); if (r === 'media') return mediaPage(h.slice(1).join('/'));
  if (r === 'subjects') return picker('go'); if (r === 'exams') return picker('x');
  home()
}
addEventListener('hashchange', route);
addEventListener('keydown', e => { if (!location.hash.startsWith('#/l/') || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return; if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowLeft') { e.preventDefault(); lgo() } });
document.addEventListener('click', e => { if (!e.target.closest('.search')) { const s = $('#sres'); if (s) s.hidden = true } });
route(); aiUi();
