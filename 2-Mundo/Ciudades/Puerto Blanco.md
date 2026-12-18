---
tags:
  - Category/Hub
MyContainer:
  - "[[Nueva Temisira]]"
MyCategory: Hamlet <80
obsidianUIMode: preview
image: PuertoBlancoEscudo.png
portavoz: "[[Lance Brown]]"
---

# General

> [!infobox|left]
> # Escudo
> ![[PuertoBlancoEscudo.png|cover hsmall]]
> ###### Stats
> Ciudad |  Calidad |
> ---|---|
> Amabilidad |  `pf2:3` |
> Servicios |  `pf2:2` |
> Comodidad |  `pf2:3` |


Fundada por unos colonos provenientes de Sur que apreciaban la belleza, Puerto Blanco es ampliamente considerada como la ciudad más pintoresca de todo Nueva Temisira, extendiéndose desde la costa del Mar Oscuro y bordeada por el norte y el oeste por altos pinos. Sus edificios muestran tallas en la madera de magos, guerreros, y cazadores, con expresiones sonrientes y heroicas.
Para la mayoría de los visitantes, el encanto de la ciudad se disipa tan pronto como sienten la pobreza del lugar, los olores, el descuido, la posibilidad de que te maten por unas monedas de cobre, solía ser una ciudad hermosa y prospera, pero hoy toda esa prosperidad solo se puede encontrar en Bryn Shander, Puerto Este y Caer-Dineval. Puerto Blanco fue construida en el camino de este terrible vendaval, que continúa mucho más allá de la villa hasta azotar a los pescadores que faenan en la mitad sur del lago. Además de los pescadores, carpinteros de ribera y tallistas de marfil, Puerto Blanco es el hogar de mineros que extraen carbón y hierro de un complejo de cavernas situado en una colina baja al norte y al este del asentamiento.


|              |                                                                 |
| ------------ | --------------------------------------------------------------- |
| **Portavoz** | [[Lance Brown]]                                                 |
| **Milicia**  | 50 [[Guardia\|Soldados]] 4 [[Soldado de infantería\|Veteranos]] |
|              |                                                                 |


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
Mirtle Camarera, Mediana. Ojos violetas, pelo castaño, con un mechon de pelo blanco, Blaquinta.

# Viaje

| Hacia                 | Tiempo de viaje |
| --------------------- | --------------- |
| [[Bosque Susurrante]] | 1 Hora          |
| [[Targos]]            | 2 Horas         |


