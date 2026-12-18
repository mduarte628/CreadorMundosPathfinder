---
title: Arenas movedizas
obsidianUIMode: preview
noteType: pf2eHazard
tags:
  - environmental
  - pf2eHazard
  - complex
  - remaster
source: Manual de dirección
aliases:
  - "Actor.q7XU1lt3ifNaAp2f" 
level: 3
license: ORC
statblock: inline
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
source: "Manual de dirección"
name: "Arenas movedizas"
level: "Peligro 3"

trait_06: "Complex"
trait_01: [[environmental]]
modifier: 12
sourcebook: "_Manual de dirección_"
ac: 10
armorclass:
  - name: CA
    desc: "10; "
hp: 0
health:
  - name: ""
  - name: "PG"
    desc: "0; __Inmunidades__  inmunidades de objeto"
perception:
  - name: ""
  - name: "Sigilo CD 12" 
    desc: "(entrenado) (o -10 y sin competencia mínima si la superficie está alterada)"
abilities_top:
  - name: ""
  - name: "Descripción"
    desc: "Una zona de agua y arena de 15 pies (4,5 m) de ancho intenta sumergir a las criaturas que la pisan."
abilities_mid:
  - name: ""
  - name: "Desarmar"
    desc: "`CD 18 Survival check` (entrenado) para perturbar la superficie."
attacks:
  - name: ""

  - name: "Hundir"
    desc: "`pf2:0` **Desencadenante** Una criatura Enorme o más pequeña pisa las arenas movedizas\n* * *\n\n**Efecto** La criatura desencadenante se hunde hasta la cintura. Las arenas movedizas tiran iniciativa si aún no lo han hecho."

  - name: "Routine"
    desc: "(1 acción) En su iniciativa, las arenas movedizas tiran hacia abajo de cualquier criatura que se encuentra en su interior. Una criatura que estaba sumergida hasta la cintura pasa a estar sumergida hasta el cuello y una criatura que estaba sumergida hasta el cuello es arrastrada hacia abajo y tiene que contener la respiración para evitar la asfixia.\n\nUna criatura en las arenas movedizas puede hacer una prueba de `CD 20 Atletismo` para Nadar y así elevarse un nivel si está sumergida hasta el cuello o peor, o para moverse 5 pies (1,5 m) si solo está sumergida hasta la cintura. En caso de fallo crítico, la criatura se hunde un nivel. Una criatura que sale Nadando de las arenas movedizas escapa del riesgo y queda [[Estados/Tumbado|Tumbada]] en un espacio adyacente a la zona de arenas movedizas. Otras criaturas pueden Prestar ayuda, normalmente utilizando una cuerda o ayuda similar o intentar sacarla con su propia prueba de `CD 20 Atletismo`, con los mismos resultados que si la criatura intentara la prueba."
  - name: "Reset"
    desc: "El riesgo sigue sumergiendo a cualquiera que entra en él, pero la superficie no vuelve a estar escondida hasta que se asienta en el transcurso de 24 horas."
```

