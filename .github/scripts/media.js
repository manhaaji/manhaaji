// builds app/media.js: which step images/sounds exist under media/, and which lesson audio files exist in manhaaji-audio
// usage: node media.js <repoRoot>   (run from anywhere; writes <repoRoot>/app/media.js)
const fs = require('fs'), path = require('path'); const R = path.resolve(process.argv[2] || '.');
const walk = d => fs.existsSync(d) ? fs.readdirSync(d).flatMap(f => { const p = path.join(d, f); return fs.statSync(p).isDirectory() ? walk(p) : [p] }) : [];
const IMG = /\.(webp|jpe?g|png|gif|svg)$/i, AUD = /\.(mp3|m4a|ogg|wav)$/i, out = { img: {}, aud: {} };
for (const f of walk(path.join(R, 'media'))) {
  const rel = path.relative(path.join(R, 'media'), f).split(path.sep).join('/'), m = rel.match(/^(.+)\/(u\d+-l\d+-s\d+)\.(\w+)$/); if (!m) continue;
  const kind = IMG.test(rel) ? 'img' : AUD.test(rel) ? 'aud' : null; if (!kind) continue; (out[kind][m[1]] ||= {})[m[2]] = m[3];
}
const BASE = 'https://manhaaji.github.io/manhaaji-audio/', refs = new Set();
// steps that need an illustration (same rule as the app) -> media/needed.json for an AI image agent
const strip = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/\$[^$]*\$/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const clean = t => strip(t).replace(/^[\d٠-٩]+[\s.\-–:)]+/, '');
// نفس قايمة السايت: media/needsimg.json (١٨ سلوت متأكد إنه محتاج صورة من الكتاب)
const NEEDIMG = new Set(require(path.join(R, 'media', 'needsimg.json')).real.map(r => r.key + '/' + r.slot));
const needImg = (key, slot) => NEEDIMG.has(key + '/' + slot);
const desc = st => { const B = (st.blocks || []).filter(Boolean); const b = B.find(b => b.t === 'bigex') || B.find(b => /الشكل|الصورة|انظر/.test(b.html || '')) || B.find(b => b.html); return strip(b && b.html) || clean(st.title) };
const SUB = { arabic: ['اللغة العربية', 'Arabic language'], english: ['English', 'English language'], math: ['الرياضيات', 'Mathematics'], science: ['العلوم', 'Science'], social: ['الدراسات الاجتماعية', 'Social studies'], religion: ['التربية الدينية', 'Religious education'], ict: ['تكنولوجيا المعلومات', 'ICT'], discover: ['اكتشف', 'Discover'] };
const needed = [];
for (const f of walk(path.join(R, 'data'))) { if (!f.endsWith('.js') || f.endsWith('_revision.js')) continue; global.window = {}; try { eval(fs.readFileSync(f, 'utf8')) } catch (e) { continue } const L = window.richLessonData; if (!L) continue;
  const key = path.relative(path.join(R, 'data'), f).split(path.sep).join('/').replace(/\.js$/, ''), km = key.match(/(primary|prep)\/g(\d)\/\w+?_g\d_t(\d)_(\w+)$/);
  L.units.forEach((u, i) => (u.sections || []).forEach((s, j) => (s.steps || []).forEach((st, k) => { if (!st) return; (st.blocks || []).filter(Boolean).forEach(b => { if (b.t === 'audio' && b.src && b.src.startsWith(BASE)) refs.add(b.src.slice(BASE.length)); if (b.t === 'letter' && Array.isArray(b.snds)) b.snds.forEach(sd => sd && sd[1] && String(sd[1]).startsWith(BASE) && refs.add(sd[1].slice(BASE.length))) });
    const slot = `u${i + 1}-l${j + 1}-s${k + 1}`; if (!km || !needImg(key, slot) || (out.img[key] || {})[slot]) return; const sb = SUB[km[4]] || [km[4], km[4]], d = desc(st).slice(0, 600);
    needed.push({ path: `media/${key}/${slot}.webp`, key, slot, subject: sb[0], stage: km[1] === 'prep' ? 'إعدادي' : 'ابتدائي', grade: +km[2], term: +km[3], unit: i + 1, lesson: j + 1, step: k + 1, lessonTitle: clean(s.title), stepTitle: clean(st.title), description: d,
      prompt: `Clean educational illustration for an Egyptian ${km[1] === 'prep' ? 'preparatory' : 'primary'} grade ${km[2]} ${sb[1]} lesson. Show: ${clean(st.title)} — ${d.slice(0, 300)}. Flat vector style, soft blue and sky palette (#0a5bd8, #12a5f0, #eef5ff), white background, friendly and accurate, no text or letters in the image, 16:9.` }) })))
}
needed.sort((a, b) => a.path.localeCompare(b.path));
fs.writeFileSync(path.join(R, 'media', 'needed.json'), JSON.stringify({ count: needed.length, size: '1600x900 webp (16:9)', items: needed }, null, 1));
(async () => {
  try {
    const h = { 'User-Agent': 'manhaji-media-index' }; if (process.env.GITHUB_TOKEN) h.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
    const t = await (await fetch('https://api.github.com/repos/manhaaji/manhaaji-audio/git/trees/main?recursive=1', { headers: h })).json();
    if (!t.tree || t.truncated) throw new Error('tree unavailable');
    const have = new Set(t.tree.filter(x => x.type === 'blob').map(x => x.path)); out.have = [...refs].filter(r => have.has(r)).sort();
  } catch (e) { console.log('audio repo check skipped:', e.message) }
  fs.writeFileSync(path.join(R, 'app', 'media.js'), 'window.MEDIA=' + JSON.stringify(out) + ';');
  console.log('needed images', needed.length, 'images', Object.values(out.img).reduce((a, x) => a + Object.keys(x).length, 0), 'sounds', Object.values(out.aud).reduce((a, x) => a + Object.keys(x).length, 0), 'lesson audio', out.have ? `${out.have.length}/${refs.size} present` : 'unchecked');
})();
