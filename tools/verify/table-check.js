#!/usr/bin/env node
// Checks every generated numeric grid (area model / multiplication table) in a data file:
//   1. each cell == row label x column label
//   2. sum of cells == (sum of rows) x (sum of columns)
// Exit code 1 when a grid fails, so it can gate a push. Known-intended grids are listed
// in exceptions.json with the reason they are allowed to fail.
const fs=require('fs'),path=require('path'),vm=require('vm');
const ROOT=path.resolve(__dirname,'../..');
const EXC=JSON.parse(fs.readFileSync(path.join(__dirname,'exceptions.json'),'utf8')).tables||{};
const AR='٠١٢٣٤٥٦٧٨٩';
const norm=s=>String(s).replace(/[\u200e\u200f\u061c\u202a-\u202e\u2066-\u2069\u00a0]/g,' ')
  .replace(/[٠-٩]/g,d=>String(AR.indexOf(d))).replace(/\u066b/g,'.').replace(/\u066c/g,'');
const strip=h=>norm(h.replace(/<[^>]*>/g,' ')).replace(/\s+/g,' ').trim();
function num(s){
  if(s==null) return null;
  const raw=norm(s).replace(/<[^>]*>/g,' ').trim();
  const toks=raw.match(/-?[0-9][0-9\s,]*\.?[0-9]*/g)||[];
  const rest=raw.replace(/-?[0-9][0-9\s,]*\.?[0-9]*/g,'').replace(/[\s,،.\-]/g,'');
  if(toks.length!==1||rest!=='') return null;
  const v=Number(toks[0].replace(/[\s,]/g,''));
  return Number.isFinite(v)?v:null;
}
function tables(html){
  const out=[],re=/<table(?:(?!<table)[\s\S])*?<\/table>/gi;let m;
  while((m=re.exec(html))){
    const rows=[];const tr=/<tr[\s\S]*?<\/tr>/gi;let r;
    while((r=tr.exec(m[0]))){
      const cells=[];const c=/<(td|th)[^>]*>([\s\S]*?)<\/\1>/gi;let cc;
      while((cc=c.exec(r[0]))) cells.push({txt:strip(cc[2]),val:num(cc[2])});
      if(cells.length) rows.push(cells);
    }
    out.push(rows);
  }
  return out;
}
const fmt=n=>Number.isInteger(n)?String(n):String(+n.toFixed(6));
let checked=0,failed=0,allowed=0;
function checkFile(file){
  const rel=path.relative(ROOT,file);
  const src=fs.readFileSync(file,'utf8');
  const ctx={window:{}};vm.runInContext(src,vm.createContext(ctx));
  const D=ctx.window.richLessonData||ctx.window.lessonData;if(!D)return;
  const U=D.units||[];
  for(let ui=0;ui<U.length;ui++)for(let si=0;si<(U[ui].sections||[]).length;si++)for(let ti=0;ti<(U[ui].sections[si].steps||[]).length;ti++){
    const blocks=U[ui].sections[si].steps[ti].blocks||[];
    for(let bi=0;bi<blocks.length;bi++){
      const b=blocks[bi];if(!b||typeof b!=='object')continue;
      const html=(typeof b.html==='string'?b.html:'')+(typeof b.q==='string'?b.q:'');
      if(!html.includes('<table'))continue;
      tables(html).forEach((rows,ti2)=>{
        rows=rows.filter(r=>r.some(c=>c.txt!==''));
        if(rows.length<2)return;
        const w=Math.max(...rows.map(r=>r.length));
        rows=rows.map(r=>{const x=r.slice();while(x.length<w)x.push({txt:'',val:null});return x;});
        const cols=rows[0].slice(1).map(c=>c.val);
        const rlab=rows.slice(1).map(r=>r[0].val);
        const body=rows.slice(1).map(r=>r.slice(1).map(c=>c.val));
        if(!cols.every(v=>v!==null)||!rlab.every(v=>v!==null)||!body.every(r=>r.every(v=>v!==null)))return;
        checked++;
        const loc=`u${ui+1}.s${si}.st${ti}.b${bi}${ti2?'/t'+ti2:''}`;
        const colSum=cols.reduce((a,b)=>a+b,0),rowSum=rlab.reduce((a,b)=>a+b,0);
        const prod=colSum*rowSum;
        const sumCells=body.reduce((a,r)=>a+r.reduce((x,y)=>x+y,0),0);
        const bad=[];
        body.forEach((r,i)=>r.forEach((v,j)=>{const e=cols[j]*rlab[i];if(Math.abs(v-e)>1e-9)bad.push(`cell[${i+1}][${j+1}]=${fmt(v)} != ${fmt(rlab[i])}x${fmt(cols[j])}=${fmt(e)}`);}));
        const okCells=bad.length===0, okSum=Math.abs(sumCells-prod)<1e-9;
        if(okCells&&okSum)return;
        const key=`${rel}#${loc}`;
        if(EXC[key]){allowed++;console.log(`ALLOWED ${key}: ${EXC[key]}`);return;}
        failed++;
        console.log(`FAIL ${key}  cols=[${cols.map(fmt)}] rows=[${rlab.map(fmt)}] ${fmt(colSum)}x${fmt(rowSum)}=${fmt(prod)} but cells sum ${fmt(sumCells)}`);
        bad.forEach(x=>console.log(`     - ${x}`));
      });
    }
  }
}
const args=process.argv.slice(2);
const files=args.length?args:[];
if(!files.length){
  const walk=d=>fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{
    const p=path.join(d,e.name);
    if(e.isDirectory())walk(p); else if(e.name.endsWith('.js'))files.push(p);
  });
  walk(path.join(ROOT,'data'));
}
files.forEach(checkFile);
console.log(`\ntable-check: ${checked} numeric grids checked, ${failed} failed, ${allowed} allowed by exceptions`);
process.exit(failed?1:0);
