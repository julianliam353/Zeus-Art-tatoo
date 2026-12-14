(() => {
 const toggle=document.getElementById('menuToggle'), panel=document.getElementById('menuPanel'), overlay=document.getElementById('menuOverlay');
 const close=()=>{panel?.classList.remove('open');overlay?.classList.remove('show');toggle?.classList.remove('active');toggle?.setAttribute('aria-expanded','false')};
 toggle?.addEventListener('click',()=>{const open=!panel.classList.contains('open');panel.classList.toggle('open',open);overlay.classList.toggle('show',open);toggle.classList.toggle('active',open);toggle.setAttribute('aria-expanded',String(open))});
 overlay?.addEventListener('click',close);panel?.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
 const current=location.pathname.split('/').pop()||'index.html';panel?.querySelectorAll('a').forEach(a=>{if(a.getAttribute('href')===current)a.classList.add('active')});
 let lang=localStorage.getItem('zeusLang')||'fr';const langBtn=document.getElementById('langToggle');
 function applyLang(){document.documentElement.lang=lang;document.querySelectorAll('[data-fr][data-en]').forEach(el=>{el.innerHTML=el.dataset[lang]});if(langBtn)langBtn.textContent=lang==='fr'?'EN':'FR';localStorage.setItem('zeusLang',lang)}
 langBtn?.addEventListener('click',()=>{lang=lang==='fr'?'en':'fr';applyLang()});applyLang();
 document.getElementById('year')&&(document.getElementById('year').textContent=new Date().getFullYear());
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
 document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
})();
