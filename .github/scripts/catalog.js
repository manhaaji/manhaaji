// scans the platform repo's data/ and writes app/catalog.js (what exists, titles, units, counts)
const fs=require('fs'),path=require('path');const R=process.argv[2]||'../manhaaji-live';const D=path.join(R,'data');const out=[];
const walk=d=>fs.readdirSync(d).flatMap(f=>{const p=path.join(d,f);return fs.statSync(p).isDirectory()?walk(p):[p]});
for(const f of walk(D)){if(!f.endsWith('.js')||f.endsWith('_revision.js'))continue;const key=path.relative(D,f).split(path.sep).join('/').replace(/\.js$/,'');
 global.window={};try{require(path.resolve(f))}catch(e){console.log('bad',key,e.message);continue}const L=window.richLessonData||window.lessonData;if(!L){const R0=window.revisionData;if(!R0){console.log('nofmt',key,Object.keys(window));continue}const ct=R0.chaptersTitles||{};let q0=0;(R0.chapters||[]).forEach(c=>c&&Object.values(c).forEach(a=>Array.isArray(a)&&(q0+=a.length)));out.push({key,title:R0.pageTitle,units:Object.keys(ct).map(k=>({t:ct[k],n:0})),steps:0,q:q0});continue}
 let steps=0;const units=(L.units||[]).map(u=>{const n=(u.sections||[]).reduce((a,s)=>a+(s.steps||[]).length,0);steps+=n;return{t:u.title,n}});
 let q=0;const rf=f.replace(/\.js$/,'_revision.js');if(fs.existsSync(rf)){global.window={};require(path.resolve(rf));const r=window.revisionData;(r&&r.chapters||[]).forEach(c=>c&&Object.values(c).forEach(a=>Array.isArray(a)&&(q+=a.length)))}
 const shown=/^(primary|prep)\/g\d\//.test(key)?steps:0; // legacy keys outside the app path pattern stay hidden (Arabic G1 T2 must not surface until reviewed)
 out.push({key,title:L.pageTitle,units,steps:shown,q})}
fs.writeFileSync('app/catalog.js','window.CATALOG='+JSON.stringify(out)+';');console.log(out.length,'subjects',out.reduce((a,b)=>a+b.steps,0),'steps',out.reduce((a,b)=>a+b.q,0),'q');out.forEach(o=>console.log(o.key,'|',o.title,'|',o.units.length,o.steps,o.q))
