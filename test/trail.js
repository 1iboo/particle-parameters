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
  const sameDocument = (x,y) => x.pathname === y.pathname && x.search === y.search;
  const local = u => u.origin === root.origin && u.pathname.startsWith(root.pathname);
  const here = () => new URL(location.href);
  const route = u => u.hash.slice(1) || 'home';
  function put(fields) {
    history.replaceState({...history.state,...fields},'');
  }
  function makeBack(view, fallback) {
    let first = view.querySelector('.field-back,.plc-back-link');
    if (!first) {
      first = document.createElement('a');
      first.className = 'field-back';
      first.href = fallback;
      view.prepend(first);
    }
    first.dataset.trailBack = '';
    const end = view.querySelector('.field-back:last-child:not(:first-child)') || first.cloneNode(false);
    end.dataset.trailBack = '';
    end.classList.add('trail-end');
    if (!end.parentElement) view.append(end);
    for (const link of [first,end]) entries.set(link, first.getAttribute('href'));
  }
  if (main) {
    for (const view of main.querySelectorAll('.issue-detail,.guide-view,#support-kvm,#plc,#drive-manuals')) {
      makeBack(view,view.id==='plc'?'#home':'#support');
    }
  } else {
    for(const a of document.querySelectorAll('[data-trail-back]')) entries.set(a,a.getAttribute('href'));
  }
  function render() {
    const parent = history.state?.manualFrom;
    for (const [a,base] of entries) {
      const active = !main || a.closest('.view')?.id === route(location);
      const dest = active && parent ? new URL(parent.url) : null;
      a.setAttribute('href',dest ? (sameDocument(dest,location) && dest.hash || dest.href) : base);
      if (main) a.textContent = names[select.value] || names.en;
    }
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
    if (main && a?.closest('.workflow-card')) stop.number=a.closest('.workflow-card').querySelector('.workflow-card-index').textContent;
    put({manualStop:stop});
  }
  function restore() {
    const stop = history.state?.manualStop;
    if (!stop) return;
    if (stop.issues) window.issueList?.restore(stop.issues);
    if (stop.query && main) {
      const input=main.querySelector('#home .lookup input');
      input.value=stop.query;input.dispatchEvent(new Event('input'));
    }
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
      const r=target.getBoundingClientRect(),edge=document.querySelector('.site-header')?.getBoundingClientRect().bottom || 0;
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
    const parent=!main && sameDocument(dest,current) && prev ?
      {...prev,steps:prev.steps+1} : {url:current.href,steps:1};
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
