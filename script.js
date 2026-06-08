if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const btn = document.createElement('button');
  btn.className = 'btn primary';
  btn.textContent = 'Install App';
  btn.style.cssText = 'position:fixed;bottom:20px;right:20px;z-index:999;animation:fadeIn .3s';
  document.body.appendChild(btn);
  btn.addEventListener('click', async () => {
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') btn.remove();
    deferredPrompt = null;
  });
});

window.addEventListener('appinstalled', () => {
  console.log('App installed.');
});
