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
for (const f of walk(path.join(R, 'data'))) { if (!f.endsWith('.js') || f.endsWith('_revision.js')) continue; global.window = {}; try { eval(fs.readFileSync(f, 'utf8')) } catch (e) { continue } const L = window.richLessonData; if (!L) continue; L.units.forEach(u => u.sections.forEach(s => s.steps.forEach(st => st.blocks.forEach(b => { if (b.t === 'audio' && b.src && b.src.startsWith(BASE)) refs.add(b.src.slice(BASE.length)) })))) }
(async () => {
  try {
    const h = { 'User-Agent': 'manhaji-media-index' }; if (process.env.GITHUB_TOKEN) h.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
    const t = await (await fetch('https://api.github.com/repos/manhaaji/manhaaji-audio/git/trees/main?recursive=1', { headers: h })).json();
    if (!t.tree || t.truncated) throw new Error('tree unavailable');
    const have = new Set(t.tree.filter(x => x.type === 'blob').map(x => x.path)); out.have = [...refs].filter(r => have.has(r)).sort();
  } catch (e) { console.log('audio repo check skipped:', e.message) }
  fs.writeFileSync(path.join(R, 'app', 'media.js'), 'window.MEDIA=' + JSON.stringify(out) + ';');
  console.log('images', Object.values(out.img).reduce((a, x) => a + Object.keys(x).length, 0), 'sounds', Object.values(out.aud).reduce((a, x) => a + Object.keys(x).length, 0), 'lesson audio', out.have ? `${out.have.length}/${refs.size} present` : 'unchecked');
})();
