import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
function generatePDF(doc){
 const regular=[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584];
 const heavy=[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584];
 const clean=s=>s.replace(/[^\x20-\x7e]/g,"-");
 const esc=s=>clean(s).replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)");
 const width=(s,size,bold=false)=>[...clean(s)].reduce((a,c)=>a+(bold?heavy:regular)[c.charCodeAt(0)-32],0)*size/1000;
 const rows=[["heading","PROFESSIONAL SUMMARY"],["body",doc.summary],["heading","CORE CAPABILITIES"],["body",doc.skills],...doc.rows];
 const wrap=(s,limit,size,bold)=>{const out=[];let l="";for(const w of clean(s).split(/\s+/)){const t=l?l+" "+w:w;if(l&&width(t,size,bold)>limit){out.push(l);l=w;}else l=t;}if(l)out.push(l);return out;};
 const links=[["LinkedIn","https://www.linkedin.com/in/poojakiran/"],["GitHub","https://github.com/poojakira"],["Portfolio","https://poojakira.github.io/Pooja_Kiran_Portfolio_Website/"],["ORCID","https://orcid.org/0009-0004-2010-9350"]];
 let pages=[],commands=[],annotations=[],y=0;
 const line=(s,size,bold=false,x=45,url=null)=>{const w=width(s,size,bold);if(x+w>568.5||y<42||y+size>790)throw Error("Layout overflow: "+s);commands.push(`BT /${bold?"F2":"F1"} ${size} Tf ${url?"0.10 0.25 0.45":"0 0 0"} rg ${x.toFixed(2)} ${y.toFixed(2)} Td (${esc(s)}) Tj ET`);if(url){if(!/^https:\/\/|^mailto:/.test(url))throw Error("Invalid link");annotations.push({rect:[x,y-2,x+w,y+size],url});}};
 const centered=(s,size,bold=false)=>line(s,size,bold,(612-width(s,size,bold))/2);
 const start=()=>{commands=[];annotations=[];y=754;centered("POOJA KIRAN",20,true);y-=23;centered(doc.title,10.5,true);y-=15;centered("Tempe, AZ | Open to relocation | 480-776-7745 | poojakiranbhardwaj@gmail.com",9);y-=14;const total=links.reduce((a,[s])=>a+width(s,9),0)+3*width("  |  ",9);let x=(612-total)/2;for(let i=0;i<links.length;i++){let [s,url]=links[i];line(s,9,false,x,url);x+=width(s,9);if(i<links.length-1){line("  |  ",9,false,x);x+=width("  |  ",9);}}y-=18;};
 const end=()=>{commands.push("0.65 w 45 33 m 567 33 l S");commands.push(`BT /F1 8 Tf 0 0 0 rg 45 22 Td (Pooja Kiran | ${pages.length+1}) Tj ET`);pages.push({stream:commands.join("\n")+"\n",annotations});};
 const measure=scale=>rows.map(([kind,s,url])=>{const size=kind==="heading"?11:kind==="small"?8.5:kind==="meta"?9:10;const bold=kind==="heading"||kind==="role";const x=kind==="bullet"?54:45;const lines=wrap(s,567-x,size,bold);const leading=size+scale;const height=kind==="heading"?18:lines.length*leading+(kind==="role"?2:1);return{kind,s,url,size,bold,x,lines,leading,height};});
 let layout=measure(2.5);if(layout.reduce((a,r)=>a+r.height,0)>642)layout=measure(1.6);
 start();
 for(let i=0;i<layout.length;i++){const r=layout[i];if((doc.expanded && r.s==="SELECTED INDEPENDENT ENGINEERING & RESEARCH") || y-r.height<45){end();start();}if(r.kind==="heading"){y-=2;line(r.s,r.size,true);y-=5;commands.push(`0.55 w 45 ${y.toFixed(2)} m 567 ${y.toFixed(2)} l S`);y-=11;continue;}for(let j=0;j<r.lines.length;j++){if(r.kind==="bullet"&&j===0)line("-",r.size,false,45);line(r.lines[j],r.size,r.bold,r.x,r.url);y-=r.leading;}y-=r.kind==="role"?2:1;}
 end();
 const objects=["<< /Type /Catalog /Pages 2 0 R >>","","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>"];const ids=[];
 for(const page of pages){const p=objects.length+1,c=p+1;ids.push(p);objects.push("",`<< /Length ${page.stream.length} >>\nstream\n${page.stream}endstream`);const ann=[];for(const a of page.annotations){const id=objects.length+1;ann.push(id);objects.push(`<< /Type /Annot /Subtype /Link /Rect [${a.rect.map(x=>x.toFixed(2)).join(" ")}] /Border [0 0 0] /A << /S /URI /URI (${esc(a.url)}) >> >>`);}objects[p-1]=`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font /F1 3 0 R /F2 4 0 R >> >> /Contents ${c} 0 R /Annots [${ann.map(n=>`${n} 0 R`).join(" ")}] >>`;objects[p-1]=objects[p-1].replace("/Font /F1","/Font << /F1").replace("/F2 4 0 R >> >> /Contents","/F2 4 0 R >> >> /Contents");}
 objects[1]=`<< /Type /Pages /Kids [${ids.map(n=>`${n} 0 R`).join(" ")}] /Count ${ids.length} >>`;
 let pdf="%PDF-1.4\n",offsets=[0];for(let i=0;i<objects.length;i++){offsets.push(pdf.length);pdf+=`${i+1} 0 obj\n${objects[i]}\nendobj\n`;}const startxref=pdf.length;pdf+=`xref\n0 ${offsets.length}\n0000000000 65535 f \n`+offsets.slice(1).map(n=>String(n).padStart(10,"0")+" 00000 n \n").join("")+`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${startxref}\n%%EOF\n`;return{pdf,pages:pages.length,links:pages.reduce((a,p)=>a+p.annotations.length,0)};
}
const resumes=JSON.parse(fs.readFileSync(path.join(root,"resume/public-resumes.json"),"utf8"));
for(const doc of resumes){const {pdf,pages}=generatePDF(doc);const target=path.join(root,"public",doc.filename);if(process.argv.includes("--check")){if(fs.readFileSync(target,"utf8")!==pdf)throw new Error("Resume source/PDF drift: "+doc.filename);}else fs.writeFileSync(target,pdf,"ascii");console.log(doc.filename,pages+" pages");}
