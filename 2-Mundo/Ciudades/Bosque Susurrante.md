---
tags:
  - Category/Hub
MyContainer:
  - "[[Nueva Temisira]]"
MyCategory: Hamlet <80
obsidianUIMode: preview
image: BosquesuSurranteEscudo.png
portavoz: Nimsy Huddle
---

# General

> [!infobox|left]
> # Escudo
> ![[BosquesuSurranteEscudo.png|cover hsmall]]
> ###### Stats
> Ciudad |  Calidad |
> ---|---|
> Amabilidad |  `pf2:0` |
> Servicios |  `pf2:0` |
> Comodidad |  `pf2:0` |


[[Bosque Susurrante]] es un conjunto de varios pueblitos y asentamientos, alrededor de todo el bosque. Consta de varias posadas y tabernas en las afueras del bosque, algunos refugios de caza dentro del bosque, esta ciudad se dedica principalmente a la tala y la caza.

Los jugadores llegaron y conocieron la [[Posada del Orco Tuerto]] y a su dueño [[Grog]].

Con el objetivo de cruzar el bosque reunen informacion en el pueblo y descubren que el Bosque está siendo atacado por un Alce Blanco Gigante.
Antes de partir, hacen una parada en [[Trampas de Erasil]] donde compran algunas trampas de oso, y conocen [[Adir Duffield]] quien les pide que busquen a su hijo [[Riley Duffield]] que se llevó su arco con intenciones de cazar al Alce. 

Los jugadores entran al bosque, conocen a [[Riley Duffield]] quien estaba siendo atacado por un grupo de Goblins, para luego encontrarse de frente con el Alce, tras varios dias siguiendo al Alce, llegan a una Ruinas de un templo.

Ravisin una bruja, está llevando a cabo un ritual con el cadáver del espíritu del bosque, para revivir a uno de los hijos de Auril.
Los jugadores logran vencer al alce y a la bruja, y detienen el Ritual (o eso es lo creen).


|              |                           |
| ------------ | ------------------------- |
| **Portavoz** | Nimsy Huddle              |
| **Milicia**  | 50 soldados y 4 veteranos |
|              |                           |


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

"_Lo primero que sienten no es el frío del bosque, sino un calor pesado bajo mantas gruesas de lana y el olor a caldo de cebolla y pan horneado. Les duele cada músculo del cuerpo como si hubieran cargado piedras durante una semana, y tienen la lengua pegada al paladar._

_Al abrir los ojos, reconocen las vigas de madera de la posada. El sol de la mañana entra por la ventana. A los pies de la cama, el oso levanta la cabeza, suelta un bufido bajo al ver que te mueves y vuelve a apoyar el hocico sobre sus patas. Junto a la mesa, el mediano está terminando de comer un trozo de pan mientras limpia sus botas._

_—Por fin —dice, soltando el pan con una sonrisa cansada—. Pensé que no iban a despertar nunca. Llevan tres días enteros durmiendo como piedras desde que se desplomaron en medio del bosque. Tuvieron suerte de que el Camino Real ya estuviera abierto; una caravana nos levantó a mitad de camino._"

# Viaje

| Hacia             | Tiempo de viaje | Millas |
| ----------------- | --------------- | ------ |
| [[Puerto Blanco]] | 1 Hora          | 1      |
