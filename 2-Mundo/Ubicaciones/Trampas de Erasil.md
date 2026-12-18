---
tags:
  - Category/Place
MyContainer: "[[2-Mundo/Ciudades/Bosque Susurrante.md|Bosque Susurrante]]"
MyCategory: Comercial
obsidianUIMode: preview
image: Template_Place_Placeholder.png
dueño: Adir
---


# General

**Ciudad:** `INPUT[suggester(optionQuery(#Category/Hub)):MyContainer]`

**Seleccione Categoría:** `INPUT[template-place-category][:MyCategory]`

Descripción:

En la tienda se pueden ver todo tipo de pieles colgadas de las paredes, algo de cuero, cuernos, pezuñas y objetos artesanales creados con ellos, sus artículos de caza son viejos pero su asesoría es lo que vale la pena.

Detrás del mostrador se pueden ver trampas, sogas, flechas, algunas lanzas. pero lo que mas llama la atención es un arco colgado tras el mostrador, con detalles de Marfil por todo el cuadro.

Dueños:

Una ex cazadora llamada Valim Duffield,  hoy a sus casi 90 años de edad, dejo a cargo de su tienda a sus 2 nietos: Adir y Riley.
Riley se encarga mayormente de la tienda y los clientes, mientras que Adir es la a quien le piden consejos de caza, pesca, trampas y supervivencia en general.

# NPCs

`BUTTON[button_person]`  Los siguientes NPC están conectados a esta ubicación.

```base
properties:
  file.name:
    displayName: Nombre
views:
  - type: cards
    name: NPC - Cards
    filters:
      and:
        - file.folder == "2-Mundo/NPCs"
        - list(Connected_Place).contains(this) || list(MyContainer).contains(this)
    order:
      - file.name
    image: note.image
  - type: table
    name: NPC - Table
    filters:
      and:
        - file.folder == "2-Mundo/NPCs"
        - list(Connected_Place).contains(this) || list(MyContainer).contains(this)
    order:
      - file.name
    sort:
      - property: file.name
    columnSize:
      file.name: 182
```

# Mis Notas

Mis notas cobre esta ubicación


# Tienda

Los siguientes artículos están disponibles para su compra.

| Productos                      | Costo |
| ------------------------------ | :---: |
| Jarra de Grog                  |  1pc  |
| Tazón de Té Caliente           | 2 pc  |
| Pescado frito del día anterior |  1pc  |
| Pesca del día                  |  3pc  |

# Servicios

Servicios que se ofrecen

| Servicio                            | Costo |
| ----------------------------------- | :---: |
| Manta en el suelo                   | 3 pc  |
| Cama                                | 5 pc  |
| Habitacion con cama cofre y candado | 10 pc |

# Rumores

`dice: [[Rumores en Nueva Temisira]]^Rumoresd10]]`

`dice: [[Rumores en Nueva Temisira]]^Rumoresd10]]`
