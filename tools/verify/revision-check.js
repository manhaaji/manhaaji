#!/usr/bin/env node
// Arithmetic sweep for revision pages (window.revisionData). Item-aware:
//  - "صح/خطأ" items: the statement must be false when a_ar is خطأ and true when صح;
//  - mcq items: the equation in the marked-correct answer must hold;
//  - exp (explanation) equations must always hold;
//  - plain text items: every equation must hold.
// Prints findings and a coverage line (checked / found, with why the rest was skipped).
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.resolve(__dirname,'../..');
const AR='٠١٢٣٤٥٦٧٨٩';
const norm=s=>String(s).replace(/[\u200e\u200f\u061c\u202a-\u202e\u2066-\u2069\u2068\u2069]/g,'')
  .replace(/[٠-٩]/g,d=>String(AR.indexOf(d))).replace(/\u066b/g,'.').replace(/\u066c/g,'');
const flatten=s=>{let t=norm(s).replace(/<[^>]*>/g,' ');for(let i=0;i<4;i++)t=t.replace(/(\d)\s+(\d{3})(?!\d)/g,'$1$2');return t;};
const NUM='-?\\d+(?:\\.\\d+)?';
const OP='[+\\-−×÷*/]';
const TERM=`${NUM}(?:\\s*${OP}\\s*${NUM})*`;
const CHAIN=new RegExp(`(${TERM}(?:\\s*=\\s*${TERM})+)`,'g');
const S={files:0,found:0,checked:0,skipVar:0,skipUnsup:0,bugs:0,ambiguous:0};
function evalExpr(e){
  const js=e.replace(/[×]/g,'*').replace(/[÷]/g,'/').replace(/[−]/g,'-').replace(/\s+/g,'');
  if(!/^[-0-9.+*/()]+$/.test(js))return null;
  try{const v=Function('"use strict";return ('+js+')')();return Number.isFinite(v)?v:null;}catch(_){return null;}
}
function equations(text){
  const out=[];const t=flatten(text);let m;CHAIN.lastIndex=0;
  while((m=CHAIN.exec(t))){
    const before=t.slice(Math.max(0,m.index-6),m.index), after=t.slice(m.index+m[0].length,m.index+m[0].length+18);
    if(/[0-9.+\-−×÷*(]\s*$/.test(before)){S.skipUnsup++;continue;}
    if(/^\s*[+\-−×÷*/)*]/.test(after)){S.skipUnsup++;continue;}
    if(/[√∛∜^⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]/.test(before+after+m[0])){S.skipUnsup++;continue;}
    if(/\d\s*:\s*\d/.test(m[0])||/\d\s*:\s*$/.test(before)){S.skipUnsup++;continue;}   // clock/time like ٢:٤٠ + ٥٠ = ٣:٣٠   // radicals / powers are algebra, not plain arithmetic
    const parts=m[0].split('=').map(x=>x.trim());
    if(parts.some(x=>/[a-zA-Zء-ي]/.test(x))){S.skipVar++;continue;}
    const vals=parts.map(evalExpr);
    if(vals.some(v=>v===null)){S.skipUnsup++;continue;}
    out.push({raw:m[0].replace(/\s+/g,' '),parts,vals,
      variable:/[a-zA-Zء-ي]\s*$/.test(before)||/^\s*[a-zA-Zء-ي]/.test(after),
      ctx:t.replace(/\s+/g,' ').slice(Math.max(0,m.index-45),m.index+m[0].length+45)});
  }
  return out;
}
function classify(eq){
  if(eq.variable){S.skipVar++;return 'var';}
  S.checked++;
  const v0=eq.vals[0];
  const ok=eq.vals.every(v=>Math.abs(v-v0)<=1e-6*Math.max(1,Math.abs(v0)));
  return ok?'ok':'bad';
}
let TITLES=[];
function report(file,p,eq,note){
  const multi=eq.vals.length>2;
  if(multi)S.ambiguous++; else S.bugs++;
  const ci=(p.match(/chapters\[(\d+)\]/)||[])[1];
  const chLab=ci!==undefined&&TITLES[ci]?` [${TITLES[ci]}]`:'';
  console.log(`${multi?'REVIEW':'BUG'} ${path.relative(ROOT,file)}${chLab} ${p}: ${eq.raw} → ${eq.vals.map(v=>+v.toFixed(6)).join(" ≠ ")} — ${note}\n     ...${eq.ctx}...`);
}
function checkText(file,p,text,expect){ // expect: 'true' | 'false' | 'any'
  let bad=0,total=0;
  for(const eq of equations(text)){
    S.found++;
    const k=classify(eq);
    if(k==='unsup'||k==='var')continue;
    total++;
    if(k==='bad')bad++;
  }
  if(expect==='true'&&bad)for(const eq of equations(text))if(classify(eq)==='bad')report(file,p,eq,'statement marked correct but arithmetic is wrong');
  const proseLen=flatten(text).replace(/[\d.\s+\-−×÷=/:،]/g,'').length;
  if(expect==='false'&&total&&!bad&&proseLen<14){
    S.bugs++;
    const ci2=(p.match(/chapters\[(\d+)\]/)||[])[1];
    const lab=ci2!==undefined&&TITLES[ci2]?` [${TITLES[ci2]}]`:'';
    console.log(`BUG ${path.relative(ROOT,file)}${lab} ${p}: marked خطأ but every equation in it is arithmetically true — ...${flatten(text).replace(/\s+/g,' ').slice(0,120)}...`);
  }
  return {total,bad};
}
function walk(node,p,file){
  if(Array.isArray(node)){node.forEach((x,i)=>walk(x,p+'['+i+']',file));return;}
  if(!node||typeof node!=='object')return;
  const stem=typeof node.q_ar==='string'?node.q_ar:(typeof node.q==='string'?node.q:null);
  if(stem!==null){
    const ans=typeof node.a_ar==='string'?node.a_ar:(typeof node.a==='string'?node.a:'');
    const ansNorm=String(ans).trim();
    const tfFromAnswer=/^(صح|خطأ|True|False)$/i.test(ansNorm)?(/^(صح|True)$/i.test(ansNorm)):null;
    const isTF=typeof node.isCorrect==='boolean'||tfFromAnswer!==null;
    const correct=typeof node.isCorrect==='boolean'?node.isCorrect:tfFromAnswer;
    // An error-analysis item quotes a deliberately wrong equation for the student to find, so its
    // stem must not be checked as a true statement; the explanation and the answer still are.
    const isErrorAnalysis=/تحليل خطأ|تحليل الأخطاء/.test(stem);
    if(!isErrorAnalysis){
      if(isTF)checkText(file,p+'.q',stem,correct?'true':'false');
      else checkText(file,p+'.q',stem,'true');
    }
    if(ansNorm&&equations(ansNorm).length)checkText(file,p+'.a',ansNorm,'true');
    if(typeof node.exp==='string'&&equations(node.exp).length)checkText(file,p+'.exp',node.exp,'true');
    return;
  }
  for(const k of Object.keys(node))walk(node[k],p+'.'+k,file);
}
function checkFile(file){
  const src=fs.readFileSync(file,'utf8');
  const ctx={window:{}};vm.runInContext(src,vm.createContext(ctx));
  const D=ctx.window.revisionData;if(!D)return false;
  S.files++;TITLES=D.chaptersTitles||[];walk(D,'',file);return true;
}
const files=process.argv.slice(2).filter(a=>!a.startsWith('--'));
if(!files.length){
  const all=[];const w=d=>fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{const p=path.join(d,e.name);if(e.isDirectory())w(p);else if(e.name.endsWith('_revision.js'))all.push(p);});
  w(path.join(ROOT,'data'));files.push(...all);
}
for(const f of files)checkFile(f);
const pct=S.found?((100*S.checked/S.found).toFixed(1)):'0.0';
console.log(`\nrevision-check: ${S.files} files · ${S.checked}/${S.found} equations checked (${pct}%) · ${S.bugs} wrong · ${S.ambiguous} ambiguous`);
console.log(`  not checked: variable/geometry ${S.skipVar}, unparsable ${S.skipUnsup}`);
process.exit(0);
