(() => {
  'use strict';
  const main = document.querySelector('main');
  if (!main || !window.HTMLDialogElement?.prototype.showModal) return;

  const labels = {
    zh:['查看大图','缩小','适应屏幕','放大','关闭'],
    en:['View image','Zoom out','Fit to screen','Zoom in','Close'],
    fr:['Agrandir l’image','Zoom arrière','Ajuster à l’écran','Zoom avant','Fermer'],
    ru:['Просмотр изображения','Уменьшить','По размеру экрана','Увеличить','Закрыть'],
    tr:['Görseli görüntüle','Uzaklaştır','Ekrana sığdır','Yakınlaştır','Kapat'],
    es:['Ver imagen','Reducir','Ajustar a la pantalla','Ampliar','Cerrar'],
    it:['Visualizza immagine','Riduci','Adatta allo schermo','Ingrandisci','Chiudi']
  };
  const panel = document.createElement('dialog');
  panel.id = 'manual-lightbox';
  panel.innerHTML = '<div class="picture-bar">' +
    '<button type="button" data-scale="half">−</button>' +
    '<button type="button" data-scale="fit"><svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg></button>' +
    '<button type="button" data-scale="double">+</button>' +
    '<button type="button" autofocus data-close>×</button></div>' +
    '<div class="picture-scroll" tabindex="0"><div class="picture-surface"></div></div>';
  document.body.append(panel);
  const frame = panel.querySelector('.picture-scroll');
  const surface = frame.firstElementChild;
  const [minus,fit,plus,close] = panel.querySelectorAll('button');
  let origin, image, scale = 1;

  // Preserve original links as fallbacks. Some lessons contain bare, unlinked images.
  function prepare() {
    let lang = document.getElementById('language-select')?.value;
    if (!lang) {
      try { lang = localStorage.getItem('particle-parameter-language'); } catch {}
    }
    const texts = labels[lang] || labels.zh;
    panel.lang = labels[lang] ? lang : 'zh';
    panel.setAttribute('aria-label',texts[0]);
    [minus,fit,plus,close].forEach((control,i) => {
      control.title = texts[i+1];
      control.setAttribute('aria-label',texts[i+1]);
    });
    for (const img of main.querySelectorAll('figure img, .timeout-gallery img')) {
      let trigger = img.closest('a,button');
      if (!trigger) {
        trigger = document.createElement('button');
        trigger.type = 'button';
        img.before(trigger);
        trigger.append(img);
      }
      trigger.dataset.lightbox = '';
      trigger.setAttribute('aria-controls',panel.id);
      trigger.setAttribute('aria-haspopup','dialog');
      trigger.setAttribute('aria-label',[texts[0],img.alt].filter(Boolean).join(' · '));
    }
  }
  prepare();
  // The troubleshooting gallery is rebuilt on language changes.
  document.addEventListener('change',e => {
    if (e.target.matches('select')) requestAnimationFrame(prepare);
  });

  function resize(next = scale) {
    if (!panel.open || !image?.naturalWidth) return;
    const w = frame.clientWidth, h = frame.clientHeight;
    if (!w || !h) return;
    const x = (frame.scrollLeft + w/2) / frame.scrollWidth;
    const y = (frame.scrollTop + h/2) / frame.scrollHeight;
    const ratio = Math.min(w/image.naturalWidth,h/image.naturalHeight);
    scale = Math.min(8,Math.max(1,next));
    image.style.width = Math.floor(image.naturalWidth * ratio * scale)+'px';
    frame.scrollLeft = x * frame.scrollWidth - w/2;
    frame.scrollTop = y * frame.scrollHeight - h/2;
    minus.disabled = scale === 1;
    plus.disabled = scale === 8;
    image.style.cursor = scale === 1 ? 'zoom-in' : 'zoom-out';
  }
  minus.onclick = () => resize(scale/2);
  fit.onclick = () => resize(1);
  plus.onclick = () => resize(scale*2);
  close.onclick = () => panel.close();
  surface.onclick = e => {
    if (e.target === image) resize(scale === 1 ? 2 : 1);
    else panel.close();
  };
  if (window.ResizeObserver) new ResizeObserver(() => resize()).observe(frame);
  else window.addEventListener('resize',() => resize());

  main.addEventListener('click',e => {
    const link = e.target.closest('[data-lightbox]');
    if (!link || e.defaultPrevented || e.button || e.ctrlKey || e.altKey || e.shiftKey || e.metaKey) return;
    const source = link.querySelector('img');
    const src = source?.currentSrc || source?.src || link.href;
    if (!src || document.querySelector('dialog[open]')) return;
    e.preventDefault();
    origin = link;
    scale = 1;
    image = new Image();
    image.alt = source.alt;
    image.onload = () => resize();
    image.src = src;
    surface.replaceChildren(image);
    panel.showModal();
    resize();
  });

  // Escape uses the dialog's native cancel behavior, without changing page history.
  panel.onclose = () => {
    surface.replaceChildren();
    image = null;
    origin?.focus({preventScroll:true});
    origin = null;
  };
})();
