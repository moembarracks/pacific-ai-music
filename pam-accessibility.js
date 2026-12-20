/* PACIFIC AI MUSIC — ACCESSIBILITY PREFERENCES
   Lightweight user-controlled presentation options. These do not claim WCAG
   certification; assistive-technology and human testing are still required.
*/
(function () {
  'use strict';
  if (window.__PAM_ACCESSIBILITY_READY__) return;
  window.__PAM_ACCESSIBILITY_READY__ = true;

  const KEY = 'pamAccessibilityPreferences';
  const defaults = { largeText: false, highContrast: false, underlineLinks: false, reducedMotion: false };
  let prefs = { ...defaults };

  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '{}');
    prefs = { ...defaults, ...Object.fromEntries(
      Object.keys(defaults).filter(key => typeof saved[key] === 'boolean').map(key => [key, saved[key]])
    ) };
  } catch (_) {}

  const style = document.createElement('style');
  style.id = 'pam-accessibility-preference-styles';
  style.textContent = `
    html.pam-a11y-large-text { font-size: 112.5%; }
    html.pam-a11y-large-text body { line-height: 1.8; }
    html.pam-a11y-large-text p, html.pam-a11y-large-text li { line-height: 1.8; }
    html.pam-a11y-high-contrast { --pam-a11y-text: #fff; --pam-a11y-bg: #000; }
    html.pam-a11y-high-contrast body { background: #000 !important; color: #fff !important; }
    html.pam-a11y-high-contrast p, html.pam-a11y-high-contrast li,
    html.pam-a11y-high-contrast label, html.pam-a11y-high-contrast small,
    html.pam-a11y-high-contrast .section-intro { color: #fff !important; }
    html.pam-a11y-high-contrast .card, html.pam-a11y-high-contrast section,
    html.pam-a11y-high-contrast [class*="panel"] { border-color: #fff !important; }
    html.pam-a11y-underline-links a { text-decoration: underline !important; text-underline-offset: .18em; }
    html.pam-a11y-reduced-motion *, html.pam-a11y-reduced-motion *::before,
    html.pam-a11y-reduced-motion *::after {
      animation-duration: .01ms !important; animation-iteration-count: 1 !important;
      transition-duration: .01ms !important; scroll-behavior: auto !important;
    }
    :where(a,button,input,select,textarea,[tabindex]):focus-visible {
      outline: 3px solid #ffdf70 !important; outline-offset: 3px !important;
    }
    #pam-accessibility-tools { position: relative; z-index: 1000; margin: 8px 0; }
    #pam-accessibility-toggle { min-height: 42px; padding: 9px 13px; border: 2px solid #64dfff;
      border-radius: 9px; background: #102b46; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
    #pam-accessibility-panel { display: none; width: min(100%, 340px); margin-top: 8px; padding: 14px;
      border: 2px solid #64dfff; border-radius: 12px; background: #071426; color: #fff;
      box-shadow: 0 10px 30px #0008; }
    #pam-accessibility-panel[ data-open="true" ] { display: grid; gap: 10px; }
    #pam-accessibility-panel label { display: flex; align-items: center; gap: 10px; min-height: 40px;
      color: #fff; font-size: 14px; cursor: pointer; }
    #pam-accessibility-panel input { width: 20px; height: 20px; accent-color: #42d6ff; }
    #pam-accessibility-reset { min-height: 40px; border: 1px solid #e5b84c; border-radius: 8px;
      background: #172c40; color: #fff; font: inherit; font-weight: 700; cursor: pointer; }
    @media (max-width: 760px) { #pam-accessibility-tools { width: 100%; } #pam-accessibility-toggle { width: 100%; } }
  `;
  document.head.appendChild(style);

  function apply() {
    const root = document.documentElement;
    root.classList.toggle('pam-a11y-large-text', prefs.largeText);
    root.classList.toggle('pam-a11y-high-contrast', prefs.highContrast);
    root.classList.toggle('pam-a11y-underline-links', prefs.underlineLinks);
    root.classList.toggle('pam-a11y-reduced-motion', prefs.reducedMotion);
    Object.keys(prefs).forEach(key => {
      const input = document.getElementById('pam-a11y-' + key);
      if (input) input.checked = prefs[key];
    });
    try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (_) {}
  }

  function mount() {
    const header = document.querySelector('.pam-site-header');
    if (!header || document.getElementById('pam-accessibility-tools')) return;
    const wrap = document.createElement('div');
    wrap.id = 'pam-accessibility-tools';
    wrap.innerHTML = `
      <button id="pam-accessibility-toggle" type="button" aria-expanded="false" aria-controls="pam-accessibility-panel">Accessibility options</button>
      <div id="pam-accessibility-panel" role="group" aria-label="Accessibility display preferences" data-open="false">
        <label><input id="pam-a11y-largeText" type="checkbox"> Larger text</label>
        <label><input id="pam-a11y-highContrast" type="checkbox"> Higher contrast</label>
        <label><input id="pam-a11y-underlineLinks" type="checkbox"> Underline links</label>
        <label><input id="pam-a11y-reducedMotion" type="checkbox"> Reduce animation and motion</label>
        <button id="pam-accessibility-reset" type="button">Reset display preferences</button>
      </div>`;
    const nav = header.querySelector('nav');
    if (nav) header.insertBefore(wrap, nav); else header.appendChild(wrap);
    const toggle = document.getElementById('pam-accessibility-toggle');
    const panel = document.getElementById('pam-accessibility-panel');
    toggle.addEventListener('click', () => {
      const open = panel.getAttribute('data-open') !== 'true';
      panel.setAttribute('data-open', String(open));
      toggle.setAttribute('aria-expanded', String(open));
      if (open) document.getElementById('pam-a11y-largeText').focus();
    });
    Object.keys(prefs).forEach(key => {
      const input = document.getElementById('pam-a11y-' + key);
      input.addEventListener('change', () => { prefs[key] = input.checked; apply(); });
    });
    document.getElementById('pam-accessibility-reset').addEventListener('click', () => {
      prefs = { ...defaults }; apply();
      document.getElementById('pam-accessibility-largeText');
      toggle.focus();
    });
    apply();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();
