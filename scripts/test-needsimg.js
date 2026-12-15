// اختبار سلوتات الصور: بعد الاعتماد على media/needsimg.json لازم ١٨ سلوت بس، والـ٢٣ المستبعدة تختفي.
// usage: node scripts/test-needsimg.js <repoRoot>
const fs = require('fs'), path = require('path');
const R = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const walk = d => fs.readdirSync(d).flatMap(f => { const p = path.join(d, f); return fs.statSync(p).isDirectory() ? walk(p) : [p] });
const ref = require(path.join(R, 'media', 'needsimg.json'));
const NEEDIMG = new Set(ref.real.map(r => r.key + '/' + r.slot));
const CLASSIFIED = new Set(ref.classifiedKeys || []);
const oldRule = st => { const B = (st.blocks || []).filter(Boolean); return B.some(b => b.t === 'bigex' && !b.img) || /الشكل|الصورة|لاحظ الصور|انظر/.test(B.map(b => b.html || '').join(' ')) && !B.some(b => b.t === 'img' || b.img) };
const needImg = (key, slot, st) => NEEDIMG.has(key + '/' + slot) || (!CLASSIFIED.has(key) && oldRule(st));
const hasFile = new Set(walk(path.join(R, 'media')).map(f => path.relative(path.join(R, 'media'), f).split(path.sep).join('/'))
  .filter(r => /^(.+)\/(u\d+-l\d+-s\d+)\.(webp|jpe?g|png|gif|svg)$/i.test(r)).map(r => r.replace(/\.\w+$/, '')));
// كل السلوتات اللي في الداتا، مستقلة عن وجود ملف صورة — عشان الاختبار ميتغيرش لما صور تترفع
const slots = new Set();
let legacyTotal = 0, placeholdersBefore = 0, placeholdersAfter = 0, realWithFile = 0, unclassifiedLeft = 0, realSlotsWithFile = 0;
const missing = new Set(NEEDIMG);
for (const f of walk(path.join(R, 'data'))) {
  if (!f.endsWith('.js') || f.endsWith('_revision.js')) continue;
  global.window = {}; try { eval(fs.readFileSync(f, 'utf8')) } catch (e) { continue }
  const L = global.window.richLessonData; if (!L) continue;
  const key = path.relative(path.join(R, 'data'), f).split(path.sep).join('/').replace(/\.js$/, '');
  L.units.forEach((u, i) => (u.sections || []).forEach((s, j) => (s.steps || []).forEach((st, k) => {
    if (!st) return; const slot = `u${i + 1}-l${j + 1}-s${k + 1}`, id = key + '/' + slot;
    slots.add(id); if (NEEDIMG.has(id)) missing.delete(id);
    const old = oldRule(st), now = needImg(key, slot, st), file = hasFile.has(id);
    if (old) legacyTotal++;
    if (NEEDIMG.has(id) && file) realSlotsWithFile++;
    if (old && !file) placeholdersBefore++;
    if (now && !file) { placeholdersAfter++; if (NEEDIMG.has(id)) realWithFile++; else unclassifiedLeft++ }
  })))
}
const fail = [];
if (ref.real.length !== ref.realCount || ref.excluded.length !== ref.excludedCount) fail.push('realCount/excludedCount مش مطابقين لطول القوايم');
if (ref.realCount !== 18 || ref.excludedCount !== 23) fail.push(`الأرقام المعتمدة ١٨/٢٣، الموجود ${ref.realCount}/${ref.excludedCount}`);
if (missing.size) fail.push(`مفاتيح في needsimg.json مش موجودة في الداتا: ${[...missing].join(', ')}`);
// ٦٢ = عدد البلاسهولدر اللي الموقع كان بيعرضها قبل رفع صور الـ١٨ (اتأكدت ١٥ ديسمبر ٢٠٢٦)؛
// بيتحسب هنا كـ(البلاسهولدر الحالية) + (سلوتات الـ١٨ اللي بقى ليها صورة) عشان الاختبار ميعتمدش على وجود الملفات.
if (placeholdersBefore + realSlotsWithFile !== 62) fail.push(`إجمالي البلاسهولدر الأصلي ${placeholdersBefore + realSlotsWithFile} مش ٦٢`);
const exclShown = ref.excluded.filter(r => NEEDIMG.has(r.key + '/' + r.slot));
if (exclShown.length) fail.push(`مستبعدات لسه بتظهر: ${exclShown.map(r => r.slot).join(', ')}`);
if (NEEDIMG.has('prep/g1/pre_g1_t1_english/u1-l4-s3')) fail.push('u1-l4-s3 لسه معتبر محتاج صورة');
const leftover = [...NEEDIMG].filter(id => !hasFile.has(id));
if (placeholdersAfter !== leftover.length + unclassifiedLeft) fail.push(`حساب البلاسهولدر مش متوازن: ${placeholdersAfter} ≠ ${leftover.length}+${unclassifiedLeft}`);
console.log(`سلوتات القاعدة القديمة: ${legacyTotal} (منها ${ref.realCount} حقيقي + ${ref.excludedCount} مستبعد + ${legacyTotal - ref.realCount - ref.excludedCount} في كورسات لسه مش متصنّفة)`);
console.log(`إجمالي البلاسهولدر الأصلي: ${placeholdersBefore + realSlotsWithFile} (منها ${ref.excludedCount} مستبعد هيتشال)`);
console.log(`بلاسهولدر قبل التغيير: ${placeholdersBefore}`);
console.log(`بلاسهولدر بعد التغيير: ${placeholdersAfter} = ${leftover.length} حقيقي لسه من غير صورة + ${unclassifiedLeft} في كورسات لسه مش متصنّفة`);
console.log(`صور مرفوعة من الـ١٨: ${ref.realCount - leftover.length}`);
console.log(`مستبعدات لسه ظاهرة: ${exclShown.length}`);
console.log(`u1-l4-s3 معتبر محتاج صورة؟ ${NEEDIMG.has('prep/g1/pre_g1_t1_english/u1-l4-s3')}`);
if (fail.length) { console.error('FAIL\n- ' + fail.join('\n- ')); process.exit(1) }
console.log('PASS');
