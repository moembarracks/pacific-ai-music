/* PAM cultural artwork: visible original Pacific/PNG-inspired illustrations. */
(function(){
 'use strict';
 if(document.documentElement.dataset.pamCultureArtV2==='ready')return;
 document.documentElement.dataset.pamCultureArt='ready';
 const scenes=[
  '<circle cx="90" cy="35" r="17" fill="#f5c76b"/><path d="M0 95Q35 66 70 91T140 83V130H0Z" fill="#168fa7"/><path d="M0 108Q35 88 70 105T140 100V130H0Z" fill="#35c5ce"/><path d="M42 91 65 48 85 91Z" fill="#377b62"/><path d="M65 48 85 91H65Z" fill="#75a978"/><path d="M22 100q18-20 36 0" fill="none" stroke="#f8e6b5" stroke-width="3"/><path d="M97 96q17-15 34 0" fill="none" stroke="#f8e6b5" stroke-width="3"/><path d="M75 90l13-18 13 18z" fill="#f5c76b"/><path d="M88 72v-9" stroke="#f5c76b" stroke-width="2"/>',
  '<path d="M0 92 28 54 48 78 77 27 111 79 140 48V130H0Z" fill="#376c59"/><path d="m77 27 13 21-13-5-12 8z" fill="#e8f1e7"/><path d="M0 104q30-17 58 0t82-1v27H0Z" fill="#2d9caa"/><path d="M0 115q30-10 58 0t82 0" fill="none" stroke="#b2e7dc" stroke-width="3"/><path d="M105 82q10-12 20 0l-5 7h-10z" fill="#f0c36a"/><path d="M112 81l3-5 3 5" fill="none" stroke="#fff0c9" stroke-width="2"/>',
  '<path d="M0 103Q35 86 70 100T140 97V130H0Z" fill="#278ca0"/><path d="M0 113q35-12 70 0t70 0" fill="none" stroke="#b8e9e0" stroke-width="3"/><path d="M12 90q22-17 43 0" fill="none" stroke="#e6c36d" stroke-width="4"/><path d="M24 89q9-11 18 0l-4 7H28z" fill="#e6c36d"/><path d="M80 86q18-22 39-2l-8 10H87z" fill="#4c8d66"/><path d="M85 85q18-11 30-1" fill="none" stroke="#d5efc8" stroke-width="3"/><circle cx="111" cy="83" r="2" fill="#071426"/><path d="M90 91l-8 5m29-5 9 4" stroke="#d5efc8" stroke-width="2"/>',
  '<path d="M0 102h140v28H0z" fill="#8d5939"/><path d="M28 76h72l-8 29H36z" fill="#c97842" stroke="#f3c27a" stroke-width="3"/><path d="M36 85h56" stroke="#f6d59a" stroke-width="3"/><path d="M42 76q-4-18 8-25 12 8 5 25m7 0q-2-19 12-26 11 10 3 26" fill="#4b9a62"/><path d="M50 105q-8 11 0 18m26-18q-8 11 0 18m-13-17q-6 9 0 16" fill="none" stroke="#ffb54d" stroke-width="4" stroke-linecap="round"/><path d="M47 105h35" stroke="#f5c76b" stroke-width="3"/>'
 ];
 const names=['Pacific islands','Markham Valley','Sepik River','Village cooking'];
 document.querySelectorAll('section[id]:not(.pam-banner):not(.hero):not(#pam-global-page-finder)').forEach((section,i)=>{
  if(section.querySelector(':scope > .pam-culture-art'))return;
  const wrap=document.createElement('div');
  wrap.className='pam-culture-art'+(i%4===0?' pam-culture-background':'');
  wrap.setAttribute('aria-hidden','true');
  const n=i%scenes.length;
  wrap.innerHTML='<svg viewBox="0 0 140 130" role="presentation" focusable="false"><rect x="1" y="1" width="138" height="128" rx="17" fill="#0b2638" fill-opacity=".16" stroke="#70c9d4" stroke-opacity=".35"/>'+scenes[n]+'</svg><span>'+names[n]+'</span>';
  section.classList.add('pam-has-culture-art');
  section.insertBefore(wrap,section.firstChild);
 });
})();