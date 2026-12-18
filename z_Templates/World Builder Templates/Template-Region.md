---
tags:
  - Category/Region
obsidianUIMode: preview
MyContainer:
image: Template_Place_Placeholder.png
---

# Mapa

<%*
let title = tp.file.title;
if (title.startsWith("Nueva Región") || title.startsWith("NuevaRegion")) {
  const input = await tp.system.prompt("Nombre de la Región");
  if (!input) {
    new Notice("No se ingresó nombre.");
    return;
  }
  title = input;
  await tp.file.rename(title);
}
const cleanId = title
  .normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-zA-Z0-9]/g, "") || "Region";
const mapId = `${cleanId}_${Date.now().toString().slice(-4)}`;

tR += [
  "```leaflet",
  `id: ${mapId}`,
  "image: [[Template_Place_Placeholder.png]]",
  "bounds: [[0,0], [720, 1280]]",
  "height: 500px",
  "width: 100%",
  "lat: 360",
  "long: 640",
  "minZoom: -5",
  "maxZoom: 1",
  "defaultZoom: -0.5",
  "zoomDelta: 0.5",
  "unit: mi",
  "scale: 0.09328358208955223",
  "recenter: false",
  "darkmode: false",
  "```"
].join("\n");
%>

# General

Descripción de la región.

**Razas Dominantes:** 
**Clima:** 
**Estaciones:** 

# Ciudades

`BUTTON[button_hub]` Crear nueva ciudad

```base
properties:
  file.name:
    displayName: Nombre
  note.portavoz:
    displayName: Portavoz
views:
  - type: cards
    name: Ciudades - Tarjetas
    filters:
      and:
        - file.folder == "2-Mundo/Ciudades"
        - list(MyContainer).contains(this)
    order:
      - file.name
    image: note.image
  - type: table
    name: Ciudades - Tabla
    filters:
      and:
        - file.folder == "2-Mundo/Ciudades"
        - list(MyContainer).contains(this)
    order:
      - file.name
      - portavoz
    sort:
      - property: file.name
        direction: ASC
    columnSize:
      file.name: 182
```

# Puntos de Interés

`BUTTON[button_pointofinterest]` Crear nuevo Punto de Interés

```base
properties:
  file.name:
    displayName: Nombre
  note.MyCategory:
    displayName: Tipo
  note.estado:
    displayName: Estado
views:
  - type: cards
    name: Puntos de Interés - Tarjetas
    filters:
      and:
        - file.folder == "2-Mundo/Puntos de Interes"
        - list(MyContainer).contains(this)
    order:
      - file.name
    image: note.image
  - type: table
    name: Puntos de Interés - Tabla
    filters:
      and:
        - file.folder == "2-Mundo/Puntos de Interes"
        - list(MyContainer).contains(this)
    order:
      - file.name
      - MyCategory
      - estado
    sort:
      - property: file.name
        direction: ASC
    columnSize:
      file.name: 182
```

# Facciones

`BUTTON[button_group]` Crear nueva Facción

```base
properties:
  file.name:
    displayName: Nombre
  note.MyCategory:
    displayName: Tipo
  note.relacion_grupo:
    displayName: Relación
views:
  - type: cards
    name: Facciones - Tarjetas
    filters:
      and:
        - file.folder == "2-Mundo/Facciones"
        - list(MyContainer).contains(this)
    order:
      - file.name
    image: note.image
  - type: table
    name: Facciones - Tabla
    filters:
      and:
        - file.folder == "2-Mundo/Facciones"
        - list(MyContainer).contains(this)
    order:
      - file.name
      - MyCategory
      - relacion_grupo
    sort:
      - property: file.name
        direction: ASC
    columnSize:
      file.name: 182
```

# Misiones

`BUTTON[button_quest]` Crear nueva Misión

```base
properties:
  file.name:
    displayName: Nombre
  note.questStatus:
    displayName: Estado
views:
  - type: cards
    name: Misiones - Tarjetas
    filters:
      and:
        - file.folder == "2-Mundo/Misiones"
        - list(MyContainer).contains(this)
    order:
      - file.name
    image: note.image
  - type: table
    name: Misiones - Tabla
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

Mis notas sobre la región.
