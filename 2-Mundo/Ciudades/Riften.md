---
tags:
  - Category/Hub
MyContainer:
  - "[[Nueva Temisira]]"
MyCategory: Hamlet <80
obsidianUIMode: preview
image: RiftenEscudo.png
portavoz:
---

# General

> [!infobox|left]
> # Escudo
> ![[RiftenEscudo.png|cover hsmall]]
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

| Hacia                 | Tiempo de viaje                    |
| --------------------- | ---------------------------------- |
| [[Targos]]            | 2 Horas por Agua [[Bote de remos]] |
| [[Puerto Blanco]]     | 3 Horas por Agua                   |
| [[Bosque Susurrante]] | 3 Horas por Agua                   |
