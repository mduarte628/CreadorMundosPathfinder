---
title: Tubo De Canal De Lava
obsidianUIMode: preview
noteType: pf2eHazard
tags:
  - mechanical
  - trap
  - pf2eHazard
  - complex
source: Pathfinder Libro de reglas básicas
aliases:
  - "Actor.0F3zX7rDytDhBdKW" 
level: 10
license: OGL
statblock: inline
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
source: "Pathfinder Libro de reglas básicas"
name: "Tubo De Canal De Lava"
level: "Peligro 10"

trait_06: "Complex"
trait_01: [[mechanical]]
trait_02: [[trap]]
modifier: 19
sourcebook: "_Pathfinder Libro de reglas básicas_"
ac: 30
armorclass:
  - name: CA
    desc: "30; <br> <br> __Fort__ +20, <br> __Ref__ +16, "
hp: 48
health:
  - name: ""
  - name: "PG"
    desc: "48, destruir una puerta de canal (esto evita que ese canal se desactive y evita que la trampa se reinicie); &lt;strong&gt; Dureza del piso &lt;/strong&gt; 18; &lt;strong&gt; HP del piso &lt;/strong&gt; 72 (BT 36); __Hardness__ 12; __Inmunidades__  inmunidades de objeto,  golpes críticos,  precisión"
perception:
  - name: ""
  - name: "Sigilo CD 19" 
    desc: "(entrenado)"
abilities_top:
  - name: ""
  - name: "Descripción"
    desc: "Cuatro canales cerrados tallados en piedra permiten que la lava fluya hacia una habitación de 15 pies de altura; el piso puede retirarse para permitir que la lava endurecida caiga a una cámara debajo."
abilities_mid:
  - name: ""
  - name: "Desarmar"
    desc: "`CD 29 Latrocinio` (experto) para bloquear un canal, o `CD 31 Latrocinio` (maestro) para liberar el pestillo del piso y escapar a la cámara de abajo"
attacks:
  - name: ""

  - name: "Activación del canal"
    desc: "`pf2:r` **Desencadenante** Una criatura intenta salir de la habitación.\n* * *\n\n**Efecto** Las salidas se sellan instantáneamente y la trampa tira iniciativa."

  - name: "Routine"
    desc: "(4 acciones) La trampa pierde 1 acción por canal desactivado en cada turno. En cada acción, un canal diferente arroja lava, causando 4d6 de daño por fuego a cada criatura dentro de 10 pies del canal ( `CD 27 Reflejos` ), y aumentando la profundidad de la lava en la habitación en 1 pie (4 pies por ronda si todos los canales están activo).\n\nUna criatura que comienza su turno en lava sufre 8d6 de daño por fuego y queda inmovilizada hasta que escapa de la lava que se endurece (CD 27). La criatura podríaasfixiarse si está cubierto de lava.\n\nLa lava de la ronda anterior se endurece completamente al comienzo del turno de la trampa, elevando efectivamente el piso de la habitación. Una vez que la habitación está llena de lava, la trampa deja de realizar acciones, pero las criaturas en la habitación permanecen atrapadas hasta que el piso se abre y la trampa se reinicia."
  - name: "Reset"
    desc: "La trampa se desactiva y se reinicia después de 1 hora retirando el piso, agrietando y arrojando la lava endurecida (y cualquier criatura atrapada dentro) en la cámara. Las criaturas caen 40 pies y sufren daño por caída (normalmente 17 de daño contundente)."
```

