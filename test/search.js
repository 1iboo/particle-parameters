(() => {
  const data=window.manualSearchData, $=s=>document.querySelector(s);
  const root=new URL('./',document.currentScript.src);
  const home=$('#home .handbook-intro input');
  const params=new URLSearchParams(location.search);
  const words={
    zh:['全局搜索','搜故障、参数、教程或报警码','试试这些关键词','搜索结果','没有匹配项，请换个关键词。','更多结果','关闭','检测超时','噪声抑制'],
    en:['Search manual','Search issues, parameters, guides or codes','Try a search','Results','No matches. Try a different term.','More results','Close','Timeout','Noise suppression'],
    fr:['Recherche globale','Panne, paramètre, guide ou code','Suggestions','Résultats','Aucun résultat. Essayez un autre terme.','Plus de résultats','Fermer','Délai','Bruit'],
    ru:['Поиск','Проблема, параметр или код','Примеры','Результаты','Ничего не найдено. Измените запрос.','Ещё результаты','Закрыть','Тайм-аут','Шум'],
    tr:['Kılavuzda ara','Sorun, parametre, kılavuz veya kod','Öneriler','Sonuçlar','Sonuç yok. Başka bir sözcük deneyin.','Daha fazla sonuç','Kapat','Zaman aşımı','Gürültü'],
    es:['Buscar en el manual','Fallo, parámetro, guía o código','Sugerencias','Resultados','Sin resultados. Pruebe otra palabra.','Más resultados','Cerrar','Tiempo de espera','Ruido'],
    it:['Cerca nel manuale','Guasto, parametro, guida o codice','Suggerimenti','Risultati','Nessun risultato. Prova un altro termine.','Altri risultati','Chiudi','Timeout','Rumore']
  };
  const el=(tag,cls='',str='')=>Object.assign(document.createElement(tag),{className:cls,textContent:str});
  const icon='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/></svg>';
  const opener=el('button','find-trigger');
  opener.type='button';opener.setAttribute('aria-haspopup','dialog');opener.setAttribute('aria-keyshortcuts','Control+k Meta+k');
  opener.innerHTML=icon+'<span></span>';
  if(home) $('.site-language-control').before(opener);
  else {
    // Preserve the original lesson header and return link; no floating control over illustrations.
    const tools=el('div','find-tools');
    const host=$('.mast')||$('body > header.brand > div')||$('main > header');
    host.prepend(tools);tools.append(opener);
  }
  const panel=el('dialog');panel.id='manual-search';
  panel.innerHTML='<div class="find-bar">'+icon+'<input type="search" enterkeyhint="search" autocorrect="off" autocapitalize="none" autocomplete="off" spellcheck="false"><button type="button" class="find-close">×</button></div><div class="find-list"></div>';
  document.body.append(panel);
  const input=panel.querySelector('input'), list=panel.querySelector('.find-list'),close=panel.querySelector('button');
  let language,strings,index;
  function show(){
    if(panel.open || $('dialog[open]'))return;
    panel.showModal(); input.focus({preventScroll:true});input.select();
    render(input,list);
  }
  opener.onclick=show;
  close.onclick=()=>panel.close();
  panel.onclick=e=>{
    if(e.target!==panel)return;
    const b=panel.getBoundingClientRect();
    if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)panel.close();
  };
  document.addEventListener('keydown',e=>{
    if(!e.isComposing && !e.altKey && (e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k'){
      e.preventDefault();
      if(panel.open){input.focus();input.select()}else show();
    }
  });
  function localize(){
    let chosen=$('#language-select')?.value;
    if(!chosen)try{chosen=localStorage.getItem('particle-parameter-language')}catch{}
    language=Object.hasOwn(words,chosen)?chosen:'zh';
    strings=words[language];index=null;
    opener.lastChild.textContent=strings[0];
    opener.title=strings[0]+' (Ctrl / ⌘ K)';
    opener.setAttribute('aria-label',strings[0]);panel.setAttribute('aria-label',strings[0]);
    close.textContent=strings[6];
    input.placeholder=strings[0];input.setAttribute('aria-label',strings[1]);
    if(panel.open)render(input,list);
    if(home){
      home.placeholder=matchMedia('(max-width:480px)').matches?strings[0]:strings[1];home.setAttribute('aria-label',strings[1]);
      render(home,$('.matches'));
    }
  }
  // Search is entirely local. Preserve both common Chinese and English parameter labels.
  const fold=s=>s.normalize('NFKD').toLowerCase().replace(/[\s._\p{M}-]+/gu,'').replaceAll('ı','i');
  function build(){
    const {rows,plc}=data.locales[language];
    const main=rows.map((r,i)=>{
      const item={...r,id:String(i),alias:[r.alias,data.locales.zh.rows[i].name,data.locales.en.rows[i].name].join(' ')};
      if(r.url==='#plc')item.group=plc;
      if(r.url==='#drive-manuals'&&!r.selector){
        item.body='Rexroth IndraDrive · MPx-02 / MPx-03 / HMV · MPx-16 / MPx-17 / MPx-18';
      }
      return item;
    });
    const drives=data.drives.map(d=>{
      // The index deduplicates identical titles but retains the firmware order.
      const names=d.firmware.map((fw,i)=>language==='zh'?(d.zh[i]||d.zh[0]):
        window.driveTitle(d.code,language,d.titles[i]||d.titles[0],fw.startsWith('MPx-02')?'mpx02-03-zh':'mpx16-18-en'));
      const split=new Set(names).size>1;
      const variants=split?d.firmware.map((fw,i)=>fw+' · '+names[i]):null;
      return {id:d.code,code:d.code,name:split?d.code:d.code+' · '+names[0],group:plc,variants,
        body:(variants||d.firmware).join('  ·  '),alias:[...names,...d.titles,...d.zh].join(' '),url:'#drive-manuals'};
    });
    // Keep the original document text searchable without displaying it in translated snippets.
    const lessons=language==='zh'?data.extra.filter(x=>x.url.startsWith('lessons/')):window.lessonSearchRows(language);
    const cards=[...lessons,...window.hvSearchRows(language)];
    const extra=data.extra.map((source,i)=>{
      const card=cards[i];
      return {...source,...card,alias:[source.alias,source.group,source.name].join(' '),original:source.body};
    });
    return [...main,...extra,...drives].map(r=>({...r,title:fold(r.name),keys:fold(r.alias||''),section:fold(r.group),full:fold(r.body+' '+(r.original||''))}));
  }
  function resultsFor(value){
    index??=build();
    const parts=value.trim().split(/\s+/).map(fold).filter(Boolean);
    if(!parts.length)return [];
    const query=parts.join(''),hits=[];
    const hv=/^(?:0x)?(?:[a-f0-9]{2}|[0-9])$/i.test(query)
      ?'?code='+query.replace(/^0x/,'').toUpperCase().padStart(2,'0')+'#':'';
    for(const r of index){
      // Match panel codes as hexadecimal, independent of drive diagnostic codes.
      const isCode=r.code===query.toUpperCase()||(hv && r.url.includes(hv));
      let score=isCode?200:r.title===query?150:r.title.startsWith(query)?95:r.title.includes(query)?80:0;
      if(!score){
        for(const part of parts){
          const weight=r.title.includes(part)?50:r.keys.includes(part)?32:r.full.includes(part)?15:r.section.includes(part)?4:0;
          if(!weight){score=0;break}
          score+=weight/parts.length;
        }
      }
      if(score)hits.push({r,score});
    }
    return hits.sort((a,b)=>b.score-a.score).map(hit=>hit.r);
  }

  function locate(r){
    const local=$(r.url+' .ref-filter input');
    if(local?.value){local.value='';local.dispatchEvent(new Event('input'))}
    if(r.url==='#support'){
      const f=$('#support .lookup input');
      f.value='';f.dispatchEvent(new Event('input'));
    }
    document.querySelectorAll('.located').forEach(n=>n.classList.remove('located'));
    let target;
    if(r.code){
      $('#diagnostic-manual-filter').value=$('#diagnostic-class-filter').value='all';
      const f=$('#diagnostic-search');f.value=r.code;f.dispatchEvent(new Event('input'));
      target=$('#diagnostic-results');
    }else if(r.selector){
      target=$(r.selector);
      const d=target?.querySelector('details');if(d)d.open=true;
    }else target=$(r.url+' h1');
    if(!target)return;
    const title=target.tagName==='H1';
    if(!title)target.classList.add('located');
    if(!target.matches('input,button,a'))target.tabIndex=-1;
    target.focus({preventScroll:true});
    target.scrollIntoView({block:title||target.offsetHeight>innerHeight/2?'start':'center',behavior:'instant'});
  }
  function urlFor(r){
    if(!r.url.startsWith('#'))return new URL(r.url,root);
    const url=new URL('index.html',root);
    url.hash=r.url;
    if(r.selector||r.code)url.searchParams.set('find',r.id);
    return url;
  }
  function go(e,r){
    if(e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
    const url=home&&r.url.startsWith('#')?r.url:e.currentTarget.href;
    window.dispatchEvent(new CustomEvent('manual-result',{detail:{url,link:e.currentTarget}}));
    panel.close();
    if(!home || !r.url.startsWith('#'))return;
    e.preventDefault();
    const jump=()=>requestAnimationFrame(()=>locate(r));
    if(location.hash===r.url)jump();
    else{
      window.addEventListener('hashchange',jump,{once:true});
      location.hash=r.url;
    }
  }
  // Construct snippets with text nodes only: neither a query nor a manual entry is HTML.
  function fragment(source,terms,excerpt=false){
    const node=el('span',excerpt?'find-snippet':'find-name');
    const lo=source.toLowerCase(),hits=[];
    for(const t of terms){
      const i=lo.indexOf(t.toLowerCase());
      if(i>=0)hits.push([i,i+t.length]);
    }
    hits.sort((a,b)=>a[0]-b[0]);
    const start=excerpt?Math.max(0,(hits[0]?.[0]||0)-20):0;
    const end=excerpt?Math.min(source.length,start+(/[一-龥]/.test(source)?58:104)):source.length;
    let at=start;if(at)node.append('…');
    for(const [a,b] of hits){
      if(a<at||a>=end)continue;
      node.append(source.slice(at,a),el('mark','',source.slice(a,Math.min(b,end))));at=b;
    }
    node.append(source.slice(at,end));if(end<source.length)node.append('…');
    return node;
  }
  function render(field,container){
    const value=field.value.trim(),inline=field===home;
    container.replaceChildren();
    if(inline){
      container.hidden=!value;
      $('.picks').hidden=$('.handbook-routes').hidden=!!value;
      if(!value)return;
    }
    container.scrollTop=0;
    const summary=el('div','find-count',strings[2]);
    summary.setAttribute('role','status');container.append(summary);
    if(!value){
      const examples=el('div','find-examples');
      for(const word of [strings[7],strings[8],'KVM','MySQL','F8022','0x07']){
        const b=el('button','',word);b.type='button';
        b.onclick=()=>{field.value=word;field.focus();render(field,container)};
        examples.append(b);
      }
      container.append(examples);return;
    }
    const terms=value.split(/\s+/),matches=resultsFor(value);
    summary.textContent=matches.length?strings[3]+' · '+matches.length:strings[4];
    let n=0;
    function more(){
      const rows=document.createDocumentFragment(),limit=Math.min(n+24,matches.length);
      for(;n<limit;n++){
        const r=matches[n],a=el('a','find-hit');
        a.href=urlFor(r).href;
        a.append(el('small','',r.group),fragment(r.name,terms));
        if(r.variants){
          for(const text of r.variants){
            const line=fragment(text,terms);
            line.className='find-snippet find-variant';
            a.append(line);
          }
        }else if(r.body)a.append(fragment(r.body,terms,true));
        a.onclick=e=>go(e,r);
        rows.append(a);
      }
      if(n<matches.length){
        const b=el('button','find-more',strings[5]);b.type='button';
        b.onclick=()=>{const last=b.previousElementSibling;b.remove();more();last.nextElementSibling.focus()};
        rows.append(b);
      }
      container.append(rows);
    }
    more();
  }
  function bind(field,container){
    field.maxLength=128;
    field.addEventListener('input',()=>render(field,container));
    field.addEventListener('keydown',e=>{
      if(e.isComposing || e.keyCode===229)return;
      if(e.key==='Enter'){e.preventDefault();container.querySelector('a')?.click()}
      if(e.key==='ArrowDown'){e.preventDefault();container.querySelector('a,button')?.focus()}
      if(e.key==='Escape'){
        e.preventDefault();
        if(field===home){field.value='';render(field,container)}
        else panel.close();
      }
    });
    container.addEventListener('keydown',e=>{
      if(!e.target.matches('a,button')||!['ArrowUp','ArrowDown'].includes(e.key))return;
      const items=[...container.querySelectorAll('a,button')],i=items.indexOf(e.target);
      e.preventDefault();
      (e.key==='ArrowUp'?(items[i-1]||field):(items[i+1]||items[i])).focus();
    });
  }
  localize();
  window.addEventListener('pageshow',e=>{if(e.persisted)localize()});
  bind(input,list);
  document.addEventListener('change',e=>{if(e.target.id==='language-select')localize()});
  if(home){
    bind(home,$('.matches'));
    matchMedia('(max-width:480px)').addEventListener('change',localize);
    if(params.has('find')){
      const hit=resultsForId(params.get('find'));
      if(hit && hit.url===location.hash)requestAnimationFrame(()=>locate(hit));
    }
  }else if($('#faults #query') && location.hash==='#faults' && /^[A-F0-9]{2}$/.test(params.get('code')||'')){
    const f=$('#query');f.value=params.get('code');f.dispatchEvent(new Event('input'));
    const box=$('#results article details');
    if(box){
      box.open=true;
      requestAnimationFrame(()=>f.scrollIntoView({block:'center',behavior:'instant'}));
    }
  }
  function resultsForId(id){
    index??=build();
    return index.find(r=>r.id===id);
  }
})();
