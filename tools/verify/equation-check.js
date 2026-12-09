#!/usr/bin/env node
// Advisory sweep: every "a x b = c" / "a / b = c" written in a data file's html/q/a strings.
// Noisy by nature (chained expressions, remainders, deliberate error-analysis items), so it
// prints findings and exits 0 unless --strict is passed.
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.resolve(__dirname,'../..');
const AR='٠١٢٣٤٥٦٧٨٩';
const norm=s=>String(s).replace(/[\u200e\u200f\u061c\u202a-\u202e\u2066-\u2069]/g,'')
  .replace(/[٠-٩]/g,d=>String(AR.indexOf(d))).replace(/\u066b/g,'.').replace(/\u066c/g,'');
const flatten=s=>{let t=norm(s).replace(/<[^>]*>/g,' ');for(let i=0;i<4;i++)t=t.replace(/(\d)\s+(\d{3})(?!\d)/g,'$1$2');return t;};
const RE=/(\d+(?:\.\d+)?)\s*([×÷])\s*(\d+(?:\.\d+)?)\s*=\s*(\d+(?:\.\d+)?)/g;
let seen=0,resid=0;
function checkFile(file){
  const src=fs.readFileSync(file,'utf8');
  const ctx={window:{}};vm.runInContext(src,vm.createContext(ctx));
  const D=ctx.window.richLessonData||ctx.window.lessonData;if(!D)return;
  const U=D.units||[];
  for(let ui=0;ui<U.length;ui++)for(let si=0;si<(U[ui].sections||[]).length;si++)for(let ti=0;ti<(U[ui].sections[si].steps||[]).length;ti++){
    const blocks=U[ui].sections[si].steps[ti].blocks||[];
    for(let bi=0;bi<blocks.length;bi++){
      const b=blocks[bi];if(!b||typeof b!=='object')continue;
      for(const f of ['html','q','a','label']){
        const v=b[f];if(typeof v!=='string')continue;
        const t=flatten(v);let m;RE.lastIndex=0;
        while((m=RE.exec(t))){
          seen++;
          const a=+m[1],c=+m[3],r=+m[4];
          const exp=m[2]==='×'?a*c:a/c;
          if(Math.abs(exp-r)<=1e-6*Math.max(1,Math.abs(r)))continue;
          const before=t.slice(Math.max(0,m.index-4),m.index);
          const after=t.slice(m.index+m[0].length,m.index+m[0].length+14);
          if(/[0-9+\-×÷(/]\s*$/.test(before)||/^\s*[+\-×÷)]/.test(after))continue;      // part of a longer expression
          if(/^\s*(والباقي|الباقي|باقي)/.test(after))continue;                          // quotient with remainder
          if(/خطأ|الخطأ|يقول|هل هو محق/.test(t))continue;                               // deliberate error-analysis item
          resid++;
          console.log(`REVIEW ${path.relative(ROOT,file)} u${ui+1}.s${si}.st${ti}.b${bi}.${f}: ${m[1]} ${m[2]} ${m[3]} = ${m[4]} (correct ${+exp.toFixed(6)})`);
        }
      }
    }
  }
}
const argv=process.argv.slice(2);
const strict=argv.includes('--strict');
let files=argv.filter(a=>!a.startsWith('--'));
if(!files.length){
  files=[];const walk=d=>fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{const p=path.join(d,e.name);if(e.isDirectory())walk(p);else if(e.name.endsWith('.js'))files.push(p);});
  walk(path.join(ROOT,'data'));
}
files.forEach(checkFile);
console.log(`\nequation-check: ${seen} equations seen, ${resid} need review${strict?'':''}`);
process.exit(strict&&resid?1:0);
