/* ALFARID PWA install + service worker registration */
(() => {
  if (!('serviceWorker' in navigator)) return;

  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js', { scope: '/' })
      .then((registration) => {
        registration.addEventListener('updatefound', () => {
          const worker = registration.installing;
          if (!worker) return;
          worker.addEventListener('statechange', () => {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) {
              window.dispatchEvent(new CustomEvent('alfarid:pwa-update'));
            }
          });
        });
      })
      .catch((error) => console.warn('[ALFARID PWA] Service worker gagal didaftarkan:', error));
  });

  let deferredPrompt = null;
  const installBar = document.getElementById('alfarid-install');
  const installButton = document.getElementById('alfarid-install-button');
  const closeButton = document.getElementById('alfarid-install-close');

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    if (installBar && !localStorage.getItem('alfarid-install-dismissed')) installBar.hidden = false;
  });

  installButton?.addEventListener('click', async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    if (installBar) installBar.hidden = true;
  });

  closeButton?.addEventListener('click', () => {
    if (installBar) installBar.hidden = true;
    try { localStorage.setItem('alfarid-install-dismissed', '1'); } catch (_) {}
  });

  window.addEventListener('appinstalled', () => {
    if (installBar) installBar.hidden = true;
    deferredPrompt = null;
  });
})();
