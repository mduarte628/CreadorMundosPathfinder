---
tags:
  - Category/Place
MyContainer:
MyCategory:
obsidianUIMode: preview
image: Template_Place_Placeholder.png
dueño:
---

<%*

// 1) Prompt for Place name
const title = await tp.system.prompt("Enter Place Name", tp.file.title);
if (!title) return;
await tp.file.rename(title);

// 2) Gather all container notes from 2-Mundo/Ciudades
const containerFiles = tp.app.vault.getMarkdownFiles()
  .filter(f => f.path.startsWith("2-Mundo/Ciudades/"));

const placeholderLabel = "🌀 No Hub Selected";
const placeholderPath = "__placeholder__";

// 3) Build suggester options
const containerChoices = [placeholderLabel, ...containerFiles.map(f => f.basename)];
const containerValues  = [placeholderPath, ...containerFiles.map(f => f.path)];
const chosenPath       = await tp.system.suggester(containerChoices, containerValues, true);
if (!chosenPath) return;

// 4) Build wiki-link or fallback
let wikiLink = null;
if (chosenPath !== placeholderPath) {
  const alias = chosenPath.split("/").pop().replace(/\.md$/, "");
  wikiLink = `[[${chosenPath}|${alias}]]`;
}

// 5) Pick a category from your list
const categoryOptions = [
  "Comercial",
  "Agricultura",
  "Militar",
  "Filosofía",
  "Industrial",
  "Descanso",
  "Gobierno"
];
const chosenCat = await tp.system.suggester(categoryOptions, categoryOptions, true);
if (!chosenCat) return;

// 6) Write to frontmatter
setTimeout(() => {
  const file = tp.file.find_tfile(tp.file.path(true));
  if (!file) return;
  app.fileManager.processFrontMatter(file, fm => {
    fm["MyContainer"] = wikiLink ?? "None";
    fm["MyCategory"]  = chosenCat;
  });
}, 100);

%>

# General

**Ciudad:** `INPUT[suggester(optionQuery(#Category/Hub)):MyContainer]`

**Seleccione Categoría:** `INPUT[template-place-category][:MyCategory]`

Descripción de esta ubicación.

# NPCs

`BUTTON[button_person]`  Los siguientes NPC están conectados a esta ubicación.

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
        - list(Connected_Place).contains(this) || list(MyContainer).contains(this)
    order:
      - file.name
    image: note.image
  - type: table
    name: NPC - Table
    filters:
      and:
        - file.folder == "2-Mundo/NPCs"
        - list(Connected_Place).contains(this) || list(MyContainer).contains(this)
    order:
      - file.name
    sort:
      - property: file.name
    columnSize:
      file.name: 182
```

# Mis Notas

Mis notas sobre esta ubicación


# Tienda

Los siguientes artículos están disponibles para su compra.

| Productos                      | Costo |
| ------------------------------ | :---: |
| Jarra de Grog                  |  1pc  |
| Tazón de Té Caliente           | 2 pc  |
| Pescado frito del día anterior |  1pc  |
| Pesca del día                  |  3pc  |

# Servicios

Servicios que se ofrecen

| Servicio                            | Costo |
| ----------------------------------- | :---: |
| Manta en el suelo                   | 3 pc  |
| Cama                                | 5 pc  |
| Habitacion con cama cofre y candado | 10 pc |

# Rumores

`dice: [[Rumores en Nueva Temisira]]^Rumoresd10]]`

`dice: [[Rumores en Nueva Temisira]]^Rumoresd10]]`
