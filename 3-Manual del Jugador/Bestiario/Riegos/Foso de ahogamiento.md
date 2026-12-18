---
title: Foso de ahogamiento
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
  - "Actor.ohyrivFko6GsBkMj" 
level: 3
license: ORC
statblock: inline
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
source: "Manual de dirección"
name: "Foso de ahogamiento"
level: "Peligro 3"

trait_06: "Complex"
trait_01: [[mechanical]]
trait_02: [[trap]]
modifier: 10
sourcebook: "_Manual de dirección_"
ac: 19
armorclass:
  - name: CA
    desc: "19; <br> <br> __Fort__ +8, <br> __Ref__ +5, "
hp: 60
health:
  - name: ""
  - name: "PG"
    desc: "60, Dureza del surtidor 8, surtidor PG 32 (UR 16); __Hardness__ 15; __Inmunidades__  inmunidades de objeto,  golpes críticos,  precisión"
perception:
  - name: ""
  - name: "Sigilo CD 10" 
    desc: "(entrenado); `CD 22 Perception check` (experto) para darse cuenta de los surtidores de agua una vez abierto el foso"
abilities_top:
  - name: ""
  - name: "Descripción"
    desc: "Una trampilla cubre un foso de 10 pies (3 m) cuadrados que mide 30 pies (9 m) de profundidad y tiene 5 pies (1,5 m) de agua en el fondo. Cuatro surtidores de agua en las paredes conectan con depósitos de agua escondidos. Cada surtidor de agua sale de una pared diferente, a 6 pulgadas (15 cm) de la parte superior del foso."
abilities_mid:
  - name: ""
  - name: "Desarmar"
    desc: "`CD 18 Latrocinio` (entrenado) para sellar cada surtidor de agua, Latrocinio CD 22 (entrenado) para abrir la trampilla o Atletismo CD 22 para Abrir por la fuerza la trampilla."
attacks:
  - name: ""

  - name: "Trampilla"
    desc: "`pf2:r` **Desencadenante** Una criatura pisa la trampilla\n* * *\n\n**Efecto** La criatura desencadenante cae y sufre daño por caída, reducido en 5 pies (1,5 m) por caer al agua (normalmente 12 daño contundente). Una criatura puede [[Acciones/Agarrarse a un saliente|Agarrarse a un saliente]] para evitar caer. La trampilla se cierra de golpe y el riesgo tira iniciativa."

  - name: "Routine"
    desc: "(4 acciones) La trampa pierde 1 acción cada turno por cada surtidor de agua inutilizado. En cada una de las acciones de la trampa, un surtidor vierte agua, aumentando la profundidad del agua en 5 pies (1,5 m). Una vez el foso está lleno de agua, deja de usar acciones, pero las criaturas en su interior empiezan a ahogarse."
  - name: "Reset"
    desc: "La trampa se puede rearmar si la puerta se vuelve a abrir manualmente y se rellenan los depósitos de agua; se puede rearmar sin vaciar el foso, pero al hacerlo pierde eficacia."
```

