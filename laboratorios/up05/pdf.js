function cp1252(s){
  const map={"—":"\x97","–":"\x96","“":"\x93","”":"\x94","‘":"\x91","’":"\x92","•":"\x95","…":"\x85","€":"\x80","→":"->","✔":"[x]","«":"\xab","»":"\xbb"};
  s=String(s).normalize("NFC"); let out="";
  for(const ch of s){
    const c=ch.codePointAt(0);
    if(Object.prototype.hasOwnProperty.call(map,ch))out+=map[ch];
    else if(c<32)out+=" ";
    else if(c<127||(c>=160&&c<256))out+=ch;
    else out+="?";
  }
  return out;
}
function pdfEsc(s){return s.replace(/\\/g,"\\\\").replace(/\(/g,"\\(").replace(/\)/g,"\\)");}
function envolver(texto,size,sangria,mono){
  const max=Math.floor(495/((mono?0.6:0.53)*size))-(sangria||0);
  if(mono){const t=cp1252(texto), l=[]; for(let i=0;i<Math.max(1,t.length);i+=max)l.push(t.slice(i,i+max)); return l;}
  const pal=cp1252(texto).split(" "), l=[]; let act="";
  pal.forEach(w=>{
    while(w.length>max){if(act){l.push(act);act="";} l.push(w.slice(0,max)); w=w.slice(max);}
    if((act+" "+w).trim().length>max){l.push(act);act=w;} else act=(act?act+" ":"")+w;
  });
  l.push(act); return l;
}
function construyePDF(lineas){
  const pags=[[]]; let y=792; const M=50;
  lineas.forEach(L=>{
    const size=L.s||10, lh=size*1.45, sang=L.i||0, fuente=L.m?"F3":(L.b?"F2":"F1");
    const partes=L.t===""?[""]:envolver(L.t,size,sang,L.m);
    partes.forEach(txt=>{
      if(y-lh<M){pags.push([]); y=792;}
      y-=lh;
      pags[pags.length-1].push("BT /"+fuente+" "+size+" Tf "+(M+sang*size*0.53).toFixed(1)+" "+y.toFixed(1)+" Td ("+pdfEsc(txt)+") Tj ET");
    });
  });
  const n=pags.length, total=5+n*2;
  const lista=[null,"<< /Type /Catalog /Pages 2 0 R >>",null,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>"];
  const kids=[];
  pags.forEach((p,i)=>{
    const idc=6+i*2, idp=7+i*2, cont=p.join("\n");
    lista[idc]="<< /Length "+cont.length+" >>\nstream\n"+cont+"\nendstream";
    lista[idp]="<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents "+idc+" 0 R >>";
    kids.push(idp+" 0 R");
  });
  lista[2]="<< /Type /Pages /Kids ["+kids.join(" ")+"] /Count "+n+" >>";
  let pdf="%PDF-1.4\n"; const offs=[];
  for(let k=1;k<=total;k++){offs[k]=pdf.length; pdf+=k+" 0 obj\n"+lista[k]+"\nendobj\n";}
  const xref=pdf.length;
  pdf+="xref\n0 "+(total+1)+"\n0000000000 65535 f \n";
  for(let q=1;q<=total;q++)pdf+=("0000000000"+offs[q]).slice(-10)+" 00000 n \n";
  pdf+="trailer\n<< /Size "+(total+1)+" /Root 1 0 R >>\nstartxref\n"+xref+"\n%%EOF";
  const bytes=new Uint8Array(pdf.length);
  for(let b=0;b<pdf.length;b++)bytes[b]=pdf.charCodeAt(b)&255;
  return bytes;
}
function hash(s){let h=2166136261; for(let i=0;i<s.length;i++){h^=s.charCodeAt(i); h=Math.imul(h,16777619);} return ("00000000"+(h>>>0).toString(16)).slice(-8).toUpperCase();}
