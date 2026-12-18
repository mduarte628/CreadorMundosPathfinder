---
title: "Sombra"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.dnJKOkvYRmvMYuO7" 
tags:
  - pf2e/creature/type/incorporeal
  - pf2e/creature/type/undead
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/4
  - remaster
statblock: inline
name: "Sombra"
level: 4
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/undead/ghostly/shadow.webp| ]]
source: "Monstruos Remaster"
name: "Sombra"
level: "Criatura 4"

alignment: ""
size: "Mediano"
trait_01: [[incorporeal]]
trait_02: [[undead]]
trait_03: [[unholy]]
modifier: 10
perception:
  - name: "**Percepción**"
    desc: "+10; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Necril"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +10, Sigilo: +14"
abilityMods: [-5, 4, 0, -2, 2, 3]
sourcebook: "_PF2e_"
speed: 5 pies, fly 30 pies
ac: 20
armorclass:
  - name: CA
    desc: "20; <br> <br> __Fort__ +8, <br> __Ref__ +14, <br> __Vol__ +12"
hp: 40
health:
  - name: ""
  - name: PG
    desc: "40, curación del vacío; __Inmunidades__  efectos de muerte,  enfermedad,  paralizado,  veneno,  precisión,  inconsciente,  sangrado; __Resistencias__ todo el daño 5 (excepto fuerza, toque fantasmal, vitalidad o espiritual; resistencia doble frente a no mágico)"
abilities_top:
  - name: ""

abilities_mid:
  - name: ""
  - name: "Vulnerabilidad a la luz"
    desc: "  Los ataques contra una sombra se tratan como mágicos si los lleva a cabo una criatura que está en una luz mágica o con un objeto que está en una luz mágica (como la del conjuro [[Conjuros/Luz|Luz]])."

  - name: "[[Bestiario - Glosario de habilidades/Curación del vacío|Curación del vacío]]"
    desc: "  Una criatura con curación del vacío extrae salud de la energía del vacío en lugar de la energía de vitalidad. Resulta dañado por la energía de vitalidad y no es curado por los efectos curativos de vitalidad. No sufre daño por vacío y resulta curada por los efectos de vacío que curan a los muertos viviente."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mano sombría"
    desc: "+15 (sutil, mágico)\n__Daño__  2d6 + 3 void"

  - name: "Engendro sombrío"
    desc: "  Cuando la sombra de una criatura es arrancada mediante robar sombra, esta se convierte en un [[Manual de monstruos/Engendro sombrío|Engendro sombrío]] bajo las órdenes de la sombra que la creó. Este engendro no tiene la aptitud Robar sombra y está [[Estados/Torpe|Torpe 2]] de forma perpetua e incurable.\n\nSi la criatura a quien se arrancó la sombra muere, el engendro se convierte en una sombra verdadera y autónoma. Si la criatura se recobra de su debilitamiento, su sombra retorna a ella y el engendro se extingue."

  - name: "Escabullirse en las sombras"
    desc: "  La sombra puede [[Acciones/Esconderse|Esconderse]] o acabar su [[Acciones/Movimiento furtivo|Movimiento furtivo]] en la sombra de una criatura o de un objeto."

  - name: "Robar sombra"
    desc: "`pf2:1` (divine) **Requisitos** La sombra ha acertado a una criatura viva con un Golpe de mano sombría en su acción anterior\n* * *\n\n**Efecto** La sombra tira de la sombra del objetivo, dejando a la criatura [[Estados/Debilitado|Debilitada 1]]. Esto es acumulativo con otros estados de debilitado debido a las sombras, hasta un máximo de [[Estados/Debilitado|Debilitado 4]]. Si incrementa el estado de debilitado de una criatura a 3 o más, la sombra del objetivo queda separada de su cuerpo (ver engendro sombrío). El valor de debilitado de Robar sombra disminuye en 1 cada hora."
 
```



Los misteriosos muertos vivientes conocidos como sombras acechan en lugares oscuros y se alimentan de quienes se alejan demasiado de la luz.
