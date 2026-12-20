/* PAM CULTURAL ARTWORK COLLECTION
   Original decorative vector scenes for PNG and Pacific place/culture identity.
   These are illustrative interpretations, not claims of authentic clan or sacred motifs.
*/
(function(){
 'use strict';
 if(document.documentElement.dataset.pamCultureArtV3==='ready')return;
 document.documentElement.dataset.pamCultureArtV3='ready';
 const scenes=[
  {name:'Pacific Islands',art:'<circle cx="111" cy="28" r="13" fill="#f5c76b"/><path d="M0 84Q28 69 55 84T110 82T180 82V140H0Z" fill="#168fa7"/><path d="M0 102Q32 87 64 102T128 100T180 99" fill="none" stroke="#9be7e6" stroke-width="4"/><path d="M32 87 52 49 72 87Z" fill="#327b59"/><path d="M51 51q-20-17-28-2 18-5 28 2m0 0q10-23 28-12-18 2-28 12" fill="#68a96c"/><path d="M86 91q18-17 36 0" fill="none" stroke="#f6d58c" stroke-width="3"/>'},
  {name:'Markham Valley',art:'<path d="M0 92 32 40 57 72 91 20 131 82 158 46 180 82V140H0Z" fill="#376d52"/><path d="m91 20 17 26-17-6-16 8z" fill="#e8f2e8"/><path d="M0 105Q45 88 88 105T180 102V140H0Z" fill="#218da0"/><path d="M0 116Q45 100 88 116T180 113" fill="none" stroke="#a6e5d7" stroke-width="4"/><path d="M140 93v-28m0 7q-17-15-23-2 14-3 23 2m0 0q8-18 22-10-13 1-22 10" fill="none" stroke="#75b56a" stroke-width="5"/>'},
  {name:'Sepik River',art:'<path d="M0 40Q45 20 85 42T180 36V140H0Z" fill="#275e4e"/><path d="M0 88Q35 67 72 89T145 87T180 83V140H0Z" fill="#168fa7"/><path d="M0 105Q35 85 72 106T145 104T180 100" fill="none" stroke="#9ce4d9" stroke-width="4"/><path d="M20 74q26-17 50 0l-7 10H28Z" fill="#d9a85b"/><path d="M24 75l-9 8m46-8 10 8" stroke="#f5d18a" stroke-width="3"/><path d="M105 63q18-16 39 0l-8 10h-23Z" fill="#4e9366"/>'},
  {name:'Clay Pot Cooking',art:'<path d="M0 119h180" stroke="#98633d" stroke-width="8"/><path d="M48 65h82l-8 45H56Z" fill="#b86d43" stroke="#f2c17d" stroke-width="4"/><path d="M43 65q46-20 92 0" fill="none" stroke="#e7b77b" stroke-width="7"/><path d="M63 57q-7-18 5-27 14 11 6 27m13 0q-4-22 12-30 14 14 5 30" fill="#5c9b60"/><path d="M66 111q-13 14 0 23m25-23q-10 14 0 23m23-23q-12 14 0 23" fill="none" stroke="#ffad42" stroke-width="5" stroke-linecap="round"/><path d="M79 46q-10-12 0-22m18 19q-8-13 3-24" fill="none" stroke="#c7d7df" stroke-width="4" stroke-linecap="round"/>'},
  {name:'Banana and Firewood',art:'<path d="M0 120h180" stroke="#8e5d3c" stroke-width="8"/><path d="M38 105 76 117m25-13 37 12" stroke="#c68a4e" stroke-width="9" stroke-linecap="round"/><path d="M78 111q-19-18-6-37 22 5 26 25-3 13-20 12m11-6q-4-22 15-32 17 18 3 34" fill="#ffb83e" stroke="#f4d36c" stroke-width="3"/><path d="M53 80q-12-16 2-27 16 12 8 27m15-3q-3-18 11-25 13 13 6 25" fill="#62a95d"/><path d="M70 116q-12 12 0 21m26-21q-9 12 0 21m24-21q-10 12 0 21" fill="none" stroke="#ff9b35" stroke-width="5" stroke-linecap="round"/>'},
  {name:'Vanimo Coast',art:'<circle cx="137" cy="30" r="15" fill="#f4c96d"/><path d="M0 82Q38 66 76 82T150 82T180 78V140H0Z" fill="#1489a7"/><path d="M0 101q25-14 50 0t50 0 50 0 30 0" fill="none" stroke="#9ce6df" stroke-width="4"/><path d="M22 85v-40m0 13q-23-20-30-2 20-5 30 2m0 0q15-26 34-13-22 3-34 13" fill="none" stroke="#5b9e62" stroke-width="6"/><path d="M76 93q28-25 56 0" fill="none" stroke="#f3d28a" stroke-width="3"/>'},
  {name:'Lae Harbour',art:'<path d="M0 81 31 49 59 73 87 33 121 78 150 48 180 77V140H0Z" fill="#426b59"/><path d="M0 98h180v42H0Z" fill="#167f9b"/><path d="M20 89h88l-10 14H30Z" fill="#d9a65e"/><path d="M53 88V54h6v34m0-27 25 20" stroke="#f4ca77" stroke-width="4" fill="none"/><path d="M115 94h48" stroke="#bce8e4" stroke-width="3"/>'},
  {name:'Bulolo Highlands',art:'<path d="M0 105 34 48 65 85 100 25 139 84 161 54 180 92V140H0Z" fill="#376a50"/><path d="m100 25 15 24-16-6-13 8z" fill="#edf2e7"/><path d="M0 112q38-17 75 0t105-1v29H0Z" fill="#a07849"/><path d="M27 104v-26m0 9q-16-15-23-3 14-3 23 3m0 0q9-19 22-10-13 1-22 10m113 16V79m0 9q-16-15-23-3 14-3 23 3m0 0q9-19 22-10-13 1-22 10" fill="none" stroke="#75a96a" stroke-width="5"/>'},
  {name:'Buka Island',art:'<path d="M0 88Q35 70 70 88T140 86T180 87V140H0Z" fill="#138fa7"/><path d="M0 107q35-14 70 0t70 0 40 0" fill="none" stroke="#b1eee5" stroke-width="4"/><path d="M49 90q39-49 78 0" fill="#e5bd7a"/><path d="M59 89v-19m58 19V70" stroke="#e5bd7a" stroke-width="4"/><path d="M22 83V42m0 14Q2 38-7 54q19-5 29 2m0 0q14-25 32-13-20 2-32 13" fill="none" stroke="#5c9e61" stroke-width="6"/>'},
  {name:'Rabaul Volcano',art:'<circle cx="145" cy="27" r="13" fill="#f5c66a"/><path d="M0 105 45 58 74 78 112 27 156 83 180 62V140H0Z" fill="#425f52"/><path d="M95 47q15-17 31-3l-8 8h-16Z" fill="#b9d4d3"/><path d="M0 111h180v29H0Z" fill="#147f99"/><path d="M0 119q40-9 80 0t100 0" fill="none" stroke="#a5e4df" stroke-width="3"/>'},
  {name:'Fiji',art:'<circle cx="142" cy="25" r="14" fill="#f6ca70"/><path d="M0 92Q42 72 85 92T180 88V140H0Z" fill="#118ca5"/><path d="M0 108q42-13 85 0t95 0" fill="none" stroke="#a8e9e0" stroke-width="4"/><path d="M34 91 55 54 76 91Z" fill="#3f8b5e"/><path d="M55 54q-18-16-28-3 17-5 28 3m0 0q12-22 28-12-18 2-28 12" fill="#78b76c"/><path d="M110 89q18-15 37 0" fill="none" stroke="#f4d48d" stroke-width="3"/>'},
  {name:'Vanuatu',art:'<path d="M0 105 38 71 65 91 95 45 128 91 153 69 180 96V140H0Z" fill="#3e7254"/><path d="M86 53q-13-15 0-29 14 13 0 29" fill="#d5d9d6"/><path d="M0 111q42-12 84 0t96 0v29H0Z" fill="#168ba4"/><path d="M0 122q42-10 84 0t96 0" fill="none" stroke="#b2e8df" stroke-width="3"/><path d="M141 85v-29m0 8q-17-15-23-3 14-3 23 3m0 0q11-19 24-9-14 1-24 9" fill="none" stroke="#6aa965" stroke-width="5"/>'},
  {name:'Solomon Islands',art:'<path d="M0 91Q40 72 80 91T160 89T180 89V140H0Z" fill="#168ca5"/><path d="M0 109q40-14 80 0t100 0" fill="none" stroke="#a8e8df" stroke-width="4"/><path d="M22 88 50 54 79 88Z" fill="#397e57"/><path d="M50 54q-20-17-29-3 17-4 29 3m0 0q13-22 29-11-17 2-29 11" fill="#76b46b"/><path d="M99 90q21-18 42 0" fill="none" stroke="#f1cf83" stroke-width="3"/><path d="M119 88v-20m0 5-13-8m13 8 13-8" stroke="#e8c47c" stroke-width="3"/>'}
 ];
 const sections=[...document.querySelectorAll('section[id]:not(.pam-banner):not(.hero):not(#pam-global-page-finder)')];
 sections.forEach((section,i)=>{
  const existing=section.querySelector(':scope > .pam-culture-art');
  if(existing)existing.remove();
  const scene=scenes[i%scenes.length];
  const wrap=document.createElement('div');
  wrap.className='pam-culture-art'+(i%5===0?' pam-culture-background':'');
  wrap.setAttribute('aria-hidden','true');
  wrap.innerHTML='<svg viewBox="0 0 180 140" role="presentation" focusable="false"><rect x="1" y="1" width="178" height="138" rx="17" fill="#0b2638" fill-opacity=".18" stroke="#70c9d4" stroke-opacity=".38"/>'+scene.art+'</svg><span>'+scene.name+'</span>';
  section.classList.add('pam-has-culture-art');
  section.insertBefore(wrap,section.firstChild);
 });
})();
