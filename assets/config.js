/* Configuración de medición y anuncios para TODOS tus sitios.
   1) GA_ID: tu ID de Google Analytics 4 (empieza con "G-"). Vacío = no mide.
   2) ADSENSE: tu ID de editor de AdSense ("ca-pub-..."). Vacío = sin anuncios.
   Cambia solo estas dos líneas y todos los sitios quedan conectados. */
window.RED_CONFIG = {
  GA_ID: "",
  ADSENSE: "",
  // 3) LOOKER: enlace para insertar tu informe de Looker Studio en el panel (opcional).
  LOOKER: ""
};
(function(c){
  var b=document.body||document.documentElement, sitio=(document.querySelector('meta[name="sitio"]')||{}).content||'otro';
  if(c.GA_ID && sitio!=='panel'){
    var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+c.GA_ID;document.head.appendChild(s);
    window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
    gtag('js',new Date());gtag('config',c.GA_ID,{content_group:sitio});
  }
  if(c.ADSENSE && sitio!=='panel'){
    var a=document.createElement('script');a.async=true;a.crossOrigin='anonymous';
    a.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+c.ADSENSE;document.head.appendChild(a);
  }
})(window.RED_CONFIG);
