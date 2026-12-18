// Creador interactivo de encuentros para Initiative Tracker (Obsidian + Meta Bind + JS Engine)
// Se ejecuta desde BUTTON[button_encounter]

const { Modal, Notice } = obsidian;

// Determinar la nota activa donde se presionó el botón
const targetFile =
  context?.file ||
  app.workspace.getActiveFile();

if (!targetFile) {
  new Notice("No se encontró ninguna nota activa para insertar el encuentro.");
  return;
}

// Normalizar texto para búsquedas sin tildes ni mayúsculas
function normalizeText(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

// Cargar listado de grupos (parties) configurados en Initiative Tracker
function getParties() {
  const itPlugin = app.plugins?.getPlugin?.("initiative-tracker");
  const parties = itPlugin?.data?.parties;
  if (Array.isArray(parties) && parties.length > 0) {
    return parties.map(p => p.name).filter(Boolean);
  }
  return ["Grupo"];
}

// Cargar catálogo del bestiario desde metadataCache (instantáneo)
function loadBestiaryCatalog() {
  const files = app.vault
    .getMarkdownFiles()
    .filter(
      f =>
        f.path.startsWith("3-Manual del Jugador/Bestiario/Monstruos Remaster/") ||
        f.path.startsWith("3-Manual del Jugador/Bestiario/NPCs/")
    );

  const items = files.map(file => {
    const fm = app.metadataCache.getFileCache(file)?.frontmatter || {};
    const name = fm.name || fm.title || file.basename;
    const rawLevel = fm.level;
    const level =
      rawLevel !== undefined && rawLevel !== null && rawLevel !== ""
        ? Number(rawLevel)
        : null;
    const source = file.path.includes("/NPCs/") ? "NPC" : "Bestiario";
    return {
      name: String(name),
      searchKey: normalizeText(name),
      level: Number.isNaN(level) ? null : level,
      source,
      file,
    };
  });

  items.sort((a, b) => a.name.localeCompare(b.name, "es"));
  return items;
}

// Leer estadísticas (PG, CA, Modificador) de una criatura del bestiario
async function readCreatureStats(entry) {
  const stats = { hp: null, ac: null, mod: null, xp: null };

  // 1) Intentar primero desde Initiative Tracker en memoria
  try {
    const itPlugin = app.plugins?.getPlugin?.("initiative-tracker");
    const c = itPlugin?.getCreatureFromBestiary?.(entry.name);
    if (c) {
      if (c.hp != null && !Number.isNaN(Number(c.hp))) stats.hp = Number(c.hp);
      if (c.ac != null && !Number.isNaN(Number(c.ac))) stats.ac = Number(c.ac);
      if (c.modifier != null && !Number.isNaN(Number(c.modifier))) stats.mod = Number(c.modifier);
      if (c.xp != null && !Number.isNaN(Number(c.xp))) stats.xp = Number(c.xp);
    }
  } catch (_) {}

  // 2) Completar desde el bloque ```statblock del archivo Markdown si falta algo
  if (entry.file && (stats.hp === null || stats.ac === null || stats.mod === null)) {
    try {
      const content = await app.vault.cachedRead(entry.file);
      const hpMatch = content.match(/^hp:\s*(-?\d+)/m);
      const acMatch = content.match(/^ac:\s*(-?\d+)/m);
      const modMatch = content.match(/^modifier:\s*(-?\d+)/m);
      if (stats.hp === null && hpMatch) stats.hp = Number(hpMatch[1]);
      if (stats.ac === null && acMatch) stats.ac = Number(acMatch[1]);
      if (stats.mod === null && modMatch) stats.mod = Number(modMatch[1]);
    } catch (_) {}
  }

  return stats;
}

// Extraer encabezados de la nota activa para elegir dónde insertar
async function getNoteSections(file) {
  const content = await app.vault.cachedRead(file);
  const lines = content.split("\n");
  const sections = [];
  let inCodeBlock = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.trim().startsWith("```") || line.trim().startsWith("~~~")) {
      inCodeBlock = !inCodeBlock;
      continue;
    }
    if (inCodeBlock) continue;

    const match = line.match(/^(#{1,3})\s+(.+?)\s*$/);
    if (match) {
      sections.push({
        level: match[1].length,
        title: match[2].trim(),
        headingLine: i,
        raw: line,
      });
    }
  }
  return sections;
}

// Formatear una criatura al formato exacto de Initiative Tracker
function formatCreatureLine(c) {
  const qty = (c.qty || "1").trim();
  const qtyPrefix = qty && qty !== "1" ? `${qty}: ` : "";
  const flags = [];
  if (c.hidden) flags.push("hidden");
  if (c.friendly) flags.push("friendly");

  const hasCustomStats =
    c.mode === "custom" ||
    c.overrideStats;

  // Construir array de stats [hp, ac, mod, xp] omitiendo vacíos al final
  const rawStats = hasCustomStats
    ? [c.hp, c.ac, c.mod, c.xp].map(v => (v !== "" && v !== null && v !== undefined ? String(v).trim() : ""))
    : [];
  while (rawStats.length > 0 && rawStats[rawStats.length - 1] === "") {
    rawStats.pop();
  }
  const normalizedStats = rawStats.map(v => (v === "" ? "-" : v));

  // Caso 1: Criatura del bestiario con alias personalizado
  if (c.mode === "bestiary" && c.alias && c.alias.trim() !== "") {
    const extras = [...normalizedStats, ...flags];
    if (extras.length > 0) {
      return `  - ${qtyPrefix}[[${c.baseName}, ${c.alias.trim()}], ${extras.join(", ")}]`;
    }
    return `  - ${qtyPrefix}[[${c.baseName}, ${c.alias.trim()}]]`;
  }

  // Caso 2: Criatura del bestiario SIN alias pero con stats o flags
  if (c.mode === "bestiary") {
    const extras = [...normalizedStats, ...flags];
    if (extras.length > 0) {
      return `  - ${qtyPrefix}${c.baseName}, ${extras.join(", ")}`;
    }
    return `  - ${qtyPrefix}${c.baseName}`;
  }

  // Caso 3: Criatura 100% personalizada desde cero
  const customName = (c.customName || "Criatura").trim();
  const extras = [...normalizedStats, ...flags];
  if (extras.length > 0) {
    return `  - ${qtyPrefix}${customName}, ${extras.join(", ")}`;
  }
  return `  - ${qtyPrefix}${customName}`;
}

// Generar el bloque ```encounter completo
function buildEncounterBlock(state) {
  const lines = ["```encounter"];
  const title = (state.name || "Nuevo Encuentro").trim();
  lines.push(`name: ${title}`);
  if (state.party && state.party.trim() !== "") {
    lines.push(`party: ${state.party.trim()}`);
  }
  lines.push("creatures:");
  if (state.creatures.length === 0) {
    lines.push("  - 1: Aldeano");
  } else {
    for (const c of state.creatures) {
      lines.push(formatCreatureLine(c));
    }
  }
  lines.push("```");
  return lines.join("\n");
}

// Insertar el bloque en la sección elegida de la nota
async function insertEncounterIntoFile(file, blockText, targetSectionValue) {
  await app.vault.process(file, content => {
    if (targetSectionValue === "__END__") {
      const trimmed = content.replace(/\s*$/, "");
      return `${trimmed}\n\n${blockText}\n`;
    }

    const lines = content.split("\n");
    const targetIdx = Number(targetSectionValue);

    if (Number.isNaN(targetIdx) || targetIdx < 0 || targetIdx >= lines.length) {
      const trimmed = content.replace(/\s*$/, "");
      return `${trimmed}\n\n${blockText}\n`;
    }

    // Buscar el final de la sección seleccionada (antes del próximo encabezado del mismo o mayor nivel)
    const headingMatch = lines[targetIdx].match(/^(#{1,6})\s+/);
    const baseLevel = headingMatch ? headingMatch[1].length : 1;
    let insertAt = lines.length;
    let inCodeBlock = false;

    for (let i = targetIdx + 1; i < lines.length; i++) {
      const l = lines[i];
      if (l.trim().startsWith("```") || l.trim().startsWith("~~~")) {
        inCodeBlock = !inCodeBlock;
        continue;
      }
      if (inCodeBlock) continue;
      const nextH = l.match(/^(#{1,6})\s+/);
      if (nextH && nextH[1].length <= baseLevel) {
        insertAt = i;
        break;
      }
    }

    // Retroceder líneas en blanco justo antes del siguiente encabezado
    while (insertAt > targetIdx + 1 && lines[insertAt - 1].trim() === "") {
      insertAt--;
    }

    const before = lines.slice(0, insertAt).join("\n");
    const after = lines.slice(insertAt).join("\n");

    if (after.trim().length === 0) {
      return `${before}\n\n${blockText}\n`;
    }
    return `${before}\n\n${blockText}\n\n${after.replace(/^\n+/, "")}`;
  });
}

class EncounterBuilderModal extends Modal {
  constructor(app, file, catalog, parties, sections, onFinish) {
    super(app);
    this.file = file;
    this.catalog = catalog;
    this.parties = parties;
    this.sections = sections;
    this.onFinish = onFinish;

    // Elegir "# Encuentros" por defecto si existe
    const encSection = sections.find(
      s => normalizeText(s.title) === "encuentros"
    );

    this.state = {
      name: "",
      party: parties[0] || "Grupo",
      targetSection: encSection ? String(encSection.headingLine) : "__END__",
      activeTab: "bestiary", // "bestiary" | "custom"
      creatures: [],
    };

    this.selectedBestiary = null;
    this.selectedBestiaryStats = { hp: null, ac: null, mod: null, xp: null };
  }

  onOpen() {
    const { contentEl, modalEl } = this;
    contentEl.empty();

    modalEl.style.width = "min(780px, 92vw)";
    modalEl.style.maxWidth = "780px";

    // Estilos locales encapsulados
    const styleEl = contentEl.createEl("style");
    styleEl.textContent = `
      .ec-wrap { display: flex; flex-direction: column; gap: 12px; font-size: 14px; }
      .ec-title { margin: 0 0 4px 0; font-size: 1.25em; }
      .ec-row { display: flex; gap: 10px; flex-wrap: wrap; align-items: end; }
      .ec-field { display: flex; flex-direction: column; gap: 4px; flex: 1; min-width: 150px; }
      .ec-field.ec-sm { flex: 0 0 90px; min-width: 80px; }
      .ec-field label { font-size: 12px; color: var(--text-muted); font-weight: 600; }
      .ec-field input, .ec-field select { width: 100%; padding: 6px 8px; border-radius: 6px; border: 1px solid var(--background-modifier-border); background: var(--background-primary); color: var(--text-normal); }
      .ec-card { padding: 12px; border-radius: 8px; border: 1px solid var(--background-modifier-border); background: var(--background-secondary); display: flex; flex-direction: column; gap: 10px; }
      .ec-tabs { display: flex; gap: 6px; border-bottom: 1px solid var(--background-modifier-border); padding-bottom: 8px; }
      .ec-tab { padding: 6px 12px; border-radius: 6px; border: 1px solid var(--background-modifier-border); background: var(--background-primary); color: var(--text-muted); cursor: pointer; font-weight: 600; }
      .ec-tab.is-active { background: var(--interactive-accent); color: var(--text-on-accent); border-color: var(--interactive-accent); }
      .ec-results { max-height: 170px; overflow-y: auto; border: 1px solid var(--background-modifier-border); border-radius: 6px; background: var(--background-primary); }
      .ec-result-item { padding: 6px 10px; display: flex; justify-content: space-between; align-items: center; cursor: pointer; border-bottom: 1px solid var(--background-modifier-border); }
      .ec-result-item:last-child { border-bottom: none; }
      .ec-result-item:hover { background: var(--background-modifier-hover); }
      .ec-result-item.is-selected { background: var(--interactive-accent); color: var(--text-on-accent); }
      .ec-result-meta { font-size: 11px; opacity: 0.8; }
      .ec-selected-banner { padding: 6px 10px; border-radius: 6px; background: var(--background-primary); border-left: 3px solid var(--interactive-accent); font-size: 13px; }
      .ec-checks { display: flex; gap: 14px; flex-wrap: wrap; align-items: center; }
      .ec-check { display: inline-flex; align-items: center; gap: 6px; font-size: 13px; cursor: pointer; }
      .ec-list { display: flex; flex-direction: column; gap: 6px; }
      .ec-list-item { display: flex; justify-content: space-between; align-items: center; gap: 8px; padding: 6px 10px; border-radius: 6px; background: var(--background-primary); border: 1px solid var(--background-modifier-border); }
      .ec-badge { display: inline-block; padding: 1px 6px; border-radius: 4px; font-size: 11px; margin-left: 6px; background: var(--background-modifier-hover); color: var(--text-muted); }
      .ec-preview { margin: 0; padding: 10px; border-radius: 6px; background: var(--background-primary); border: 1px solid var(--background-modifier-border); font-family: var(--font-monospace); font-size: 12px; white-space: pre-wrap; max-height: 160px; overflow-y: auto; }
      .ec-footer { display: flex; justify-content: flex-end; gap: 8px; flex-wrap: wrap; margin-top: 4px; }
      .ec-btn { padding: 7px 14px; border-radius: 6px; cursor: pointer; font-weight: 600; border: 1px solid var(--background-modifier-border); background: var(--background-primary); color: var(--text-normal); }
      .ec-btn.mod-cta { background: var(--interactive-accent); color: var(--text-on-accent); border-color: var(--interactive-accent); }
      .ec-btn-icon { padding: 2px 8px; border-radius: 4px; border: 1px solid var(--background-modifier-border); background: transparent; color: var(--text-muted); cursor: pointer; }
      .ec-btn-icon:hover { color: var(--text-error); border-color: var(--text-error); }
      .ec-muted { color: var(--text-muted); font-size: 12px; }
    `;

    const wrap = contentEl.createDiv({ cls: "ec-wrap" });
    wrap.createEl("h2", { text: "⚔️ Creador de Encuentros", cls: "ec-title" });

    // --- 1. Datos generales del encuentro ---
    const metaRow = wrap.createDiv({ cls: "ec-row" });

    const nameField = metaRow.createDiv({ cls: "ec-field" });
    nameField.createEl("label", { text: "Nombre del encuentro" });
    const nameInput = nameField.createEl("input", {
      type: "text",
      placeholder: "Ej: Emboscada en el puente",
    });
    nameInput.addEventListener("input", () => {
      this.state.name = nameInput.value;
      this.refreshPreview();
    });

    const partyField = metaRow.createDiv({ cls: "ec-field" });
    partyField.createEl("label", { text: "Grupo (Party)" });
    const partyInput = partyField.createEl("input", {
      type: "text",
      value: this.state.party,
      placeholder: "Ej: Grupo",
    });
    const partyListId = "ec-party-list-" + Date.now();
    partyInput.setAttribute("list", partyListId);
    const datalist = partyField.createEl("datalist", { attr: { id: partyListId } });
    for (const p of this.parties) {
      datalist.createEl("option", { value: p });
    }
    partyInput.addEventListener("input", () => {
      this.state.party = partyInput.value;
      this.refreshPreview();
    });

    const secField = metaRow.createDiv({ cls: "ec-field" });
    secField.createEl("label", { text: "Insertar en sección" });
    const secSelect = secField.createEl("select");
    for (const s of this.sections) {
      const prefix = "#".repeat(s.level) + " ";
      const opt = secSelect.createEl("option", {
        value: String(s.headingLine),
        text: prefix + s.title,
      });
      if (String(s.headingLine) === this.state.targetSection) {
        opt.selected = true;
      }
    }
    const endOpt = secSelect.createEl("option", {
      value: "__END__",
      text: "Al final de la nota",
    });
    if (this.state.targetSection === "__END__") {
      endOpt.selected = true;
    }
    secSelect.addEventListener("change", () => {
      this.state.targetSection = secSelect.value;
    });

    // --- 2. Selector de criaturas (Bestiario / Personalizada) ---
    const addCard = wrap.createDiv({ cls: "ec-card" });
    const tabsRow = addCard.createDiv({ cls: "ec-tabs" });

    const tabBestiary = tabsRow.createEl("button", {
      text: `📖 Del Bestiario (${this.catalog.length})`,
      cls: "ec-tab is-active",
      type: "button",
    });
    const tabCustom = tabsRow.createEl("button", {
      text: "✨ Criatura Personalizada",
      cls: "ec-tab",
      type: "button",
    });

    const bestiaryPane = addCard.createDiv({ cls: "ec-wrap" });
    const customPane = addCard.createDiv({ cls: "ec-wrap" });
    customPane.style.display = "none";

    const switchTab = tab => {
      this.state.activeTab = tab;
      tabBestiary.classList.toggle("is-active", tab === "bestiary");
      tabCustom.classList.toggle("is-active", tab === "custom");
      bestiaryPane.style.display = tab === "bestiary" ? "flex" : "none";
      customPane.style.display = tab === "custom" ? "flex" : "none";
    };
    tabBestiary.addEventListener("click", () => switchTab("bestiary"));
    tabCustom.addEventListener("click", () => switchTab("custom"));

    // --- 2A. Pestaña Bestiario ---
    const searchRow = bestiaryPane.createDiv({ cls: "ec-row" });

    const searchField = searchRow.createDiv({ cls: "ec-field" });
    searchField.createEl("label", { text: "Buscar monstruo o NPC del Bestiario" });
    const searchInput = searchField.createEl("input", {
      type: "text",
      placeholder: "Ej: Goblin, Kobold, Rata gigante, Araña...",
    });

    const lvlField = searchRow.createDiv({ cls: "ec-field ec-sm" });
    lvlField.createEl("label", { text: "Nivel" });
    const lvlSelect = lvlField.createEl("select");
    lvlSelect.createEl("option", { value: "all", text: "Todos" });
    const uniqueLevels = Array.from(
      new Set(this.catalog.map(i => i.level).filter(v => v !== null))
    ).sort((a, b) => a - b);
    for (const lv of uniqueLevels) {
      lvlSelect.createEl("option", { value: String(lv), text: `Niv ${lv}` });
    }

    const resultsBox = bestiaryPane.createDiv({ cls: "ec-results" });
    const selectedBanner = bestiaryPane.createDiv({ cls: "ec-selected-banner" });
    selectedBanner.setText("Seleccioná una criatura de la lista para agregarla.");

    const bOptsRow = bestiaryPane.createDiv({ cls: "ec-row" });

    const bQtyField = bOptsRow.createDiv({ cls: "ec-field ec-sm" });
    bQtyField.createEl("label", { text: "Cantidad" });
    const bQtyInput = bQtyField.createEl("input", {
      type: "text",
      value: "1",
      placeholder: "1 o 1d4",
    });

    const bAliasField = bOptsRow.createDiv({ cls: "ec-field" });
    bAliasField.createEl("label", { text: "Nombre personalizado (opcional)" });
    const bAliasInput = bAliasField.createEl("input", {
      type: "text",
      placeholder: "Ej: Scorp, Goblin Sarten, Líder Trex",
    });

    const bChecks = bestiaryPane.createDiv({ cls: "ec-checks" });

    const overrideLabel = bChecks.createEl("label", { cls: "ec-check" });
    const overrideCheck = overrideLabel.createEl("input", { type: "checkbox" });
    overrideLabel.appendText("Modificar estadísticas (PG / CA / Mod / XP)");

    const bHiddenLabel = bChecks.createEl("label", { cls: "ec-check" });
    const bHiddenCheck = bHiddenLabel.createEl("input", { type: "checkbox" });
    bHiddenLabel.appendText("Oculto");

    const bFriendLabel = bChecks.createEl("label", { cls: "ec-check" });
    const bFriendCheck = bFriendLabel.createEl("input", { type: "checkbox" });
    bFriendLabel.appendText("Aliado");

    const bStatsRow = bestiaryPane.createDiv({ cls: "ec-row" });
    bStatsRow.style.display = "none";

    const bHpField = bStatsRow.createDiv({ cls: "ec-field ec-sm" });
    bHpField.createEl("label", { text: "PG (HP)" });
    const bHpInput = bHpField.createEl("input", { type: "number", placeholder: "Auto" });

    const bAcField = bStatsRow.createDiv({ cls: "ec-field ec-sm" });
    bAcField.createEl("label", { text: "CA (AC)" });
    const bAcInput = bAcField.createEl("input", { type: "number", placeholder: "Auto" });

    const bModField = bStatsRow.createDiv({ cls: "ec-field ec-sm" });
    bModField.createEl("label", { text: "Iniciativa" });
    const bModInput = bModField.createEl("input", { type: "number", placeholder: "Auto" });

    const bXpField = bStatsRow.createDiv({ cls: "ec-field ec-sm" });
    bXpField.createEl("label", { text: "XP (opc.)" });
    const bXpInput = bXpField.createEl("input", { type: "number", placeholder: "Opcional" });

    overrideCheck.addEventListener("change", () => {
      bStatsRow.style.display = overrideCheck.checked ? "flex" : "none";
    });

    const renderBestiaryResults = () => {
      resultsBox.empty();
      const q = normalizeText(searchInput.value);
      const lvFilter = lvlSelect.value;

      const filtered = this.catalog.filter(item => {
        if (lvFilter !== "all" && String(item.level) !== lvFilter) return false;
        if (q && !item.searchKey.includes(q)) return false;
        return true;
      });

      const shown = filtered.slice(0, 60);
      if (shown.length === 0) {
        const empty = resultsBox.createDiv({ cls: "ec-result-item" });
        empty.createSpan({ text: "No se encontraron criaturas con ese filtro.", cls: "ec-muted" });
        return;
      }

      for (const item of shown) {
        const row = resultsBox.createDiv({
          cls:
            "ec-result-item" +
            (this.selectedBestiary?.name === item.name ? " is-selected" : ""),
        });
        row.createSpan({ text: item.name });
        const metaTxt =
          (item.level !== null ? `Niv ${item.level}` : "Sin nivel") +
          (item.source === "NPC" ? " · NPC" : "");
        row.createSpan({ text: metaTxt, cls: "ec-result-meta" });

        row.addEventListener("click", async () => {
          this.selectedBestiary = item;
          renderBestiaryResults();
          selectedBanner.setText(`Cargando estadísticas de ${item.name}...`);
          const st = await readCreatureStats(item);
          this.selectedBestiaryStats = st;

          const parts = [];
          if (item.level !== null) parts.push(`Nivel ${item.level}`);
          if (st.hp !== null) parts.push(`PG ${st.hp}`);
          if (st.ac !== null) parts.push(`CA ${st.ac}`);
          if (st.mod !== null) parts.push(`Mod ${st.mod >= 0 ? "+" : ""}${st.mod}`);
          selectedBanner.setText(
            `Seleccionado: ${item.name}` + (parts.length ? ` (${parts.join(" · ")})` : "")
          );

          bHpInput.value = st.hp !== null ? String(st.hp) : "";
          bAcInput.value = st.ac !== null ? String(st.ac) : "";
          bModInput.value = st.mod !== null ? String(st.mod) : "";
          bXpInput.value = st.xp !== null ? String(st.xp) : "";
        });
      }

      if (filtered.length > 60) {
        const more = resultsBox.createDiv({ cls: "ec-result-item" });
        more.createSpan({
          text: `Mostrando 60 de ${filtered.length} resultados. Escribí para afinar la búsqueda.`,
          cls: "ec-muted",
        });
      }
    };

    searchInput.addEventListener("input", renderBestiaryResults);
    lvlSelect.addEventListener("change", renderBestiaryResults);
    renderBestiaryResults();

    const bAddRow = bestiaryPane.createDiv({ cls: "ec-footer" });
    const bAddBtn = bAddRow.createEl("button", {
      text: "+ Agregar al encuentro",
      cls: "ec-btn mod-cta",
      type: "button",
    });
    bAddBtn.addEventListener("click", () => {
      if (!this.selectedBestiary) {
        new Notice("Primero seleccioná una criatura del bestiario.");
        return;
      }
      this.state.creatures.push({
        mode: "bestiary",
        baseName: this.selectedBestiary.name,
        qty: bQtyInput.value.trim() || "1",
        alias: bAliasInput.value.trim(),
        overrideStats: overrideCheck.checked,
        hp: overrideCheck.checked ? bHpInput.value.trim() : "",
        ac: overrideCheck.checked ? bAcInput.value.trim() : "",
        mod: overrideCheck.checked ? bModInput.value.trim() : "",
        xp: overrideCheck.checked ? bXpInput.value.trim() : "",
        hidden: bHiddenCheck.checked,
        friendly: bFriendCheck.checked,
      });

      // Limpiar alias y checkboxes rápidos para facilitar cargar varias criaturas seguidas
      bAliasInput.value = "";
      bQtyInput.value = "1";
      bHiddenCheck.checked = false;
      bFriendCheck.checked = false;
      this.refreshCreatureList();
      this.refreshPreview();
    });

    // --- 2B. Pestaña Criatura Personalizada ---
    const cRow1 = customPane.createDiv({ cls: "ec-row" });

    const cNameField = cRow1.createDiv({ cls: "ec-field" });
    cNameField.createEl("label", { text: "Nombre de la criatura" });
    const cNameInput = cNameField.createEl("input", {
      type: "text",
      placeholder: "Ej: Araña de los sueños Elite",
    });

    const cQtyField = cRow1.createDiv({ cls: "ec-field ec-sm" });
    cQtyField.createEl("label", { text: "Cantidad" });
    const cQtyInput = cQtyField.createEl("input", {
      type: "text",
      value: "1",
      placeholder: "1 o 1d4",
    });

    const cRow2 = customPane.createDiv({ cls: "ec-row" });

    const cHpField = cRow2.createDiv({ cls: "ec-field ec-sm" });
    cHpField.createEl("label", { text: "PG (HP)" });
    const cHpInput = cHpField.createEl("input", { type: "number", placeholder: "Ej: 25" });

    const cAcField = cRow2.createDiv({ cls: "ec-field ec-sm" });
    cAcField.createEl("label", { text: "CA (AC)" });
    const cAcInput = cAcField.createEl("input", { type: "number", placeholder: "Ej: 18" });

    const cModField = cRow2.createDiv({ cls: "ec-field ec-sm" });
    cModField.createEl("label", { text: "Iniciativa" });
    const cModInput = cModField.createEl("input", { type: "number", placeholder: "Ej: 8" });

    const cXpField = cRow2.createDiv({ cls: "ec-field ec-sm" });
    cXpField.createEl("label", { text: "XP (opc.)" });
    const cXpInput = cXpField.createEl("input", { type: "number", placeholder: "Opcional" });

    const cChecks = customPane.createDiv({ cls: "ec-checks" });
    const cHiddenLabel = cChecks.createEl("label", { cls: "ec-check" });
    const cHiddenCheck = cHiddenLabel.createEl("input", { type: "checkbox" });
    cHiddenLabel.appendText("Oculto");

    const cFriendLabel = cChecks.createEl("label", { cls: "ec-check" });
    const cFriendCheck = cFriendLabel.createEl("input", { type: "checkbox" });
    cFriendLabel.appendText("Aliado");

    const cAddRow = customPane.createDiv({ cls: "ec-footer" });
    const cAddBtn = cAddRow.createEl("button", {
      text: "+ Agregar criatura personalizada",
      cls: "ec-btn mod-cta",
      type: "button",
    });
    cAddBtn.addEventListener("click", () => {
      const customName = cNameInput.value.trim();
      if (!customName) {
        new Notice("Ingresá un nombre para la criatura personalizada.");
        return;
      }
      this.state.creatures.push({
        mode: "custom",
        customName,
        qty: cQtyInput.value.trim() || "1",
        overrideStats: true,
        hp: cHpInput.value.trim(),
        ac: cAcInput.value.trim(),
        mod: cModInput.value.trim(),
        xp: cXpInput.value.trim(),
        hidden: cHiddenCheck.checked,
        friendly: cFriendCheck.checked,
      });

      cNameInput.value = "";
      cQtyInput.value = "1";
      cHpInput.value = "";
      cAcInput.value = "";
      cModInput.value = "";
      cXpInput.value = "";
      cHiddenCheck.checked = false;
      cFriendCheck.checked = false;
      this.refreshCreatureList();
      this.refreshPreview();
    });

    // --- 3. Lista de criaturas agregadas ---
    const listSection = wrap.createDiv({ cls: "ec-card" });
    listSection.createEl("strong", { text: "Criaturas en este encuentro" });
    this.listEl = listSection.createDiv({ cls: "ec-list" });

    // --- 4. Vista previa del bloque ```encounter ---
    const prevSection = wrap.createDiv({ cls: "ec-wrap" });
    prevSection.createEl("label", {
      text: "Vista previa del bloque que se insertará:",
      cls: "ec-muted",
    });
    this.previewEl = prevSection.createEl("pre", { cls: "ec-preview" });

    // --- 5. Botones finales ---
    const footer = wrap.createDiv({ cls: "ec-footer" });

    const cancelBtn = footer.createEl("button", {
      text: "Cancelar",
      cls: "ec-btn",
      type: "button",
    });
    cancelBtn.addEventListener("click", () => this.close());

    const copyBtn = footer.createEl("button", {
      text: "📋 Copiar bloque",
      cls: "ec-btn",
      type: "button",
    });
    copyBtn.addEventListener("click", async () => {
      if (this.state.creatures.length === 0) {
        new Notice("Agregá al menos una criatura antes de copiar.");
        return;
      }
      const block = buildEncounterBlock(this.state);
      await navigator.clipboard.writeText(block);
      new Notice("Bloque de encuentro copiado al portapapeles.");
    });

    const insertBtn = footer.createEl("button", {
      text: "✅ Insertar en la nota",
      cls: "ec-btn mod-cta",
      type: "button",
    });
    insertBtn.addEventListener("click", async () => {
      if (this.state.creatures.length === 0) {
        new Notice("Agregá al menos una criatura antes de insertar el encuentro.");
        return;
      }
      const block = buildEncounterBlock(this.state);
      await insertEncounterIntoFile(this.file, block, this.state.targetSection);
      new Notice(`Encuentro "${this.state.name.trim() || "Nuevo Encuentro"}" insertado.`);
      this.close();
    });

    this.refreshCreatureList();
    this.refreshPreview();
    nameInput.focus();
  }

  refreshCreatureList() {
    this.listEl.empty();
    if (this.state.creatures.length === 0) {
      this.listEl.createSpan({
        text: "Todavía no agregaste criaturas. Buscá una arriba o creá una personalizada.",
        cls: "ec-muted",
      });
      return;
    }

    this.state.creatures.forEach((c, idx) => {
      const item = this.listEl.createDiv({ cls: "ec-list-item" });
      const info = item.createDiv();

      const label =
        c.mode === "bestiary"
          ? c.alias
            ? `${c.qty}x ${c.alias} (${c.baseName})`
            : `${c.qty}x ${c.baseName}`
          : `${c.qty}x ${c.customName}`;
      info.createEl("strong", { text: label });

      const statParts = [];
      if (c.hp) statParts.push(`PG ${c.hp}`);
      if (c.ac) statParts.push(`CA ${c.ac}`);
      if (c.mod) statParts.push(`Mod ${c.mod}`);
      if (c.xp) statParts.push(`XP ${c.xp}`);
      if (statParts.length > 0) {
        info.createSpan({ text: statParts.join(" · "), cls: "ec-badge" });
      }
      if (c.hidden) info.createSpan({ text: "Oculto", cls: "ec-badge" });
      if (c.friendly) info.createSpan({ text: "Aliado", cls: "ec-badge" });

      const delBtn = item.createEl("button", {
        text: "✕",
        cls: "ec-btn-icon",
        type: "button",
        attr: { title: "Quitar criatura" },
      });
      delBtn.addEventListener("click", () => {
        this.state.creatures.splice(idx, 1);
        this.refreshCreatureList();
        this.refreshPreview();
      });
    });
  }

  refreshPreview() {
    this.previewEl.setText(buildEncounterBlock(this.state));
  }

  onClose() {
    this.contentEl.empty();
    if (this.onFinish) this.onFinish();
  }
}

const catalog = loadBestiaryCatalog();
const parties = getParties();
const sections = await getNoteSections(targetFile);

await new Promise(resolve => {
  const modal = new EncounterBuilderModal(
    app,
    targetFile,
    catalog,
    parties,
    sections,
    resolve
  );
  modal.open();
});
