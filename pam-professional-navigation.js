/* PAM PROFESSIONAL NAVIGATION — accessible mobile menu */
(function(){
  function init(){
    const header=document.querySelector('.pam-site-header');
    const nav=header&&header.querySelector('.pam-main-nav');
    if(!header||!nav||header.dataset.professionalNavReady==='1')return;
    header.dataset.professionalNavReady='1';
    const toggle=document.createElement('button');
    toggle.type='button';
    toggle.className='pam-nav-toggle';
    toggle.setAttribute('aria-controls',nav.id||'pam-primary-navigation');
    toggle.setAttribute('aria-expanded','false');
    toggle.innerHTML='<span aria-hidden="true">☰</span><span>Menu</span>';
    if(!nav.id)nav.id='pam-primary-navigation';
    header.insertBefore(toggle,nav);
    function close(){
      header.dataset.navOpen='false';
      toggle.setAttribute('aria-expanded','false');
      toggle.innerHTML='<span aria-hidden="true">☰</span><span>Menu</span>';
    }
    toggle.addEventListener('click',function(){
      const open=header.dataset.navOpen!=='true';
      header.dataset.navOpen=String(open);
      toggle.setAttribute('aria-expanded',String(open));
      toggle.innerHTML=open?'<span aria-hidden="true">✕</span><span>Close</span>':'<span aria-hidden="true">☰</span><span>Menu</span>';
    });
    nav.addEventListener('click',function(event){
      if(event.target.closest('a'))close();
    });
    document.addEventListener('keydown',function(event){
      if(event.key==='Escape'&&header.dataset.navOpen==='true'){close();toggle.focus();}
    });
    window.addEventListener('resize',function(){if(window.innerWidth>760)close();});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
