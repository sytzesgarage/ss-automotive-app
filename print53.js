/* Print the document in the top-level page, not inside an iframe. */
openPrint4=function(){
 const old=document.getElementById('printOverlay4');if(old)old.remove();
 const el=document.createElement('div');el.id='printOverlay4';el.className='printOverlay4';
 el.innerHTML='<div class="printbar4"><button class="secondary" id="printClose4">✕ Sluiten</button><button class="primary" id="printNow4">Afdrukken / PDF</button><button class="secondary" id="printExternal53">Open document</button></div><iframe title="Documentvoorbeeld"></iframe>';
 document.body.append(el);const frame=el.querySelector('iframe');let html='';
 function cleanup(){document.body.classList.remove('printing53');document.getElementById('printRoot53')?.remove();}
 function close(){cleanup();el.remove();}
 document.getElementById('printClose4').onclick=close;
 document.getElementById('printNow4').onclick=()=>{
  if(!html)return alert('Document is nog niet klaar.');cleanup();
  const parsed=new DOMParser().parseFromString(html,'text/html');
  const root=document.createElement('div');root.id='printRoot53';
  const shadow=root.attachShadow({mode:'open'});const style=document.createElement('style');
  style.textContent=Array.from(parsed.querySelectorAll('style')).map(s=>s.textContent.replace(/\bbody\b/g,'.document53')).join('\n');shadow.append(style);
  const content=document.createElement('div');content.className='document53';parsed.body.querySelectorAll('script').forEach(s=>s.remove());content.innerHTML=parsed.body.innerHTML;shadow.append(content);document.body.append(root);
  document.body.classList.add('printing53');
  try{window.print();}catch(e){cleanup();alert('Afdrukken niet beschikbaar. Gebruik Open document.');}
 };
 window.addEventListener('afterprint',cleanup,{once:true});
 document.getElementById('printExternal53').onclick=()=>{
  if(!html)return alert('Document is nog niet klaar.');
  const url=URL.createObjectURL(new Blob([html],{type:'text/html'}));
  const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.click();setTimeout(()=>URL.revokeObjectURL(url),120000);
 };
 return {document:{write(value){html+=value;},close(){frame.srcdoc=html;}}};
};
