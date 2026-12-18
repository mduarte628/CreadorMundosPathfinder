---
obsidianUIMode: preview
cssclasses:
  - wide-page
---


`BUTTON[button_region]` `BUTTON[button_hub]` `BUTTON[button_place]` `BUTTON[button_pointofinterest]` `BUTTON[button_person]` `BUTTON[button_quest]` `BUTTON[button_group]`

# 🗺️ Regiones

`BUTTON[button_region]`

```base
properties:
  file.name:
    displayName: Región
views:
  - type: cards
    name: Regiones - Tarjetas
    filters:
      and:
        - file.folder == "2-Mundo/Regiones"
    order:
      - file.name
    image: note.image
    cardSize: 160
    imageAspectRatio: 0.65
  - type: table
    name: Regiones - Tabla
    filters:
      and:
        - file.folder == "2-Mundo/Regiones"
    order:
      - file.name
    sort:
      - property: file.name
        direction: ASC
```

# 🏰 Ciudades

`BUTTON[button_hub]`

```base
properties:
  file.name:
    displayName: Ciudad
  note.portavoz:
    displayName: Portavoz
  note.MyContainer:
    displayName: Región
views:
  - type: cards
    name: Ciudades - Tarjetas
    filters:
      and:
        - file.folder == "2-Mundo/Ciudades"
    order:
      - file.name
    sort:
      - property: file.name
        direction: ASC
    image: note.image
    cardSize: 120
    imageAspectRatio: 1
  - type: table
    name: Ciudades - Tabla
    filters:
      and:
        - file.folder == "2-Mundo/Ciudades"
    order:
      - file.name
      - portavoz
      - MyContainer
    sort:
      - property: file.name
        direction: ASC
```

# ❗ Misiones

`BUTTON[button_quest]`

```base
properties:
  file.name:
    displayName: Misión
  note.questStatus:
    displayName: Estado
  note.questLocationObtained:
    displayName: Ciudad
views:
  - type: cards
    name: Misiones - Tarjetas
    filters:
      and:
        - file.folder == "2-Mundo/Misiones"
        - tags.contains("Category/Quest")
    order:
      - file.name
      - questStatus
    sort:
      - property: file.name
        direction: ASC
    image: note.image
    cardSize: 130
    imageAspectRatio: 0.8
  - type: table
    name: Misiones - Tabla
    filters:
      and:
        - file.folder == "2-Mundo/Misiones"
        - tags.contains("Category/Quest")
    order:
      - file.name
      - questStatus
      - questLocationObtained
    sort:
      - property: file.name
        direction: ASC
```

# 🧑 NPCs

`BUTTON[button_person]`

```base
properties:
  file.name:
    displayName: NPC
  note.MyContainer:
    displayName: Ubicación
views:
  - type: cards
    name: NPCs - Tarjetas
    filters:
      and:
        - file.folder == "2-Mundo/NPCs"
    order:
      - file.name
    sort:
      - property: file.name
        direction: ASC
    image: note.image
    cardSize: 110
    imageAspectRatio: 1
  - type: table
    name: NPCs - Tabla
    filters:
      and:
        - file.folder == "2-Mundo/NPCs"
    order:
      - file.name
      - MyContainer
    sort:
      - property: file.name
        direction: ASC
```

# 🏠 Ubicaciones

`BUTTON[button_place]`

```base
properties:
  file.name:
    displayName: Ubicación
  note.MyCategory:
    displayName: Categoría
  note.MyContainer:
    displayName: Ciudad
  note.dueño:
    displayName: Dueño
views:
  - type: cards
    name: Ubicaciones - Tarjetas
    filters:
      and:
        - file.folder == "2-Mundo/Ubicaciones"
    order:
      - file.name
    sort:
      - property: file.name
        direction: ASC
    image: note.image
    cardSize: 120
    imageAspectRatio: 0.85
  - type: table
    name: Ubicaciones - Tabla
    filters:
      and:
        - file.folder == "2-Mundo/Ubicaciones"
    order:
      - file.name
      - MyCategory
      - MyContainer
      - dueño
    sort:
      - property: file.name
        direction: ASC
```

# 🚩 Puntos de Interés

`BUTTON[button_pointofinterest]`

```base
properties:
  file.name:
    displayName: Punto de Interés
  note.MyCategory:
    displayName: Tipo
  note.estado:
    displayName: Estado
  note.MyContainer:
    displayName: Región / Ciudad
views:
  - type: cards
    name: Puntos de Interés - Tarjetas
    filters:
      and:
        - file.folder == "2-Mundo/Puntos de Interes"
    order:
      - file.name
    sort:
      - property: file.name
        direction: ASC
    image: note.image
    cardSize: 120
    imageAspectRatio: 0.85
  - type: table
    name: Puntos de Interés - Tabla
    filters:
      and:
        - file.folder == "2-Mundo/Puntos de Interes"
    order:
      - file.name
      - MyCategory
      - estado
      - MyContainer
    sort:
      - property: file.name
        direction: ASC
```

# ⚔️ Facciones

`BUTTON[button_group]`

```base
properties:
  file.name:
    displayName: Facción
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
    order:
      - file.name
      - relacion_grupo
    sort:
      - property: file.name
        direction: ASC
    image: note.image
    cardSize: 125
    imageAspectRatio: 0.85
  - type: table
    name: Facciones - Tabla
    filters:
      and:
        - file.folder == "2-Mundo/Facciones"
    order:
      - file.name
      - MyCategory
      - relacion_grupo
    sort:
      - property: file.name
        direction: ASC
```
