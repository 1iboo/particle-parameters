(() => {
  const dialog = document.querySelector('#office-preview');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  const el = name => dialog.querySelector('#preview-' + name);
  const sheet = dialog.querySelector('.viewer-sheet');
  const title = el('title'), pick = el('page'), message = el('message');
  const prev = el('prev'), next = el('next'), zoom = el('zoom');
  let active, total, page, generation = 0;
  function setZoom(on) {
    sheet.classList.toggle('zoomed', on);
    zoom.setAttribute('aria-pressed', String(on));
    zoom.textContent = on ? '适合页面' : '放大查看';
  }
  function show(n) {
    if (!active || n < 1 || n > total) return;
    page = n;
    const token = ++generation;
    pick.value = String(n);
    prev.disabled = n === 1;
    next.disabled = n === total;
    sheet.scrollTo(0, 0);
    const img = new Image();
    img.id = 'preview-image';
    img.alt = title.textContent + '，第 ' + n + ' 页，共 ' + total + ' 页';
    img.hidden = true;
    el('image').replaceWith(img);
    message.hidden = false;
    message.textContent = '正在载入第 ' + n + ' 页…';
    img.onload = () => {
      if (token !== generation) return;
      message.hidden = true;
      img.hidden = false;
    };
    img.onerror = () => {
      if (token !== generation) return;
      message.textContent = '这一页暂未加载成功。请重新选择页码，或关闭预览后下载原件。';
    };
    img.src = 'previews/' + active.dataset.preview + '/page-' + String(n).padStart(String(total).length, '0') + '.png';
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
  zoom.addEventListener('click', () => setZoom(!sheet.classList.contains('zoomed')));
  el('close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    ++generation;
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
