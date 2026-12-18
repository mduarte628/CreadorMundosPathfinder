---
title: "Kazmuk"
cssclasses:
  - pf2e
tags:
  - Category/Player
name: "Kazmuk"
level: 4
hp: 62
maxhp: 62
ac: 21
modifier: 10
PercepcionPasiva: 20
char_class: "Explorador"
Jugador: ""
raza: "Enano de sangre fuerte"
image: Template_Player_Placeholder.png
---

```statblock
columns: 1
forcecolumns: true
layout: Basic Pathfinder 2e Layout
name: "Kazmuk"
level: "Nivel 4"
rare_03: [[Mediano]]
alignment: ""
trait_01: [[Enano]]
trait_02: [[Humanoide]]
modifier: 10
perception:
  - name: "**PERCEPCIÓN**"
    desc: "+10 (Experto); Visión en la oscuridad"
languages:
  - name: "**IDIOMAS**"
    desc: "común, enano"
skills:
  - name: "**CARACTERÍSTICAS**"
    desc: ""
abilityMods: [1, 4, 3, 0, 2, -1]
speed: 20 pies
ac: 21
armorclass:
  - name: "**CA🛡️**"
    desc: "21 <br> <br> __Fort__ +11, <br> __Ref__ +12, <br> __Vol__ +10"
maxhp: 62
hp: 62
health:
  - name: ""
  - name: "**PG❤️**"
    desc: "62"
attacks:
  - name: ""
  - name: "**GOLPE** `pf2:1` +1 Ballesta"
    desc: "**+11 / +6 / +1** (Ataque)\n__DAÑO__ 1d8 perforante"
  - name: "**GOLPE** `pf2:1` Ataque sin armas"
    desc: "**+10 / +6 / +2** (Ataque)\n__DAÑO__ 1d4 + 1 contundente"
  - name: "**GOLPE** `pf2:1` Daga de clan"
    desc: "**+7 / +3 / -1** (Ataque)\n__DAÑO__ 1d4 + 1 perforante"
```

# Habilidades

| Habilidad | Comp | Mod |
| --- | :---: | :---: |
| Acrobacias | EN | +10 |
| Arcanos |  | +0 |
| Artesanía |  | +0 |
| Atletismo | EN | +7 |
| Diplomacia |  | -1 |
| Engaño |  | -1 |
| Interpretación |  | -1 |
| Intimidación | EN | +5 |
| Latrocinio |  | +4 |
| Medicina |  | +2 |
| Naturaleza | EN | +8 |
| Ocultismo |  | +0 |
| Religión |  | +2 |
| Sigilo | EN | +10 |
| Sociedad |  | +0 |
| Supervivencia | EN | +8 |
| | | |
| Saber (Peletería) | EN | +6 |

<div class="saltopagina"></div>

# Acciones y Reacciones

- **[[As de la ballesta]]** `pf2:1` — *Explorador*
- **[[Perseguir presa]]** `pf2:1` — *Concentrar, Explorador*

# Conjuros

| | | | |
| --- | --- | --- | --- |
| Ataque de Conjuro | **—** | CD de conjuro | **—** |

## Trucos

## Conjuros de Nivel 1

- [ ] 

<div class="saltopagina"></div>

# Dotes

### Dote de ascendencia
- **[[Estrategia de la montaña]]** *(Nivel 1)*

### Dote de clase
- **[[As de la ballesta]]** `pf2:1` *(Nivel 1)*
- **[[Compañero animal (Explorador)]]** *(Nivel 1)*
- **[[Guardián iniciado]]** *(Nivel 1)*
- **Dedicación del arquero** *(Nivel 2)*

### Dote de habilidad
- **[[Supervisor de la fauna]]** *(Nivel 1)*
- **[[Aliados silenciosos]]** *(Nivel 2)*

### Característica de clase
- **[[Perseguir presa]]** *(Nivel 1)*
- **[[Precisión]]** *(Nivel 1)*
- **[[Ventaja del cazador]]** *(Nivel 1)*
- **Experiencia en voluntad** *(Nivel 3)*

### Otros
- **[[Daga de clan]]** *(Nivel 1)*

# Inventario

**Monedas:** 90 CP · **Volumen:** 2, 4L

### Armas

| Eq. | Objeto | Cant. | Vol. |
| :-: | --- | :-: | :-: |
| ● | +1 Ballesta | 1 | 1 |
|  | [[Daga de clan]] | 1 | L |

### Armaduras

| Eq. | Objeto | Cant. | Vol. |
| :-: | --- | :-: | :-: |
| ● | [[Armadura de cuero]] | 1 | 1 |

### Equipo y armadura

| Eq. | Objeto | Cant. | Vol. |
| :-: | --- | :-: | :-: |
|  | [[Antorcha]] | 5 | L |
|  | Odre | 1 | L |
|  | [[Pedernal y yesca]] | 1 | — |
|  | [[Ropa (clima frío)]] | 1 | L |
|  | [[Saco de dormir]] | 1 | L |
|  | [[Soga]] | 1 | L |

### Consumibles

| Eq. | Objeto | Cant. | Vol. |
| :-: | --- | :-: | :-: |
|  | [[Raciones]] | 2 | L |

### Contenedores

| Eq. | Objeto | Cant. | Vol. |
| :-: | --- | :-: | :-: |
|  | [[Mochila]] | 1 | L |

# 🐾 Compañeros

```base
properties:
  file.name:
    displayName: Compañero
  note.hp:
    displayName: PG
  note.ac:
    displayName: CA
  note.modifier:
    displayName: Percepción
views:
  - type: cards
    name: Compañeros
    filters:
      and:
        - file.folder == "1-Grupo/Mascotas"
        - list(dueno).contains(this)
    order:
      - file.name
      - hp
      - ac
    image: note.image
    cardSize: 150
    imageAspectRatio: 0.9
```

# Descripción

Enano de sangre fuerte Explorador. Bagaje: Cazador.

# Notas GM

Acá van mis notas para este personaje.
