const fs=require("fs"),vm=require("vm");
const AR='٠١٢٣٤٥٦٧٨٩';
const norm=s=>String(s||"").replace(/[\u200e\u200f\u061c\u202a-\u202e\u2066-\u2069]/g,"").replace(/[٠-٩]/g,d=>String(AR.indexOf(d))).replace(/\u066b/g,'.').replace(/\u066c/g,'');
const NUM='-?\\d+(?:\\.\\d+)?';
const OP='[+\\-−×÷*/]';
const ATOM='(?:'+NUM+'|\\([^()]*\\))';
const TERM=ATOM+'(?:\\s*'+OP+'\\s*'+ATOM+')*';
const CHAIN=new RegExp('('+TERM+')','g');
function evalExpr(e){const js=e.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/\s+/g,'');if(!/^[-0-9.+*/()]+$/.test(js))return null;try{const v=Function('"use strict";return ('+js+')')();return Number.isFinite(v)?v:null;}catch(_){return null;}}
function flat(s){let t=norm(s);for(let i=0;i<4;i++)t=t.replace(/(\d)\s+(\d{3})(?!\d)/g,'$1$2');return t;}
function num(s){const raw=norm(s).replace(/[\u2066\u2069\u200e\u200f]/g,'').trim();
  const mx=raw.match(/^[−-]?(\d+)\s*و\s*(\d+)\s*\/\s*(\d+)$/);
  if(mx)return (+mx[1])+(+mx[2])/(+mx[3]);
  const fr=raw.match(/^[−-]?(\d+)\s*\/\s*(\d+)$/);
  if(fr)return ((+fr[1])/(+fr[2]))*((/^[−-]/.test(raw))?-1:1);
  const t=raw.replace(/[^\d.\-−]/g,'').replace(/−/g,'-');if(!/^-?\d+(\.\d+)?$/.test(t))return null;return +t;}
const S={checked:0,skipped:0,ok:0,bad:0};
const bads=[];
const path0=require("path");
let FILES=process.argv.slice(2).filter(a=>!a.startsWith("--"));
if(!FILES.length){const all=[];const w=d=>fs.readdirSync(d,{withFileTypes:true}).forEach(e=>{const q=path0.join(d,e.name);if(e.isDirectory())w(q);else if(e.name.endsWith("_revision.js"))all.push(q);});w("data");FILES=all;}
for(const f of FILES){
  const ctx={window:{}};vm.runInContext(fs.readFileSync(f,"utf8"),vm.createContext(ctx));
  const D=ctx.window.revisionData;if(!D)continue;
  (D.chapters||[]).forEach((c,ci)=>{
    if(!c)return;
    (c.mcq||[]).forEach((it,ii)=>{
      const stem=flat(it.q_ar||it.q||"");
      const ansRaw=(it.a_ar!==""&&it.a_ar!==undefined)?it.a_ar:it.a;
      if(/تقدير|قدّر|قدر |بالتقريب|أقرب|تقريب|على صورة|كسر عشري|كسر اعتيادي|مقارنة|رتب/.test(stem)){S.skipped++;return;}
      if(/[a-zA-Z]/.test(stem)){S.skipped++;return;}
      if(/تقييم الدرس|تقييم ذاتي|مثال|س\s*\d/.test(stem)){S.skipped++;return;}
      if(!/ناتج|احسب|أوجد|كم|ما قيمة|بكم/.test(stem)){S.skipped++;return;}
      if(/معكوس|ميل|صورة النقطة|تمدد|حل المعادلة|مقلوب|مقياس|انعكاس/.test(stem)){S.skipped++;return;}
      if(/[|]/.test(stem)){S.skipped++;return;}
      if(/[⁰¹²³⁴⁵⁶⁷⁸⁹^]/.test(stem)){S.skipped++;return;}   // powers: not plain arithmetic
      if(/المسموح|المتبقي|سعراً|كم سعر|لها نفس ناتج/.test(stem)){S.skipped++;return;}
      if(/[+\-−×÷]/.test(String(norm(ansRaw)).trim())){S.skipped++;return;}
      const rem=flat(String(ansRaw)).match(/(\d+)\s*والباقي\s*(\d+)/);
      if(rem){
        const chains0=[];let mm;CHAIN.lastIndex=0;
        while((mm=CHAIN.exec(stem)))if(/[÷/]/.test(mm[1]))chains0.push(mm[1]);
        if(chains0.length===1){
          const parts=chains0[0].split(/[÷/]/).map(x=>num(x));
          if(parts.length===2&&parts[0]!==null&&parts[1]!==null){
            S.checked++;
            const q=+rem[1],r=+rem[2];
            if(q*parts[1]+r===parts[0])S.ok++;
            else{S.bad++;if(bads.length<15)bads.push(`${f.split("/").pop()} ch${ci}.mcq[${ii}]: ${chains0[0]} => answer "${ansRaw}" (check ${q}*${parts[1]}+${r}=${q*parts[1]+r})`);}
            return;
          }
        }
        S.skipped++;return;
      }
      const ansVal=num(ansRaw);
      if(ansVal===null){S.skipped++;return;}
      const chains=[];let m;CHAIN.lastIndex=0;
      while((m=CHAIN.exec(stem))){
        const before=stem.slice(Math.max(0,m.index-5),m.index), after=stem.slice(m.index+m[0].length,m.index+m[0].length+8);
        if(/[0-9.\-−×÷*/]/.test(before.slice(-1)))continue;
        if(!new RegExp(OP).test(m[1]))continue;
        if(/[√∛∜^]/.test(before+m[1]+after))continue;
        chains.push(m[1]);
      }
      if(chains.length!==1){S.skipped++;return;}
      if(/[a-zA-Zء-ي]/.test(chains[0])){S.skipped++;return;}
      let v=evalExpr(chains[0]);
      const rng=chains[0].match(/^(\d+(?:\.\d+)?)\s*[−-]\s*(\d+(?:\.\d+)?)$/);
      if(rng&&+rng[1]<+rng[2])v=(+rng[1]+ +rng[2])/2;   // "80−90" is a class range, answer is its midpoint
      if(v===null){S.skipped++;return;}
      S.checked++;
      if(Math.abs(v-ansVal)<=1e-6*Math.max(1,Math.abs(v)))S.ok++;
      else{S.bad++;if(bads.length<15)bads.push(`${f.split("/").pop()} ch${ci}.mcq[${ii}]: stem="${stem.slice(0,60)}" answer="${ansRaw}" (computed ${+v.toFixed(4)})`);}
    });
  });
}
console.log(`mcq numeric: checked ${S.checked}, correct ${S.ok}, WRONG ${S.bad}, skipped ${S.skipped}`);
bads.forEach(b=>console.log("  "+b));
