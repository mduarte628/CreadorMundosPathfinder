---
tags:
  - Category/Place
MyContainer: "[[2-Mundo/Ciudades/Puerto Blanco.md|Puerto Blanco]]"
MyCategory: Descanso
obsidianUIMode: preview
image: Template_Place_Placeholder.png
dueño: "[[Marta Peskryk]]"
---


# General

**Ciudad:** `INPUT[suggester(optionQuery(#Category/Hub)):MyContainer]`

**Seleccione Categoría:** `INPUT[template-place-category][:MyCategory]`

*Posada*
El Lado Oeste es donde la mayoría de los visitantes de la villa se alojan. Lo que parece desde el exterior como casas separadas resulta ser una estructura única con habitaciones conectadas por pasajes subterráneos, con acogedores alojamientos en la bodega. La posadera es Marta Peskryk , una adolescente delgada como un sauce que pasa gran parte de su tiempo cuidando de su padre postrado en cama, Clyde, un pescador retirado y no combatiente. Mientras realiza sus tareas diarias, Marta canta la siguiente canción para sí misma.

>

Si se le pregunta sobre la canción, Marta relatará la siguiente historia. Hace cincuenta años, una misteriosa mujer con una capa roja forrada de piel se detuvo en el Lado Este en su camino a Bosque Solitario. Debido a que la mujer estaba sola y asustada, los posaderos, un par de aventureros retirados que resultaron ser los abuelos de Marta, trataron de consolarla. La mujer les dio un anillo como pago por su hospitalidad. Poco después, un viento aullante irrumpió en la posada y arrojó a la mujer como una muñeca de trapo. Los posaderos intervinieron, dando a la mujer tiempo para escapar. El viento malvado golpeó a los abuelos de Marta dejándolos inconscientes antes de reanudar su cacería. Esa fue la última vez que alguien vio a la mujer.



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

> [!tip]+ Tesoro
> Marta lleva el anillo de la misteriosa mujer (que ha heredado) alrededor de su cuello en una cadena. Es un anillo de calor, y Marta se separará de él sólo si puede estar convencida de que puede ayudar a poner fin a la maldición invernal que amenaza al Valle del Viento Helado.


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
