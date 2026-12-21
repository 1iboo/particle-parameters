(() => {
  const $=(sel,root=document)=>root.querySelector(sel);
  const all=(sel,root=document)=>Array.from(root.querySelectorAll(sel));
  const field=$('#language-select'), support=$('#support');
  const labels={
    zh:['搜索故障、工位或参数名','常见问题','调试方法','查看全部','搜索结果','未找到匹配项，请换个关键词。','本页目录','筛选问题','清除','搜索'],
    en:['Search issues, stations or parameters','Common issues','Field guides','View all','Results','No matches. Try a different term.','On this page','Filter issues','Clear','Search'],
    fr:['Rechercher une panne, un poste ou un paramètre','Problèmes courants','Guides de réglage','Tout voir','Résultats','Aucun résultat. Essayez un autre terme.','Sur cette page','Filtrer les problèmes','Effacer','Rechercher'],
    es:['Buscar fallos, estaciones o parámetros','Problemas frecuentes','Guías de ajuste','Ver todo','Resultados','Sin resultados. Pruebe otra palabra.','En esta página','Filtrar problemas','Borrar','Buscar'],
    it:['Cerca guasti, stazioni o parametri','Problemi frequenti','Guide alla regolazione','Vedi tutto','Risultati','Nessun risultato. Prova un altro termine.','In questa pagina','Filtra problemi','Cancella','Cerca'],
    ru:['Поиск по неполадкам, станциям и параметрам','Частые проблемы','Руководства по наладке','Показать все','Результаты','Ничего не найдено. Измените запрос.','На этой странице','Поиск по проблемам','Очистить','Найти'],
    tr:['Sorun, istasyon veya parametre ara','Sık karşılaşılan sorunlar','Ayar kılavuzları','Tümünü gör','Sonuçlar','Sonuç yok. Başka bir sözcük deneyin.','Bu sayfada','Sorunları filtrele','Temizle','Ara']
  };
  const paths={
    support:'M4 5h16v11H4z M2 12h5l2-4 3 6 2-4 2 2h6 M9 20h6 M12 16v4',
    parameters:'M4 6h5m4 0h7M4 12h10m4 0h2M4 18h2m4 0h10M9 4h4v4H9zM14 10h4v4h-4zM6 16h4v4H6z',
    plc:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
    methods:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14M6 9l2 .35M6 13l2 .35M16 9.35l2-.35m-2 4.35 2-.35',
    search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
    arrow:'M5 12h14m-5-5 5 5-5 5',
    globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20Z'
  };
  const icon=id=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="'+paths[id]+'"/></svg>';
  const text=n=>n.textContent.trim();
  const el=(tag,cls='',s='')=>Object.assign(document.createElement(tag),{className:cls,textContent:s});
  const input=()=>'<label class="lookup">'+icon("search")+'<input type="search" autocomplete="off" enterkeyhint="search"></label>';
  const intro=$('.handbook-intro'),routes=$('.handbook-routes');
  $('.site-language-control').insertAdjacentHTML('afterbegin',icon('globe'));
  intro.insertAdjacentHTML('beforeend',input()+'<img src="inspection.svg" width="480" height="260" alt="">');
  const query=$('input',intro);
  const results=el('section','matches'),picks=el('div','picks');
  results.hidden=true;results.setAttribute('aria-live','polite');
  routes.before(results);routes.after(picks);
  for (const a of all('a',routes)) {
    a.insertAdjacentHTML('afterbegin',icon(a.hash.slice(1)));
    $('i',a).innerHTML=icon('arrow');
  }
  const cards=all('.workflow-card',support), tags=all('.guide-card',$('#guides-contents'));
  const sub=$('.workflow-heading',support);
  sub.insertAdjacentHTML('beforeend',input());
  const filter=$('input',sub),empty=el('p','no-issues');
  empty.hidden=true;sub.after(empty);
  let strings;

  const clean=s=>s.normalize('NFKD').toLowerCase().replace(/[\s._\p{M}-]+/gu,'');
  function doFilter(){
    const key=clean(filter.value);
    for (const c of cards) c.hidden=!clean(text(c)).includes(key);
    empty.hidden=cards.some(c=>!c.hidden);
  }
  filter.addEventListener('input',doFilter);
  function link(e){
    const a=el('a','item-link');a.href=e.url;
    a.append(el('span','',e.name));
    a.insertAdjacentHTML('beforeend',icon('arrow'));
    if(e.target)a.addEventListener('click',event=>{
      if(event.metaKey||event.ctrlKey||event.shiftKey)return;
      if(e.url==='#support'){filter.value='';doFilter()}
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
      const detail=$('details',e.target); if(detail)detail.open=true;
      e.target.scrollIntoView({block:detail?'start':'center',behavior:'instant'});
      e.target.classList.add('located');
    }))});
    return a;
  }
  window.addEventListener('hashchange',()=>all('.located').forEach(n=>n.classList.remove('located')));

  const article=$('#support-kvm'), headings=all('h2',article);
  const toc=el('nav','on-this-page');
  $('h1',article).after(toc);
  function contents(){
    toc.setAttribute('aria-label',strings[6]);toc.replaceChildren(el('strong','',strings[6]));
    for(const h of headings){
      const b=el('button','',text(h));b.type='button';
      b.onclick=()=>{ h.tabIndex=-1;h.focus({preventScroll:true});h.scrollIntoView({block:'start',behavior:'instant'}) };
      toc.append(b);
    }
  }
  if(location.protocol==='file:')for(const a of all('a[href^="hvld/"]'))a.setAttribute('href',a.getAttribute('href').replace('hvld/','hvld/index.html'));
  function render(){
    strings=labels[field.value]||labels.zh;
    query.placeholder=({zh:strings[0],en:'Search the manual',fr:'Rechercher',it:'Cerca nel manuale',es:'Buscar en el manual',ru:'Поиск по руководству',tr:'Kılavuzda ara'})[field.value];
    query.setAttribute('aria-label',strings[0]);
    filter.placeholder=strings[7];filter.setAttribute('aria-label',strings[7]);
    empty.textContent=strings[5];contents();doFilter();

    const issues=cards.map(c=>{
      const a=$(':scope > .workflow-card-link',c),detail=$('details',c);
      return {name:text($('h2',c)),url:detail||!a?'#support':a.getAttribute('href'),target:detail||!a?c:null};
    });
    const guides=tags.map(a=>({name:text(a),url:a.getAttribute('href')}));
    picks.replaceChildren();
    for(const [label,url,items] of [[strings[1],'#support',[issues[7],issues[4],issues[6],issues[5]]],
      [strings[2],'#methods',guides.slice(0,4)]]){
      const column=el('section'),head=el('div','pick-head'),a=el('a','',strings[3]);
      a.href=url;a.insertAdjacentHTML('beforeend',icon('arrow'));
      head.append(el('h2','',label),a);
      column.append(head,...items.map(e=>link(e)));picks.append(column);
    }
  }
  field.addEventListener('change',render);
  render();
})();
