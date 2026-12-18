---
tags:
  - Category/PointofInterest
MyContainer: []
MyCategory: Ruinas
estado: Sin explorar
obsidianUIMode: preview
image: Template_Place_Placeholder.png
mapa:
objetos: []
---

<%*

// 1) Pedir nombre del Punto de Interés
const poiName = await tp.system.prompt("Ingresa nombre del Punto de Interés", tp.file.title);
if (!poiName) return;
await tp.file.rename(poiName);

// 2) Buscar Regiones y Ciudades disponibles
const containerFiles = tp.app.vault.getMarkdownFiles()
  .filter(f =>
    f.path.startsWith("2-Mundo/Regiones/") ||
    f.path.startsWith("2-Mundo/Ciudades/")
  );

const placeholderLabel = "🌀 Sin Región/Ciudad seleccionada";
const placeholderPath = "__placeholder__";

const allChoices = [placeholderLabel, ...containerFiles.map(f => f.basename)];
const allValues  = [placeholderPath, ...containerFiles.map(f => f.path)];

// 3) Elegir Región o Ciudad contenedora
const chosenPath = await tp.system.suggester(allChoices, allValues, true);
if (!chosenPath) return;

// 4) Construir wiki-link
let wikiLink = null;
if (chosenPath !== placeholderPath) {
  const chosenAlias = chosenPath.split("/").pop().replace(/\.md$/, "");
  wikiLink = `[[${chosenPath}|${chosenAlias}]]`;
}

// 5) Guardar en frontmatter
setTimeout(() => {
  const file = tp.file.find_tfile(tp.file.path(true));
  if (!file) return;
  app.fileManager.processFrontMatter(file, fm => {
    fm["MyContainer"] = wikiLink ? [wikiLink] : [];
  });
}, 100);

%>

# General

**Región / Ciudad:** `INPUT[inlineListSuggester(optionQuery(#Category/Region),optionQuery(#Category/Hub)):MyContainer]`
**Tipo:** `INPUT[template-poi-type][:MyCategory]`
**Estado:** `INPUT[inlineSelect(option(Sin explorar), option(En exploración), option(Despejado), option(Destruido)):estado]`

Descripción breve del lugar y primera impresión al llegar.

# Mapa / Calabozo

```meta-bind
INPUT[imageSuggester:mapa]
```

# Historia y Uso Actual

> [!NOTE]+ Historia (Qué fue antaño)
> Origen del lugar: ej. un antiguo templo dedicado a cierta deidad, una torre arcana abandonada o una mina clausurada.

> [!WARNING]+ Utilidad Actual (Qué ocurre hoy)
> Quién lo ocupa y para qué se usa hoy: ej. madriguera de una tribu de Kobolds, refugio de bandidos o foco de una maldición.

# Objetos y Recompensas

**Objetos encontrables:** `INPUT[inlineListSuggester(optionQuery('"3-Manual del Jugador/Equipamiento"'),optionQuery('"3-Manual del Jugador/Equipamiento Mágico"'),allowOther):objetos]`

> [!tip]+ Recompensas Materiales
> Monedas, gemas, equipo especial, reliquias o recursos que los jugadores pueden obtener aquí.

> [!abstract]+ Desarrollo de Personaje y Conocimiento
> Qué ganan los jugadores a nivel narrativo o personal al explorar este lugar (secretos de lore, pistas de misiones, lazos con su trasfondo, aliados, reputación o decisiones clave).

# Encuentros

`BUTTON[button_encounter]`

# NPCs y Misiones Relacionadas

`BUTTON[button_person]` `BUTTON[button_quest]`

```base
properties:
  file.name:
    displayName: Nombre
views:
  - type: cards
    name: NPCs - Cards
    filters:
      and:
        - file.folder == "2-Mundo/NPCs"
        - list(MyContainer).contains(this) || list(Connected_Place).contains(this)
    order:
      - file.name
    image: note.image
  - type: table
    name: Misiones - Table
    filters:
      and:
        - file.folder == "2-Mundo/Misiones"
        - list(MyContainer).contains(this)
    order:
      - file.name
      - questStatus
    sort:
      - property: file.name
        direction: ASC
    columnSize:
      file.name: 182
```

# Mis Notas

Notas del DM, trampas, salas o eventos que pueden ocurrir al explorar este punto.
