---
tags:
  - Category/Place
MyContainer: "[[2-Mundo/Ciudades/Puerto Blanco.md|Puerto Blanco]]"
MyCategory: Comercial
obsidianUIMode: preview
image: Template_Place_Placeholder.png
dueño: "[[Vernon Braig]]"
---



# General

**Ciudad:** `INPUT[suggester(optionQuery(#Category/Hub)):MyContainer]`

**Seleccione Categoría:** `INPUT[template-place-category][:MyCategory]`

Los pescadores de Puerto Blanco suelen terminar sus días aquí, sentados en bancos cerca de una de las largas chimeneas del edificio para calentar sus pies mientras llenan sus vientres con sopa especiada. Hermosas obras de talla de marfil están colgadas en las paredes.
En esas noches, las chimeneas de la Almeja Azul se llenan de carne asada, y los clientes se quedan hasta más tarde y cantan más fuerte, disfrutando de los buenos momentos mientras duran.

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
