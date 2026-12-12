(async function(){
const out=[]; const S=ms=>new Promise(r=>setTimeout(r,ms));
await S(600); try{
const L=window.__lab, q=s=>document.querySelector(s);
const d={formato:"festweb-up05",version:1,alumno:"Ana García",a0501:{completo:true,codigo:{ff:'return fecha;'}}};
const inp=q("#pArchivo"); const dt=new DataTransfer(); dt.items.add(new File([JSON.stringify(d)],"FestWeb_UP05_Ana_Garcia.json",{type:"application/json"})); inp.files=dt.files; inp.dispatchEvent(new Event("change",{bubbles:true}));
await S(3000);
out.push("origen: "+L.cargar().origen+" · alumno: "+L.cargar().alumno);
out.push("usa ff del archivo: "+/const formatearFecha = \(fecha\) => \{\nreturn fecha;/.test(L.programa(L.cargar())));
const malo={formato:"otro"}; 
L.irA("partida"); q('[data-act="p-cambiar"]').click(); await S(100);
const i2=q("#pArchivo"); const d2=new DataTransfer(); d2.items.add(new File([JSON.stringify({formato:"festweb-up05",a0502:{}})],"x.json")); i2.files=d2.files; i2.dispatchEvent(new Event("change",{bubbles:true}));
await S(3000); out.push("sin a0501: "+(q("#fbPartida")||{}).innerText+" | origen="+L.cargar().origen+" | i2="+!!i2+" | "+q("#contenido").innerText.slice(0,300));
}catch(e){out.push("EXC "+e.stack);}
const p=document.createElement("pre");p.id="RESULT";p.textContent=out.join("\n");document.body.appendChild(p);
})();
