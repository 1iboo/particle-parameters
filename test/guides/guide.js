(() => {
  "use strict";
  const langs = ["zh","en","fr","ru","tr","es","it"];
  const L = {
    readLesson:"阅读图文教程|Read the illustrated guide|Lire le tutoriel illustré|Открыть инструкцию с иллюстрациями|Görsel kılavuzu oku|Leer el tutorial ilustrado|Leggi la guida illustrata",
    procedure:"详细调试步骤|Detailed field procedure|Procédure détaillée|Подробный порядок действий|Ayrıntılı saha adımları|Procedimiento detallado|Procedura dettagliata",
    overview:"适用范围与注意事项|Scope and cautions|Champ d’application et précautions|Применимость и ограничения|Kapsam ve uyarılar|Alcance y precauciones|Ambito e precauzioni",
    reference:"依据|Reference|Référence|Источник|Kaynak|Referencia|Riferimento",
    notes:"查参数与判定细节|Parameters and acceptance criteria|Paramètres et critères de décision|Параметры и критерии оценки|Parametreler ve değerlendirme ölçütleri|Parámetros y criterios de aceptación|Parametri e criteri di accettazione",
    project:"本站项目范围|Project limits|Limites du projet|Ограничения проекта|Proje sınırları|Límites del proyecto|Limiti del progetto",
    particleRoi:"旧版 IVS 外部参数：「区域调整」入口（不是所有版本的默认值）|Legacy IVS: region adjustment in external parameters; values are examples|Ancien IVS : réglage de zone dans les paramètres externes, valeurs illustratives|Старый IVS: настройка области во внешних параметрах; значения для примера|Eski IVS: harici parametrelerde bölge ayarı; değerler örnektir|IVS antiguo: ajuste de región en parámetros externos; valores ilustrativos|Vecchio IVS: regolazione area nei parametri esterni; valori di esempio",
    vialCap:"顶光：铝盖检测与瓶头标记，数值仅为原例|Top light: aluminium cap and head markers; example values|Éclairage haut : capsule aluminium et repères, valeurs illustratives|Верхний свет: колпачок и метки; значения из примера|Üst ışık: alüminyum kapak ve baş işaretleri; örnek değerler|Luz superior: tapa de aluminio y marcas, valores del ejemplo|Luce superiore: cappuccio in alluminio e marcatori; valori di esempio",
    vialCrimp:"底光：翻边检测菜单及图像，数值仅为原例|Bottom light: crimp menu and image; example values|Éclairage bas : menu et image du sertissage, valeurs illustratives|Нижний свет: меню и изображение завальцовки; пример значений|Alt ışık: kıvrım menüsü ve görüntü; örnek değerler|Luz inferior: menú e imagen del reborde, valores del ejemplo|Luce inferiore: menu e immagine della bordatura; valori di esempio",
    methods:"调试方法|Commissioning guides|Guides de réglage|Руководства по наладке|Devreye alma kılavuzları|Guías de puesta a punto|Guide alla messa a punto",
    lead:"按工位查看成像与检测方法，查阅整机操作和历史版本资料。|Browse imaging and inspection procedures by station, machine operation guides and legacy references.|Consultez les méthodes d’imagerie et de contrôle par poste, les guides de conduite et la documentation des anciennes versions.|Здесь собраны инструкции по съёмке и контролю на каждой станции, эксплуатации машины и работе с прежними версиями.|İstasyonlara göre görüntüleme ve kontrol yöntemlerini, makine kullanım kılavuzlarını ve eski sürüm belgelerini inceleyin.|Consulte los métodos de captura e inspección por estación, el manejo de la máquina y la documentación de versiones anteriores.|Consultare le procedure di acquisizione e controllo per stazione, le istruzioni per l’uso della macchina e la documentazione delle versioni precedenti.",
    optics:"光学与检测工位|Optics and inspection stations|Optique et postes de contrôle|Оптика и станции контроля|Optik ve kontrol istasyonları|Óptica y estaciones de inspección|Ottica e stazioni di ispezione",
    equipment:"整机操作与调试|Machine operation and commissioning|Utilisation et mise en service|Эксплуатация и наладка машины|Makine kullanımı ve devreye alma|Operación y puesta en marcha|Uso e messa in servizio",
    machine:"整机操作：开机、建批与剔废核对|Operation: startup, batch creation and reject checks|Utilisation : démarrage, création de lot et contrôle de l’éjection|Эксплуатация: запуск, создание партии и проверка отбраковки|Kullanım: başlatma, parti oluşturma ve ret kontrolü|Operación: arranque, creación de lotes y verificación del rechazo|Uso: avvio, creazione del lotto e verifica degli scarti",
    commissioning:"整机调试：机械对中、相位与相机调整|Commissioning: alignment, timing and camera setup|Mise en service : alignement, calage et réglage des caméras|Наладка: центровка, фазы и настройка камер|Devreye alma: hizalama, zamanlama ve kamera ayarı|Puesta en marcha: alineación, sincronización y ajuste de cámaras|Messa in servizio: allineamento, fasatura e regolazione delle telecamere",
    camera:"相机连接与采集|Camera connection & acquisition|Connexion et acquisition caméra|Подключение камеры и захват изображений|Kamera bağlantısı ve görüntü alma|Conexión de la cámara y adquisición de imágenes|Collegamento della telecamera e acquisizione immagini",
    troubleshooting:"排查步骤|Troubleshooting steps|Étapes de dépannage|Порядок диагностики|Sorun giderme adımları|Pasos de diagnóstico|Procedura di diagnosi",
    handover:"排查与记录要点|Checks and records|Vérifications et informations à relever|Что проверить и записать|Kontroller ve kayıtlar|Comprobaciones y registros|Verifiche e dati da annotare",
    environment:"运行库安装示例（旧版）|Runtime installation example (legacy)|Exemple d’installation des bibliothèques (ancienne version)|Пример установки библиотек (старая версия)|Çalışma zamanı kurulumu (eski sürüm)|Ejemplo de instalación de bibliotecas (versión anterior)|Esempio di installazione delle librerie (versione precedente)",
    basler:"Basler 连接图文教程|Illustrated Basler connection guide|Connexion Basler en images|Подключение Basler в иллюстрациях|Resimli Basler bağlantı kılavuzu|Guía ilustrada de conexión de Basler|Guida illustrata al collegamento Basler",
    refs:"历史版本参考|Legacy versions|Anciennes versions|Архивные версии|Eski sürümler|Versiones anteriores|Versioni precedenti",
    photos:"对照图 · 点图查看大图|Reference images · select to enlarge|Images de référence · sélectionner pour agrandir|Иллюстрации · нажмите для увеличения|Referans görseller · büyütmek için seçin|Imágenes de referencia · pulse para ampliar|Immagini di riferimento · selezionare per ingrandire",
    sources:"资料依据（中文原资料）|Sources (Chinese originals)|Sources (originaux chinois)|Источники (на китайском)|Kaynaklar (Çince asıllar)|Fuentes (originales en chino)|Fonti (originali in cinese)",
    vialGeneral:"西林瓶头部参数说明|Vial head parameters|Paramètres de la tête du flacon|Параметры головной части флакона|Flakon başı parametreleri|Parámetros de la cabeza del vial|Parametri della testa del flacone",
    vialUp:"下方斜拍专项版|Oblique view from below|Vue oblique par le dessous|Съёмка снизу под углом|Alttan eğik çekim|Vista oblicua desde abajo|Ripresa obliqua dal basso",
    vialVersions:"请按相机安装方式和软件版本选择。两份原稿对水针模式下的「相对差值门槛」描述不同，请分别核对。|Select the guide for the camera position and software version. The two sources describe the relative difference threshold differently for liquid injectables.|Choisissez selon la position de la caméra et la version du logiciel. Les deux documents décrivent différemment le seuil de différence relative en mode injectable liquide.|Выберите вариант по положению камеры и версии ПО. Описание порога относительной разности для жидких инъекционных препаратов в двух источниках различается.|Kameranın konumuna ve yazılım sürümüne göre seçin. İki belgede sıvı enjeksiyon modundaki bağıl fark eşiği farklı açıklanmıştır.|Elija según la posición de la cámara y la versión del software. Las dos fuentes describen de forma distinta el umbral de diferencia relativa para inyectables líquidos.|Scegliere in base alla posizione della telecamera e alla versione del software. Le due fonti descrivono in modo diverso la soglia di differenza relativa per gli iniettabili liquidi.",
    hvld:"高压手册：按瓶型调试|HVLD manual: setup by container type|Manuel HVLD : réglage par type de contenant|Руководство HVLD: настройка по типу ёмкости|HVLD kılavuzu: kap tipine göre ayar|Manual HVLD: ajuste por tipo de envase|Manuale HVLD: regolazione per tipo di contenitore",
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
  const groups = {optics:["particle","lyo","vial","flange","density"],equipment:["machine","commissioning"],refs:["legacy"]};
  const other = {backlight:"support",runtime:"support",leak:"support",op:"plc",legacy:"methods"};
  // Pictures sit under the step they illustrate (one-based). Each original is loaded once.
  const photos = {particle:{3:["particle-roi"]},vial:{3:["vial-cap"],4:["vial-crimp"]},backlight:{2:["board","lamp"]},op:{3:["tree","state"]},lyo:{2:["ba"],4:["correct","wrong","wall","cake"],5:["appear","cakeset","bb"]},flange:{1:["edge"]},density:{2:["windows"]}};
  const captions={"particle-roi":"particleRoi","vial-cap":"vialCap","vial-crimp":"vialCrimp"};
  // References point to the numbered source list in each article; p. refers to physical PDF/slide pages.
  const refs={particle:["[1] p. 5–7","[1] p. 3–4, 8","[1] p. 10–13, 17–19","[1] p. 12–13, 23–25; [2]","[1] p. 23–25; [2]","[1] p. 11, 15–16"],
    vial:["[1, 2]","[1, 2]","[2]","[2]","[2]","[2]"],lyo:["[1]","[2] p. 1, §1–5","[2] p. 1, §6","[1]","[2, 3]"],
    flange:["[1]","[1]","[1]"],density:["[1] p. 1","[1] p. 1–2","[1] p. 3–4"],
    backlight:["[1] §1–2, 7","[1] §2–5","[1] §6–7"],op:["[1] p. 1, 5","[1] p. 1–4","[1] p. 5–8"],
    machine:["[1] §3","[1] §1; [2]","[1] §3, 5"],
    runtime:["[1] §1, 6","[1] §2–4","[1] §6"],legacy:["[5]","[5]","[1] p. 2–3; [5]","[1] p. 1"],
    leak:["[1] p. 2–3","[1] p. 3–6","[1] p. 7–8"]};
  const sources = {
    backlight:["底光不亮处理方法"],op:["检查模块是否为 OP 状态"],
    particle:["粒子检测工位调试说明（2022-11-18）","粒子检测软件各个版本说明及部分调试建议","异物检测原理说明"],
    lyo:["冻干相机设定方法（中英版）","底光环光 B-A 相机调节方式","B-A、B-B、外观、粉饼侧面设置图；底部及外观／侧面光源参数记录"],
    vial:["西林瓶头部参数说明","头部相机从下朝上拍照的参数说明（专项版本）"],flange:["法兰检测调试说明"],density:["浓度检测原理说明"],
    machine:["灯检机操作手册","灯检机调试"],runtime:["安装使用简要文档（历史环境）"],
    legacy:["各版本异物检测参数列表（调试员用，同版 Word / PDF）","异物检测通用软件 20211028 参数说明","通用版软件参数简单说明","旧版软件检测参数调整指南（中英对照）","粒子检测软件各个版本说明及部分调试建议"],
    leak:["高压电源调试共享（现场案例，已匿名整理）"]
  };
  const topics=window.handbookTopics, parents={methods:"home"};
  const el=(tag,cls)=>{const n=document.createElement(tag);if(cls)n.className=cls;return n};
  const bind=(n,key)=>{n.dataset.guideLabel=key;return n};
  const go=(dest,cls)=>{const a=el("a",cls);a.href=dest;return a};
  const linkTopic=(id,cls)=>{const a=go("#guide-"+id,cls);a.dataset.guideTopic=id;return a};
  const main=document.querySelector(".site-main"), toc=document.querySelector("#guides-contents"), pages={};
  // One grid sizes all cards against the longest translated title. Heading rows
  // use their natural height. No measured pixels, fixed heights or clipped text.
  for(const columns of [1,2,3]){
    const tracks=Object.values(groups).map(ids=>"auto repeat("+Math.ceil(ids.length/columns)+", minmax(max-content, 1fr))");
    toc.style.setProperty("--guide-rows-"+columns,tracks.join(" "));
  }
  for(const [group,ids] of Object.entries(groups)){
    toc.append(bind(el("h2"),group));
    for(const id of ids){
      const card=id==="commissioning"?go("lessons/machine/index.html#section-9","guide-card"):linkTopic(id,"guide-card");
      const label=el("span","guide-card-title");
      if(id==="commissioning")bind(label,id);
      card.append(label);toc.append(card);
    }
  }
  // Troubleshooting and PLC topics keep their own routes outside this directory.
  for(const id of Object.keys(topics)){
    const view=el("section","view guide-view");
    view.id="guide-"+id;view.dataset.view=view.id;view.hidden=true;parents[view.id]=other[id]||"methods";
    const back=go("#"+parents[view.id],"field-back"),title=el("h1"),body=el("div","guide-body");
    const diagnosis=other[id]==="support"||other[id]==="plc";
    const overview=el("details","guide-overview"),steps=el("ol","guide-steps"),stepTitle=bind(el("h2"),diagnosis?"troubleshooting":"procedure");
    overview.append(bind(el("summary"),"overview"),body);
    const lesson=bind(go("lessons/"+id+"/index.html","lesson-primary"),"readLesson");
    if(id==="machine")lesson.hash="section-1";
    if(id==="runtime"){lesson.hash="ms";bind(lesson,"environment")}
    view.append(back,title,lesson,stepTitle,steps);
    if(id==="vial"){
      const editions=el("div","guide-links");
      lesson.before(bind(el("p"),"vialVersions"),editions);
      lesson.hash="vial";
      editions.append(bind(lesson,"vialGeneral"),bind(go("lessons/vial/index.html#up","guide-action"),"vialUp"));
    }
    const parts=[0,1,2].map(i=>{const b=el("div","guide-block"),num=el("b"),p=el("p");
      num.textContent="0"+(i+1);b.append(num,p);body.append(b);return p;});
    const procedure=window.guideProcedures[id].map((row,index)=>{
      const li=el("li"),h=el("h3"),p=el("p"),cite=el("small","guide-step-source");
      cite.append(bind(el("span"),"reference"),document.createTextNode(" "+refs[id][index]));li.append(h,p);
      if(photos[id]?.[index+1]){
        const gallery=el("div","guide-photos");li.append(gallery);
        for(const key of photos[id][index+1]){
        const label=captions[key]||key,figure=el("figure","guide-photo"),a=go("guides/media/"+key+".jpg"),img=el("img"),caption=bind(el("figcaption"),label);
        a.target="_blank";a.rel="noopener";img.loading="lazy";img.decoding="async";img.dataset.guideAlt=label;
        a.dataset.guideImage=key;a.append(img);figure.append(a,caption);gallery.append(figure);
        }
      }
      li.append(cite);steps.append(li);return {h,p,row,labels:window.guideStepHeadings[id][index]};
    });
    const notes=el("details","guide-notes"),noteBody=el("dl");
    notes.append(bind(el("summary"),diagnosis?"handover":"notes"),noteBody);view.append(notes,overview);
    const links=el("div","guide-links");view.append(links);
    if(id==="machine")links.append(bind(go("lessons/machine/index.html#section-9","guide-action"),"commissioning"));
    if(id==="runtime"){
      // The first and third checks apply to a running program with no images.
      // Move the nodes so the same translated checklist never appears twice.
      const camera=el("section","view guide-view");
      camera.id=camera.dataset.view="support-camera";
      camera.hidden=true;parents[camera.id]="support";
      const capture=el("ol","guide-steps");
      capture.append(steps.firstElementChild,steps.lastElementChild);
      camera.append(go("#support","field-back"),bind(el("h1"),"camera"),
        bind(go("lessons/runtime/index.html#basler","lesson-primary"),"basler"),
        bind(el("h2"),"troubleshooting"),capture);
      const related=el("div","guide-links");
      related.append(linkTopic("backlight","guide-action"));
      camera.append(related);main.append(camera);
      links.append(bind(go("#support-camera","guide-action"),"camera"));
    }
    if(id==="legacy"||id==="particle"){const a=go("#parameters","guide-action");a.dataset.guideNav="nav-parameters";links.append(a)}
    if(id==="leak")links.append(bind(go("hvld/#setup","guide-action"),"hvld"));
    const details=el("details"),src=el("ol");for(const name of sources[id]){const li=el("li");li.textContent=name;src.append(li)}
    src.lang="zh-CN";details.append(bind(el("summary"),"sources"),src);view.append(details);main.append(view);
    if(id==="runtime")document.getElementById("support-camera").append(details.cloneNode(true));
    pages[id]={back,title,parts,view,procedure,notes};
  }
  const attach=(target,id)=>document.querySelector(target).append(linkTopic(id,"guide-action"));
  // Workflow translation replaces paragraph text; keep entry links as siblings.
  for(const [key,id] of [["supportCameraTitle","backlight"],["supportStartupTitle","runtime"]]){
    document.querySelector("#support [data-workflow-i18n="+key+"]").closest("article").append(linkTopic(id,"guide-action"));
  }
  document.querySelector("#support a[href='hvld/']").closest("article").append(linkTopic("leak","guide-action"));
  attach("#plc .plc-entry-grid","op");

  const titleLinks=[...document.querySelectorAll("[data-guide-topic]")], uilabels=[...document.querySelectorAll("[data-guide-label]")];
  const alts=[...document.querySelectorAll("[data-guide-alt]")], navs=[...document.querySelectorAll("[data-guide-nav]")];
  function render(code){
    const i=Math.max(0,langs.indexOf(code)),lang=langs[i],tr=k=>L[k].split("|")[i];
    document.querySelector("#nav-methods").textContent=tr("methods");
    uilabels.forEach(n=>n.textContent=tr(n.dataset.guideLabel));
    titleLinks.forEach(n=>{
      const id=n.dataset.guideTopic;
      const cardTitle=n.querySelector(".guide-card-title");
      (cardTitle||n).textContent=id==="machine"?tr("machine"):topics[id][lang][0];
    });
    alts.forEach(n=>n.alt=tr(n.dataset.guideAlt));
    navs.forEach(n=>n.textContent=document.getElementById(n.dataset.guideNav).textContent);
    for(const [id,{back,title,parts,procedure,notes}] of Object.entries(pages)){
      const [heading,...text]=topics[id][lang];title.textContent=id==="machine"?tr("machine"):heading;
      procedure.forEach(({h,p,labels,row})=>{h.textContent=labels[i];p.textContent=row[i]});
      if(notes.dataset.language!==lang){
        const body=notes.querySelector("dl");
        body.replaceChildren();
        window.guideSourceNotes[id].forEach(([name,text,ref],j)=>{
          const [term,detail]=lang==="zh"?[name,text]:window.guideNoteLocales[lang][id][j];
          const dt=el("dt"),dd=el("dd"),r=el("small","guide-step-source");
          dt.textContent=term;
          r.textContent=ref.replace("本站项目范围",tr("project")).replaceAll("；",lang==="zh"?"；":"; ");
          dd.append(detail,r);body.append(dt,dd);
        });
        notes.dataset.language=lang;
      }
      parts.forEach((p,j)=>p.textContent=text[j]);back.textContent="‹ "+document.getElementById("nav-"+parents["guide-"+id]).textContent;
    }
  }
  function activate(current){
    if(!current.startsWith("guide-"))return;
    pages[current.slice(6)]?.view.querySelectorAll("a[data-guide-image] img:not([src])").forEach(img=>img.src=img.parentElement.href);
  }
  window.fieldGuides={parents,render,activate};
})();
