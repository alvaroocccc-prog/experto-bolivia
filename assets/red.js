/* Red Experto Bolivia: interacción compartida */
(function(){
  var d=document, b=d.body;
  // Intro animada: solo la primera vez por sesión en cada sitio
  try{var k='intro-'+(b.dataset.sitio||'');if(sessionStorage.getItem(k)){b.classList.add('sin-intro')}else{sessionStorage.setItem(k,'1');setTimeout(function(){var i=d.getElementById('intro');if(i)i.remove()},1900)}}catch(e){}
  // Menú móvil
  var bt=d.querySelector('.burger'),m=d.querySelector('nav.menu');
  if(bt&&m)bt.addEventListener('click',function(){m.classList.toggle('abierto');bt.setAttribute('aria-expanded',m.classList.contains('abierto'))});
  // Aparición al hacer scroll
  var els=d.querySelectorAll('.card,article>h2,ol.steps>li,.tool,.callout,.table-wrap,.example,details.faq');
  els.forEach(function(e){e.classList.add('rev')});
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(en){en.forEach(function(x){if(x.isIntersecting){x.target.classList.add('vis');io.unobserve(x.target)}})},{rootMargin:'0px 0px -40px 0px'});els.forEach(function(e){io.observe(e)})}else{els.forEach(function(e){e.classList.add('vis')})}
  // Escalonar tarjetas
  d.querySelectorAll('.grid .card').forEach(function(c,i){c.style.transitionDelay=(i%6)*70+'ms'});
  // Barra de progreso y botón arriba
  var p=d.getElementById('progreso'),up=d.querySelector('.arriba');
  function sc(){var h=d.documentElement,max=h.scrollHeight-h.clientHeight;if(p)p.style.width=(max>0?h.scrollTop/max*100:0)+'%';if(up)up.classList.toggle('ver',h.scrollTop>600)}
  window.addEventListener('scroll',sc,{passive:true});sc();
  if(up)up.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});
  // Buscador de la portada
  var q=d.getElementById('buscar');
  if(q)q.addEventListener('input',function(){var t=q.value.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');d.querySelectorAll('.grid .card').forEach(function(c){var s=c.textContent.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');c.classList.toggle('oculta',t&&s.indexOf(t)<0)})});
})();
