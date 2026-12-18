---
title: Pilar de cuchilla giratoria
obsidianUIMode: preview
noteType: pf2eHazard
tags:
  - mechanical
  - trap
  - pf2eHazard
  - complex
  - remaster
source: Manual de dirección
aliases:
  - "Actor.7bCLMttss2hJ0tud" 
level: 4
license: ORC
statblock: inline
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
source: "Manual de dirección"
name: "Pilar de cuchilla giratoria"
level: "Peligro 4"

trait_06: "Complex"
trait_01: [[mechanical]]
trait_02: [[trap]]
modifier: 11
sourcebook: "_Manual de dirección_"
ac: 21
armorclass:
  - name: CA
    desc: "21; <br> <br> __Fort__ +10, <br> __Ref__ +12, "
hp: 48
health:
  - name: ""
  - name: "PG"
    desc: "48, Dureza del panel: 5, PG del panel: 20 (UR 10); __Hardness__ 12; __Inmunidades__  inmunidades de objeto,  golpes críticos,  precisión"
perception:
  - name: ""
  - name: "Sigilo CD 11" 
    desc: "(entrenado) o `CD 26 Perception check` (experto) para descubrir el panel de control"
abilities_top:
  - name: ""
  - name: "Descripción"
    desc: "Un poste metálico con tres afiladas cuchillas giratorias está oculto en el suelo, conectado a placas activadoras en hasta ocho baldosas del suelo y a un panel de control oculto en un radio de 30 pies (9 m)."
abilities_mid:
  - name: ""
  - name: "Desarmar"
    desc: "`CD 21 Latrocinio` (entrenado) dos veces en el pilar o `CD 19 Latrocinio` (experto) una vez en el panel de control desactiva toda la trampa. Romper el panel de control impide que alguien inutilice la trampa utilizándolo y evita que la trampa se desactive automáticamente."
attacks:
  - name: ""

  - name: "Pilar ascendente"
    desc: "`pf2:r` (attack) **Desencadenante** Una criatura pisa una de las baldosas con trampa\n* * *\n\n**Efecto** La trampa aparece en una intersección de el tablero y asesta un Golpe de cuchilla giratoria contra una criatura adyacente (si la hay), luego tira iniciativa."

  - name: "Velocidad"
    desc: "passive 10 pies (3 m)"
  - name: "Melee"
    desc: "Cuchilla giratoria +12 () "

  - name: "Routine"
    desc: "(3 acciones) La trampa utiliza su primera acción para dar un Golpe de cuchilla giratoria contra cada criatura adyacente, su segunda acción para moverse en línea recta en una dirección aleatoria (tira 1d4 para determinar la dirección) y su tercera para asestar un Golpe de cuchilla giratoria contra cada criatura adyacente. A esta trampa no se le impone el penalizador por ataque múltiple."
  - name: "Reset"
    desc: "La trampa se desactiva y se rearma al cabo de 1 minuto."
```

