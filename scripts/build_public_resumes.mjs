import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),"..");
function generatePDF(doc){
  const clean=s=>s.replace(/[^\x20-\x7e]/g,"-");
  const esc=s=>clean(s).replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)");
  const pages=[];let commands=[], y=750;
  const line=(s,size=10,bold=false,x=45)=>{commands.push(`BT /${bold?"F2":"F1"} ${size} Tf ${x} ${y} Td (${esc(s)}) Tj ET`);};
  const wrap=(s,max)=>{const lines=[];let l="";for(const w of clean(s).split(/\s+/)){if(l&&l.length+w.length+1>max){lines.push(l);l=w;}else l+=(l?" ":"")+w;}if(l)lines.push(l);return lines;};
  const start=()=>{commands=[];y=750;line("POOJA KIRAN",21,true);y-=25;line(doc.title,10.5,true);y-=17;line("Tempe, AZ | poojakiranbhardwaj@gmail.com | 480-776-7745",9);y-=13;line("linkedin.com/in/poojakiran | github.com/poojakira | orcid.org/0009-0004-2010-9350",9);y-=19;};
  const end=()=>{commands.push("0.65 w 45 33 m 567 33 l S");commands.push(`BT /F1 8 Tf 45 22 Td (Pooja Kiran | ${pages.length+1}) Tj ET`);pages.push(commands.join("\n")+"\n");};
  const rows=[["heading","PROFESSIONAL SUMMARY"],["body",doc.summary],["heading","CORE CAPABILITIES"],["body",doc.skills],...doc.rows];
  start();
  for(let i=0;i<rows.length;i++){
    const [kind,s]=rows[i],size=kind==="heading"?11:kind==="small"?8.5:kind==="meta"?9:kind==="role"?10:10;
    const bold=kind==="heading"||kind==="role", x=kind==="bullet"?54:45;
    const lines=wrap(s,kind==="role"?86:kind==="small"?108:kind==="heading"?76:93);
    const h=lines.length*(size+3)+(kind==="heading"?8:kind==="role"?3:2);
    const next=rows[i+1];
    const guard=kind==="heading"?30:kind==="role"&&next?24:0;
    if(y-h-guard<47){end();start();}
    if(kind==="heading"){y-=3;line(s,size,true);y-=5;commands.push(`0.55 w 45 ${y} m 567 ${y} l S`);y-=11;continue;}
    for(let j=0;j<lines.length;j++){if(kind==="bullet"&&j===0)line("-",size,false,45);line(lines[j],size,bold,x);y-=size+3;}
    y-=kind==="role"?3:2;
  }
  end();
  const objects=["<< /Type /Catalog /Pages 2 0 R >>","", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>"];
  const ids=[];
  for(const stream of pages){const p=objects.length+1,c=p+1;ids.push(p);objects.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${c} 0 R >>`,`<< /Length ${stream.length} >>\nstream\n${stream}endstream`);}
  objects[1]=`<< /Type /Pages /Kids [${ids.map(n=>`${n} 0 R`).join(" ")}] /Count ${ids.length} >>`;
  let pdf="%PDF-1.4\n", offsets=[0];
  for(let i=0;i<objects.length;i++){offsets.push(pdf.length);pdf+=`${i+1} 0 obj\n${objects[i]}\nendobj\n`;}
  const startxref=pdf.length;pdf+=`xref\n0 ${offsets.length}\n0000000000 65535 f \n`+offsets.slice(1).map(n=>String(n).padStart(10,"0")+" 00000 n \n").join("")+`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${startxref}\n%%EOF\n`;
  return {pdf,pages:pages.length};
}
const resumes=JSON.parse(fs.readFileSync(path.join(root,"resume/public-resumes.json"),"utf8"));
for(const doc of resumes){const {pdf,pages}=generatePDF(doc);const target=path.join(root,"public",doc.filename);if(process.argv.includes("--check")){if(fs.readFileSync(target,"utf8")!==pdf)throw new Error("Resume source/PDF drift: "+doc.filename);}else fs.writeFileSync(target,pdf,"ascii");console.log(doc.filename,pages+" pages");}
