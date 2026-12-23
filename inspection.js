(() => {
  "use strict";
  const labels = {
    zh: {
      modules: "参数分类", tabs: ["粒子检测", "定位配准", "DL 检测", "外观检测"],
      dl: "DL 深度学习检测参数说明", surface: "外观检测参数说明",
      external: "外部编辑器参数", internal: "内部参数", base: "基础参数",
      scan: "区域扫描参数", limits: "判定参数", area: "扫描区域",
      hint: "选择区域，查看该区域在外部编辑器中的 9 项参数。"
    },
    en: {
      modules: "Parameter groups", tabs: ["Particle detection", "Localization & registration", "DL inspection", "Visual inspection"],
      dl: "Deep learning (DL) inspection parameters", surface: "Visual inspection parameters",
      external: "External editor parameters", internal: "Internal parameters", base: "Basic parameters",
      scan: "Region scan parameters", limits: "Acceptance criteria", area: "Scan region",
      hint: "Select a region to see its 9 parameters as listed in the external editor."
    },
    fr: {
      modules: "Groupes de paramètres", tabs: ["Détection de particules", "Localisation et recalage", "Contrôle par DL", "Contrôle visuel"],
      dl: "Paramètres de contrôle par apprentissage profond (DL)", surface: "Paramètres de contrôle visuel",
      external: "Paramètres de l’éditeur externe", internal: "Paramètres internes", base: "Paramètres de base",
      scan: "Paramètres de balayage par zone", limits: "Critères d’acceptation", area: "Zone de balayage",
      hint: "Sélectionnez une zone pour afficher ses 9 paramètres tels qu’ils figurent dans l’éditeur externe."
    },
    ru: {
      modules: "Группы параметров", tabs: ["Обнаружение частиц", "Локализация и совмещение", "Контроль с помощью DL", "Контроль внешнего вида"],
      dl: "Параметры контроля с помощью глубокого обучения (DL)", surface: "Параметры контроля внешнего вида",
      external: "Параметры во внешнем редакторе", internal: "Внутренние параметры", base: "Основные параметры",
      scan: "Параметры сканирования по областям", limits: "Критерии приёмки", area: "Область сканирования",
      hint: "Выберите область, чтобы увидеть её 9 параметров с названиями из внешнего редактора."
    },
    tr: {
      modules: "Parametre grupları", tabs: ["Parçacık tespiti", "Konum belirleme ve hizalama", "DL ile kontrol", "Görsel kontrol"],
      dl: "Derin öğrenme (DL) ile kontrol parametreleri", surface: "Görsel kontrol parametreleri",
      external: "Harici düzenleyici parametreleri", internal: "Dahili parametreler", base: "Temel parametreler",
      scan: "Bölge tarama parametreleri", limits: "Kabul ölçütleri", area: "Tarama bölgesi",
      hint: "Bir bölge seçerek o bölgeye ait 9 parametreyi harici düzenleyicideki adlarıyla görüntüleyin."
    },
    es: {
      modules: "Grupos de parámetros", tabs: ["Detección de partículas", "Localización y registro", "Inspección con DL", "Inspección visual"],
      dl: "Parámetros de inspección con aprendizaje profundo (DL)", surface: "Parámetros de inspección visual",
      external: "Parámetros del editor externo", internal: "Parámetros internos", base: "Parámetros básicos",
      scan: "Parámetros de barrido por zona", limits: "Criterios de aceptación", area: "Zona de barrido",
      hint: "Seleccione una zona para ver sus 9 parámetros tal como aparecen en el editor externo."
    },
    it: {
      modules: "Gruppi di parametri", tabs: ["Rilevamento particelle", "Localizzazione e registrazione", "Ispezione con DL", "Ispezione visiva"],
      dl: "Parametri di ispezione con apprendimento profondo (DL)", surface: "Parametri di ispezione visiva",
      external: "Parametri dell’editor esterno", internal: "Parametri interni", base: "Parametri di base",
      scan: "Parametri di scansione per area", limits: "Criteri di accettazione", area: "Area di scansione",
      hint: "Selezionare un’area per visualizzare i 9 parametri con i nomi usati nell’editor esterno."
    }
  };

  const el = (tag, text, className) => {
    const node = document.createElement(tag);
    if (text != null) node.textContent = text;
    if (className) node.className = className;
    return node;
  };

  function renderRows(tbody, headers, entries, prefix = "") {
    tbody.replaceChildren(...entries.map(entry => {
      const row = el("tr");
      entry.forEach((value, i) => {
        const cell = el("td", i === 0 ? prefix + value : value);
        if (i === 1) {
          // Keep both ends of a range together, and each mode number with its label.
          const range = value.match(/^(.+ · )(−?\d+ – \d+)$/);
          if (range) {
            cell.replaceChildren(range[1], el("span", range[2], "range-part"));
          } else if (/^\d .+ \/ \d /.test(value)) {
            const options = value.split(" / ");
            cell.replaceChildren();
            options.forEach((option, index) => {
              const part = option.replace(/^(\d) /, "$1\u00a0");
              cell.append(el("span", part + (index === options.length - 1 ? "" : " /"), "range-part"));
              if (index < options.length - 1) cell.append(" ");
            });
          }
        }
        cell.dataset.label = headers[i];
        row.append(cell);
      });
      return row;
    }));
  }

  function group(id, title, headers, entries, regions) {
    const section = el("section", null, "group");
    const heading = el("h2", title);
    heading.id = id + "-title";
    const count = regions ? regions.length + " × " + entries.length : entries.length;
    const bar = el("div", null, "section-title");
    bar.append(heading, el("span", count, "total"));
    section.append(bar);
    const shell = el("div", null, "table-shell");
    const table = el("table");
    table.setAttribute("aria-labelledby", heading.id);
    const row = table.createTHead().insertRow();
    headers.forEach(label => {
      const th = el("th", label);
      th.scope = "col";
      row.append(th);
    });
    const tbody = table.createTBody();
    tbody.id = id + "-rows";
    if (!regions) renderRows(tbody, headers, entries);
    shell.append(table);
    section.append(shell);
    return section;
  }

  function scanGroup(t, data, headers) {
    const section = group("surface-scan", t.scan, headers, data.scan, data.areas);
    const controls = el("div", null, "scan-tools");
    const label = el("label", t.area);
    const picker = el("select");
    label.htmlFor = picker.id = "scan-area";
    const translation = el("strong");
    translation.setAttribute("aria-live", "polite");
    const hint = el("p", t.hint);
    hint.id = "scan-help";
    picker.setAttribute("aria-describedby", hint.id);
    const legend = el("ul", null, "print-areas");
    const selected = document.getElementById("scan-area")?.value;
    data.areas.forEach(([key, name]) => {
      picker.add(new Option(key, key, false, key === selected));
      legend.append(el("li", key + " · " + name));
    });
    function update() {
      translation.textContent = data.areas[picker.selectedIndex][1];
      renderRows(section.querySelector("tbody"), headers, data.scan, picker.value + " / ");
    }
    picker.addEventListener("change", update);
    update();
    controls.append(label, picker, translation, hint);
    section.querySelector(".table-shell").before(controls, legend);
    return section;
  }

  window.inspectionTitles = labels;
  window.renderInspections = (code, headers) => {
    const t = labels[code];
    const data = window.inspectionData[code];
    const nav = document.getElementById("module-nav");
    nav.setAttribute("aria-label", t.modules);
    nav.querySelectorAll("[data-view-link] span").forEach((item, i) => item.textContent = t.tabs[i]);
    document.getElementById("dl-view").replaceChildren(
      group("dl-parameter", t.external, headers, data.dl),
      group("dl-extra", t.internal, headers, data.more)
    );
    document.getElementById("surface-view").replaceChildren(
      group("surface-base", t.base, headers, data.base),
      scanGroup(t, data, headers),
      group("surface-limits", t.limits, headers, data.limits)
    );
  };
})();
