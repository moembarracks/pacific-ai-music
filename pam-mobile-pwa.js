/* PAM MOBILE EXPERIENCE — INSTALLABLE WEB APP FOUNDATION
   The service worker caches only the public app shell. Account, payment,
   creator-private and API responses are never placed in the offline cache.
*/
(function () {
  'use strict';
  if (window.__PAM_PWA_READY__) return;
  window.__PAM_PWA_READY__ = true;

  const manifest = document.createElement('link');
  manifest.rel = 'manifest';
  manifest.href = './manifest.webmanifest';
  document.head.appendChild(manifest);

  const theme = document.createElement('meta');
  theme.name = 'theme-color';
  theme.content = '#071426';
  document.head.appendChild(theme);

  function mountInstallHelp() {
    const header = document.querySelector('.pam-site-header, .header') || document.querySelector('body');
    if (!header || document.getElementById('pam-install-app')) return;
    const wrap = document.createElement('div');
    wrap.id = 'pam-install-app';
    wrap.style.cssText = 'display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:8px 0;';
    const button = document.createElement('button');
    button.id = 'pam-install-app-button';
    button.type = 'button';
    button.textContent = 'Install PAM';
    button.style.cssText = 'min-height:42px;padding:9px 14px;border:1px solid #55dfff;border-radius:9px;background:#12334d;color:#fff;font:inherit;font-weight:700;cursor:pointer;';
    const status = document.createElement('span');
    status.id = 'pam-install-app-status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    status.style.cssText = 'font-size:12px;color:#c8d9e8;';
    wrap.append(button, status);
    header.appendChild(wrap);

    let installPrompt = null;
    button.hidden = true;
    window.addEventListener('beforeinstallprompt', event => {
      event.preventDefault();
      installPrompt = event;
      button.hidden = false;
      status.textContent = 'PAM can be installed on this device.';
    });
    button.addEventListener('click', async () => {
      if (!installPrompt) {
        status.textContent = /iphone|ipad|ipod/i.test(navigator.userAgent)
          ? 'On iPhone: open the Share menu in Safari, then choose Add to Home Screen.'
          : 'Use your browser menu and choose Install app or Add to Home screen.';
        return;
      }
      button.disabled = true;
      try {
        installPrompt.prompt();
        const choice = await installPrompt.userChoice;
        status.textContent = choice && choice.outcome === 'accepted'
          ? 'PAM installation accepted by your browser.'
          : 'Installation was not accepted. You can install later from the browser menu.';
      } catch (_) {
        status.textContent = 'Your browser could not open the installation prompt. Try its menu instead.';
      } finally {
        installPrompt = null;
        button.disabled = false;
        button.hidden = true;
      }
    });
    window.addEventListener('appinstalled', () => {
      status.textContent = 'PAM has been installed on this device.';
      button.hidden = true;
    });
    if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) {
      status.textContent = 'PAM is running as an installed app.';
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountInstallHelp, { once: true });
  } else {
    mountInstallHelp();
  }

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./pam-service-worker.js')
        .then(registration => {
          registration.update().catch(() => {});
          window.PAM_MOBILE_STATUS = 'Service worker registered; offline shell support is available.';
        })
        .catch(() => {
          window.PAM_MOBILE_STATUS = 'Offline installation support is unavailable in this browser session.';
        });
    }, { once: true });
  }
})();