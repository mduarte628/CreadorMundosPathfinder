---
tags:
  - Category/Group
MyContainer: []
MyCategory:
image: Template_Place_Placeholder.png
obsidianUIMode: preview
lider:
religion:
aliados: []
enemigos: []
relacion_grupo: Desconocidos
---

<%*

// 1) Pedir nombre si la nota se creó desde el botón +Facción
let title;
if (tp.file.title.startsWith("NuevaFacción") || tp.file.title.startsWith("NewGroup")) {
  title = await tp.system.prompt("Ingresa nombre de la Facción");
  if (!title) {
    new Notice("No se ingresó nombre.");
    return;
  }
  await tp.file.rename(title);
} else {
  title = tp.file.title;
}

// 2) Buscar Regiones y Ciudades disponibles
const containerFiles = tp.app.vault.getMarkdownFiles()
  .filter(f =>
    f.path.startsWith("2-Mundo/Regiones/") ||
    f.path.startsWith("2-Mundo/Ciudades/")
  );

const placeholderLabel = "🌀 Sin Región/Ciudad seleccionada";
const placeholderPath = "__placeholder__";

// 3) Elegir Región o Ciudad principal
const choices = [placeholderLabel, ...containerFiles.map(f => f.basename)];
const values  = [placeholderPath, ...containerFiles.map(f => f.path)];
const chosenPath = await tp.system.suggester(choices, values, true);
if (!chosenPath) return;

// 4) Armar wiki-link
let wikiLink = null;
if (chosenPath !== placeholderPath) {
  const alias = chosenPath.split("/").pop().replace(/\.md$/, "");
  wikiLink = `[[${chosenPath}|${alias}]]`;
}

// 5) Guardar en frontmatter
setTimeout(() => {
  const newFile = tp.file.find_tfile(tp.file.path(true));
  if (!newFile) return;
  app.fileManager.processFrontMatter(newFile, fm => {
    fm["MyContainer"] = wikiLink ? [wikiLink] : [];
  });
}, 100);

%>

# General

**Región / Ciudad:** `INPUT[inlineListSuggester(optionQuery(#Category/Region),optionQuery(#Category/Hub)):MyContainer]`
**Tipo de Facción:** `INPUT[template-group-type][:MyCategory]`
**Líder:** `INPUT[suggester(optionQuery(#Category/People)):lider]`
**Religión / Deidad:** `INPUT[text:religion]`

# Historia

Origen, trasfondo y reputación de la facción en el mundo.

# Objetivos

> [!NOTE]+ Objetivos Públicos
> Lo que la facción muestra abiertamente y por lo que es conocida.

> [!WARNING]+ Objetivos Secretos
> Sus verdaderas intenciones o planes ocultos.

# Aliados y Enemigos

**Aliados:** `INPUT[inlineListSuggester(optionQuery(#Category/Group),optionQuery(#Category/People)):aliados]`
**Enemigos:** `INPUT[inlineListSuggester(optionQuery(#Category/Group),optionQuery(#Category/People)):enemigos]`

Notas sobre acuerdos, deudas o rivalidades activas.

# Relación con el Grupo

**Postura actual:** `INPUT[inlineSelect(option(Desconocidos), option(Los conocen), option(Vigilados), option(Perseguidos), option(Los quieren muertos), option(Aceptados), option(Los contratan), option(Aliados de confianza)):relacion_grupo]`

> [!info]+ Historial con los Personajes
> - **¿Por qué tienen esta postura?:** 
> - **Favores, contratos o represalias activas:** 
> - **Trato especial con algún personaje en particular:** 

# Miembros

`BUTTON[button_person]` Los siguientes NPCs pertenecen a esta facción.

```base
properties:
  file.name:
    displayName: Nombre
views:
  - type: cards
    name: Miembros - Cards
    filters:
      and:
        - file.folder == "2-Mundo/NPCs"
        - list(Connected_Groups).contains(this)
    order:
      - file.name
    image: note.image
  - type: table
    name: Miembros - Table
    filters:
      and:
        - file.folder == "2-Mundo/NPCs"
        - list(Connected_Groups).contains(this)
    order:
      - file.name
    sort:
      - property: file.name
    columnSize:
      file.name: 182
```

# Mis Notas

Notas del DM sobre movimientos y avances de la facción.
