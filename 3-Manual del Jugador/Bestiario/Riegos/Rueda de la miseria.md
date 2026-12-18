---
title: Rueda de la miseria
obsidianUIMode: preview
noteType: pf2eHazard
tags:
  - magical
  - mechanical
  - trap
  - pf2eHazard
  - complex
  - remaster
source: Manual de dirección
aliases:
  - "Actor.QVC2PhueAZgp2PEr" 
level: 6
license: ORC
statblock: inline
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
source: "Manual de dirección"
name: "Rueda de la miseria"
level: "Peligro 6"

trait_06: "Complex"
trait_01: [[magical]]
trait_02: [[mechanical]]
trait_03: [[trap]]
modifier: 16
sourcebook: "_Manual de dirección_"
ac: 24
armorclass:
  - name: CA
    desc: "24; <br> <br> __Fort__ +15, <br> __Ref__ +13, "
hp: 56
health:
  - name: ""
  - name: "PG"
    desc: "56; __Hardness__ 14; __Inmunidades__  inmunidades de objeto,  golpes críticos,  precisión"
perception:
  - name: ""
  - name: "Sigilo CD 16" 
    desc: "(experto) para detectar el sensor mágico; descubrir la rueda tiene una CD de 0"
abilities_top:
  - name: ""
  - name: "Descripción"
    desc: "Una rueda ornamentada incrustada en una pared (dividida en seis segmentos con runas de colores en cada uno) está controlada por un sensor mágico que detecta cualquier criatura en un radio de 100 pies (30 m) delante de ella."
abilities_mid:
  - name: ""
  - name: "Desarmar"
    desc: "`CD 26 Latrocinio` (experto) en la rueda para que deje de girar, `CD 22 Latrocinio` (maestro) para borrar cada runa o [[Conjuros/Disipar magia|Disipar magia]] (4.º rango; contrarrestar CD 22) para contrarrestar cada runa."
attacks:
  - name: ""

  - name: "Giro de la rueda"
    desc: "`pf2:r` **Desencadenante** Una criatura entra en el área de detección del sensor.\n* * *\n\n**Efecto** La rueda comienza a girar y tira iniciativa."

  - name: "Routine"
    desc: "(2 acciones) En su iniciativa, la trampa utiliza su primera acción para girar, luego se detiene. Tira 1d6 para determinar qué segmento está en lo alto cuando la rueda deja de girar. La rueda usa su segunda acción para replicar el conjuro indicado para ese segmento (3.er rango, CD 24, modificador al ataque de conjuros +14). El objetivo de este conjuro se centra en la criatura más cercana del área, o la incluye. Esto aumenta el alcance del conjuro a 100 pies (30 m) si es necesario. Cualquier conjuro lanzado por esta trampa es arcano.\n\n**1** [[Conjuros/Dormir|Dormir]]\n\n**2** [[Conjuros/Paralizar|Paralizar]]\n\n**3** [[Conjuros/Relámpago|Relámpago]] (línea de 100 pies {30 m])\n\n**4** [[Conjuros/Ceguera|Ceguera]]\n\n**5** [[Conjuros/Explosión cáustica|Explosión cáustica]]\n\n**6** [[Conjuros/Debilitar|Debilidad]]"
  - name: "Reset"
    desc: "La trampa se desactiva y se rearma si transcurre 1 minuto sin que ninguna criatura se mueva dentro del alcance de su sensor."
```

