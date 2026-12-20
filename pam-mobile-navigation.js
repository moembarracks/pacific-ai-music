/* PACIFIC AI MUSIC — MOBILE PHONE NAVIGATION */
(function () {
  'use strict';
  if (window.__PAM_MOBILE_NAV_READY__) return;
  window.__PAM_MOBILE_NAV_READY__ = true;

  function mount() {
    if (document.getElementById('pam-mobile-bottom-nav')) return;
    const destinations = [
      { id: 'pam-home', label: 'Home', icon: '⌂' },
      { id: 'music-marketplace', label: 'Discover', icon: '♫' },
      { id: 'pam-application-centre', label: 'Create', icon: '＋' },
      { id: 'pam-creator-dashboard', label: 'Dashboard', icon: '▤' },
      { id: 'pam-member-auth', label: 'Account', icon: '◉' }
    ];
    const nav = document.createElement('nav');
    nav.id = 'pam-mobile-bottom-nav';
    nav.setAttribute('aria-label', 'Mobile quick navigation');

    destinations.forEach(item => {
      if (!document.getElementById(item.id)) return;
      const link = document.createElement('a');
      link.href = '#' + item.id;
      link.setAttribute('aria-label', item.label);
      if (item.id === 'pam-home') link.setAttribute('aria-current', 'location');
      const icon = document.createElement('span');
      icon.className = 'pam-mobile-nav-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = item.icon;
      const label = document.createElement('span');
      label.textContent = item.label;
      link.append(icon, label);
      link.addEventListener('click', () => {
        nav.querySelectorAll('a[aria-current="location"]').forEach(active => active.removeAttribute('aria-current'));
        link.setAttribute('aria-current', 'location');
      });
      nav.appendChild(link);
    });

    document.body.appendChild(nav);
    const main = document.getElementById('pam-main-content');
    if (main && !main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, { once: true });
  else mount();
})();
