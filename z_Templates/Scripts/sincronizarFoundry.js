// Sincronizador de personajes y mascotas desde FoundryVTT (GG Sheet Export) hacia 1-Grupo
// Se ejecuta desde BUTTON[button_sync_foundry]

const { Modal, Notice } = obsidian;

const FOUNDRY_FOLDER = "0-Grupo Foundry";
const GROUP_FOLDER = "1-Grupo";
const PETS_FOLDER = "1-Grupo/Mascotas";

const STANDARD_SKILLS = new Set([
  "acrobacias",
  "arcanos",
  "artesania",
  "atletismo",
  "diplomacia",
  "engano",
  "interpretacion",
  "intimidacion",
  "latrocinio",
  "medicina",
  "naturaleza",
  "ocultismo",
  "religion",
  "sigilo",
  "sociedad",
  "supervivencia",
]);

const SMALL_ANCESTRIES = [
  "mediano",
  "gnomo",
  "goblin",
  "kobold",
  "leshy",
  "muñeco",
  "poppet",
  "duende",
  "sprite",
];

const PET_KEYWORDS = [
  "animal",
  "companion",
  "companero",
  "familiar",
  "mascota",
  "oso",
  "lobo",
  "felino",
  "ave",
  "perro",
  "caballo",
  "jabal",
  "serpiente",
  "arana",
  "draco",
  "eidolon",
  "constructo",
];

function normalizeText(str) {
  return String(str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function looksLikePet(parsed) {
  const hay = normalizeText(`${parsed.ancestry} ${parsed.charClass} ${parsed.background}`);
  return PET_KEYWORDS.some(k => hay.includes(k));
}

function extractLinkTargetName(raw) {
  if (!raw) return "";
  const s = String(raw).trim();
  const m = s.match(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/);
  if (m) {
    if (m[2]) return m[2].trim();
    return m[1].split("/").pop().replace(/\.md$/i, "").trim();
  }
  return s.replace(/^["']|["']$/g, "").trim();
}

// Índice rápido de notas en 3-Manual del Jugador para auto-enlazar conjuros, dotes y acciones
function buildMechanicsIndex() {
  const index = new Map();
  const files = app.vault
    .getMarkdownFiles()
    .filter(f => f.path.startsWith("3-Manual del Jugador/"));

  for (const f of files) {
    if (f.parent && f.basename === f.parent.name) continue;
    const key = normalizeText(f.basename);
    if (!index.has(key)) {
      index.set(key, f.basename);
    }
  }
  return index;
}

function linkIfExists(name, mechanicsIndex) {
  const clean = String(name || "").trim();
  if (!clean) return "";
  const exact = mechanicsIndex.get(normalizeText(clean));
  if (exact) return exact === clean ? `[[${exact}]]` : `[[${exact}|${clean}]]`;
  const baseOnly = clean.replace(/\s*\([^)]*\)\s*$/, "").trim();
  if (baseOnly && baseOnly !== clean) {
    const baseMatch = mechanicsIndex.get(normalizeText(baseOnly));
    if (baseMatch) return `[[${baseMatch}|${clean}]]`;
  }
  return clean;
}

function convertActionSymbols(raw) {
  const s = String(raw || "").trim();
  if (!s) return "";
  if (s === "◆–◆◆◆" || s === "◆-◆◆◆") return "`pf2:1`–`pf2:3`";
  if (s === "◆–◆◆" || s === "◆-◆◆") return "`pf2:1`–`pf2:2`";
  if (s === "◆◆–◆◆◆" || s === "◆◆-◆◆◆") return "`pf2:2`–`pf2:3`";
  if (s === "◆◆◆") return "`pf2:3`";
  if (s === "◆◆") return "`pf2:2`";
  if (s === "◆") return "`pf2:1`";
  if (s === "↺" || /^reacci[oó]n$/i.test(s)) return "`pf2:r`";
  if (s === "◇" || /^libre$/i.test(s)) return "`pf2:0`";
  return s;
}

function mapProficiency(raw) {
  const n = normalizeText(raw);
  if (n.startsWith("legend")) return "LE";
  if (n.startsWith("maestr")) return "MA";
  if (n.startsWith("expert")) return "EX";
  if (n.startsWith("entren")) return "EN";
  return "";
}

function formatMod(n) {
  const num = Number(n);
  if (Number.isNaN(num)) return String(n || "+0");
  return num >= 0 ? `+${num}` : `${num}`;
}

function splitSectionsH2(markdown) {
  const sections = {};
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  let current = "__HEADER__";
  sections[current] = [];

  for (const line of lines) {
    const m = line.match(/^##\s+(.+?)\s*$/);
    if (m) {
      current = normalizeText(m[1]);
      sections[current] = [];
    } else {
      sections[current].push(line);
    }
  }
  return sections;
}

function parseMarkdownTable(lines) {
  const rows = [];
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed.startsWith("|")) continue;
    if (/^\|[\s:|-]+\|$/.test(trimmed)) continue;
    const cells = trimmed
      .slice(1, trimmed.endsWith("|") ? -1 : undefined)
      .split("|")
      .map(c => c.trim());
    rows.push(cells);
  }
  return rows.length > 1 ? rows.slice(1) : [];
}

function parseFoundrySheet(markdown, fallbackName) {
  const sections = splitSectionsH2(markdown);
  const headerLines = sections["__HEADER__"] || [];

  let name = fallbackName;
  let ancestry = "";
  let charClass = "";
  let level = 1;
  let background = "";

  for (const line of headerLines) {
    const h1 = line.match(/^#\s+(.+?)\s*$/);
    if (h1) name = h1[1].trim();
    const quote = line.match(/^>\s*(.+?)\s*$/);
    if (quote) {
      const parts = quote[1].split("·").map(p => p.trim());
      if (parts[0]) ancestry = parts[0];
      if (parts[1] && !/^Nivel\s+\d+/i.test(parts[1])) charClass = parts[1];
      for (const p of parts) {
        const lm = p.match(/Nivel\s+(\d+)/i);
        if (lm) level = Number(lm[1]);
      }
      if (parts[3]) background = parts[3];
    }
  }

  const combateText = (sections["combate"] || []).join("\n");
  const getBullet = keyRegex => {
    const m = combateText.match(new RegExp(`-\\s*\\*\\*${keyRegex}:\\*\\*\\s*(.+)`, "i"));
    return m ? m[1].trim() : "";
  };

  const ac = Number((getBullet("CA").match(/-?\d+/) || [10])[0]);
  const pgRaw = getBullet("PG");
  const pgMatch = pgRaw.match(/(\d+)\s*\/\s*(\d+)/);
  const hp = pgMatch ? Number(pgMatch[1]) : Number((pgRaw.match(/\d+/) || [10])[0]);
  const maxhp = pgMatch ? Number(pgMatch[2]) : hp;

  const percRaw = getBullet("Percepci[oó]n");
  const percMatch = percRaw.match(/([+-]?\d+)/);
  const perception = percMatch ? Number(percMatch[1]) : 0;
  const senses = getBullet("Sentidos");
  const perceptionBase = percRaw || formatMod(perception);
  const perceptionText = senses ? `${perceptionBase}; ${senses}` : perceptionBase;

  const speedRaw = getBullet("Velocidad")
    .replace(/^Land\s+/i, "")
    .trim();
  const speed = speedRaw || "25 pies";

  const focusRaw = getBullet("P\\.\\s*de\\s*enfoque");
  const focusMatch = focusRaw.match(/(\d+)\s*\/\s*(\d+)/);
  const focusMax = focusMatch ? Number(focusMatch[2]) : 0;

  const charRows = parseMarkdownTable(sections["caracteristicas"] || []);
  let abilityMods = [0, 0, 0, 0, 0, 0];
  if (charRows.length > 0 && charRows[0].length >= 6) {
    abilityMods = charRows[0].slice(0, 6).map(v => {
      const n = Number(v.replace("+", "").trim());
      return Number.isNaN(n) ? 0 : n;
    });
  }

  const saveRows = parseMarkdownTable(sections["salvaciones"] || []);
  const saves = { fort: "+0", ref: "+0", vol: "+0" };
  for (const row of saveRows) {
    const label = normalizeText(row[0]);
    const bonif = row[1] || "+0";
    if (label.startsWith("fort")) saves.fort = bonif;
    else if (label.startsWith("refl")) saves.ref = bonif;
    else if (label.startsWith("vol")) saves.vol = bonif;
  }

  const skillRows = parseMarkdownTable(sections["habilidades"] || []);
  const standardSkills = [];
  const loreSkills = [];
  for (const row of skillRows) {
    if (row.length < 4) continue;
    const skName = row[0].trim();
    const bonif = row[2].trim();
    const comp = mapProficiency(row[3]);
    const entry = { name: skName, comp, mod: bonif };
    if (STANDARD_SKILLS.has(normalizeText(skName))) {
      standardSkills.push(entry);
    } else {
      const loreName = /^saber\b/i.test(skName) ? skName : `Saber (${skName})`;
      loreSkills.push({ name: loreName, comp, mod: bonif });
    }
  }

  const strikeRows = parseMarkdownTable(sections["golpes"] || []);
  const attacks = [];
  for (const row of strikeRows) {
    if (row.length < 3) continue;
    const rawWeapon = row[0];
    const wMatch = rawWeapon.match(/^([◆↺◇\-–]+)?\s*\*\*(.+?)\*\*/);
    const actionIcon = convertActionSymbols(wMatch?.[1] || "◆");
    const weaponName = (wMatch?.[2] || rawWeapon.replace(/\*\*/g, "")).trim();
    const mapRaw = row[1] || "";
    const firstMod = (mapRaw.match(/[+-]\d+/) || ["+0"])[0];
    const mapNums = mapRaw.match(/(?:^|\)\s*)([+-]\d+)/g);
    const cleanMap =
      mapNums && mapNums.length >= 2
        ? mapNums.map(x => x.replace(/^\)\s*/, "").trim()).join(" / ")
        : firstMod;
    const damage = (row[2] || "").trim();
    const props = (row[3] || "").trim();
    attacks.push({
      actionIcon,
      weaponName,
      bonus: cleanMap,
      damage,
      props,
    });
  }

  const parseActionList = secLines => {
    const list = [];
    for (const line of secLines || []) {
      const m = line.match(/^-\s*(?:([◆↺◇\-–]+|reacci[oó]n|libre)\s+)?\*\*(.+?)\*\*(?:\s*[—-]\s*(.+))?$/i);
      if (m) {
        list.push({
          action: convertActionSymbols(m[1] || ""),
          name: m[2].trim(),
          traits: (m[3] || "").trim(),
        });
      }
    }
    return list;
  };
  const actions = parseActionList(sections["acciones"]);
  const reactions = parseActionList(sections["reacciones"]);
  const passives = parseActionList(sections["habilidades pasivas"]);

  const featGroups = [];
  let curFeatGroup = null;
  for (const line of sections["rasgos y dotes"] || []) {
    const h3 = line.match(/^###\s+(.+?)\s*$/);
    if (h3) {
      curFeatGroup = { title: h3[1].trim(), items: [] };
      featGroups.push(curFeatGroup);
      continue;
    }
    const fm = line.match(/^-\s*(?:([◆↺◇\-–]+|reacci[oó]n|libre)\s+)?\*\*(.+?)\*\*(?:\s*[—-]\s*(.+))?$/i);
    if (fm) {
      if (!curFeatGroup) {
        curFeatGroup = { title: "Dotes", items: [] };
        featGroups.push(curFeatGroup);
      }
      curFeatGroup.items.push({
        action: convertActionSymbols(fm[1] || ""),
        name: fm[2].trim(),
        meta: (fm[3] || "").trim(),
      });
    }
  }

  const spellEntries = [];
  let curEntry = null;
  let curRank = null;
  for (const line of sections["conjuros"] || []) {
    const h3 = line.match(/^###\s+(.+?)\s*$/);
    if (h3) {
      curEntry = {
        title: h3[1].trim(),
        tradition: "",
        dc: "",
        attack: "",
        isFocus: /focus|enfoque/i.test(h3[1]),
        isSpontaneous: /espont[aá]neo/i.test(h3[1]),
        ranks: [],
      };
      curRank = null;
      spellEntries.push(curEntry);
      continue;
    }
    const metaQ = line.match(/^>\s*(.+)$/);
    if (metaQ && curEntry) {
      const dcM = metaQ[1].match(/CD de conjuros:\*\*\s*(\d+)/i);
      const atkM = metaQ[1].match(/Ataque de conjuro:\*\*\s*([+-]?\d+)/i);
      const tradM = metaQ[1].match(/Tradici[oó]n:\*\*\s*([^·]+)/i);
      if (dcM) curEntry.dc = dcM[1].trim();
      if (atkM) curEntry.attack = atkM[1].trim();
      if (tradM) curEntry.tradition = tradM[1].trim();
      if (/focus|enfoque/i.test(metaQ[1])) curEntry.isFocus = true;
      if (/espont[aá]neo/i.test(metaQ[1])) curEntry.isSpontaneous = true;
      continue;
    }
    const h4 = line.match(/^####\s+(.+?)\s*$/);
    if (h4 && curEntry) {
      const rankTitle = h4[1].trim();
      const slotM = rankTitle.match(/(\d+)\s*\/\s*(\d+)/);
      const numM = rankTitle.match(/Rango\s+(\d+)/i);
      curRank = {
        rawTitle: rankTitle,
        isCantrip: /truco/i.test(rankTitle),
        rankNum: numM ? Number(numM[1]) : null,
        slotsMax: slotM ? Number(slotM[2]) : null,
        spells: [],
      };
      curEntry.ranks.push(curRank);
      continue;
    }
    const spM = line.match(/^-\s*(?:([◆↺◇\-–]+|reacci[oó]n|libre)\s+)?\*\*(.+?)\*\*(?:\s*[—-]\s*(.+))?$/i);
    if (spM && curRank) {
      curRank.spells.push({
        action: convertActionSymbols(spM[1] || ""),
        name: spM[2].trim(),
        details: (spM[3] || "").trim(),
      });
    }
  }

  const invGroups = [];
  let curInv = null;
  let invSummary = "";
  const invLines = sections["inventario"] || [];
  for (let i = 0; i < invLines.length; i++) {
    const line = invLines[i];
    const h3 = line.match(/^###\s+(.+?)\s*$/);
    if (h3) {
      curInv = { title: h3[1].trim(), rows: [] };
      invGroups.push(curInv);
      continue;
    }
    if (line.trim().startsWith("|") && curInv) {
      const trimmed = line.trim();
      if (/^\|[\s:|-]+\|$/.test(trimmed)) continue;
      const cells = trimmed
        .slice(1, trimmed.endsWith("|") ? -1 : undefined)
        .split("|")
        .map(c => c.trim());
      if (normalizeText(cells[1]) === "objeto") continue;
      curInv.rows.push({
        equipped: cells[0] === "●",
        item: cells[1] || "",
        qty: cells[2] || "1",
        bulk: cells[3] || "—",
      });
      continue;
    }
    if (/^\*\*Monedas:\*\*/i.test(line.trim())) {
      invSummary = line.trim();
    }
  }

  const traitsText = (sections["rasgos"] || []).join("\n");
  const langMatch = traitsText.match(/-\s*\*\*Idiomas:\*\*\s*(.+)/i);
  const languages = langMatch ? langMatch[1].trim() : "";

  // Detectar patrón "Dueño (NombreMascota)" como "Kazmuk (Lucy)"
  let detectedOwner = "";
  let displayName = name;
  const parenthetical = name.match(/^(.+?)\s*\((.+?)\)\s*$/);
  const autoIsPet = looksLikePet({ ancestry, charClass, background });
  if (autoIsPet && parenthetical) {
    detectedOwner = parenthetical[1].trim();
    displayName = parenthetical[2].trim();
  }

  return {
    name: displayName,
    rawName: name,
    detectedOwner,
    ancestry,
    charClass,
    level,
    background,
    ac,
    hp,
    maxhp,
    perception,
    perceptionText,
    senses,
    speed,
    focusMax,
    abilityMods,
    saves,
    standardSkills,
    loreSkills,
    attacks,
    actions,
    reactions,
    passives,
    featGroups,
    spellEntries,
    invGroups,
    invSummary,
    languages,
  };
}

function extractH1Section(markdown, headingName) {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const target = normalizeText(headingName);
  let start = -1;
  for (let i = 0; i < lines.length; i++) {
    const m = lines[i].match(/^#\s+(.+?)\s*$/);
    if (m && normalizeText(m[1]) === target) {
      start = i + 1;
      break;
    }
  }
  if (start === -1) return "";
  let end = lines.length;
  for (let i = start; i < lines.length; i++) {
    if (/^#\s+/.test(lines[i])) {
      end = i;
      break;
    }
  }
  return lines.slice(start, end).join("\n").trim();
}

function buildCompanionSectionBlock() {
  return [
    "# 🐾 Compañeros",
    "",
    "```base",
    "properties:",
    "  file.name:",
    "    displayName: Compañero",
    "  note.hp:",
    "    displayName: PG",
    "  note.ac:",
    "    displayName: CA",
    "  note.modifier:",
    "    displayName: Percepción",
    "views:",
    "  - type: cards",
    "    name: Compañeros",
    "    filters:",
    "      and:",
    `        - file.folder == "${PETS_FOLDER}"`,
    "        - list(dueno).contains(this)",
    "    order:",
    "      - file.name",
    "      - hp",
    "      - ac",
    "    image: note.image",
    "    cardSize: 150",
    "    imageAspectRatio: 0.9",
    "```",
  ].join("\n");
}

// Generar la hoja completa en formato Beemo PF2e (sirve para Héroes y Mascotas)
function renderBeemoSheet(data, existingMeta, mechanicsIndex, options = {}) {
  const isPet = Boolean(options.isPet);
  const ownerName = (options.ownerName || "").trim();
  const hasCompanions = Boolean(options.hasCompanions);

  const jugador = existingMeta.Jugador ?? "";
  const image = existingMeta.image || "Template_Player_Placeholder.png";
  const baseAncestry = (data.ancestry || (isPet ? "Compañero animal" : "Humano")).split(/\s+/)[0];
  const isSmall = SMALL_ANCESTRIES.some(a => normalizeText(data.ancestry).includes(a));
  const sizeTrait = existingMeta.sizeTrait || (isSmall ? "[[Pequeño]]" : "[[Mediano]]");
  const ancestryTrait = existingMeta.ancestryTrait || `[[${baseAncestry}]]`;
  const secondaryTrait = isPet ? "[[Animal]]" : "[[Humanoide]]";
  const percepcionPasiva = 10 + data.perception;

  const ownerLink = ownerName ? `[[${GROUP_FOLDER}/${ownerName}.md|${ownerName}]]` : "";

  const lines = [];

  // --- Frontmatter ---
  lines.push("---");
  lines.push(`title: "${data.name}"`);
  lines.push("cssclasses:");
  lines.push("  - pf2e");
  lines.push("tags:");
  lines.push(isPet ? "  - Category/Companion" : "  - Category/Player");
  lines.push(`name: "${data.name}"`);
  if (isPet) {
    lines.push('tipo: "Mascota"');
    lines.push(ownerLink ? `dueno: "${ownerLink}"` : "dueno:");
  }
  lines.push(`level: ${data.level}`);
  lines.push(`hp: ${data.hp}`);
  lines.push(`maxhp: ${data.maxhp}`);
  lines.push(`ac: ${data.ac}`);
  lines.push(`modifier: ${data.perception}`);
  lines.push(`PercepcionPasiva: ${percepcionPasiva}`);
  lines.push(`char_class: "${data.charClass || (isPet ? "Compañero animal" : "")}"`);
  if (!isPet) {
    lines.push(`Jugador: "${jugador}"`);
  }
  lines.push(`raza: "${data.ancestry || baseAncestry}"`);
  lines.push(`image: ${image}`);
  lines.push("---");
  lines.push("");

  if (isPet && ownerName) {
    lines.push(`> [!info] 🐾 Compañero de [[${ownerName}]]`);
    lines.push("");
  }

  // --- Statblock PF2e ---
  lines.push("```statblock");
  lines.push("columns: 1");
  lines.push("forcecolumns: true");
  lines.push("layout: Basic Pathfinder 2e Layout");
  lines.push(`name: "${data.name}"`);
  lines.push(`level: "Nivel ${data.level}"`);
  lines.push(`rare_03: ${sizeTrait}`);
  lines.push('alignment: ""');
  lines.push(`trait_01: ${ancestryTrait}`);
  lines.push(`trait_02: ${secondaryTrait}`);
  lines.push(`modifier: ${data.perception}`);
  lines.push("perception:");
  lines.push('  - name: "**PERCEPCIÓN**"');
  lines.push(`    desc: "${data.perceptionText}"`);
  if (data.languages) {
    lines.push("languages:");
    lines.push('  - name: "**IDIOMAS**"');
    lines.push(`    desc: "${data.languages}"`);
  }
  lines.push("skills:");
  lines.push('  - name: "**CARACTERÍSTICAS**"');
  lines.push('    desc: ""');
  lines.push(`abilityMods: [${data.abilityMods.join(", ")}]`);
  lines.push(`speed: ${data.speed}`);
  lines.push(`ac: ${data.ac}`);
  lines.push("armorclass:");
  lines.push('  - name: "**CA🛡️**"');
  lines.push(`    desc: "${data.ac} <br> <br> __Fort__ ${data.saves.fort}, <br> __Ref__ ${data.saves.ref}, <br> __Vol__ ${data.saves.vol}"`);
  lines.push(`maxhp: ${data.maxhp}`);
  lines.push(`hp: ${data.hp}`);
  lines.push("health:");
  lines.push('  - name: ""');
  lines.push('  - name: "**PG❤️**"');
  lines.push(`    desc: "${data.maxhp}"`);

  const primaryCaster =
    data.spellEntries.find(e => !e.isFocus) || data.spellEntries[0] || null;

  if (data.attacks.length > 0) {
    lines.push("attacks:");
    lines.push('  - name: ""');
    for (const atk of data.attacks) {
      const propPart = atk.props ? ` (${atk.props})` : "";
      const iconPart = atk.actionIcon ? `${atk.actionIcon} ` : "";
      lines.push(`  - name: "**GOLPE** ${iconPart}${atk.weaponName}"`);
      lines.push(`    desc: "**${atk.bonus}**${propPart}\\n__DAÑO__ ${atk.damage}"`);
    }
  }
  if (primaryCaster && (primaryCaster.attack || primaryCaster.dc)) {
    const descParts = [];
    if (primaryCaster.attack) descParts.push(`**${primaryCaster.attack}**`);
    if (primaryCaster.dc) descParts.push(`**CD de conjuros** **${primaryCaster.dc}**`);
    if (primaryCaster.tradition) descParts.push(`*(${primaryCaster.tradition})*`);
    lines.push("spellcasting:");
    lines.push('  - name: "**Ataque de conjuros**"');
    lines.push(`    desc: "${descParts.join(" · ")}"`);
  }
  lines.push("```");
  lines.push("");

  // --- Habilidades ---
  lines.push("# Habilidades");
  lines.push("");
  lines.push("| Habilidad | Comp | Mod |");
  lines.push("| --- | :---: | :---: |");
  for (const sk of data.standardSkills) {
    lines.push(`| ${sk.name} | ${sk.comp} | ${sk.mod} |`);
  }
  if (data.loreSkills.length > 0) {
    lines.push("| | | |");
    for (const sk of data.loreSkills) {
      lines.push(`| ${sk.name} | ${sk.comp} | ${sk.mod} |`);
    }
  }
  lines.push("");
  lines.push('<div class="saltopagina"></div>');
  lines.push("");

  // --- Acciones y Reacciones ---
  if (data.actions.length > 0 || data.reactions.length > 0) {
    lines.push("# Acciones y Reacciones");
    lines.push("");
    for (const a of [...data.actions, ...data.reactions]) {
      const linked = linkIfExists(a.name, mechanicsIndex);
      const icon = a.action ? ` ${a.action}` : "";
      const tr = a.traits ? ` — *${a.traits}*` : "";
      lines.push(`- **${linked}**${icon}${tr}`);
    }
    lines.push("");
  }

  // --- Conjuros (si es mascota sin conjuros, omitimos la sección vacía) ---
  if (!isPet || data.spellEntries.length > 0) {
    lines.push("# Conjuros");
    lines.push("");

    const atkStr = primaryCaster?.attack || "—";
    const dcStr = primaryCaster?.dc || "—";

    lines.push("| | | | |");
    lines.push("| --- | --- | --- | --- |");
    lines.push(`| Ataque de Conjuro | **${atkStr}** | CD de conjuro | **${dcStr}** |`);
    lines.push("");

    if (data.spellEntries.length === 0) {
      lines.push("## Trucos");
      lines.push("");
      lines.push("## Conjuros de Nivel 1");
      lines.push("");
      lines.push("- [ ] ");
      lines.push("");
    } else {
      const nonFocusEntries = data.spellEntries.filter(e => !e.isFocus);
      const focusEntries = data.spellEntries.filter(e => e.isFocus);

      const cantrips = [];
      for (const entry of nonFocusEntries) {
        for (const r of entry.ranks.filter(r => r.isCantrip)) {
          cantrips.push(...r.spells);
        }
      }

      lines.push("## Trucos");
      lines.push("");
      for (const sp of cantrips) {
        const linked = linkIfExists(sp.name, mechanicsIndex);
        const icon = sp.action ? ` ${sp.action}` : "";
        const det = sp.details ? ` — ${sp.details}` : "";
        lines.push(`- ${linked}${icon}${det}`);
      }
      lines.push("");

      if (focusEntries.length > 0) {
        const fpLabel = data.focusMax > 0 ? ` *(${data.focusMax} P. de enfoque)*` : "";
        lines.push(`## Conjuros de Enfoque${fpLabel}`);
        lines.push("");
        if (data.focusMax > 0) {
          const boxes = Array.from({ length: data.focusMax }, (_, i) => `- [ ] Punto de enfoque ${i + 1}`);
          lines.push(...boxes);
          lines.push("");
        }
        for (const entry of focusEntries) {
          for (const r of entry.ranks) {
            for (const sp of r.spells) {
              const linked = linkIfExists(sp.name, mechanicsIndex);
              const icon = sp.action ? ` ${sp.action}` : "";
              const det = sp.details ? ` — ${sp.details}` : "";
              const tag = r.isCantrip ? " *(Truco de composición)*" : "";
              lines.push(`- **${linked}**${icon}${tag}${det}`);
            }
          }
        }
        lines.push("");
      }

      for (const entry of nonFocusEntries) {
        const leveledRanks = entry.ranks.filter(r => !r.isCantrip);
        for (const r of leveledRanks) {
          const rankLabel = r.rankNum !== null ? `Conjuros de Nivel ${r.rankNum}` : r.rawTitle;
          const slotsInfo = r.slotsMax !== null ? ` *(${r.slotsMax} espacios)*` : "";
          lines.push(`## ${rankLabel}${slotsInfo}`);
          lines.push("");
          for (const sp of r.spells) {
            const linked = linkIfExists(sp.name, mechanicsIndex);
            const icon = sp.action ? ` ${sp.action}` : "";
            const det = sp.details ? ` — ${sp.details}` : "";
            lines.push(`- [ ] **${linked}**${icon}${det}`);
          }
          lines.push("");
        }
      }
    }

    lines.push('<div class="saltopagina"></div>');
    lines.push("");
  }

  // --- Dotes ---
  if (data.featGroups.length > 0 || !isPet) {
    lines.push("# Dotes");
    lines.push("");
    for (const grp of data.featGroups) {
      lines.push(`### ${grp.title}`);
      for (const item of grp.items) {
        const linked = linkIfExists(item.name, mechanicsIndex);
        const icon = item.action ? ` ${item.action}` : "";
        const meta = item.meta ? ` *(${item.meta})*` : "";
        lines.push(`- **${linked}**${icon}${meta}`);
      }
      lines.push("");
    }
  }

  // --- Inventario ---
  lines.push("# Inventario");
  lines.push("");
  if (data.invSummary) {
    lines.push(data.invSummary);
    lines.push("");
  }
  for (const grp of data.invGroups) {
    if (grp.rows.length === 0) continue;
    lines.push(`### ${grp.title}`);
    lines.push("");
    lines.push("| Eq. | Objeto | Cant. | Vol. |");
    lines.push("| :-: | --- | :-: | :-: |");
    for (const r of grp.rows) {
      const linkedItem = linkIfExists(r.item, mechanicsIndex);
      lines.push(`| ${r.equipped ? "●" : ""} | ${linkedItem} | ${r.qty} | ${r.bulk} |`);
    }
    lines.push("");
  }

  // --- Compañeros (en la ficha del héroe si tiene mascotas vinculadas) ---
  if (!isPet && hasCompanions) {
    lines.push(buildCompanionSectionBlock());
    lines.push("");
  }

  // --- Descripción ---
  lines.push("# Descripción");
  lines.push("");
  if (existingMeta.descripcion) {
    lines.push(existingMeta.descripcion);
  } else {
    const bg = data.background ? ` Bagaje: ${data.background}.` : "";
    lines.push(`${data.ancestry} ${data.charClass}.${bg}`.trim());
  }
  lines.push("");

  // --- Notas GM ---
  lines.push("# Notas GM");
  lines.push("");
  lines.push(existingMeta.notasGM || "Acá van mis notas para este personaje.");
  lines.push("");

  return lines.join("\n");
}

// Asegurar que la ficha del dueño (ej. Kazmuk) tenga la sección # 🐾 Compañeros
async function ensureOwnerHasCompanionsSection(ownerName) {
  if (!ownerName) return;
  const groupFiles = app.vault
    .getMarkdownFiles()
    .filter(f => f.path.startsWith(`${GROUP_FOLDER}/`) && !f.path.startsWith(`${PETS_FOLDER}/`));
  const ownerFile = groupFiles.find(
    f => normalizeText(f.basename) === normalizeText(ownerName)
  );
  if (!ownerFile) return;

  await app.vault.process(ownerFile, content => {
    if (content.includes("# 🐾 Compañeros")) return content;
    const block = buildCompanionSectionBlock();
    const descIdx = content.search(/^#\s+Descripci[oó]n\b/m);
    if (descIdx !== -1) {
      return `${content.slice(0, descIdx).replace(/\s*$/, "")}\n\n${block}\n\n${content.slice(descIdx)}`;
    }
    return `${content.replace(/\s*$/, "")}\n\n${block}\n`;
  });
}

// Verificar si un héroe ya tiene mascotas vinculadas en 1-Grupo/Mascotas
function heroHasLinkedPets(heroName, pendingEntries = []) {
  const normHero = normalizeText(heroName);
  const petFiles = app.vault
    .getMarkdownFiles()
    .filter(f => f.path.startsWith(`${PETS_FOLDER}/`));

  for (const pf of petFiles) {
    const fm = app.metadataCache.getFileCache(pf)?.frontmatter || {};
    if (normalizeText(extractLinkTargetName(fm.dueno)) === normHero) {
      return true;
    }
  }
  for (const e of pendingEntries) {
    if (e.selected && e.isPet && normalizeText(e.ownerName) === normHero) {
      return true;
    }
  }
  return false;
}

async function syncInitiativeTracker(data, targetPath) {
  try {
    const itPlugin = app.plugins?.getPlugin?.("initiative-tracker");
    if (!itPlugin?.data?.players) return;
    const player = itPlugin.data.players.find(
      p =>
        normalizeText(p.name) === normalizeText(data.name) ||
        p.path === targetPath
    );
    if (player) {
      player.hp = data.maxhp;
      player.ac = data.ac;
      player.level = data.level;
      player.modifier = data.perception;
      if (typeof itPlugin.saveSettings === "function") {
        await itPlugin.saveSettings();
      }
    }
  } catch (_) {}
}

// Buscar si el personaje ya existe en 1-Grupo o en alguna subcarpeta (Mascotas / Fuera del Grupo / Muertos)
async function readExistingPlayerInfo(name) {
  const allGroupFiles = app.vault
    .getMarkdownFiles()
    .filter(f => f.path.startsWith(`${GROUP_FOLDER}/`));

  const existingFile = allGroupFiles.find(
    f => normalizeText(f.basename) === normalizeText(name)
  );

  if (!existingFile) {
    return {
      exists: false,
      file: null,
      folder: GROUP_FOLDER,
      targetPath: `${GROUP_FOLDER}/${name}.md`,
      isPetExisting: false,
      isArchived: false,
      ownerExisting: "",
      meta: {},
    };
  }

  const content = await app.vault.cachedRead(existingFile);
  const fm = app.metadataCache.getFileCache(existingFile)?.frontmatter || {};
  const sizeMatch = content.match(/^rare_03:\s*(.+)$/m);
  const traitMatch = content.match(/^trait_01:\s*(.+)$/m);
  const folder = existingFile.parent?.path || GROUP_FOLDER;
  const isPetExisting =
    folder === PETS_FOLDER ||
    normalizeText(fm.tipo) === "mascota" ||
    (Array.isArray(fm.tags) && fm.tags.includes("Category/Companion"));
  const isArchived = folder !== GROUP_FOLDER && !isPetExisting;

  return {
    exists: true,
    file: existingFile,
    folder,
    targetPath: existingFile.path,
    oldLevel: fm.level ?? null,
    isPetExisting,
    isArchived,
    ownerExisting: extractLinkTargetName(fm.dueno),
    hasCompanionsExisting: content.includes("# 🐾 Compañeros"),
    meta: {
      Jugador: fm.Jugador ?? "",
      image: fm.image ?? "",
      sizeTrait: sizeMatch ? sizeMatch[1].trim() : "",
      ancestryTrait: traitMatch ? traitMatch[1].trim() : "",
      descripcion: extractH1Section(content, "Descripción"),
      notasGM: extractH1Section(content, "Notas GM"),
    },
  };
}

function getHeroNames() {
  return app.vault
    .getMarkdownFiles()
    .filter(f => (f.parent?.path || "") === GROUP_FOLDER)
    .map(f => f.basename)
    .sort((a, b) => a.localeCompare(b, "es"));
}

async function ensureFolderExists(folderPath) {
  const existing = app.vault.getAbstractFileByPath(folderPath);
  if (!existing) {
    await app.vault.createFolder(folderPath);
  }
}

class FoundrySyncModal extends Modal {
  constructor(app, entries, heroNames, mechanicsIndex, onFinish) {
    super(app);
    this.entries = entries;
    this.heroNames = heroNames;
    this.mechanicsIndex = mechanicsIndex;
    this.onFinish = onFinish;
  }

  onOpen() {
    const { contentEl, modalEl } = this;
    contentEl.empty();
    modalEl.style.width = "min(760px, 94vw)";
    modalEl.style.maxWidth = "760px";

    const styleEl = contentEl.createEl("style");
    styleEl.textContent = `
      .fs-wrap { display: flex; flex-direction: column; gap: 12px; font-size: 14px; }
      .fs-title { margin: 0; font-size: 1.25em; }
      .fs-muted { color: var(--text-muted); font-size: 12px; }
      .fs-list { display: flex; flex-direction: column; gap: 8px; max-height: 400px; overflow-y: auto; }
      .fs-item { display: flex; flex-direction: column; gap: 6px; padding: 10px 12px; border-radius: 8px; border: 1px solid var(--background-modifier-border); background: var(--background-secondary); }
      .fs-item-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
      .fs-item-left { display: flex; align-items: center; gap: 8px; }
      .fs-badge { font-size: 11px; padding: 2px 8px; border-radius: 12px; font-weight: 600; }
      .fs-badge.is-update { background: rgba(78, 154, 241, 0.2); color: var(--text-accent); }
      .fs-badge.is-new { background: rgba(68, 207, 110, 0.2); color: var(--color-green); }
      .fs-badge.is-archived { background: rgba(180, 180, 180, 0.2); color: var(--text-muted); }
      .fs-extra { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
      .fs-extra input, .fs-extra select { padding: 4px 8px; border-radius: 5px; border: 1px solid var(--background-modifier-border); background: var(--background-primary); color: var(--text-normal); font-size: 13px; }
      .fs-footer { display: flex; justify-content: flex-end; gap: 8px; margin-top: 6px; }
      .fs-btn { padding: 7px 14px; border-radius: 6px; cursor: pointer; font-weight: 600; border: 1px solid var(--background-modifier-border); background: var(--background-primary); color: var(--text-normal); }
      .fs-btn.mod-cta { background: var(--interactive-accent); color: var(--text-on-accent); border-color: var(--interactive-accent); }
    `;

    const wrap = contentEl.createDiv({ cls: "fs-wrap" });
    wrap.createEl("h2", { text: "🔄 Sincronizar Grupo desde FoundryVTT", cls: "fs-title" });
    wrap.createDiv({
      text: `Leyendo "${FOUNDRY_FOLDER}/". Elegí si cada ficha es Héroe (1-Grupo) o Mascota (1-Grupo/Mascotas vinculada a su dueño). Al actualizar se conservan retrato, Jugador, Descripción y Notas GM.`,
      cls: "fs-muted",
    });

    if (this.entries.length === 0) {
      wrap.createDiv({
        text: `No se encontraron archivos .md dentro de "${FOUNDRY_FOLDER}/".`,
        cls: "fs-item",
      });
    } else {
      const list = wrap.createDiv({ cls: "fs-list" });
      const ownerListId = "fs-owners-list-" + Date.now();
      const ownerDatalist = wrap.createEl("datalist", { attr: { id: ownerListId } });
      for (const h of this.heroNames) {
        ownerDatalist.createEl("option", { value: h });
      }

      for (const entry of this.entries) {
        // Por defecto desmarcar los que están en Fuera del Grupo / Muertos para no actualizarlos sin querer
        entry.selected = !entry.existing.isArchived;
        entry.isPet = entry.existing.exists
          ? entry.existing.isPetExisting
          : looksLikePet(entry.parsed);
        entry.ownerName =
          entry.existing.ownerExisting || entry.parsed.detectedOwner || "";

        const card = list.createDiv({ cls: "fs-item" });
        const top = card.createDiv({ cls: "fs-item-top" });
        const left = top.createDiv({ cls: "fs-item-left" });

        const cb = left.createEl("input", { type: "checkbox" });
        cb.checked = entry.selected;
        cb.addEventListener("change", () => {
          entry.selected = cb.checked;
        });

        left.createEl("strong", { text: entry.parsed.name });

        let badgeText = "";
        let badgeCls = "fs-badge ";
        if (entry.existing.isArchived) {
          const folderShort = entry.existing.folder.replace(`${GROUP_FOLDER}/`, "");
          badgeText = `📦 En "${folderShort}" (Niv ${entry.existing.oldLevel ?? "?"} → ${entry.parsed.level})`;
          badgeCls += "is-archived";
        } else if (entry.existing.exists) {
          badgeText = `🔄 Actualizar (Niv ${entry.existing.oldLevel ?? "?"} → Niv ${entry.parsed.level})`;
          badgeCls += "is-update";
        } else {
          badgeText = `✨ Crear nuevo`;
          badgeCls += "is-new";
        }
        top.createSpan({ text: badgeText, cls: badgeCls });

        card.createDiv({
          text: `${entry.parsed.ancestry || "—"} · ${entry.parsed.charClass || "—"} · Nivel ${entry.parsed.level} · PG ${entry.parsed.maxhp} · CA ${entry.parsed.ac} · Perc ${formatMod(entry.parsed.perception)}`,
          cls: "fs-muted",
        });

        const extra = card.createDiv({ cls: "fs-extra" });

        // Selector de tipo (Héroe vs Mascota)
        const typeSelect = extra.createEl("select");
        const optHero = typeSelect.createEl("option", { value: "hero", text: "🧑 Héroe" });
        const optPet = typeSelect.createEl("option", { value: "pet", text: "🐾 Mascota" });
        if (entry.isPet) optPet.selected = true;
        else optHero.selected = true;

        // Campo Dueño (visible si es Mascota)
        const ownerWrap = extra.createSpan({ cls: "fs-extra" });
        ownerWrap.createSpan({ text: "Dueño:", cls: "fs-muted" });
        const ownerInput = ownerWrap.createEl("input", {
          type: "text",
          value: entry.ownerName,
          placeholder: "Ej: Kazmuk",
        });
        ownerInput.setAttribute("list", ownerListId);
        ownerInput.addEventListener("input", () => {
          entry.ownerName = ownerInput.value.trim();
        });

        // Campo Jugador (visible solo si es Héroe nuevo)
        const playerWrap = extra.createSpan({ cls: "fs-extra" });
        playerWrap.createSpan({ text: "Jugador:", cls: "fs-muted" });
        const pInput = playerWrap.createEl("input", {
          type: "text",
          value: entry.existing.meta.Jugador || "",
          placeholder: "Nombre del jugador (opc.)",
        });
        pInput.addEventListener("input", () => {
          entry.existing.meta.Jugador = pInput.value.trim();
        });

        const refreshRowFields = () => {
          ownerWrap.style.display = entry.isPet ? "inline-flex" : "none";
          playerWrap.style.display = !entry.isPet && !entry.existing.exists ? "inline-flex" : "none";
        };
        refreshRowFields();

        typeSelect.addEventListener("change", () => {
          entry.isPet = typeSelect.value === "pet";
          refreshRowFields();
        });
      }
    }

    const footer = wrap.createDiv({ cls: "fs-footer" });
    const cancelBtn = footer.createEl("button", {
      text: "Cancelar",
      cls: "fs-btn",
      type: "button",
    });
    cancelBtn.addEventListener("click", () => this.close());

    if (this.entries.length > 0) {
      const syncBtn = footer.createEl("button", {
        text: "✅ Sincronizar seleccionados",
        cls: "fs-btn mod-cta",
        type: "button",
      });
      syncBtn.addEventListener("click", async () => {
        const chosen = this.entries.filter(e => e.selected);
        if (chosen.length === 0) {
          new Notice("Seleccioná al menos un personaje para sincronizar.");
          return;
        }

        let created = 0;
        let updated = 0;
        const ownersToLink = new Set();

        for (const entry of chosen) {
          let destFolder = GROUP_FOLDER;
          if (entry.isPet) {
            destFolder = PETS_FOLDER;
            await ensureFolderExists(PETS_FOLDER);
          } else if (entry.existing.exists && entry.existing.folder !== PETS_FOLDER) {
            destFolder = entry.existing.folder;
          }

          const destPath = `${destFolder}/${entry.parsed.name}.md`;
          const hasCompanions =
            !entry.isPet &&
            (entry.existing.hasCompanionsExisting ||
              heroHasLinkedPets(entry.parsed.name, chosen));

          const rendered = renderBeemoSheet(
            entry.parsed,
            entry.existing.meta,
            this.mechanicsIndex,
            {
              isPet: entry.isPet,
              ownerName: entry.ownerName,
              hasCompanions,
            }
          );

          if (entry.existing.exists && entry.existing.file) {
            if (entry.existing.file.path !== destPath) {
              await app.fileManager.renameFile(entry.existing.file, destPath);
            }
            await app.vault.modify(entry.existing.file, rendered);
            updated++;
          } else {
            await app.vault.create(destPath, rendered);
            created++;
          }

          if (entry.isPet && entry.ownerName) {
            ownersToLink.add(entry.ownerName);
          }

          await syncInitiativeTracker(entry.parsed, destPath);
        }

        for (const ownerName of ownersToLink) {
          await ensureOwnerHasCompanionsSection(ownerName);
        }

        const summary = [];
        if (updated > 0) summary.push(`${updated} actualizado(s)`);
        if (created > 0) summary.push(`${created} creado(s)`);
        new Notice(`Foundry sincronizado: ${summary.join(", ")}.`);
        this.close();
      });
    }
  }

  onClose() {
    this.contentEl.empty();
    if (this.onFinish) this.onFinish();
  }
}

// Ejecutar sincronizador
const foundryFiles = app.vault
  .getMarkdownFiles()
  .filter(f => f.path.startsWith(`${FOUNDRY_FOLDER}/`));

const mechanicsIndex = buildMechanicsIndex();
const heroNames = getHeroNames();
const entries = [];

for (const file of foundryFiles) {
  const md = await app.vault.cachedRead(file);
  const parsed = parseFoundrySheet(md, file.basename);
  const existing = await readExistingPlayerInfo(parsed.name);
  entries.push({ file, parsed, existing });
}

await new Promise(resolve => {
  const modal = new FoundrySyncModal(app, entries, heroNames, mechanicsIndex, resolve);
  modal.open();
});
