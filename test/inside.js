(() => {
  const $=(s,n=document)=>n.querySelector(s),all=(s,n=document)=>Array.from(n.querySelectorAll(s));
  const el=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
  const field=$('#language-select');
  const icons={
    media:'M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5M12 6v12m-6-6h12M8 12a4 4 0 0 1 8 0 4 4 0 0 1-8 0',
    dl:'M5 5h14v14H5z M9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
    tools:'M14 5L4 15a3.5 3.5 0 0 0 5 5l10-10M4 5l3-2 13 14-3 3z',
    history:'M4 9a8.5 8.5 0 1 1 1 9M4 4v5h5M12 8v5l3 1',
  };
  function icon(id){
    const s=el('span','inside-icon');
    s.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[id]+'"/></svg>';
    return s;
  }
  const groups={
    zh:['全部','软件启动与授权','相机与光源','检测超时','高压检漏','数据库与通信'],
    en:['All','Startup & authorization','Cameras & lighting','Inspection timeouts','HVLD','Database & communication'],
    fr:['Tous','Démarrage et autorisation','Caméras et éclairage','Délais dépassés','HVLD','Base de données et communication'],
    es:['Todo','Inicio y autorización','Cámaras e iluminación','Tiempo de espera','HVLD','Base de datos y comunicación'],
    it:['Tutti','Avvio e autorizzazione','Telecamere e illuminazione','Timeout di ispezione','HVLD','Database e comunicazione'],
    tr:['Tümü','Başlatma ve yetkilendirme','Kamera ve aydınlatma','Kontrol zaman aşımı','HVLD','Veritabanı ve iletişim'],
    ru:['Все','Запуск и авторизация','Камеры и освещение','Тайм-ауты контроля','HVLD','База данных и связь']
  };

  const title=id=>$('#nav-'+id).textContent;
  const filterText={
    zh:['筛选本模块参数','没有匹配的参数','清除筛选'],
    en:['Filter this module','No matching parameters','Clear filter'],
    fr:['Filtrer les paramètres','Aucun paramètre trouvé','Effacer le filtre'],
    ru:['Поиск параметров','Нет подходящих параметров','Сбросить фильтр'],
    tr:['Parametreleri filtrele','Eşleşen parametre yok','Filtreyi temizle'],
    es:['Filtrar parámetros','No hay parámetros coincidentes','Borrar filtro'],
    it:['Filtra parametri','Nessun parametro trovato','Cancella filtro']
  };
  const compactLabels={
    en:['Particles','Registration','DL','Defects'],
    fr:['Particules','Recalage','DL','Défauts'],
    ru:['Частицы','Привязка','DL','Дефекты'],
    tr:['Parçacık','Konum','DL','Kusurlar'],
    es:['Partículas','Registro','DL','Defectos'],
    it:['Particelle','Registro','DL','Difetti']
  };
  const sourceNotes={
    en:['Based on the DL parameter fields in the offline software’s XML files.','Based on the defect detection fields in the offline software’s XML files.'],
    fr:['D’après les champs XML des paramètres DL du logiciel hors ligne.','D’après les champs XML de détection des défauts du logiciel hors ligne.'],
    ru:['По полям XML-файла параметров DL автономной программы.','По полям XML-файла параметров контроля дефектов автономной программы.'],
    tr:['Çevrimdışı yazılımdaki DL parametrelerinin XML alanları esas alınmıştır.','Çevrimdışı yazılımdaki kusur algılama parametrelerinin XML alanları esas alınmıştır.'],
    es:['Según los campos XML de los parámetros de DL del software sin conexión.','Según los campos XML de detección de defectos del software sin conexión.'],
    it:['In base ai campi XML dei parametri DL del software offline.','In base ai campi XML per il rilevamento dei difetti del software offline.']
  };
  const fold=s=>s.normalize('NFKD').toLowerCase().replace(/[\s_\p{M}]+/gu,'').replaceAll('ı','i');
  const modules=['parameters','media','dl','defect'];
  function setupModule(id){
    const view=$('#'+id),nav=el('nav','ref-modules'),bar=el('label','lookup ref-filter');
    const note=['dl','defect'].includes(id)?$('.section-copy',view):null;
    const originalNote=note?.textContent;
    const input=el('input'),status=el('span','ref-status'),empty=el('div','ref-empty');
    const message=el('span'),reset=el('button');
    view.classList.add('reference');
    for(const dest of modules){
      const a=el('a');a.href='#'+dest;
      if(id===dest)a.setAttribute('aria-current','page');
      nav.append(a);
    }
    view.prepend(nav);
    input.type='search';input.autocomplete='off';input.spellcheck=false;
    input.enterKeyHint='search';input.autocapitalize='none';input.maxLength=120;
    status.setAttribute('role','status');
    bar.append($('.handbook-intro .lookup svg').cloneNode(true),input,status);
    const header=$('.app-header',view);
    header.append(bar);
    reset.type='button';
    empty.append(message,reset);header.after(empty);
    // Keep row order and IDs stable for global links; registration has two tables.
    const tables=all('.table-shell',view).map(shell=>{
      const context=[];
      if(id==='media'){
        const intro=shell.previousElementSibling;
        context.push(intro,intro.previousElementSibling);
      }
      return {shell,context};
    });
    function filter(){
      const parts=input.value.trim().split(/\s+/).map(fold).filter(Boolean);
      let total=0,found=0;
      for(const {shell,context} of tables){
        const rows=all('tbody tr',shell);
        let count=0;
        for(const tr of rows){
          const value=Array.from(tr.cells,c=>fold(c.textContent)).join(' ');
          tr.hidden=!parts.every(t=>value.includes(t));
          if(!tr.hidden)count++;
        }
        shell.hidden=count===0;
        for(const n of context)n.hidden=shell.hidden;
        total+=rows.length;found+=count;
      }
      status.textContent=parts.length?found+' / '+total:'';
      status.hidden=!parts.length;
      empty.hidden=found!==0;
      view.classList.toggle('filtering',!!parts.length);
    }
    function clear(){input.value='';filter();input.focus()}
    reset.onclick=clear;
    input.addEventListener('input',filter);
    input.addEventListener('keydown',e=>{
      if(e.isComposing||e.keyCode===229)return;
      if(e.key==='Escape'){e.preventDefault();clear()}
      if(e.key==='Enter')input.blur();
    });
    function revealTab(){
      if(view.hidden)return;
      const tab=$('[aria-current]',nav);
      nav.scrollLeft=tab.offsetLeft-(nav.clientWidth-tab.offsetWidth)/2;
    }
    window.addEventListener('hashchange',revealTab);
    return ()=>{
      const [hint,none,clean]=filterText[field.value]||filterText.zh;
      nav.setAttribute('aria-label',title('directory'));
      modules.forEach((dest,i)=>{
        const link=nav.children[i],full=title(dest);
        link.title=full;link.setAttribute('aria-label',full);
        link.replaceChildren(el('span','ref-full',full),el('span','ref-short',compactLabels[field.value]?.[i]||full));
      });
      if(note)note.textContent=sourceNotes[field.value]?.[id==='dl'?0:1]||originalNote;
      input.placeholder=hint;input.setAttribute('aria-label',title(id)+' · '+hint);
      input.value='';message.textContent=none;reset.textContent=clean;
      filter();revealTab();
    };
  }
  const moduleViews=modules.map(setupModule);

  // Reuse the translated headings and links rather than making a parallel menu.
  const guideIndex=$('#guides-contents');
  const guideIcons={optics:'media',equipment:'tools',refs:'history'};
  let block,lists=[];
  for(const child of Array.from(guideIndex.children)){
    if(child.matches('h2')){
      block=el('section','guide-set');
      const label=el('div','set-label');
      label.append(icon(guideIcons[child.dataset.guideLabel]),child);
      block.append(label,el('div','set-links'));lists.push(block);
    }else block.lastChild.append(child);
  }
  guideIndex.replaceChildren(...lists);

  const support=$('#support'),tabs=el('div','issue-tabs'),lookup=$('.lookup input',support);
  $('.workflow-heading',support).after(tabs);
  const cards=all('.workflow-card',support);
  function category(card){
    if($('a[href="#support-mysql"]',card))return 5;
    if(card.matches('[data-timeout-guide],.kvm-entry'))return 3;
    if($('[data-workflow-i18n="supportCameraTitle"]',card))return 2;
    if($('a[href^="hvld/"]',card))return 4;
    return 1;
  }
  const empty=$('.no-issues',support);
  let selected=0;
  // Keep searches useful across language changes, including translated guide titles.
  const normalize=s=>s.normalize('NFKD').toLowerCase().replace(/[\s._\p{M}-]+/gu,'');
  const corpus=Object.values(window.manualSearchData.locales).flatMap(d=>window.manualRuntimeBodies(d.rows));
  const searchable=cards.map(card=>{
    const canonical=url=>url.replace('hvld/index.html','hvld/');
    const links=all('a[href]',card);
    const targets=new Set(links.map(a=>canonical(a.getAttribute('href'))));
    if($('.access-checks',card))targets.add('#support-access');
    const records=corpus.filter(r=>{
      const url=canonical(window.manualSearchRoute(r).url);
      return targets.has(url);
    });
    const titles=links.flatMap(a=>Object.values(window.handbookTopics[a.dataset.guideTopic]||{}).map(t=>t[0]));
    return normalize([...records.map(r=>[r.name,r.body,r.alias].join(' ')),...titles].join(' '));
  });
  function apply(selectedIndex,query){
    selected=selectedIndex;
    lookup.value=query;
    const terms=query.trim().split(/\s+/).map(normalize).filter(Boolean);
    for(const [i,b] of Array.from(tabs.children).entries())b.setAttribute('aria-pressed',String(i===selected));
    cards.forEach((card,i)=>{
      const text=normalize(card.textContent)+searchable[i];
      card.hidden=selected!==0?category(card)!==selected:!terms.every(key=>text.includes(key));
    });
    empty.hidden=cards.some(c=>!c.hidden);
  }
  lookup.addEventListener('input',()=>apply(0,lookup.value));
  window.issueList={
    read:()=>({tab:selected,query:lookup.value}),
    // Older history entries used 4 for PLC and 5 for HVLD.
    restore:state=>apply(state.tab??[0,1,2,3,0,4][state.category]??0,state.query)
  };
  function render(){
    moduleViews.forEach(update=>update());
    $('.workflow-heading h1',support).textContent=title('support');
    tabs.replaceChildren();
    (groups[field.value]||groups.zh).forEach((s,i)=>{
      const b=el('button','',s);b.type='button';
      const subset=cards.filter(c=>!i||category(c)===i);
      b.append(el('small','',String(subset.length)));
      b.onclick=()=>apply(i,'');
      tabs.append(b);
    });
    apply(selected,lookup.value);
  }
  const drive=$('#drive-manuals'),priority=$('.diagnostic-priority',drive);
  $('.diagnostic-examples',drive).after(priority);
  $('.plc-entry-code').replaceChildren(icon('dl'));
  // Make the section navigation follow the current text on long articles.
  const article=$('#support-kvm'),buttons=()=>all('.on-this-page button',article);
  function activeSection(){
    if(article.hidden)return;
    const headings=all('h2',article);
    let i=headings.findLastIndex(h=>h.getBoundingClientRect().top<Math.max(160,innerHeight*.33));
    if(scrollY+innerHeight>=document.documentElement.scrollHeight-4)i=headings.length-1;
    buttons().forEach((b,j)=>j===Math.max(0,i)?b.setAttribute('aria-current','location'):b.removeAttribute('aria-current'));
  }
  field.addEventListener('change',()=>{render();activeSection()});
  window.addEventListener('scroll',activeSection,{passive:true});
  window.addEventListener('hashchange',activeSection);
  render();activeSection();
})();
