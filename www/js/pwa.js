// Registro del service worker + invitación a instalar la app
(function () {
  const native = !!window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform();
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
  }
  if (native || standalone) return;                       // ya está instalada
  if (localStorage.getItem('mqt-pwa-dismissed')) return;  // el usuario la descartó

  const bar = document.createElement('div');
  bar.className = 'pwa-bar';
  document.body.appendChild(bar);
  const close = () => { bar.classList.remove('on'); try { localStorage.setItem('mqt-pwa-dismissed', '1'); } catch (e) {} };
  const x = '<button class="x" aria-label="Cerrar">×</button>';

  // Android / Chrome / Edge
  let evt;
  addEventListener('beforeinstallprompt', e => {
    e.preventDefault(); evt = e;
    bar.innerHTML = '<span>Instala MaquiTrack en tu teléfono</span><button class="btn">Instalar</button>' + x;
    bar.querySelector('.btn').onclick = async () => { bar.classList.remove('on'); evt.prompt(); await evt.userChoice; evt = null; };
    bar.querySelector('.x').onclick = close;
    bar.classList.add('on');
  });
  addEventListener('appinstalled', () => bar.classList.remove('on'));

  // iPhone / iPad (Safari no tiene botón de instalar)
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (ios) {
    bar.innerHTML = '<span>Para instalar: toca <b>Compartir</b> ⬆️ y luego <b>Añadir a pantalla de inicio</b></span>' + x;
    bar.querySelector('.x').onclick = close;
    setTimeout(() => bar.classList.add('on'), 2500);
  }
})();
