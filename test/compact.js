// Disclose the existing links on small screens. With scripts disabled the
// navigation stays visible, and the wide/Chinese layouts use the same links.
(() => {
  const nav=document.querySelector('.site-header .site-nav');
  const language=document.querySelector('#language-select');
  const menu=document.createElement('button');
  const labels={zh:'导航菜单',en:'Menu',fr:'Menu',es:'Menú',it:'Menu',ru:'Меню',tr:'Menü'};
  const narrow=matchMedia('(max-width:760px)');
  nav.id='manual-nav';
  menu.type='button';
  menu.className='site-menu';
  menu.setAttribute('aria-controls',nav.id);
  menu.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2"><path/></svg>';
  const glyph=menu.querySelector('path');
  function toggle(open){
    menu.setAttribute('aria-expanded',String(open));
    glyph.setAttribute('d',open?'M5 5l14 14M19 5L5 19':'M3 5h18M3 12h18M3 19h18');
  }
  function refresh(){
    const label=labels[language.value]||labels.en;
    nav.setAttribute('aria-label',label);
    menu.setAttribute('aria-label',label);
    toggle(false);
  }
  menu.addEventListener('click',()=>toggle(menu.getAttribute('aria-expanded')!=='true'));
  document.addEventListener('click',event=>{
    if(!menu.contains(event.target)&&menu.getAttribute('aria-expanded')==='true')toggle(false);
  });
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){
      toggle(false);menu.focus({preventScroll:true});
    }
  });
  language.addEventListener('change',refresh);
  narrow.addEventListener('change',refresh);
  window.addEventListener('hashchange',()=>toggle(false));
  refresh();
  nav.before(menu);
})();
