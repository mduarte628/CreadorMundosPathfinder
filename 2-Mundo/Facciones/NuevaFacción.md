---
tags:
  - Category/Group
MyContainer:
  - "[[2-Mundo/Regiones/Nueva Temisira.md|Nueva Temisira]]"
MyCategory:
image: Template_Place_Placeholder.png
obsidianUIMode: preview
lider:
religion:
aliados: []
enemigos: []
relacion_grupo: Desconocidos
---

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
