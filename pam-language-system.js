/* PACIFIC AI MUSIC — MULTILINGUAL WEBSITE FOUNDATION
   English remains the source language. Full-page translation uses the secure
   Alathreem endpoint only when that service is configured.
*/
(function () {
  'use strict';
  if (window.__PAM_LANGUAGE_SYSTEM_READY__) return;
  window.__PAM_LANGUAGE_SYSTEM_READY__ = true;
  const STORAGE_KEY = 'pamPreferredLanguage';
  const LANGUAGES = [
    ['en','English'],['tpi','Tok Pisin'],['ho','Hiri Motu'],['id','Bahasa Indonesia'],
    ['ms','Bahasa Melayu'],['tl','Filipino'],['fr','Français'],['es','Español'],
    ['pt','Português'],['zh','中文'],['ja','日本語'],['ko','한국어'],['ar','العربية'],
    ['hi','हिन्दी'],['de','Deutsch'],['it','Italiano'],['nl','Nederlands'],
    ['ru','Русский'],['th','ไทย'],['vi','Tiếng Việt'],['sw','Kiswahili']
  ];
  const languageNames = Object.fromEntries(LANGUAGES);
  const originals = new Map();
  let busy = false;

  function getSavedLanguage() {
    try { const value = localStorage.getItem(STORAGE_KEY); return languageNames[value] ? value : 'en'; }
    catch (_) { return 'en'; }
  }
  function rememberOriginal(node,key,value) {
    if (!originals.has(node)) originals.set(node,new Map());
    const values=originals.get(node);
    if (!values.has(key)) values.set(key,value);
  }
  function collectTargets() {
    const targets=[];
    const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,{
      acceptNode(node) {
        if (!node.nodeValue || !node.nodeValue.trim()) return NodeFilter.FILTER_REJECT;
        const parent=node.parentElement;
        if (!parent || parent.closest('script,style,noscript,code,pre,svg,textarea,select,[data-pam-no-translate]')) return NodeFilter.FILTER_REJECT;
        if (parent.isContentEditable) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while(walker.nextNode()) {
      const node=walker.currentNode;
      rememberOriginal(node,'text',node.nodeValue);
      targets.push({node,key:'text',value:originals.get(node).get('text')});
    }
    document.querySelectorAll('input[placeholder],textarea[placeholder],button[aria-label],a[aria-label],img[alt],[title]').forEach(el=>{
      ['placeholder','aria-label','alt','title'].forEach(attr=>{
        if(!el.hasAttribute(attr))return;
        const key='attr:'+attr;
        rememberOriginal(el,key,el.getAttribute(attr));
        targets.push({node:el,key,attr,value:originals.get(el).get(key)});
      });
    });
    return targets;
  }
  function setTarget(target,value) {
    if(target.attr)target.node.setAttribute(target.attr,value);
    else target.node.nodeValue=value;
  }
  function restoreEnglish() {
    originals.forEach((values,node)=>{
      if(!node.isConnected)return;
      values.forEach((value,key)=>{
        if(key==='text')node.nodeValue=value;
        else node.setAttribute(key.slice(5),value);
      });
    });
    document.documentElement.lang='en';
  }
  function endpoint(){return String(window.PAM_ALATHREEM_API_URL||'').trim();}
  async function translateOne(text,code) {
    const cacheKey='pamTranslate:'+code+':'+text;
    try{const cached=localStorage.getItem(cacheKey);if(cached)return cached;}catch(_){}
    const response=await fetch(endpoint(),{
      method:'POST',headers:{'Content-Type':'application/json'},credentials:'same-origin',
      body:JSON.stringify({
        action:'translate',text,target_language:code,target_language_name:languageNames[code],
        preserve_meaning:true,product:'Pacific AI Music',
        context:'Translate this website interface or explanatory content clearly and faithfully. Keep names, phone numbers, URLs, prices, legal meaning and creator-rights terminology accurate.'
      })
    });
    if(!response.ok)throw new Error('Translation service returned HTTP '+response.status);
    const data=await response.json();
    if(!data||typeof data.output!=='string'||!data.output.trim())throw new Error('The translation service returned an empty result.');
    const translated=data.output.trim();
    try{localStorage.setItem(cacheKey,translated);}catch(_){}
    return translated;
  }
  async function translatePage(code,status,select) {
    if(busy)return;
    if(code==='en'){restoreEnglish();status.textContent='English source content restored.';return;}
    if(!endpoint()){
      status.textContent='Your language preference is saved, but full-page translation is not active yet. PAM needs its secure Alathreem translation service connected. The page remains in English; no partial translation is being presented as complete.';
      return;
    }
    busy=true;select.disabled=true;
    const targets=collectTargets();let completed=0,next=0,failure=null;
    status.textContent='Preparing '+targets.length+' page text items for '+languageNames[code]+'…';
    async function worker(){
      while(next<targets.length&&!failure){
        const item=targets[next++];
        try{
          const translated=await translateOne(item.value,code);
          setTarget(item,translated);completed++;
          status.textContent='Translating into '+languageNames[code]+': '+completed+' of '+targets.length+' items.';
        }catch(error){failure=error;}
      }
    }
    try{
      await Promise.all([worker(),worker(),worker()]);
      if(failure)throw failure;
      document.documentElement.lang=code;
      status.textContent='Page translation finished. Review legal, copyright, financial and safety wording carefully. English remains the authoritative source until translations are reviewed.';
    }catch(error){
      status.textContent='Translation stopped before completion: '+(error.message||'service error')+'. Switch back to English to restore the original page.';
    }finally{busy=false;select.disabled=false;}
  }
  function mount(){
    const header=document.querySelector('.pam-site-header');
    if(!header||document.getElementById('pam-language-switcher'))return;
    const wrap=document.createElement('div');
    wrap.id='pam-language-switcher';
    wrap.setAttribute('data-pam-no-translate','');
    wrap.innerHTML='<label for="pam-site-language">🌐 Language</label><select id="pam-site-language" aria-label="Choose website language"></select><p id="pam-language-system-status" role="status" aria-live="polite"></p>';
    const style=document.createElement('style');
    style.id='pam-language-system-styles';
    style.textContent=[
      '#pam-language-switcher{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:8px 0}',
      '#pam-language-switcher label{color:#9feaff;font-size:12px;font-weight:800}',
      '#pam-site-language{max-width:190px;min-height:38px;padding:7px 10px;border:1px solid #3d8bad;border-radius:8px;background:#102b46;color:#f4f9ff;font:inherit;font-size:13px}',
      '#pam-language-system-status{flex-basis:100%;margin:0;color:#a9c1d6;font-size:11px;line-height:1.45}',
      '@media(max-width:760px){#pam-language-switcher{justify-content:center;width:100%;margin:4px 0 8px}#pam-site-language{max-width:100%;flex:1}}'
    ].join('');
    document.head.appendChild(style);
    const nav=header.querySelector('nav');
    if(nav)header.insertBefore(wrap,nav);else header.appendChild(wrap);
    const select=wrap.querySelector('select');
    const status=wrap.querySelector('#pam-language-system-status');
    LANGUAGES.forEach(([value,label])=>{
      const option=document.createElement('option');option.value=value;option.textContent=label;select.appendChild(option);
    });
    select.value=getSavedLanguage();
    document.documentElement.lang='en'; // Keep the document language truthful until translation succeeds.
    status.textContent=select.value==='en'
      ? 'English is the source language. Full translations activate when the secure translation service is connected.'
      : 'Language preference saved. Full-page translation requires the secure Alathreem service.';
    select.addEventListener('change',async()=>{
      const code=select.value;
      try{localStorage.setItem(STORAGE_KEY,code);}catch(_){}
      await translatePage(code,status,select);
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();