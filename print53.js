/* Local PDF writer: A4, selectable text, paginated, no network dependency. */
function makeDocumentPDF(doc){
 const enc=new TextEncoder(), pages=[];let commands=[],y=790;
 const clean=s=>String(s??'').replace(/€/g,'\u0080').replace(/[–—]/g,'-').replace(/[‘’]/g,"'").replace(/[“”]/g,'"').replace(/[^\x20-\xff]/g,'?');
 const literal=s=>Array.from(clean(s),c=>{let n=c.charCodeAt(0);return n>126?'\\'+n.toString(8).padStart(3,'0'):c==='('||c===')'||c==='\\'?'\\'+c:c}).join('');
 function text(s,x,yy,size=10,bold=false){commands.push(`BT /${bold?'F2':'F1'} ${size} Tf 1 0 0 1 ${x} ${yy} Tm (${literal(s)}) Tj ET`)}
 function page(){if(commands.length)pages.push(commands.join('\n'));commands=[];y=790;commands.push('0.78 0.1 0.13 rg 36 810 523 5 re f 0 0 0 rg');}
 function ensure(h){if(y-h<45)page()}
 function wrap(s,n){let out=[];for(const line of String(s??'').split('\n')){let a=line;while(a.length>n){let k=a.lastIndexOf(' ',n);if(k<1)k=n;out.push(a.slice(0,k));a=a.slice(k).trimStart()}out.push(a)}return out}
 function line(s,size=10,bold=false){for(const a of wrap(s,Math.floor(95*10/size))){ensure(size+5);text(a,36,y,size,bold);y-=size+5}}
 function gap(n=12){y-=n}
 page();line(doc.querySelector('h1')?.textContent||'S&S Automotive Solutions',20,true);line(doc.querySelector('h2')?.textContent||doc.title,16,true);gap();
 const cancelled=doc.querySelector('.cancelled');if(cancelled)line(cancelled.textContent,12,true);
 const blocks=[...doc.querySelectorAll('.meta > div')];for(const b of blocks){for(const br of b.querySelectorAll('br'))br.replaceWith('\n');for(const l of b.textContent.split('\n'))line(l);gap(8)}
 const xs=[36,260,307,375,430,480], widths=[38,7,11,8,7,14];
 function header(){ensure(24);commands.push(`0.12 0.12 0.12 rg 36 ${y-7} 523 22 re f 1 1 1 rg`);['Omschrijving','Aantal','Prijs excl.','Korting','BTW','Totaal excl.'].forEach((v,i)=>text(v,xs[i]+3,y,9,true));commands.push('0 0 0 rg');y-=24}
 header();for(const tr of doc.querySelectorAll('tbody tr')){const cells=[...tr.cells].map((c,i)=>wrap(c.textContent,widths[i]||12));let h=Math.max(...cells.map(c=>c.length));for(let j=0;j<h;j++){if(y<60){page();header()}cells.forEach((c,i)=>{if(c[j])text(c[j],xs[i]+3,y,9)});y-=13}commands.push(`0.85 G 36 ${y+3} m 559 ${y+3} l S 0 G`);y-=7}
 gap();for(const t of doc.querySelectorAll('.totals > div')){ensure(20);text(t.querySelector('span')?.textContent||'',315,y,10,t.classList.contains('grand'));text(t.querySelector('b')?.textContent||'',480,y,10,true);y-=19}gap();for(const p of doc.querySelectorAll('body > p:not(.cancelled),.foot')){for(const br of p.querySelectorAll('br'))br.replaceWith('\n');line(p.textContent)}
 if(commands.length)pages.push(commands.join('\n'));
 const objs=['','<< /Type /Catalog /Pages 2 0 R >>','', '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>','<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'];const kids=[];
 for(const p of pages){let id=objs.length;kids.push(`${id} 0 R`);objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${id+1} 0 R >>`);objs.push(`<< /Length ${enc.encode(p).length} >>\nstream\n${p}\nendstream`)}objs[2]=`<< /Type /Pages /Count ${kids.length} /Kids [${kids.join(' ')}] >>`;
 let pdf='%PDF-1.4\n',offsets=[0];for(let i=1;i<objs.length;i++){offsets.push(enc.encode(pdf).length);pdf+=`${i} 0 obj\n${objs[i]}\nendobj\n`}let start=enc.encode(pdf).length;pdf+=`xref\n0 ${objs.length}\n0000000000 65535 f \n`+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<< /Size ${objs.length} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`;return new Blob([pdf],{type:'application/pdf'});
}
openPrint4=function(){
 document.getElementById('printOverlay4')?.remove();const el=document.createElement('div');el.id='printOverlay4';el.className='printOverlay4';el.innerHTML='<div class="printbar4"><button class="secondary" data-act="close">Sluiten</button><button class="primary" data-act="share">Delen / AirPrint</button><button class="secondary" data-act="save">PDF opslaan</button><button class="secondary" data-act="print">Afdrukken</button></div><p style="margin:6px;color:#333;font-size:13px">Op iPhone: kies Delen / AirPrint en daarna Druk af of Bewaar in Bestanden.</p><iframe title="Documentvoorbeeld"></iframe>';document.body.append(el);let html='',blob,url,file,filename;
 const save=()=>{const a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove()};
 const share=async()=>{if(navigator.share&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file]})}catch(e){if(e.name!=='AbortError')save()}}else save()};
 el.querySelector('[data-act=close]').onclick=()=>{el.remove();if(url)setTimeout(()=>URL.revokeObjectURL(url),120000)};
 el.querySelector('[data-act=save]').onclick=()=>{if(blob)save()};el.querySelector('[data-act=share]').onclick=()=>{if(blob)share()};el.querySelector('[data-act=print]').onclick=()=>{if(!blob)return;if(/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform)){share()}else{const w=window.open(url,'_blank');if(!w)save()}};
 return {document:{write(v){html+=v},close(){try{const doc=new DOMParser().parseFromString(html,'text/html');filename=(doc.title||'document').replace(/[^a-zA-Z0-9._-]/g,'_')+'.pdf';blob=makeDocumentPDF(doc);file=new File([blob],filename,{type:'application/pdf'});url=URL.createObjectURL(blob);el.querySelector('iframe').srcdoc=html}catch(e){el.querySelector('p').textContent='PDF kon niet worden gemaakt: '+e.message;console.error(e)}}}};
};
