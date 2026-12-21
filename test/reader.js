(() => {
  'use strict';
  const main=document.querySelector('body > main');
  if (!main || document.querySelector('.reader-shell')) return;
  const chapters=[...main.children].filter(e=>e.matches('section,article') && e.querySelector('h1,h2'));
  if (!chapters.length) return;
  const make=(tag,cls,txt)=>{const e=document.createElement(tag); if(cls)e.className=cls;if(txt)e.textContent=txt;return e;};
  const top=make('header','reader-bar'), bar=make('div','reader-strip');
  const brand=make('a','reader-id');brand.href='../../index.html#home';brand.setAttribute('aria-label','东富龙灯检机问题排查手册首页');
  const logo=document.querySelector('body > .brand img') || make('img');
  logo.src='../../tofflon-logo.png';logo.alt='东富龙';logo.width=130;brand.append(logo);
  bar.append(brand);
  const tools=document.querySelector('.find-tools');if(tools)bar.append(tools);
  top.append(bar);document.body.prepend(top);
  const oldBrand=document.querySelector('body > header.brand');
  if(oldBrand)oldBrand.hidden=true;
  // The shared document toolbar owns the return path. Keep related reading links.
  for(const a of main.querySelectorAll('a[href*="index.html#methods"],a[href*="index.html#guide-"]'))a.hidden=true;
  for(const n of main.querySelectorAll('header nav,footer')){
    if(n.querySelector('a[hidden]')&&!n.querySelector('a:not([hidden])'))n.hidden=true;
  }
  const shell=make('div','reader-shell'), side=make('div','reader-rail'), toc=make('details','reader-toc');
  const summary=make('summary','reader-label','本篇目录'), nav=make('nav','reader-links'), list=make('ol');
  nav.setAttribute('aria-label','本篇章节');nav.append(list);toc.append(summary,nav);side.append(toc);
  main.before(shell);shell.append(side,main);main.classList.add('reader-main');
  const links=chapters.map((c,i)=>{
    if(!c.id)c.id='section-'+(i+1);
    const a=make('a',null,c.querySelector('h1,h2').textContent.trim());
    a.href='#'+encodeURIComponent(c.id);
    const item=make('li');item.append(a);list.append(item);return a;
  });
  const known=new Set(links.map(a=>a.hash));
  window.localizeLesson?.(main,chapters,links);
  // Only hide redundant editorial tables of contents. In particular keep the
  // original particle deck's contents slide and any outside/supplemental links.
  for (const node of main.querySelectorAll(':scope > nav,:scope > details')) {
    const anchors=[...node.querySelectorAll('a[href]')];
    if(anchors.length && anchors.every(a=>a.getAttribute('href').startsWith('#') && known.has(a.hash)))node.hidden=true;
  }
  const wide=matchMedia('(min-width: 900px)');
  function mode(){toc.open=wide.matches;}
  mode();wide.addEventListener('change',mode);
  let curr=-1, pending=false;
  function select(idx){
    if(idx===curr)return;
    if(curr>=0)links[curr].removeAttribute('aria-current');
    links[idx].setAttribute('aria-current','location');curr=idx;
    if(wide.matches && toc.open){
      const r=links[idx].getBoundingClientRect(), v=nav.getBoundingClientRect();
      if(r.top<v.top || r.bottom>v.bottom)nav.scrollTop+=r.top-v.top-v.height/3;
    }
  }
  function update(){
    pending=false;
    // Match the CSS anchor landing position, allowing one pixel for scroll rounding.
    const anchorLine=parseFloat(getComputedStyle(chapters[0]).scrollMarginTop)||0;
    const line=Math.max(anchorLine+1,wide.matches?70:summary.getBoundingClientRect().bottom+12);
    let idx=0;for(let i=1;i<chapters.length && chapters[i].getBoundingClientRect().top<=line;i++)idx=i;
    if(innerHeight+scrollY>=document.documentElement.scrollHeight-2){
      // Several short sections may share the same final scroll position.
      const requested=links.findIndex(a=>a.hash===location.hash);
      idx=requested>=0 && chapters[requested].getBoundingClientRect().top>=anchorLine-1
        ?requested:chapters.length-1;
    }
    select(idx);
  }
  const schedule=()=>{if(!pending){pending=true;requestAnimationFrame(update);}};
  window.addEventListener('hashchange',schedule);
  document.addEventListener('scroll',schedule,{passive:true});window.addEventListener('resize',schedule,{passive:true});
  if(window.ResizeObserver)new ResizeObserver(schedule).observe(main);
  nav.addEventListener('click',ev=>{
    const link=ev.target.closest('a');
    if(!link||ev.ctrlKey||ev.metaKey||ev.shiftKey||ev.altKey)return;
    if(!wide.matches)toc.open=false;
    const heading=chapters[links.indexOf(link)]?.querySelector('h1,h2');
    if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});}
  });
  // Re-anchor incoming links once, after the responsive scaffold changes the layout.
  if(location.hash){let id;try{id=decodeURIComponent(location.hash.slice(1));}catch{}
    const target=id&&document.getElementById(id);if(target && main.contains(target))requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));
  }
  schedule();
})();
