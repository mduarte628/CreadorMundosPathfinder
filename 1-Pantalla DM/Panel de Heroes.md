---
obsidianUIMode: preview
cssclasses:
  - wide-page
---

`BUTTON[button_player]` `BUTTON[button_sync_foundry]` `BUTTON[button_journal]`

# 👥 Grupo

```base
properties:
  file.name:
    displayName: Personaje
  note.Jugador:
    displayName: Jugador
  note.raza:
    displayName: Raza
  note.char_class:
    displayName: Clase
  note.level:
    displayName: Nivel
  note.hp:
    displayName: PG
  note.ac:
    displayName: CA
  note.modifier:
    displayName: Percepción
views:
  - type: cards
    name: Grupo - Tarjetas
    filters:
      and:
        - file.folder == "1-Grupo"
        - file.name != "Grupo"
    order:
      - file.name
      - Jugador
      - char_class
      - modifier
    sort:
      - property: file.name
        direction: ASC
    image: note.image
    cardSize: 165
    imageAspectRatio: 0.9
  - type: table
    name: Grupo - Tabla
    filters:
      and:
        - file.folder == "1-Grupo"
        - file.name != "Grupo"
    order:
      - file.name
      - Jugador
      - raza
      - char_class
      - level
      - hp
      - ac
      - modifier
    sort:
      - property: file.name
        direction: ASC
  - type: cards
    name: 📦 Fuera del Grupo
    filters:
      and:
        - file.folder == "1-Grupo/Fuera del Grupo"
    order:
      - file.name
      - Jugador
      - char_class
    sort:
      - property: file.name
        direction: ASC
    image: note.image
    cardSize: 140
    imageAspectRatio: 0.9
  - type: cards
    name: 💀 Caídos (Muertos)
    filters:
      and:
        - file.folder == "1-Grupo/Muertos"
    order:
      - file.name
      - Jugador
      - char_class
    sort:
      - property: file.name
        direction: ASC
    image: note.image
    cardSize: 140
    imageAspectRatio: 0.9
```

## 🐾 Mascotas

```base
properties:
  file.name:
    displayName: Mascota
  note.dueno:
    displayName: Dueño
  note.raza:
    displayName: Especie
  note.level:
    displayName: Nivel
  note.hp:
    displayName: PG
  note.ac:
    displayName: CA
  note.modifier:
    displayName: Percepción
views:
  - type: cards
    name: Mascotas - Tarjetas
    filters:
      and:
        - file.folder == "1-Grupo/Mascotas"
    order:
      - file.name
      - dueno
      - hp
      - ac
    sort:
      - property: file.name
        direction: ASC
    image: note.image
    cardSize: 145
    imageAspectRatio: 0.9
  - type: table
    name: Mascotas - Tabla
    filters:
      and:
        - file.folder == "1-Grupo/Mascotas"
    order:
      - file.name
      - dueno
      - raza
      - level
      - hp
      - ac
      - modifier
    sort:
      - property: file.name
        direction: ASC
```

# 📖 Sesiones

`BUTTON[button_journal]`

```base
properties:
  file.name:
    displayName: Sesión
  note.sessionDate:
    displayName: Fecha
views:
  - type: cards
    name: Sesiones - Tarjetas
    filters:
      and:
        - file.folder == "1-Diario de la campaña"
    order:
      - file.name
      - sessionDate
    sort:
      - property: file.name
        direction: DESC
    limit: 15
    image: note.image
    cardSize: 155
    imageAspectRatio: 0.65
  - type: table
    name: Sesiones - Tabla
    filters:
      and:
        - file.folder == "1-Diario de la campaña"
    order:
      - file.name
      - sessionDate
    sort:
      - property: file.name
        direction: DESC
    limit: 15
```

[[Panel del Mundo|🗺️ Ir al Panel del Mundo]]
