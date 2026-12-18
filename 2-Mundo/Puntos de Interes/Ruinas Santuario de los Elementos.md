---
tags:
  - Category/PointofInterest
MyContainer:
  - "[[2-Mundo/Ciudades/Bosque Susurrante.md|Bosque Susurrante]]"
MyCategory: Ruinas
estado: Despejado
obsidianUIMode: preview
image: Template_Place_Placeholder.png
mapa:
objetos: []
---



# General

**Región / Ciudad:** `INPUT[inlineListSuggester(optionQuery(#Category/Region),optionQuery(#Category/Hub)):MyContainer]`
**Tipo:** `INPUT[template-poi-type][:MyCategory]`
**Estado:** `INPUT[inlineSelect(option(Sin explorar), option(En exploración), option(Despejado), option(Destruido)):estado]`

Descripción breve del lugar y primera impresión al llegar.

# Mapa / Calabozo

```meta-bind
INPUT[imageSuggester:mapa]
```

# Historia y Uso Actual

> [!NOTE]+ Historia (Qué fue antaño)
> Origen del lugar: ej. un antiguo templo dedicado a cierta deidad, una torre arcana abandonada o una mina clausurada.

> [!WARNING]+ Utilidad Actual (Qué ocurre hoy)
> Quién lo ocupa y para qué se usa hoy: ej. madriguera de una tribu de Kobolds, refugio de bandidos o foco de una maldición.

# Objetos y Recompensas

**Objetos encontrables:** `INPUT[inlineListSuggester(optionQuery('"3-Manual del Jugador/Equipamiento"'),optionQuery('"3-Manual del Jugador/Equipamiento Mágico"'),allowOther):objetos]`

> [!tip]+ Recompensas Materiales
> Monedas, gemas, equipo especial, reliquias o recursos que los jugadores pueden obtener aquí.

> [!abstract]+ Desarrollo de Personaje y Conocimiento
> Qué ganan los jugadores a nivel narrativo o personal al explorar este lugar (secretos de lore, pistas de misiones, lazos con su trasfondo, aliados, reputación o decisiones clave).

# Encuentros

`BUTTON[button_encounter]`

# NPCs y Misiones Relacionadas

`BUTTON[button_person]` `BUTTON[button_quest]`

```base
properties:
  file.name:
    displayName: Nombre
views:
  - type: cards
    name: NPCs - Cards
    filters:
      and:
        - file.folder == "2-Mundo/NPCs"
        - list(MyContainer).contains(this) || list(Connected_Place).contains(this)
    order:
      - file.name
    image: note.image
  - type: table
    name: Misiones - Table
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

Notas del DM, trampas, salas o eventos que pueden ocurrir al explorar este punto.
