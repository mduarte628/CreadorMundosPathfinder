// =========================================================================
// PF2e Grimoire — Vista interactiva de Conjuros con buscador y filtros
// Uso: await dv.view("z_Templates/Scripts/tablaConjuros", { folder, ... })
// Lee directamente del vault + metadataCache (con fallback a lectura directa
// del YAML) para que ningún conjuro desaparezca por desincronización de caché.
// =========================================================================

try {
  const cfg = input || {};
  const filePath = dv.currentFilePath || dv.current()?.file?.path || "";
  const derivedFolder = filePath.includes("/") ? filePath.slice(0, filePath.lastIndexOf("/")) : "";
  const folder = String(cfg.folder || dv.current()?.file?.folder || derivedFolder || "").replace(/\/+$/, "");
  const showNav = cfg.nav || null;

  function norm(s) {
    return String(s || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function asArray(v) {
    if (!v) return [];
    if (Array.isArray(v)) return v.map(x => String(x)).filter(Boolean);
    if (typeof v === "object" && typeof v.array === "function") return v.array().map(x => String(x)).filter(Boolean);
    return [String(v)];
  }

  function unquoteYaml(raw) {
    const s = String(raw || "").trim();
    if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
      return s.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, "\\");
    }
    return s;
  }

  // Fallback parser si metadataCache aún no indexó un archivo recién movido/creado
  function parseRawFrontmatter(content) {
    const m = String(content || "").match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
    if (!m) return null;
    const obj = {};
    let currentKey = null;
    for (const line of m[1].split(/\r?\n/)) {
      if (!line.trim()) continue;
      const itemM = line.match(/^\s+-\s+(.*)$/);
      if (itemM && currentKey) {
        if (!Array.isArray(obj[currentKey])) obj[currentKey] = [];
        obj[currentKey].push(unquoteYaml(itemM[1]));
        continue;
      }
      const kv = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);
      if (kv) {
        currentKey = kv[1];
        const val = kv[2].trim();
        if (val === "[]") obj[currentKey] = [];
        else if (val === "") obj[currentKey] = [];
        else if (val === "true") obj[currentKey] = true;
        else if (val === "false") obj[currentKey] = false;
        else if (/^\d+$/.test(val)) obj[currentKey] = Number(val);
        else obj[currentKey] = unquoteYaml(val);
      }
    }
    return obj;
  }

  function formatAction(a) {
    const s = String(a || "").trim().toLowerCase();
    if (s === "1") return { text: "◆", long: false, group: "1 acción" };
    if (s === "2") return { text: "◆◆", long: false, group: "2 acciones" };
    if (s === "3") return { text: "◆◆◆", long: false, group: "3 acciones" };
    if (s === "1 a 3") return { text: "◆ a ◆◆◆", long: false, group: "Variable" };
    if (s === "1 a 2") return { text: "◆ a ◆◆", long: false, group: "Variable" };
    if (s === "2 a 3") return { text: "◆◆ a ◆◆◆", long: false, group: "Variable" };
    if (s === "reacción" || s === "reaccion") return { text: "↺", long: false, group: "Reacción" };
    if (s === "gratuita") return { text: "◇", long: false, group: "Gratuita" };
    if (!s || s === "—") return { text: "—", long: true, group: "Otro" };
    return { text: String(a), long: true, group: "1+ min / días" };
  }

  function getDefenseGroup(def) {
    const n = norm(def);
    if (!n) return "Sin defensa";
    if (n.includes("ca") && (n.includes("fortaleza") || n.includes("reflejos") || n.includes("voluntad"))) return "Múltiple";
    if (n === "ca" || n.startsWith("ca ")) return "CA";
    if (n.includes("fortaleza")) return "Fortaleza";
    if (n.includes("reflejos")) return "Reflejos";
    if (n.includes("voluntad")) return "Voluntad";
    return "Otra";
  }

  function typeOrder(tipo) {
    if (tipo === "Truco") return 0;
    if (tipo === "Conjuro") return 1;
    if (tipo === "Foco") return 2;
    if (tipo === "Ritual") return 3;
    return 9;
  }

  // 1. Collect spells directly from Obsidian's live vault file list (immune to stale Dataview cache)
  const prefix = folder ? `${folder}/` : "";
  const mdFiles = app.vault
    .getMarkdownFiles()
    .filter(f => (prefix ? f.path.startsWith(prefix) : true));

  const spells = [];

  for (const f of mdFiles) {
    // Skip folder notes by naming convention
    if (f.parent && f.basename === f.parent.name) continue;

    let fm = app.metadataCache.getFileCache(f)?.frontmatter || null;
    if (fm?.folderNote === true) continue;

    // Self-healing fallback if Obsidian's metadataCache hasn't indexed this file yet
    if (!fm || !fm.tipo) {
      const rawText = await app.vault.cachedRead(f);
      const parsed = parseRawFrontmatter(rawText);
      if (parsed) fm = parsed;
    }

    if (!fm || fm.folderNote === true || !fm.tipo) continue;

    const tipo = String(fm.tipo);

    // Support `rango` (number) with graceful fallback to legacy `nivel`
    let rangoNum = 0;
    let legacyDist = "";
    if (typeof fm.rango === "number") {
      rangoNum = fm.rango;
    } else if (typeof fm.rango === "string" && /^\d+$/.test(fm.rango.trim())) {
      rangoNum = Number(fm.rango.trim());
    } else {
      rangoNum = Number(fm.nivel ?? 0);
      if (typeof fm.rango === "string") legacyDist = fm.rango;
    }

    const acciones = String(fm.acciones || fm.lanzamiento || "—");
    const actionInfo = formatAction(acciones);
    const tradiciones = asArray(fm.tradiciones);
    const rasgos = asArray(fm.rasgos);
    const aliases = asArray(fm.aliases);
    const clase = fm.clase ? String(fm.clase) : "";
    const subgrupo = fm.subgrupo ? String(fm.subgrupo) : "";
    const defensa = fm.defensa ? String(fm.defensa) : "";
    const alcance = fm.alcance ? String(fm.alcance) : legacyDist;
    const area = fm.area ? String(fm.area) : "";
    const duracion = fm.duracion ? String(fm.duracion) : "";
    const prueba = fm.prueba_principal ? String(fm.prueba_principal) : "";

    const alcanceArea = [alcance, area].filter(Boolean).join(" · ");

    const searchBlob = norm([
      f.basename,
      ...aliases,
      tipo,
      `${tipo} ${rangoNum}`,
      `rango ${rangoNum}`,
      ...tradiciones,
      clase,
      subgrupo,
      defensa,
      alcanceArea,
      duracion,
      prueba,
      ...rasgos,
    ].join(" "));

    spells.push({
      name: f.basename,
      nameNorm: norm(f.basename),
      path: f.path,
      aliases,
      tipo,
      rango: rangoNum,
      acciones,
      actionText: actionInfo.text,
      actionLong: actionInfo.long,
      actionGroup: actionInfo.group,
      tradiciones,
      clase,
      subgrupo,
      defensa,
      defenseGroup: getDefenseGroup(defensa),
      alcanceArea,
      duracion,
      prueba,
      rasgos,
      searchBlob,
    });
  }

  // Compute unique filter options dynamically for this folder
  const uniqueTipos = [...new Set(spells.map(s => s.tipo))].sort((a, b) => typeOrder(a) - typeOrder(b));
  const uniqueRangos = [...new Set(spells.map(s => s.rango))].sort((a, b) => a - b);
  const uniqueTradiciones = [...new Set(spells.flatMap(s => s.tradiciones))].sort((a, b) => a.localeCompare(b, "es"));
  const uniqueClases = [...new Set(spells.map(s => s.clase).filter(Boolean))].sort((a, b) => a.localeCompare(b, "es"));
  const uniqueSubgrupos = [...new Set(spells.map(s => s.subgrupo).filter(Boolean))].sort((a, b) => a.localeCompare(b, "es"));
  const uniqueAcciones = ["1 acción", "2 acciones", "3 acciones", "Variable", "Reacción", "Gratuita", "1+ min / días"]
    .filter(g => spells.some(s => s.actionGroup === g));
  const uniqueDefensas = ["CA", "Fortaleza", "Reflejos", "Voluntad", "Sin defensa"]
    .filter(g => spells.some(s => s.defenseGroup === g || (g !== "Sin defensa" && norm(s.defensa).includes(norm(g)))));
  const uniqueRasgos = [...new Set(spells.flatMap(s => s.rasgos))].sort((a, b) => a.localeCompare(b, "es"));

  const isRitualOnly = uniqueTipos.length === 1 && uniqueTipos[0] === "Ritual";
  const isFocusOnly = uniqueTipos.length === 1 && uniqueTipos[0] === "Foco";
  const showRankCol = uniqueTipos.length > 1 || uniqueRangos.length > 1;
  const showTradOrClassCol = uniqueTradiciones.length > 0 || uniqueClases.length > 0 || uniqueSubgrupos.length > 0 || isRitualOnly;

  // State
  const state = {
    q: "",
    tipo: "",
    rango: "",
    tradicion: "",
    clase: "",
    subgrupo: "",
    accion: "",
    defensa: "",
    rasgo: "",
    sortBy: uniqueTipos.length > 1 ? "rango" : "name",
    sortDir: 1,
  };

  // Root wrapper
  const root = dv.container.createDiv({ cls: "pf2-grimoire" });

  // Optional quick-navigation pills bar
  if (showNav && Array.isArray(showNav) && showNav.length > 0) {
    const navBar = root.createDiv({ cls: "pf2-nav-bar" });
    for (const item of showNav) {
      const pill = navBar.createEl("a", {
        cls: "pf2-nav-pill internal-link",
        text: item.label,
        attr: { "data-href": item.path, href: item.path },
      });
      pill.addEventListener("click", (ev) => {
        ev.preventDefault();
        app.workspace.openLinkText(item.path, dv.currentFilePath, ev.ctrlKey || ev.metaKey);
      });
    }
  }

  // Controls container
  const controls = root.createDiv({ cls: "pf2-controls" });
  const searchRow = controls.createDiv({ cls: "pf2-search-row" });

  const searchInput = searchRow.createEl("input", {
    cls: "pf2-search-input",
    attr: {
      type: "search",
      placeholder: "🔍 Buscar por nombre, rasgo, tradición, dominio o efecto...",
    },
  });

  const resetBtn = searchRow.createEl("button", {
    cls: "pf2-reset-btn",
    text: "✖ Limpiar",
  });

  const counterEl = searchRow.createEl("span", { cls: "pf2-counter" });

  const filtersRow = controls.createDiv({ cls: "pf2-filters-row" });

  function addSelect(labelText, key, options, formatter) {
    if (!options || options.length === 0) return null;
    const grp = filtersRow.createDiv({ cls: "pf2-filter-group" });
    grp.createEl("span", { cls: "pf2-filter-label", text: labelText });
    const sel = grp.createEl("select", { cls: "pf2-filter-select" });
    sel.createEl("option", { value: "", text: "Todos" });
    for (const opt of options) {
      sel.createEl("option", {
        value: String(opt),
        text: formatter ? formatter(opt) : String(opt),
      });
    }
    sel.addEventListener("change", () => {
      state[key] = sel.value;
      render();
    });
    return sel;
  }

  const selMap = {};
  if (uniqueTipos.length > 1) {
    selMap.tipo = addSelect("Tipo", "tipo", uniqueTipos);
  }
  if (uniqueRangos.length > 1) {
    selMap.rango = addSelect("Rango", "rango", uniqueRangos, n => `Rango ${n}`);
  }
  if (uniqueTradiciones.length > 0) {
    selMap.tradicion = addSelect("Tradición", "tradicion", uniqueTradiciones);
  }
  if (uniqueClases.length > 1) {
    selMap.clase = addSelect("Clase", "clase", uniqueClases);
  }
  if (uniqueSubgrupos.length > 1 && (uniqueClases.length === 1 || isFocusOnly || cfg.showSubgrupo)) {
    const subLabel =
      uniqueClases[0] === "Clérigo" ? "Dominio" :
      uniqueClases[0] === "Mago" ? "Escuela" :
      uniqueClases[0] === "Druida" ? "Orden" :
      uniqueClases[0] === "Brujo" ? "Patrón / Lección" :
      uniqueClases[0] === "Explorador" ? "Tipo" :
      "Subgrupo";
    selMap.subgrupo = addSelect(subLabel, "subgrupo", uniqueSubgrupos);
  }
  if (uniqueAcciones.length > 1) {
    selMap.accion = addSelect("Acciones", "accion", uniqueAcciones);
  }
  if (!isRitualOnly && uniqueDefensas.length > 1) {
    selMap.defensa = addSelect("Defensa", "defensa", uniqueDefensas);
  }
  if (uniqueRasgos.length > 1) {
    selMap.rasgo = addSelect("Rasgo", "rasgo", uniqueRasgos);
  }

  // Table structure
  const tableWrap = root.createDiv({ cls: "pf2-table-wrap" });
  const table = tableWrap.createEl("table", { cls: "pf2-table" });
  const thead = table.createEl("thead");
  const headRow = thead.createEl("tr");
  const tbody = table.createEl("tbody");

  const columns = [
    { key: "name", label: "Conjuro" },
    { key: "acciones", label: isRitualOnly ? "Lanzamiento" : "Acc." },
  ];
  if (showRankCol) {
    columns.push({ key: "rango", label: "Rango" });
  }
  if (showTradOrClassCol) {
    columns.push({
      key: "origen",
      label: isRitualOnly ? "Prueba principal" : isFocusOnly ? "Clase / Subgrupo" : "Tradición / Clase",
    });
  }
  if (!isRitualOnly) {
    columns.push({ key: "defensa", label: "Defensa" });
  }
  columns.push({ key: "alcanceArea", label: "Alcance / Área" });
  columns.push({ key: "duracion", label: "Duración" });
  columns.push({ key: "rasgos", label: "Rasgos" });

  const thEls = {};
  for (const col of columns) {
    const th = headRow.createEl("th", { text: col.label });
    const arrow = th.createEl("span", { cls: "pf2-sort-arrow" });
    thEls[col.key] = { th, arrow };
    th.addEventListener("click", () => {
      if (state.sortBy === col.key) {
        state.sortDir *= -1;
      } else {
        state.sortBy = col.key;
        state.sortDir = 1;
      }
      render();
    });
  }

  function updateSortArrows() {
    for (const col of columns) {
      thEls[col.key].arrow.textContent =
        state.sortBy === col.key ? (state.sortDir === 1 ? "▲" : "▼") : "";
    }
  }

  function render() {
    updateSortArrows();
    const q = norm(state.q);

    let filtered = spells.filter(s => {
      if (q && !s.searchBlob.includes(q)) return false;
      if (state.tipo && s.tipo !== state.tipo) return false;
      if (state.rango !== "" && String(s.rango) !== state.rango) return false;
      if (state.tradicion && !s.tradiciones.includes(state.tradicion)) return false;
      if (state.clase && s.clase !== state.clase) return false;
      if (state.subgrupo && s.subgrupo !== state.subgrupo) return false;
      if (state.accion && s.actionGroup !== state.accion) return false;
      if (state.defensa) {
        if (state.defensa === "Sin defensa") {
          if (s.defensa) return false;
        } else if (!norm(s.defensa).includes(norm(state.defensa))) {
          return false;
        }
      }
      if (state.rasgo && !s.rasgos.includes(state.rasgo)) return false;
      return true;
    });

    filtered.sort((a, b) => {
      const dir = state.sortDir;
      switch (state.sortBy) {
        case "rango": {
          const tDiff = typeOrder(a.tipo) - typeOrder(b.tipo);
          if (tDiff !== 0) return tDiff * dir;
          if (a.rango !== b.rango) return (a.rango - b.rango) * dir;
          return a.name.localeCompare(b.name, "es");
        }
        case "acciones":
          return a.acciones.localeCompare(b.acciones, "es") * dir || a.name.localeCompare(b.name, "es");
        case "origen": {
          const ao = isRitualOnly ? a.prueba : (a.clase || a.tradiciones.join(", "));
          const bo = isRitualOnly ? b.prueba : (b.clase || b.tradiciones.join(", "));
          return ao.localeCompare(bo, "es") * dir || a.name.localeCompare(b.name, "es");
        }
        case "defensa":
          return a.defensa.localeCompare(b.defensa, "es") * dir || a.name.localeCompare(b.name, "es");
        case "alcanceArea":
          return a.alcanceArea.localeCompare(b.alcanceArea, "es") * dir || a.name.localeCompare(b.name, "es");
        case "duracion":
          return a.duracion.localeCompare(b.duracion, "es") * dir || a.name.localeCompare(b.name, "es");
        case "rasgos":
          return a.rasgos.join(",").localeCompare(b.rasgos.join(","), "es") * dir || a.name.localeCompare(b.name, "es");
        default:
          return a.name.localeCompare(b.name, "es") * dir;
      }
    });

    counterEl.textContent = `Mostrando ${filtered.length} de ${spells.length}`;
    tbody.empty();

    if (filtered.length === 0) {
      const tr = tbody.createEl("tr");
      tr.createEl("td", {
        cls: "pf2-empty-state",
        attr: { colspan: String(columns.length) },
        text: "No se encontraron conjuros con los filtros actuales.",
      });
      return;
    }

    for (const s of filtered) {
      const tr = tbody.createEl("tr");

      // 1. Name
      const tdName = tr.createEl("td");
      const a = tdName.createEl("a", {
        cls: "internal-link pf2-spell-link",
        text: s.name,
        attr: { "data-href": s.path, href: s.path },
      });
      a.addEventListener("click", (ev) => {
        ev.preventDefault();
        app.workspace.openLinkText(s.path, dv.currentFilePath, ev.ctrlKey || ev.metaKey);
      });
      if (s.aliases.length > 0) {
        tdName.createEl("span", { cls: "pf2-alias-hint", text: `(${s.aliases.join(", ")})` });
      }

      // 2. Actions
      tr.createEl("td", {
        cls: s.actionLong ? "pf2-action-long" : "pf2-action-cell",
        text: s.actionText,
      });

      // 3. Rank / Type
      if (showRankCol) {
        const tdRank = tr.createEl("td");
        const badgeCls =
          s.tipo === "Truco" ? "pf2-badge-truco" :
          s.tipo === "Foco" ? "pf2-badge-foco" :
          s.tipo === "Ritual" ? "pf2-badge-ritual" : "pf2-badge-conjuro";
        tdRank.createEl("span", {
          cls: `pf2-badge ${badgeCls}`,
          text: `${s.tipo} ${s.rango}`,
        });
      }

      // 4. Tradition / Class / Primary Check
      if (showTradOrClassCol) {
        const tdOri = tr.createEl("td");
        if (isRitualOnly) {
          tdOri.textContent = s.prueba || "—";
        } else {
          const wrap = tdOri.createDiv({ cls: "pf2-tags-wrap" });
          if (s.tradiciones.length > 0) {
            for (const trd of s.tradiciones) {
              const cls = `pf2-trad-pill pf2-trad-${norm(trd)}`;
              const pill = wrap.createEl("span", { cls, text: trd, attr: { title: `Filtrar por ${trd}` } });
              pill.addEventListener("click", () => {
                state.tradicion = state.tradicion === trd ? "" : trd;
                if (selMap.tradicion) selMap.tradicion.value = state.tradicion;
                render();
              });
            }
          }
          if (s.clase) {
            const cp = wrap.createEl("span", { cls: "pf2-class-pill", text: s.clase });
            if (selMap.clase) {
              cp.style.cursor = "pointer";
              cp.addEventListener("click", () => {
                state.clase = state.clase === s.clase ? "" : s.clase;
                selMap.clase.value = state.clase;
                render();
              });
            }
          }
          if (s.subgrupo) {
            wrap.createEl("span", { cls: "pf2-subgrupo", text: s.subgrupo });
          }
          if (!s.tradiciones.length && !s.clase && !s.subgrupo) {
            tdOri.textContent = "—";
          }
        }
      }

      // 5. Defense
      if (!isRitualOnly) {
        tr.createEl("td", { text: s.defensa || "—" });
      }

      // 6. Range (Alcance) / Area
      tr.createEl("td", { text: s.alcanceArea || "—" });

      // 7. Duration
      tr.createEl("td", { text: s.duracion || "—" });

      // 8. Traits
      const tdTraits = tr.createEl("td");
      const tWrap = tdTraits.createDiv({ cls: "pf2-tags-wrap" });
      for (const t of s.rasgos) {
        const nt = norm(t);
        const extra =
          nt === "poco comun" ? " pf2-trait-uncommon" :
          nt === "raro" ? " pf2-trait-rare" : "";
        const chip = tWrap.createEl("span", {
          cls: `pf2-trait-chip${extra}`,
          text: t,
          attr: { title: `Filtrar por rasgo ${t}` },
        });
        chip.addEventListener("click", () => {
          state.rasgo = state.rasgo === t ? "" : t;
          if (selMap.rasgo) selMap.rasgo.value = state.rasgo;
          render();
        });
      }
    }
  }

  searchInput.addEventListener("input", () => {
    state.q = searchInput.value;
    render();
  });

  resetBtn.addEventListener("click", () => {
    state.q = "";
    state.tipo = "";
    state.rango = "";
    state.tradicion = "";
    state.clase = "";
    state.subgrupo = "";
    state.accion = "";
    state.defensa = "";
    state.rasgo = "";
    searchInput.value = "";
    for (const sel of Object.values(selMap)) {
      if (sel) sel.value = "";
    }
    render();
  });

  render();
} catch (err) {
  dv.container.createEl("pre", { text: `Error en tablaConjuros: ${err?.stack || err}` });
}
