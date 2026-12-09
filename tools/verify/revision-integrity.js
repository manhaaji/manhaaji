#!/usr/bin/env node
// Answer-key integrity sweep for revision pages: every item must carry an answer, every
// multiple-choice answer must be one of its options, every true/false answer must be صح/خطأ
// (or True/False) and agree with isCorrect, matching columns must be the same length.
// Two schemas exist in data: {q_ar,a_ar,options,isCorrect} (Arabic/math) and {q,q_ar,options,a} (English).
const fs=require("fs"),vm=require("vm"),path=require("path");
const ROOT=path.resolve(__dirname,"../..");
const norm=s=>String(s||"").replace(/[\u200e\u200f\u2066\u2069\u2068\u2069\u202a-\u202e]/g,"").replace(/[\s\u00a0]+/g," ").trim();
const strip=s=>norm(s).replace(/^[(\[]?\s*(?:[أ-ي]|[A-Za-z]|\d{1,2})\s*[).\-–:]\s*/,"").trim();
const ansOf=it=>norm(it.a_ar!==""&&it.a_ar!==undefined?it.a_ar:(it.a!==undefined?it.a:""));
const S={files:0,items:0,bad:0,warn:0};
function check(file){
  const ctx={window:{}};vm.runInContext(fs.readFileSync(file,"utf8"),vm.createContext(ctx));
  const D=ctx.window.revisionData;if(!D)return false;S.files++;
  (D.chapters||[]).forEach((c,ci)=>{
    if(!c)return;
    for(const k of Object.keys(c)){
      const arr=c[k];if(!Array.isArray(arr))continue;
      arr.forEach((it,ii)=>{
        S.items++;
        const where=`${path.relative(ROOT,file)} ch${ci}.${k}[${ii}]`;
        const ans=ansOf(it), stem=norm(it.q_ar||it.q||"");
        if(Array.isArray(it.colA)&&Array.isArray(it.colB)){
          if(it.colA.length!==it.colB.length){S.bad++;console.log(`BAD ${where}: colA=${it.colA.length} colB=${it.colB.length}`);}
          // a matching item is only answerable when each right-hand value is unique and the
          // answer map is a one-to-one pairing: every left item mapped, no shared target, no unused target.
          const bTexts=it.colB.map(x=>strip(x&&x.text));
          const dupB=bTexts.filter((t,i)=>bTexts.indexOf(t)!==i);
          // In maths a repeated right-hand value means two answers are correct, so it is an error.
          // In other subjects a shared category (جمع/مثنى، سراء/ضراء) is the intended design, so warn only.
          if(dupB.length){
            const math=/math/i.test(file);
            const msg=`duplicate colB value(s) ${JSON.stringify([...new Set(dupB)])} — ${stem.slice(0,50)}`;
            if(math){S.bad++;console.log(`BAD ${where}: ${msg}`);}else{S.warn++;console.log(`WARN ${where}: ${msg}`);}
          }
          const bIds=it.colB.map(x=>String(x&&x.id));
          const A=it.answers||it.answer||{}; // both spellings exist in the data
          const targets=it.colA.map(l=>A[l.id]);
          const missing=it.colA.filter(l=>A[l.id]===undefined||A[l.id]===null||String(A[l.id])==="").map(l=>l.id);
          if(missing.length){S.bad++;console.log(`BAD ${where}: no answer for ${JSON.stringify(missing)}`);}
          const badId=it.colA.filter(l=>A[l.id]!==undefined&&!bIds.includes(String(A[l.id]))).map(l=>l.id);
          if(badId.length){S.bad++;console.log(`BAD ${where}: answer points at a missing colB id for ${JSON.stringify(badId)}`);}
          const seenTargets=new Set();
          const shared=[];
          it.colA.forEach(l=>{const t=A[l.id];if(t===undefined)return;if(seenTargets.has(String(t)))shared.push(l.id);seenTargets.add(String(t));});
          if(shared.length){const m=`two left items share one target — ${JSON.stringify(shared)} — ${stem.slice(0,50)}`;if(/math/i.test(file)){S.bad++;console.log(`BAD ${where}: ${m}`);}else{S.warn++;console.log(`WARN ${where}: ${m}`);}}
          if(it.colA.length===it.colB.length&&seenTargets.size!==it.colB.length){const m=`${it.colB.length-seenTargets.size} colB target(s) unused`;if(/math/i.test(file)){S.bad++;console.log(`BAD ${where}: ${m}`);}else{S.warn++;console.log(`WARN ${where}: ${m}`);}}
          return;
        }
        if(k==="Reorder")return; // word bank lives inside the question text; answer is free text
        if(Array.isArray(it.options)){
          if(!ans){S.bad++;console.log(`BAD ${where}: no answer — ${stem.slice(0,60)}`);return;}
          if(!it.options.map(strip).includes(strip(ans))){S.bad++;console.log(`BAD ${where}: answer "${ans}" not in options`);}
          return;
        }
        if(typeof it.isCorrect==="boolean"||/^(صح|خطأ|True|False)$/i.test(ans)){
          if(!/^(صح|خطأ|True|False)$/i.test(ans)){S.bad++;console.log(`BAD ${where}: tf answer "${ans}" — ${stem.slice(0,60)}`);return;}
          if(typeof it.isCorrect==="boolean"&&(/^(صح|True)$/i.test(ans))!==it.isCorrect){S.bad++;console.log(`BAD ${where}: answer=${ans} vs isCorrect=${it.isCorrect}`);}
          return;
        }
        if(!ans){S.bad++;console.log(`BAD ${where}: no answer — ${stem.slice(0,60)}`);}
      });
    }
  });
  return true;
}
let files=process.argv.slice(2).filter(a=>!a.startsWith("--"));
if(!files.length){const all=[];const w=d=>fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{const p=path.join(d,e.name);if(e.isDirectory())w(p);else if(e.name.endsWith("_revision.js"))all.push(p);});w(path.join(ROOT,"data"));files=all;}
files.forEach(check);
console.log(`\nrevision-integrity: ${S.files} files · ${S.items} items · ${S.bad} problems · ${S.warn} warnings`);
process.exit(0);
