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
const S={files:0,items:0,bad:0};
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
console.log(`\nrevision-integrity: ${S.files} files · ${S.items} items · ${S.bad} problems`);
process.exit(0);
