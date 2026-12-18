---
tags:
  - Category/Region
obsidianUIMode: preview
MyContainer:
image: NuevaTemisira.png
---

# Mapa

```leaflet  
id: ZalkorsFerry ### Must be unique with no spaces  
image: [[NuevaTemisira.png]] ### Link to the map image file. Do not add a ! in front of the image  
bounds: [[0,0], [720, 1280]] ### Size of the map in px Height_y, Width_x. Ignore 0,0  
height: 500px ### Size of the leaflet embed in px on your screen  
width: 100% ### Size of the leaflet embed in your note  
lat: 360 ### To center the map, make this half of the map height.  
long: 640 ### To center the map, make this half of the map width.  
minZoom: -5 ### Controls how far away from the map you can zoom out. Hover over the target icon to see the current level.  
maxZoom: 1 ### Controls how far towards the map you can zoom in. Hover over the target icon to see the current level.  
defaultZoom: -0.5 ### Sets the default zoom level when the map loads. Hover over the target icon to see the current level.  
zoomDelta: 0.5 ### Adjust how much the zoom changes when you zoom in or out.  
unit: mi ### The value displayed when measuring so you know what type of unit is being measure.  
scale: 0.09328358208955223 ### Real units/px (resolution) of your map  
recenter: false  
darkmode: false ### marker
```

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
