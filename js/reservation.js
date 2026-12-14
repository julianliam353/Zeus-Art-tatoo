document.getElementById('bookingForm')?.addEventListener('submit',e=>{
 e.preventDefault();
 const v=id=>document.getElementById(id).value.trim();
 const lang=localStorage.getItem('zeusLang')||'fr';
 const message=lang==='fr'
 ?`Bonjour ZEUS ART TATOO, je souhaite prendre rendez-vous.\nNom : ${v('name')}\nVille : ${v('city')}\nPrestation : ${v('service')}\nZone souhaitée : ${v('placement')||'Non précisée'}\nDate souhaitée : ${v('date')||'À discuter'}\nDétails : ${v('details')||'À discuter'}`
 :`Hello ZEUS ART TATOO, I would like to book an appointment.\nName: ${v('name')}\nCity: ${v('city')}\nService: ${v('service')}\nBody placement: ${v('placement')||'Not specified'}\nPreferred date: ${v('date')||'To discuss'}\nDetails: ${v('details')||'To discuss'}`;
 window.open('https://wa.me/237691623739?text='+encodeURIComponent(message),'_blank','noopener');
});
