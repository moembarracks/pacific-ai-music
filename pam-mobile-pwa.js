/* PACIFIC AI MUSIC — SHAREABLE MOBILE APP EXPERIENCE
   PAM is an installable website (PWA), not a native APK.
   Share the public link; each person installs PAM on their own phone.
   Private account, payment and creator data are never cached offline.
*/
(function () {
  'use strict';
  if (window.__PAM_PWA_READY__) return;
  window.__PAM_PWA_READY__ = true;

  if (!document.querySelector('link[rel="manifest"]')) {
    const manifest = document.createElement('link');
    manifest.rel = 'manifest';
    manifest.href = './manifest.webmanifest';
    document.head.appendChild(manifest);
  }

  if (!document.querySelector('meta[name="theme-color"]')) {
    const theme = document.createElement('meta');
    theme.name = 'theme-color';
    theme.content = '#071426';
    document.head.appendChild(theme);
  }

  function makeButton(id, label) {
    const button = document.createElement('button');
    button.id = id;
    button.type = 'button';
    button.textContent = label;
    button.style.cssText = 'min-height:44px;padding:10px 15px;border:1px solid #55dfff;border-radius:10px;background:#12334d;color:#fff;font:inherit;font-weight:750;cursor:pointer;';
    return button;
  }

  function mountInstallHelp() {
    const header = document.querySelector('.pam-site-header, .header') || document.body;
    if (!header || document.getElementById('pam-mobile-app-tools')) return;

    const wrap = document.createElement('section');
    wrap.id = 'pam-mobile-app-tools';
    wrap.setAttribute('aria-label', 'Share and install Pacific AI Music');
    wrap.style.cssText = 'display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin:10px 0;padding:10px 0;';

    const installButton = makeButton('pam-install-app-button', 'Install PAM on this phone');
    const shareButton = makeButton('pam-share-app-button', 'Share PAM with friends');
    shareButton.style.background = '#174b42';
    const status = document.createElement('p');
    status.id = 'pam-install-app-status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    status.style.cssText = 'flex-basis:100%;margin:0;color:#c8d9e8;font-size:12px;line-height:1.5;';
    status.textContent = 'Share the PAM link with family and friends. They can open it on their phone and add PAM to their home screen.';
    wrap.append(installButton, shareButton, status);
    header.appendChild(wrap);

    // Direct testing link: /#pam-mobile-app-tools opens at the install/share controls.
    if (window.location.hash === '#pam-mobile-app-tools') {
      window.requestAnimationFrame(() => {
        wrap.scrollIntoView({ behavior: 'auto', block: 'start' });
        installButton.focus({ preventScroll: true });
      });
    }

    let installPrompt = null;
    window.addEventListener('beforeinstallprompt', event => {
      event.preventDefault();
      installPrompt = event;
      installButton.textContent = 'Install PAM now';
      status.textContent = 'PAM is ready to install on this phone.';
    });

    installButton.addEventListener('click', async () => {
      if ((window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true) {
        status.textContent = 'PAM is already installed on this phone. Open it from your home screen.';
        return;
      }
      if (!installPrompt) {
        status.textContent = /iphone|ipad|ipod/i.test(navigator.userAgent)
          ? 'iPhone: open this page in Safari, tap Share, then choose Add to Home Screen.'
          : 'Android: open this page in Chrome, tap the ⋮ menu, then choose Install app. If that is not shown, choose Add to Home screen.';
        return;
      }
      installButton.disabled = true;
      try {
        await installPrompt.prompt();
        const choice = await installPrompt.userChoice;
        status.textContent = choice && choice.outcome === 'accepted'
          ? 'Your browser accepted the PAM installation. Look for PAM on your home screen.'
          : 'No problem. You can install PAM later from your browser menu.';
      } catch (_) {
        status.textContent = 'The install prompt did not open. Use your browser menu and choose Install app or Add to Home screen.';
      } finally {
        installPrompt = null;
        installButton.disabled = false;
        installButton.textContent = 'Install PAM on this phone';
      }
    });

    shareButton.addEventListener('click', async () => {
      const link = new URL('./', window.location.href).href;
      const shareData = {
        title: 'Pacific AI Music',
        text: 'Discover Pacific AI Music — Built in Papua New Guinea. Open to the Pacific. Connected to the world. Open this link on your phone to use PAM and add it to your home screen:',
        url: link
      };
      shareButton.disabled = true;
      try {
        if (navigator.share) {
          await navigator.share(shareData);
          status.textContent = 'PAM share sheet opened. Choose WhatsApp, Messenger, SMS or another app.';
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(link);
          status.textContent = 'PAM link copied. Open WhatsApp or SMS and paste it to your family and friends.';
        } else {
          status.textContent = 'Copy this PAM link from your browser address bar and send it to your friends: ' + link;
        }
      } catch (error) {
        if (error && error.name === 'AbortError') {
          status.textContent = 'Sharing cancelled. You can tap Share PAM with friends whenever you are ready.';
        } else {
          status.textContent = 'To share PAM, copy this link from your browser address bar: ' + link;
        }
      } finally {
        shareButton.disabled = false;
      }
    });

    window.addEventListener('appinstalled', () => {
      status.textContent = 'PAM has been installed. You can now open it from your phone home screen.';
    });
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
          window.PAM_MOBILE_STATUS = 'Service worker registered; public app-shell offline support is available.';
        })
        .catch(() => {
          window.PAM_MOBILE_STATUS = 'Offline installation support is unavailable in this browser session.';
        });
    }, { once: true });
  }
})();
