---
tags:
  - Category/Quest
MyContainer: []
MyCategory:
image: Template_Quest_Placeholder.png
obsidianUIMode: preview
questObtained:
questStatus: Not Started
questGiver:
questLocationObtained:
questSessionObtained:
questNotes:
questLootAvail:
questLookEarned:
NoteIcon: quest
---
<%*

// 1) Prompt for Quest name
const questName = await tp.system.prompt("Ingresa nombre de la Misión", tp.file.title);
if (!questName) return;
await tp.file.rename(questName);

// 2) Gather region & city notes
const containerFiles = tp.app.vault.getMarkdownFiles()
  .filter(f =>
    f.path.startsWith("2-Mundo/Regiones/") ||
    f.path.startsWith("2-Mundo/Ciudades/")
  );

const placeholderLabel = "🌀 Sin Región/Ciudad seleccionada";
const placeholderPath = "__placeholder__";

// 3) Prompt to choose a container region or city
const choices = [placeholderLabel, ...containerFiles.map(f => f.basename)];
const values  = [placeholderPath, ...containerFiles.map(f => f.path)];
const chosenPath = await tp.system.suggester(choices, values, true);
if (!chosenPath) return;

// 4) Build wiki-link or fallback
let containerLink = null;
if (chosenPath !== placeholderPath) {
  const alias = chosenPath.split("/").pop().replace(/\.md$/, "");
  containerLink = `[[${chosenPath}|${alias}]]`;
}

// 5) Write into frontmatter
setTimeout(() => {
  const file = tp.file.find_tfile(tp.file.path(true));
  if (!file) return;
  app.fileManager.processFrontMatter(file, fm => {
    fm["MyContainer"] = containerLink ? [containerLink] : [];
  });
}, 100);

%>

# Detalles

**Región / Ubicación:** `INPUT[inlineListSuggester(optionQuery(#Category/Region),optionQuery(#Category/Hub),optionQuery(#Category/Place),optionQuery(#Category/PointofInterest)):MyContainer]`
**Fecha de Encargo:** `INPUT[datePicker:questObtained]`
**Estado:** `INPUT[inlineSelect(option(Not Started), option(In Progress), option(Complete)):questStatus]`
**NPC que da la misión:** `INPUT[suggester(optionQuery(#Category/People)):questGiver]`
**Ciudad donde se obtiene:** `INPUT[suggester(optionQuery(#Category/Hub)):questLocationObtained]`
**Nº de Sesión en que la obtienen:** `INPUT[suggester(optionQuery(#Category/Journal)):questSessionObtained]`
**Recompensa:** `INPUT[suggester(optionQuery(#item)):questLootAvail]`

# Objetivos

- [ ] Obtener la misión
- [ ] Objetivo 1
- [ ] Objetivo 2
- [ ] Completar la misión y recibir la recompensa

# Historia

Desarrollo de la misión, gancho inicial y escenas principales.

> [!tip]+ Tesoro
> Botín o recompensa encontrada durante la misión.

# Encuentros

`BUTTON[button_encounter]`

# NPCs Involucrados

`BUTTON[button_person]` Las siguientes personas están asociadas a la misión.

```base
properties:
  file.name:
    displayName: Nombre
views:
  - type: cards
    name: NPC - Cards
    filters:
      and:
        - file.folder == "2-Mundo/NPCs"
        - list(Connected_Quests).contains(this)
    order:
      - file.name
    image: note.image
  - type: table
    name: NPC - Table
    filters:
      and:
        - file.folder == "2-Mundo/NPCs"
        - list(Connected_Quests).contains(this)
    order:
      - file.name
    sort:
      - property: file.name
    columnSize:
      file.name: 182
```

# Mis Notas

Notas del DM e ideas/planificación de los jugadores.
