// Localise the surrounding controls, never the source procedures or their figures.
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const power = $('.mast');
  const bar = power || $('.reader-strip');
  if (!bar) return;
  const key = 'particle-parameter-language';
  const names = {zh:'中文',en:'English',fr:'Français',ru:'Русский',tr:'Türkçe',es:'Español',it:'Italiano'};
  const languages = Object.keys(names);
  let lang;
  function preference(){
    try { return localStorage.getItem(key); } catch { return null; }
  }
  const choose = line => line.split('|')[languages.indexOf(lang)];
  const select = document.createElement('select');
  select.id='language-select';
  select.className='doc-language';
  for (const [code,name] of Object.entries(names)) select.add(new Option(name,code));
  bar.append(select);
  const back=power ? $('.mast [data-trail-back]') : document.createElement('a');
  if (!power) back.href='../../index.html#'+(document.currentScript.dataset.parent||'methods');
  back.className='reader-back';
  back.dataset.trailBack='';
  const other=back.cloneNode(false);
  const path=document.createElement('div'), end=document.createElement('div');
  const note=document.createElement('span');
  path.className='doc-path';end.className='doc-path doc-end';
  path.append(back,note);end.append(other);
  bar.parentNode.after(path);
  const shell=power ? $('body > main') : $('.reader-shell');
  shell.after(end);
  // The individual manual sets its content language when the translation loads.
  shell.lang='zh-CN';
  if(power)$('.chapter').lang='zh-CN';

  const text=(selector,line)=>{
    const node=$(selector);
    if(node) node.textContent=choose(line);
  };
  function render(code){
    lang=Object.hasOwn(names,code)?code:'zh';
    select.value=lang;
    select.setAttribute('aria-label',choose('语言|Language|Langue|Язык|Dil|Idioma|Lingua'));
    document.documentElement.lang=lang==='zh'?'zh-CN':lang;
    back.textContent=other.textContent=choose('返回上一页|Back|Retour|Назад|Geri|Volver|Indietro');
    note.textContent=choose('中文原文|Original in Chinese|Original en chinois|Оригинал на китайском|Çince orijinal|Original en chino|Originale in cinese');
    $('a.reader-id,a.mast-brand').setAttribute('aria-label',choose('手册首页|Manual home|Accueil du manuel|Главная страница руководства|Kılavuz ana sayfası|Inicio del manual|Pagina iniziale del manuale'));
    if(power){renderPower();return;}
    if(window.lessonBody){
      shell.lang=document.documentElement.lang;
      note.hidden=true;
      const shortcut=path.querySelector('.quick-lang');
      if(shortcut){
        shortcut.querySelector('span').textContent=lang==='zh'?'中':lang.toUpperCase();
        const menu=shortcut.querySelector('select');
        menu.setAttribute('aria-label',select.getAttribute('aria-label'));
        menu.value=lang;
      }
    }
    const toc=$('.reader-label');
    toc.lang=lang;
    toc.textContent=choose('本篇目录|Contents|Sommaire|Содержание|İçindekiler|Índice|Indice');
    $('.reader-links').setAttribute('aria-label',toc.textContent);
    text('main footer a[href="#top"]','返回页首 ↑|Back to top ↑|Haut de page ↑|Наверх ↑|Başa dön ↑|Volver arriba ↑|Torna in alto ↑');
    const jump=$('main footer a[href="#slide-2"]');
    if(jump)jump.textContent=toc.textContent+' ↑';
  }
  function renderPower(){
    const nav=$('main > nav');
    nav.lang=$('#office-preview').lang=$('#originals').lang=lang;
    shell.lang=$('.chapter').lang=lang;
    note.textContent='06 / HVLD';
    window.renderHvld(lang);
    nav.setAttribute('aria-label',choose('手册栏目|Sections|Rubriques|Разделы|Bölümler|Secciones|Sezioni'));
    const labels={
      usage:'使用与安全|Safety|Sécurité|Безопасность|Güvenlik|Seguridad|Sicurezza',
      setup:'按瓶型调试|Setup|Réglage|Настройка|Ayarlar|Ajustes|Regolazione',
      care:'安装与维护|Maintenance|Entretien|Обслуживание|Bakım|Mantenimiento|Manutenzione',
      faults:'故障码与保护动作|Fault codes|Codes défaut|Коды ошибок|Hata kodları|Códigos de error|Codici di errore',
      originals:'原始资料|Documents|Documents|Документы|Belgeler|Documentos|Documenti'
    };
    for(const a of nav.querySelectorAll('a'))a.textContent=choose(labels[a.hash.slice(1)]);
    text('.mast-brand span','东富龙灯检机问题排查手册|Tofflon · Troubleshooting manual|Tofflon · Guide de dépannage|Tofflon · Устранение неполадок|Tofflon · Sorun giderme|Tofflon · Resolución de problemas|Tofflon · Risoluzione dei problemi');
    text('#originals h2',labels.originals);
    text('#originals-manuals','使用与维修手册|Operation and service manuals|Manuels d’utilisation et de maintenance|Руководства по эксплуатации и ремонту|Kullanım ve bakım kılavuzları|Manuales de uso y mantenimiento|Manuali d’uso e manutenzione');
    text('#originals-exchange','配套技术交流资料|Technical presentation|Présentation technique|Техническая презентация|Teknik sunum|Presentación técnica|Presentazione tecnica');
    text('#originals h2 + p','在线预览可逐页翻看和放大；需要原始文件时，请选择「下载原件」。|Preview pages, zoom in or download the original file.|Feuilletez le document, zoomez ou téléchargez le fichier original.|Просматривайте и увеличивайте страницы или скачайте оригинал.|Sayfaları inceleyin, yakınlaştırın veya asıl dosyayı indirin.|Consulte las páginas, amplíelas o descargue el archivo original.|Sfoglia le pagine, ingrandiscile o scarica il file originale.');
    const preview=choose('在线预览|Preview|Aperçu|Просмотр|Önizleme|Vista previa|Anteprima');
    const download=choose('下载原件|Download|Télécharger|Скачать|İndir|Descargar|Scarica');
    for (const a of document.querySelectorAll('.file-actions > *')){
      a.lang=lang;
      a.textContent=a.hasAttribute('download')?download:preview;
      a.setAttribute('aria-label',a.textContent+' · '+a.closest('li').querySelector('strong').textContent);
    }
    text('#faults label[for="query"]','面板错误号或中文关键词|Panel code or keyword|Code affiché ou mot-clé|Код на панели или ключевое слово|Panel kodu veya anahtar sözcük|Código del panel o palabra clave|Codice sul pannello o parola chiave');
    $('#query').placeholder=choose('如 07、0C、19 或“漏电”|e.g. 07, 0C, 19|Ex. : 07, 0C, 19|Например, 07, 0C, 19|Örn. 07, 0C, 19|Ej.: 07, 0C, 19|Es. 07, 0C, 19');
    text('#clear-query','清除|Clear|Effacer|Сброс|Temizle|Borrar|Cancella');
    text('#preview-close','关闭预览|Close|Fermer|Закрыть|Kapat|Cerrar|Chiudi');
    text('#preview-prev','上一页|Previous|Préc.|Назад|Önceki|Anterior|Indietro');
    text('#preview-next','下一页|Next|Suiv.|Далее|Sonraki|Siguiente|Avanti');
    text('.page-controls .reader-only','跳至页码|Page|Page|Страница|Sayfa|Página|Pagina');
    $('.viewer-head small').firstChild.textContent=choose(labels.originals)+' · '+preview;
    text('#preview-swipe-hint',' · 左右滑动翻页| · Swipe to turn pages| · Balayez pour tourner les pages| · Листайте свайпом| · Kaydırarak sayfa değiştirin| · Deslice para pasar de página| · Scorri per cambiare pagina');
    updateZoom();
    updateResults();
  }
  function updateZoom(){
    text('#preview-zoom',$('#preview-zoom').getAttribute('aria-pressed')==='true'?
      '适合页面|Fit page|Ajuster|По размеру|Sığdır|Ajustar|Adatta':
      '放大查看|Zoom in|Agrandir|Увеличить|Büyüt|Ampliar|Ingrandisci');
  }
  function updateResults(){
    const found=document.querySelectorAll('#results article').length;
    const message=found?choose('共 # 条|Results: #|Résultats : #|Результатов: #|Sonuç: #|Resultados: #|Risultati: #').replace('#',found):
      choose('未找到匹配项。请核对面板字符和固件版本。|No match. Check the code and firmware version.|Aucun résultat. Vérifiez le code et la version du micrologiciel.|Не найдено. Проверьте код и версию прошивки.|Sonuç yok. Kodu ve cihaz yazılımı sürümünü kontrol edin.|Sin resultados. Compruebe el código y la versión del firmware.|Nessun risultato. Verifica il codice e la versione del firmware.');
    $('#count').textContent=message;
    for(const summary of document.querySelectorAll('#results summary')){
      summary.textContent=choose('查看触发、动作与恢复|Trigger, response and recovery|Déclenchement, réaction et rétablissement|Условия, действия и восстановление|Tetikleme, tepki ve kurtarma|Activación, respuesta y recuperación|Attivazione, risposta e ripristino');
    }
  }
  if(power){
    // The original viewer builds these controls when a document opens.
    for(const btn of document.querySelectorAll('[data-preview]'))btn.addEventListener('click',()=>{
      updateZoom();
      const pages=$('#preview-page').options;
      if(lang==='zh')return;
      for(const page of pages)page.textContent=page.value;
      $('#preview-total').textContent='/ '+pages.length;
    });
    $('#preview-zoom').addEventListener('click',updateZoom);
    new MutationObserver(updateResults).observe($('#results'),{childList:true});
  }
  select.addEventListener('change',()=>{
    try{localStorage.setItem(key,select.value)}catch{}
    render(select.value);
  });
  window.addEventListener('pageshow',e=>{
    const saved=preference();
    if(e.persisted&&saved&&saved!==lang){select.value=saved;select.dispatchEvent(new Event('change',{bubbles:true}))}
  });
  if(!power&&window.lessonBody){
    const shortcut=document.createElement('label'),menu=select.cloneNode(true);
    shortcut.className='quick-lang';
    menu.removeAttribute('id');
    menu.removeAttribute('class');
    menu.addEventListener('change',()=>{
      select.value=menu.value;
      select.dispatchEvent(new Event('change',{bubbles:true}));
    });
    shortcut.append(document.createElement('span'),menu);
    path.append(shortcut);
  }
  render(preference());
})();
