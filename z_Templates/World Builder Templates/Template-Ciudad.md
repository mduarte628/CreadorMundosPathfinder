---
tags:
  - Category/Hub
MyContainer:
MyCategory: Hamlet <80
obsidianUIMode: preview
image: Template_Place_Placeholder.png
portavoz:
---

<%*

// 1) Rename if title starts with "NuevaCiudad"
let title;
if (tp.file.title.startsWith("NuevaCiudad")) {
  title = await tp.system.prompt("Ingresa nombre de la Ciudad");
  if (!title) {
    new Notice("No name entered. Aborting.");
    return;
  }
  await tp.file.rename(title);
} else {
  title = tp.file.title;
}

// 2) Gather all region files under 2-Mundo/Regiones
const regionFiles = tp.app.vault.getMarkdownFiles()
  .filter(f => f.path.startsWith("2-Mundo/Regiones/"));

const placeholderLabel = "🌀 No Region Selected";
const placeholderPath = "__placeholder__";

// 3) Suggester for picking region (with placeholder)
const regionChoices = [placeholderLabel, ...regionFiles.map(f => f.basename)];
const regionValues  = [placeholderPath, ...regionFiles.map(f => f.path)];
const chosenPath    = await tp.system.suggester(regionChoices, regionValues, true);
if (!chosenPath) return;

// 4) Build wiki-link and save MyContainer into frontmatter
let wikiLink = null;
if (chosenPath !== placeholderPath) {
  const chosenAlias = chosenPath.split("/").pop().replace(/\.md$/, "");
  wikiLink = `[[${chosenAlias}]]`;
}

setTimeout(() => {
  const file = tp.file.find_tfile(tp.file.path(true));
  if (!file) return;
  app.fileManager.processFrontMatter(file, fm => {
    fm["MyContainer"] = wikiLink ? [wikiLink] : [];
  });
}, 100);

%>

# General

> [!infobox|left]
> # Escudo
> ![[Template_Place_Placeholder.png|cover hsmall]]
> ###### Stats
> Ciudad |  Calidad |
> ---|---|
> Amabilidad |  `pf2:0` |
> Servicios |  `pf2:0` |
> Comodidad |  `pf2:0` |


Descripción de la ciudad


|              |   |
| ------------ | - |
| **Portavoz** |   |
| **Milicia**  |   |
|              |   |


<br>
<br>
<br>

# Ubicaciones

`BUTTON[button_place]` 

```base
properties:
  file.name:
    displayName: Nombre
  note.MyCategory:
    displayName: Categoria
  note.dueño:
    displayName: Dueño
views:
  - type: table
    name: Ubicaciones
    filters:
      and:
        - file.folder == "2-Mundo/Ubicaciones"
        - list(MyContainer).contains(this)
    order:
      - file.name
      - MyCategory
	  - dueño  
    image: note.image
  - type: table
    name: Region - Table
    filters:
      and:
        - file.folder == "2-Mundo/Ubicaciones"
        - list(MyContainer).contains(this)
    order:
      - file.name
      - MyContainer
      - dueño 
    sort:
      - property: file.name
        direction: ASC
    columnSize:
      file.name: 182

```


# NPCs

`BUTTON[button_person]` Lista de los NPC mas importantes.

```base
filters:
  and:
    - file.inFolder("2-Mundo/NPCs")
formulas:
  LinkedViaPlace: |
    list(MyContainer)                                          
      .filter( file(value)                                     
               && list(file(value).properties.MyContainer)     
                    .contains(this) )                          
      .length > 0
  PlacesForThis: |
    list(MyContainer)
      .filter( file(value)
               && list(file(value).properties.MyContainer).contains(this) )
      .map( link(value, file(value).name) )
properties:
  file.name:
    displayName: Person
views:
  - type: cards
    name: Personas conectadas a la Región
    filters:
      or:
        - formula.LinkedViaPlace
        - list(MyContainer).contains(this)
    order:
      - file.name

    image: note.image
  - type: table
    name: View

```

# Misiones

`BUTTON[button_quest]` 

```base
properties:
  file.name:
    displayName: Nombre
  note.MyCategory:
    displayName: Categoria
  note.dueño:
    displayName: Dueño
views:
  - type: table
    name: Ubicaciones
    filters:
      and:
        - file.folder == "2-Mundo/Misiones"
        - list(MyContainer).contains(this)
    order:
      - file.name
      - MyCategory
	  - dueño  
    image: note.image
  - type: table
    name: Region - Table
    filters:
      and:
        - file.folder == "2-Mundo/Misiones"
        - list(MyContainer).contains(this)
    order:
      - file.name
      - MyContainer
      - dueño 
    sort:
      - property: file.name
        direction: ASC
    columnSize:
      file.name: 182

```

# Mis Notas

Mis notas

# Viaje

| Hacia   | Tiempo de viaje |
| ------- | --------------- |
| Ciudad  | Horas           |
| Ciudad2 | Horas           |
