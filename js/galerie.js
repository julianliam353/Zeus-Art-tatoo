(() => {
 const grid=document.getElementById('galleryGrid'),box=document.getElementById('lightbox'),content=document.getElementById('lightboxContent'),close=document.getElementById('lightboxClose'),download=document.getElementById('downloadImage');
 if(!grid||!box)return;let activeUrl='',holdTimer=null;
 function show(item){
   const img=item.querySelector('img');
   if(img){activeUrl=img.currentSrc||img.src;content.innerHTML='';const big=img.cloneNode();big.removeAttribute('width');content.appendChild(big)}
   else{activeUrl='';content.innerHTML='<div style="width:min(80vw,650px);height:min(75vh,650px);display:grid;place-items:center;background:linear-gradient(145deg,#51418a,#24202b,#a18b6c);font:600 38px Georgia;color:white;text-align:center">'+(item.dataset.label||'ZEUS ART TATOO')+'</div>'}
   box.classList.add('show');document.body.style.overflow='hidden';
 }
 function hide(){box.classList.remove('show');document.body.style.overflow='';}
 grid.querySelectorAll('.gallery-item').forEach(item=>{
   item.addEventListener('click',()=>show(item));
   item.addEventListener('contextmenu',e=>{if(item.querySelector('img'))return;e.preventDefault();alert('Ajoutez une vraie photo pour activer le téléchargement.')});
   item.addEventListener('touchstart',()=>{holdTimer=setTimeout(()=>{if(item.querySelector('img')){show(item);download?.click()}},650)},{passive:true});
   ['touchend','touchmove','touchcancel'].forEach(ev=>item.addEventListener(ev,()=>clearTimeout(holdTimer),{passive:true}));
 });
 close?.addEventListener('click',hide);box.addEventListener('click',e=>{if(e.target===box)hide()});document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
 download?.addEventListener('click',()=>{if(!activeUrl)return;const a=document.createElement('a');a.href=activeUrl;a.download='zeus-art-tatoo.jpg';document.body.appendChild(a);a.click();a.remove()});
})();
