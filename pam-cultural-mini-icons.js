/* Small original PAM cultural illustrations on interior sections. */
(function(){
 'use strict';
 if(document.documentElement.dataset.pamCultureMarks==='ready')return;
 document.documentElement.dataset.pamCultureMarks='ready';
 const drawings=[
  '<path d="M7 8h18l-2 5c-1 2-1 3-1 5 0 5-3 8-6 8s-6-3-6-8c0-2 0-3-1-5z"/><path d="M9 13h14M11 18h10M12 28l-3 3m12-3 3 3"/><path class="warm" d="M16 2c-4 5 3 6 0 11m-5-8c-3 4 2 5 0 8m10-8c-3 4 2 5 0 8"/>',
  '<path d="M3 18c7-12 18-16 28-11-4 11-15 18-28 11z"/><path d="M4 18 29 7M9 22c6 3 13 2 19-3"/><path class="warm" d="M10 13c4 2 7 5 9 9"/>',
  '<path d="m2 24 8-12 6 8 7-13 9 17"/><path d="M3 25h28M5 29c5-4 9 3 14 0s8 2 13-1"/><path class="warm" d="M10 12l-2 3m15-8-2 4"/>',
  '<path d="M4 15q12-7 24 0l-2 13q-10 7-20 0z"/><path d="M5 19h22M5 24h21M8 15l-1 13m8-16v17m8-14 1 12"/><path class="warm" d="M3 31q13 5 27 0"/>'
 ];
 const targets=document.querySelectorAll('section[id]:not(.pam-banner):not(.hero):not(#pam-global-page-finder)');
 targets.forEach((section,index)=>{
  if(section.querySelector(':scope > .pam-culture-mark'))return;
  section.classList.add('pam-has-culture-mark');
  const mark=document.createElement('span');
  mark.className='pam-culture-mark';
  mark.setAttribute('aria-hidden','true');
  mark.innerHTML='<svg viewBox="0 0 34 34" focusable="false"><defs><linearGradient id="pamCultureGradient" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#35d8f2"/><stop offset="1" stop-color="#e7bd68"/></linearGradient></defs>'+drawings[index%drawings.length]+'</svg>';
  section.insertBefore(mark,section.firstChild);
 });
})();
