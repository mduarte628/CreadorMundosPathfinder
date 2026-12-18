---
title: Moho venenoso
obsidianUIMode: preview
noteType: pf2eHazard
tags:
  - environmental
  - fungus
  - pf2eHazard

  - remaster
source: Manual de dirección
aliases:
  - "Actor.jY0esxE2bJ4JZLPT" 
level: 2
license: ORC
statblock: inline
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
source: "Manual de dirección"
name: "Moho venenoso"
level: "Peligro 2"


trait_01: [[environmental]]
trait_02: [[fungus]]
modifier: 11
sourcebook: "_Manual de dirección_"
ac: 18
armorclass:
  - name: CA
    desc: "18; <br> <br> __Fort__ +11, <br> __Ref__ +5, "
hp: 30
health:
  - name: ""
  - name: "PG"
    desc: "30; __Inmunidades__  inmunidades de objeto,  golpes críticos,  precisión; __Debilidades__ fuego 10"
perception:
  - name: ""
  - name: "Sigilo CD 21" 
    desc: "(entrenado)"
abilities_top:
  - name: ""
  - name: "Descripción"
    desc: "Este grotesco hongo libera esporas venenosas cuando una criatura se acerca."
abilities_mid:
  - name: ""
  - name: "Desarmar"
    desc: "`CD 18 Survival check` (entrenado) para eliminar el moho de forma segura"
attacks:
  - name: ""

  - name: "Alimentarse de la putrefacción"
    desc: "passive El moho se expande cuando se alimenta de sangre o putrefacción. Si en algún momento una criatura sufre daño por sangrado mientras está adyacente al moho o un cuerpo moribundo o muerto está adyacente al mismo, el moho crece hasta expandirse en cada casilla adyacente a su espacio actual. Esto solo puede ocurrir una vez al día."

  - name: "Explosión de esporas"
    desc: "`pf2:r` (veneno) **Frecuencia** una vez al día\n\n**Desencadenante** Una criatura toca el moho, lo golpea o lo daña\n* * *\n\n**Efecto** El moho estalla en una explosión de esporas y racimos de moho, infligiendo 2d6+6 daño por veneno a las criaturas en un radio de 10 pies (3 m) de él, con una salvación de `CD 18 Fortaleza`."

  - name: "Esporas flotantes"
    desc: "passive (aura, veneno) 5 pies (1,5 m). Una criatura que entra o comienza su turno en el aura sufre 2d6 daño por veneno."


  - name: "Reset"
    desc: "A menos que se erradique por completo (normalmente con ácido o fuego), el moho volverá a crecer en el transcurso de 2 semanas."
```

