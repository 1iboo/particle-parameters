(() => {
  const dialog = document.querySelector('#office-preview');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const el = name => dialog.querySelector('#preview-' + name);
  const sheet = dialog.querySelector('.viewer-sheet');
  const title = el('title'), pick = el('page'), message = el('message');
  const prev = el('prev'), next = el('next'), zoom = el('zoom');
  let active, total, page, generation = 0;
  let pager = null, resizeObserver = null, pagerWidth = 0;
  let multiTouch = false;
  const pageUrl = n => 'previews/' + active.dataset.preview + '/page-' + String(n).padStart(String(total).length, '0') + '.png';
  const language = () => window.hvPack(document.documentElement.lang);
  const loading = n => language()?.loading.replace('#',n) || '正在载入第 ' + n + ' 页…';
  const pageAlt = n => title.textContent + (language() ? ' · ' + n + ' / ' + total : '，第 ' + n + ' 页，共 ' + total + ' 页');
  const wantsPager = () => active?.dataset.preview === 'slides' && !sheet.classList.contains('zoomed')
    && navigator.maxTouchPoints > 0 && CSS.supports('scroll-snap-type', 'x mandatory');
  function markPage(n) {
    page = n;
    pick.value = String(n);
    prev.disabled = n === 1;
    next.disabled = n === total;
  }
  function removePager() {
    if (!pager) return;
    if (resizeObserver) resizeObserver.disconnect();
    resizeObserver = null;
    pager.remove();
    pager = null;
    multiTouch = false;
    sheet.classList.remove('is-paging');
    el('swipe-hint').hidden = true;
  }
  function fillNearby(n) {
    // Empty slots preserve snap positions; keep at most three images in the DOM.
    pager.dataset.edge = n === 1 ? 'start' : n === total ? 'end' : '';
    Array.from(pager.children).forEach((slot, i) => {
      const num = i + 1;
      slot.setAttribute('aria-hidden', String(num !== n));
      if (Math.abs(num - n) > 1) { if (slot.firstChild) slot.replaceChildren(); return; }
      if (slot.firstChild) return;
      const img = new Image(), status = document.createElement('p');
      img.alt = pageAlt(num);
      img.draggable = false;
      status.textContent = loading(num);
      img.hidden = true;
      img.onload = () => { status.remove(); img.hidden = false; };
      img.onerror = () => { status.textContent = language()?.error || '这一页暂未加载成功。请关闭重试，或下载原件。'; };
      slot.append(status, img);
      img.src = pageUrl(num);
    });
  }
  function fitPager() {
    if (!pager) return;
    const width = pager.getBoundingClientRect().width;
    if (width <= 0 || width === pagerWidth) return;
    pagerWidth = width;
    pager.scrollLeft = (page - 1) * width;
  }
  function syncPinch() {
    // A magnified browser viewport owns the pan; never advance a slide under it.
    if (pager) pager.classList.toggle('pinch-locked', multiTouch || (window.visualViewport?.scale || 1) > 1.01);
  }
  function showInPager(n) {
    el('image').hidden = message.hidden = true;
    if (!pager) {
      const strip = document.createElement('div');
      strip.className = 'slide-pager';
      strip.setAttribute('role', 'group');
      strip.setAttribute('aria-label', language()?.swipe || '幻灯片，可左右滑动翻页');
      for (let i = 0; i < total; i++) {
        const slot = document.createElement('div');
        slot.className = 'slide-page';
        strip.append(slot);
      }
      pager = strip;
      pagerWidth = 0;
      sheet.classList.add('is-paging');
      sheet.append(strip);
      syncPinch();
      for (const type of ['touchstart', 'touchend', 'touchcancel']) {
        strip.addEventListener(type, e => {
          if (e.touches.length > 1) multiTouch = true;
          if (!e.touches.length) multiTouch = false;
          syncPinch();
        }, {passive:true});
      }
      el('swipe-hint').hidden = false;
      strip.addEventListener('scroll', () => {
        if (pager !== strip) return;
        fitPager();
        if (!pagerWidth) return;
        const at = Math.max(1, Math.min(total, 1 + Math.round(strip.scrollLeft / pagerWidth)));
        if (at !== page) { markPage(at); fillNearby(at); }
      }, {passive:true});
      if ('ResizeObserver' in window) {
        resizeObserver = new ResizeObserver(fitPager);
        resizeObserver.observe(strip);
      }
    }
    fitPager();
    fillNearby(n);
    pager.scrollLeft = (n - 1) * pagerWidth;
  }
  window.addEventListener('resize', fitPager);
  window.visualViewport?.addEventListener('resize', syncPinch);
  function setZoom(on) {
    sheet.classList.toggle('zoomed', on);
    zoom.setAttribute('aria-pressed', String(on));
    zoom.textContent = on ? '适合页面' : '放大查看';
  }
  function show(n) {
    if (!active || n < 1 || n > total) return;
    const token = ++generation;
    markPage(n);
    if (wantsPager()) { showInPager(n); return; }
    removePager();
    sheet.scrollTo(0, 0);
    const img = new Image();
    img.id = 'preview-image';
    img.alt = pageAlt(n);
    img.hidden = true;
    el('image').replaceWith(img);
    message.hidden = false;
    message.textContent = loading(n);
    img.onload = () => {
      if (token !== generation) return;
      message.hidden = true;
      img.hidden = false;
    };
    img.onerror = () => {
      if (token !== generation) return;
      message.textContent = language()?.error || '这一页暂未加载成功。请重新选择页码，或关闭预览后下载原件。';
    };
    img.src = pageUrl(n);
  }
  for (const button of document.querySelectorAll('[data-preview]')) {
    button.hidden = false;
    button.setAttribute('aria-label', '在线预览：' + button.closest('li').querySelector('strong').textContent);
    button.addEventListener('click', () => {
      active = button;
      total = Number(button.dataset.pages);
      title.textContent = button.closest('li').querySelector('strong').textContent;
      sheet.dataset.kind = button.dataset.preview;
      pick.replaceChildren(...Array.from({length:total}, (_, i) => new Option('第 ' + (i+1) + ' 页', String(i+1))));
      el('total').textContent = '/ ' + total + ' 页';
      setZoom(false);
      dialog.showModal();
      show(1);
    });
  }
  pick.addEventListener('change', () => show(Number(pick.value)));
  prev.addEventListener('click', () => show(page - 1));
  next.addEventListener('click', () => show(page + 1));
  zoom.addEventListener('click', () => {
    setZoom(!sheet.classList.contains('zoomed'));
    if (pager || wantsPager()) show(page);
  });
  el('close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    ++generation;
    removePager();
    if (active && !active.closest('section').hidden) active.focus({preventScroll:true});
    active = null;
  });
  dialog.addEventListener('keydown', e => {
    if (e.target === pick || sheet.classList.contains('zoomed') || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      show(page + (e.key === 'ArrowRight' ? 1 : -1));
    }
  });
  window.addEventListener('hashchange', () => { if (dialog.open) dialog.close(); });
})();
