(() => {
  "use strict";
  const langs = ["zh","en","fr","ru","tr","es","it"];
  const L = {
    methods:"调试方法|Commissioning guides|Guides de réglage|Руководства по наладке|Devreye alma kılavuzları|Guías de puesta a punto|Guide alla messa a punto",
    lead:"按工位查成像与检测流程，或按现场现象查对应的排查步骤。|Find an imaging or inspection procedure by station, or start with a symptom.|Choisissez un poste de contrôle ou partez d’un symptôme observé.|Найдите процедуру по станции или начните с наблюдаемого симптома.|İstasyonun görüntüleme ve kontrol adımlarını seçin veya bir belirtiden başlayın.|Busque el procedimiento por estación o empiece por un síntoma.|Cercare la procedura per stazione o partire da un sintomo.",
    optics:"光学与检测工位|Optics and inspection stations|Optique et postes de contrôle|Оптика и станции контроля|Optik ve kontrol istasyonları|Óptica y estaciones de inspección|Ottica e stazioni di ispezione",
    equipment:"机型与整机操作|Machine types and operation|Machines et conduite|Машины и эксплуатация|Makine tipleri ve kullanım|Tipos de máquina y operación|Tipi di macchina e conduzione",
    diag:"故障与现场案例|Troubleshooting and field cases|Dépannage et cas de terrain|Диагностика и примеры|Sorun giderme ve saha örnekleri|Diagnóstico y casos de campo|Diagnostica e casi sul campo",
    refs:"历史版本参考|Legacy versions|Anciennes versions|Архивные версии|Eski sürümler|Versiones anteriores|Versioni precedenti",
    photos:"对照图 · 点图查看大图|Reference images · select to enlarge|Images de référence · sélectionner pour agrandir|Иллюстрации · нажмите для увеличения|Referans görseller · büyütmek için seçin|Imágenes de referencia · pulse para ampliar|Immagini di riferimento · selezionare per ingrandire",
    sources:"资料依据（中文原资料）|Sources (Chinese originals)|Sources (originaux chinois)|Источники (на китайском)|Kaynaklar (Çince asıllar)|Fuentes (originales en chino)|Fonti (originali in cinese)",
    oldpdf:"查看旧版参数表（中文 PDF）|Legacy parameter table (Chinese PDF)|Tableau des anciens paramètres (PDF chinois)|Старая таблица параметров (PDF на китайском)|Eski parametre tablosu (Çince PDF)|Tabla de parámetros antiguos (PDF en chino)|Tabella parametri precedenti (PDF cinese)",
    bapdf:"B-A 调节图解（中文 PDF）|B-A illustrated guide (Chinese PDF)|Guide illustré B-A (PDF chinois)|Настройка B-A (PDF на китайском)|B-A görsel kılavuzu (Çince PDF)|Guía ilustrada B-A (PDF en chino)|Guida illustrata B-A (PDF cinese)",
    hvld:"返回高压手册：按瓶型调试（中文）|HVLD manual: setup by container (Chinese)|Manuel HVLD : réglage par contenant (chinois)|Руководство HVLD: настройка по таре (китайский)|HVLD kılavuzu: kaba göre ayar (Çince)|Manual HVLD: ajuste por envase (chino)|Manuale HVLD: regolazione per contenitore (cinese)",
    board:"LED 电源卡板|LED power board|Carte d’alimentation LED|Плата питания светодиодов|LED besleme kartı|Tarjeta de alimentación LED|Scheda di alimentazione LED",
    lamp:"底部光源位置|Bottom light location|Position de la source inférieure|Расположение нижней подсветки|Alt ışığın konumu|Posición de la luz inferior|Posizione della luce inferiore",
    tree:"工程树中的 EtherCAT 设备|EtherCAT device in the project tree|Équipement EtherCAT dans l’arborescence|Устройство EtherCAT в дереве проекта|Proje ağacında EtherCAT aygıtı|Dispositivo EtherCAT en el árbol del proyecto|Dispositivo EtherCAT nell’albero di progetto",
    state:"Online：逐行查看 State 列|Online: check State for every module|Online : lire State pour chaque module|Online: столбец State для каждого модуля|Online: her modülün State sütunu|Online: columna State de cada módulo|Online: colonna State per ogni modulo",
    correct:"外观工位：正确对位|Appearance: correct alignment|Aspect : alignement correct|Внешний вид: правильное совмещение|Dış görünüm: doğru hizalama|Aspecto: alineación correcta|Aspetto: allineamento corretto",
    wrong:"外观工位：错误对位|Appearance: incorrect alignment|Aspect : alignement incorrect|Внешний вид: неправильное совмещение|Dış görünüm: hatalı hizalama|Aspecto: alineación incorrecta|Aspetto: allineamento errato",
    wall:"瓶壁成像：亮壁、暗粉饼|Sidewall image: bright wall, dark cake|Image de paroi : paroi claire, gâteau sombre|Стенка светлая, лиофилизат тёмный|Duvar açık, kek koyu|Pared clara, liofilizado oscuro|Parete chiara, liofilizzato scuro",
    cake:"粉饼侧面成像：暗壁、亮粉饼|Cake-side image: dark wall, bright cake|Côté du gâteau : paroi sombre, gâteau clair|Стенка тёмная, лиофилизат светлый|Duvar koyu, kek açık|Pared oscura, liofilizado claro|Parete scura, liofilizzato chiaro",
    ba:"B-A 相机设置示例|B-A camera settings|Réglages caméra B-A|Настройки камеры B-A|B-A kamera ayarları|Ajustes de cámara B-A|Impostazioni telecamera B-A",
    bb:"B-B 相机设置示例|B-B camera settings|Réglages caméra B-B|Настройки камеры B-B|B-B kamera ayarları|Ajustes de cámara B-B|Impostazioni telecamera B-B",
    appear:"外观相机设置示例|Appearance camera settings|Réglages caméra d’aspect|Настройки камеры внешнего вида|Dış görünüm kamerası ayarları|Ajustes de cámara de aspecto|Impostazioni telecamera aspetto",
    cakeset:"粉饼侧面相机设置示例|Cake-side camera settings|Réglages caméra côté gâteau|Настройки боковой камеры лиофилизата|Kek yan yüz kamera ayarları|Ajustes de cámara lateral del liofilizado|Impostazioni telecamera laterale del liofilizzato",
    edge:"法兰边缘标记与包络框|Flange edge points and bounding box|Points du contour et cadre de bride|Точки контура фланца и рамка|Flanş kenar noktaları ve kutusu|Puntos del borde y marco de la brida|Punti del bordo e riquadro flangia",
    windows:"上、下亮度测量窗|Upper and lower brightness windows|Fenêtres de luminosité haute et basse|Верхнее и нижнее окна яркости|Üst ve alt parlaklık pencereleri|Ventanas superior e inferior de brillo|Finestre superiore e inferiore di luminosità"
  };
  const groups = {optics:["particle","lyo","vial","flange","density"],equipment:["bfs","machine"],diag:["backlight","op","runtime","leak"],refs:["legacy"]};
  const other = {backlight:"support",runtime:"support",leak:"support",op:"plc",legacy:"directory"};
  const photos = {backlight:["board","lamp"],op:["tree","state"],lyo:["correct","wrong","wall","cake","ba","bb","appear","cakeset"],flange:["edge"],density:["windows"]};
  const sources = {
    backlight:["底光不亮处理方法"],op:["检查模块是否为 OP 状态"],
    particle:["粒子检测工位调试说明（2022-11-18）","粒子检测软件各个版本说明及部分调试建议","异物检测原理说明"],
    lyo:["冻干相机设定方法（中英版）","底光环光 B-A 相机调节方式","B-A、B-B、外观、粉饼侧面设置图；底部及外观／侧面光源参数记录"],
    vial:["西林瓶头部参数说明","头部相机从下朝上拍照的参数说明（专项版本）"],flange:["法兰检测调试说明"],density:["浓度检测原理说明"],
    bfs:["BFS 灯检检漏一体机维保手册"],machine:["灯检机操作手册","灯检机调试"],runtime:["安装使用简要文档（历史环境）"],
    legacy:["各版本异物检测参数列表（调试员用，同版 Word / PDF）","异物检测通用软件 20211028 参数说明","通用版软件参数简单说明","旧版软件检测参数调整指南（中英对照）"],
    leak:["高压电源调试共享（现场案例，已匿名整理）"]
  };
  const topics=window.handbookTopics, parents={methods:"home"};
  const el=(tag,cls)=>{const n=document.createElement(tag);if(cls)n.className=cls;return n};
  const bind=(n,key)=>{n.dataset.guideLabel=key;return n};
  const go=(dest,cls)=>{const a=el("a",cls);a.href=dest;return a};
  const linkTopic=(id,cls)=>{const a=go("#guide-"+id,cls);a.dataset.guideTopic=id;return a};
  const main=document.querySelector(".site-main"), toc=document.querySelector("#guides-contents"), pages={};
  for(const [group,ids] of Object.entries(groups)){
    const list=el("div","guide-list");toc.append(bind(el("h2"),group),list);
    for(const id of ids){
      list.append(linkTopic(id));const view=el("section","view guide-view");
      view.id="guide-"+id;view.dataset.view=view.id;view.hidden=true;parents[view.id]=other[id]||"methods";
      const back=go("#"+parents[view.id],"field-back"),title=el("h1"),body=el("div","guide-body");
      view.append(back,title,body);
      const parts=[0,1,2].map(i=>{const b=el("div","guide-block"),num=el("b"),p=el("p");
        num.textContent="0"+(i+1);b.append(num,p);body.append(b);return p;});
      if(photos[id]){
        const gallery=el("div","guide-photos");view.append(bind(el("h2"),"photos"),gallery);
        for(const key of photos[id]){
          const figure=el("figure","guide-photo"),a=go("guides/media/"+key+".jpg"),img=el("img"),caption=bind(el("figcaption"),key);
          a.target="_blank";a.rel="noopener";img.loading="lazy";img.decoding="async";img.dataset.guideAlt=key;
          a.dataset.guideImage=key;a.append(img);figure.append(a,caption);gallery.append(figure);
        }
      }
      const links=el("div","guide-links");view.append(links);
      if(id==="lyo"||id==="legacy"){
        const a=go("guides/media/"+(id==="lyo"?"ba-guide":"legacy-params")+".pdf","guide-action");a.target="_blank";a.rel="noopener";links.append(bind(a,id==="lyo"?"bapdf":"oldpdf"));
      }
      if(id==="legacy"||id==="particle"){const a=go("#parameters","guide-action");a.dataset.guideNav="nav-parameters";links.append(a)}
      if(id==="leak")links.append(bind(go("hvld/#setup","guide-action"),"hvld"));
      const details=el("details"),src=el("ul");for(const name of sources[id]){const li=el("li");li.textContent=name;src.append(li)}
      src.lang="zh-CN";details.append(bind(el("summary"),"sources"),src);view.append(details);main.append(view);
      pages[id]={back,title,parts,view};
    }
  }
  const attach=(target,id)=>document.querySelector(target).append(linkTopic(id,"guide-action"));
  // Workflow translation replaces paragraph text; keep entry links as siblings.
  for(const [key,id] of [["supportCameraTitle","backlight"],["supportStartupTitle","runtime"]]){
    document.querySelector("#support [data-workflow-i18n="+key+"]").closest("article").append(linkTopic(id,"guide-action"));
  }
  document.querySelector("#support a[href='hvld/']").closest("article").append(linkTopic("leak","guide-action"));
  attach("#plc .plc-entry-grid","op");
  document.querySelector("#directory .directory-grid").append(linkTopic("legacy"));
  const titleLinks=[...document.querySelectorAll("[data-guide-topic]")], uilabels=[...document.querySelectorAll("[data-guide-label]")];
  const alts=[...document.querySelectorAll("[data-guide-alt]")], navs=[...document.querySelectorAll("[data-guide-nav]")];
  function render(code){
    const i=Math.max(0,langs.indexOf(code)),lang=langs[i],tr=k=>L[k].split("|")[i];
    document.querySelector("#nav-methods").textContent=tr("methods");
    uilabels.forEach(n=>n.textContent=tr(n.dataset.guideLabel));
    titleLinks.forEach(n=>n.textContent=topics[n.dataset.guideTopic][lang][0]);
    alts.forEach(n=>n.alt=tr(n.dataset.guideAlt));
    navs.forEach(n=>n.textContent=document.getElementById(n.dataset.guideNav).textContent);
    for(const [id,{back,title,parts}] of Object.entries(pages)){
      const [heading,...text]=topics[id][lang];title.textContent=heading;
      parts.forEach((p,j)=>p.textContent=text[j]);back.textContent="‹ "+document.getElementById("nav-"+parents["guide-"+id]).textContent;
    }
  }
  function activate(current){
    if(!current.startsWith("guide-"))return;
    pages[current.slice(6)]?.view.querySelectorAll("a[data-guide-image] img:not([src])").forEach(img=>img.src=img.parentElement.href);
  }
  window.fieldGuides={parents,render,activate};
})();
