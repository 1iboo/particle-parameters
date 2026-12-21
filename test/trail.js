/* Keep an origin on each history entry, not a single "last page" for the tab.
   A direct bookmark still uses the link's ordinary href. */
(() => {
  'use strict';
  const root = new URL('./', document.currentScript.src);
  const main = document.querySelector('.site-main');
  const select = document.querySelector('#language-select');
  const nextKey = 'manual:next';
  const names = {zh:'返回上一页',en:'Back',fr:'Retour',ru:'Назад',tr:'Geri',es:'Volver',it:'Indietro'};
  const entries = new Map();
  const title = () => {
    const span=document.createElement('span');
    span.className='return-title';
    span.setAttribute('aria-hidden','true');
    return span;
  };
  const sameDocument = (x,y) => x.pathname === y.pathname && x.search === y.search;
  const local = u => u.origin === root.origin && u.pathname.startsWith(root.pathname);
  const here = () => new URL(location.href);
  const route = u => u.hash.slice(1) || 'home';
  function put(fields) {
    history.replaceState({...history.state,...fields},'');
  }
  function makeBack(view, fallback) {
    let first = view.querySelector('.field-back,.plc-back-link');
    const added=!first;
    if (!first) {
      first = document.createElement('a');
      first.className = 'field-back';
      first.href = fallback;
      view.prepend(first);
    }
    first.dataset.trailBack = '';
    const bar=document.createElement('div');
    bar.className='return-bar';
    bar.append(first,title());
    view.prepend(bar);
    if(added && !view.matches('.issue-detail,.guide-view,#support-kvm,#plc,#drive-manuals')){
      bar.dataset.optional='';
      entries.set(first,fallback);
      return;
    }
    const end = view.querySelector(':scope > .field-back:last-child') || first.cloneNode(false);
    end.dataset.trailBack = '';
    end.classList.add('trail-end');
    if (!end.parentElement) view.append(end);
    for (const link of [first,end]) entries.set(link, first.getAttribute('href'));
  }
  if (main) {
    for (const view of main.querySelectorAll('.view:not(#home)')) {
      makeBack(view,view.matches('.issue-detail,#support-kvm')?'#support':'#home');
    }
  } else {
    for(const a of document.querySelectorAll('[data-trail-back]')) entries.set(a,a.getAttribute('href'));
    const path=document.querySelector('.doc-path');
    path.classList.add('return-bar');
    path.append(title());
    const toc=document.querySelector('.reader-toc');
    if(toc){
      const wide=matchMedia('(min-width: 900px)');
      const place=()=> (wide.matches ? document.querySelector('.reader-rail') : path).append(toc);
      wide.addEventListener('change',place);
      place();
    }else{
      const menu=document.createElement('details');
      menu.className='return-menu';
      menu.append(document.createElement('summary'),document.createElement('nav'));
      path.append(menu);
    }
    const menu=path.querySelector('details')||toc;
    const dismiss=()=>{if(path.contains(menu))menu.open=false};
    document.addEventListener('click',e=>{if(!menu.contains(e.target)||e.target.closest('a'))dismiss()});
    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&path.contains(menu)&&menu.open){dismiss();menu.querySelector('summary').focus()}
    });
  }
  const header=document.querySelector('.site-header');
  const offset=()=>header&&getComputedStyle(header).position==='sticky'?header.offsetHeight:0;
  let bar;
  function pin(){
    if(bar)bar.classList.toggle('pinned',scrollY>0 && bar.getBoundingClientRect().top<=offset()+1);
  }
  function measure(){
    document.documentElement.style.setProperty('--header-edge',offset()+'px');
    if(!bar)return;
    const page=bar.closest('.view');
    if(page&&bar.hasAttribute('data-optional')){
      bar.hidden=page.offsetHeight-bar.offsetHeight+(header?.offsetHeight||0)<=innerHeight;
    }
    document.documentElement.style.setProperty('--return-height',bar.offsetHeight+'px');
    pin();
  }
  const sizes=new ResizeObserver(measure);
  window.addEventListener('resize',measure);
  window.addEventListener('scroll',pin,{passive:true});
  function render() {
    const parent = history.state?.manualFrom;
    for (const [a,base] of entries) {
      const active = !main || a.closest('.view')?.id === route(location);
      const dest = active && parent ? new URL(parent.url) : null;
      a.setAttribute('href',dest ? (sameDocument(dest,location) && dest.hash || dest.href) : base);
      if (main) a.textContent = names[select.value] || names.en;
    }
    const page=main?document.getElementById(route(location)):document.body;
    bar=page?.querySelector('.return-bar');
    sizes.disconnect();
    if(header)sizes.observe(header);
    if(bar){
      sizes.observe(page);
      const nav=document.querySelector('body > main > nav');
      const menu=bar.querySelector('.return-menu');
      if(menu&&nav){
        menu.querySelector('summary').textContent=({zh:'目录',en:'Contents',fr:'Sommaire',ru:'Разделы',tr:'İçerik',es:'Índice',it:'Indice'})[select.value];
        menu.querySelector('nav').replaceChildren(...Array.from(nav.querySelectorAll('a'),a=>a.cloneNode(true)));
      }
      const caption=nav?.querySelector('[aria-current]')||page.querySelector('h1');
      bar.querySelector('.return-title').textContent=caption?.textContent.trim()||document.title;
    }
    measure();
    // A shared guide can be opened from both Methods and Troubleshooting.
    if (main && location.hash.startsWith('#guide-') && parent) {
      const origin = route(new URL(parent.url));
      const link = ['support','plc','methods','home'].includes(origin) && document.getElementById('nav-'+origin);
      if (link) {
        main.ownerDocument.querySelectorAll('.site-nav a').forEach(a=>a.removeAttribute('aria-current'));
        link.setAttribute('aria-current','location');
      }
    }
  }

  // Save only the state needed to put the reader back at this entry.
  function remember(a) {
    const stop = {y:scrollY,href:a?.getAttribute('href')};
    if (main && route(location)==='support') stop.issues=window.issueList.read();
    if (main && route(location)==='home') stop.query=main.querySelector('#home .lookup input').value;
    const view=main?document.getElementById(route(location)):document;
    if(view){
      stop.filters=Array.from(view.querySelectorAll('#diagnostic-manual-filter,#diagnostic-class-filter,#diagnostic-search,.ref-filter input,#query'),e=>e.value);
      stop.expanded=Array.from(view.querySelectorAll('.guide-notes,.guide-overview,#results details'),e=>e.open);
    }
    if(a?.closest('#manual-search'))stop.search=document.querySelector('#manual-search input').value;
    if (main && a?.closest('.workflow-card')) stop.number=a.closest('.workflow-card').querySelector('.workflow-card-index').textContent;
    put({manualStop:stop});
  }
  function restore() {
    const stop = history.state?.manualStop;
    if (!stop) return;
    if (stop.issues) window.issueList?.restore(stop.issues);
    if (stop.query!=null && main) {
      const input=main.querySelector('#home .lookup input');
      input.value=stop.query;input.dispatchEvent(new Event('input'));
    }
    const scope=main?document.getElementById(route(location)):document;
    if(stop.filters?.length&&scope){
      const fields=scope.querySelectorAll('#diagnostic-manual-filter,#diagnostic-class-filter,#diagnostic-search,.ref-filter input,#query');
      fields.forEach((e,i)=>{e.value=stop.filters[i]});
      scope.querySelector('#diagnostic-search,.ref-filter input,#query')?.dispatchEvent(new Event('input'));
    }
    if(stop.expanded?.length)scope?.querySelectorAll('.guide-notes,.guide-overview,#results details').forEach((item,i)=>{
      item.open=stop.expanded[i]||false;
    });
    if(stop.search)document.querySelector('#manual-search input').value=stop.search;
    const url = location.href;
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      if (location.href!==url) return;
      const view = main ? document.getElementById(route(location)) : document;
      const card=stop.number && [...view.querySelectorAll('.workflow-card')].find(n=>n.querySelector('.workflow-card-index').textContent===stop.number);
      const link=[...(card||view).querySelectorAll('a[href]')].find(n=>n.getAttribute('href')===stop.href && n.getClientRects().length);
      window.scrollTo({top:stop.y,behavior:'instant'});
      const target = link || card;
      if (!target || !target.getClientRects().length) return;
      link?.focus({preventScroll:true});
      const r=target.getBoundingClientRect(),edge=offset()+(bar?.offsetHeight||0);
      if(r.bottom>innerHeight || r.top<edge)target.scrollIntoView({block:'center',behavior:'instant'});
    }));
  }

  let pending;
  function follow(dest,a) {
    const current=here();
    if (!local(dest) || dest.href===current.href) return;
    remember(a);
    // Section links within a tutorial/manual belong to that same document.
    const prev=history.state?.manualFrom;
    const section=!main && sameDocument(dest,current);
    if(section&&!prev)return;
    const parent=section ? {...prev,steps:prev.steps+1} : {url:current.href,steps:1};
    const next={parent,dest:dest.href,time:Date.now()};
    if (sameDocument(dest,current)) pending=next;
    else {
      try {sessionStorage.setItem(nextKey,JSON.stringify(next));}catch{}
    }
  }
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey ||
        a.matches('[download],[data-lightbox],[target="_blank"],.find-hit')) return;
    if (a.hasAttribute('data-trail-back')) {
      const parent=history.state?.manualFrom;
      if (parent && parent.steps>0 && history.length>parent.steps) {
        e.preventDefault();
        history.go(-parent.steps);
      }
      return;
    }
    const dest=new URL(a.href);
    if (dest.pathname.endsWith('/') || dest.pathname.endsWith('/index.html')) follow(dest,a);
  },true);
  // Search from the main page navigates by hash, even when the result href is a complete URL.
  window.addEventListener('manual-result',e=>follow(new URL(e.detail.url,location.href),e.detail.link));

  function arrival(next) {
    if (next && next.dest===location.href && Date.now()-next.time<60000 && local(new URL(next.parent.url))) {
      put({manualFrom:next.parent,manualStop:null});
    }
    render();
    restore();
  }
  let incoming;
  try {
    incoming=JSON.parse(sessionStorage.getItem(nextKey));
    sessionStorage.removeItem(nextKey);
  }catch{}
  arrival(incoming);
  window.addEventListener('hashchange',()=>{const next=pending;pending=null;arrival(next)});
  window.addEventListener('pageshow',e=>{
    if (!e.persisted) return;
    if (main) {
      let lang;
      try{lang=localStorage.getItem('particle-parameter-language')}catch{}
      if(names[lang] && lang!==select.value) {
        select.value=lang;
        select.dispatchEvent(new Event('change',{bubbles:true}));
      }
    }
    render();restore();
  });
  select?.addEventListener('change',render);
})();
