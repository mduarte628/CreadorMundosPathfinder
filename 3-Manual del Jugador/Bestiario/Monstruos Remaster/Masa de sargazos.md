---
title: "Masa de sargazos"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.flEmHy9Kb6K6jfQN" 
tags:
  - pf2e/creature/type/amphibious
  - pf2e/creature/type/plant
  - pf2eMonster
  - pf2e/creature/level/6
  - remaster
statblock: inline
name: "Masa de sargazos"
level: 6
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/sargassum-heap.webp| ]]
source: "Monstruos Remaster"
name: "Masa de sargazos"
level: "Criatura 6"

alignment: ""
size: "Grande"
trait_01: [[Anfibio]]
trait_02: [[Planta]]
modifier: 10
perception:
  - name: "**Percepción**"
    desc: "+10; Sentido de las olas  (Preciso) 60 pies"
languages:
  - name: "**Idiomas**"
    desc:  ""
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +17, Sigilo: +14"
abilityMods: [5, 4, 5, -4, 2, 0]
sourcebook: "_PF2e_"
speed: 10 pies, climb 10 pies, swim 25 pies
ac: 14
armorclass:
  - name: CA
    desc: "14; <br> <br> __Fort__ +17, <br> __Ref__ +14, <br> __Vol__ +10"
hp: 180
health:
  - name: ""
  - name: PG
    desc: "180; __Inmunidades__  golpes críticos,  precisión,  inconsciente; __Debilidades__ cortante 5; __Resistencias__ frío 5"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Sentir ondulaciones|sentido de las olas (preciso) 60 pies (18 m)]]"
    desc: "  Este sentido permite a un monstruo notar las vibraciones causadas por el movimiento a través de un líquido. Por lo general es un sentido impreciso con un rango de distancia limitado (que se indica en la aptitud). El sentido de las olas solo funciona si el monstruo y el sujeto están en la misma masa de líquido y solo si el sujeto se mueve a través del mismo."

abilities_mid:
  - name: ""
  - name: "Esporas de espejismo"
    desc: " (aura,incapacitation,mental) 120 pies (36 m).\n\nLa masa de sargazos produce constantemente un campo de esporas alucinógenas que hace que los afectados por él vean al monstruo como lo que más desean. Cada criatura en el interior de la emanación debe tener éxito en una salvación de `CD 22 Voluntad` o quedar [[Estados/Fascinado|Fascinada]] por la masa de sargazos y verse obligada a dirigirse hacia ella en el turno de la criatura. Las criaturas fascinadas de esta forma también están [[Estados/Desprevenido|Desprevenidas]]. Si la masa de sargazos ataca, el estado fascinado solo acaba para la criatura atacada. Si la salvación tiene éxito, una criatura queda temporalmente inmune a las esporas de espejismo durante 24 horas."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Zarcillo"
    desc: "+17 (alcance 10 pies)\n__Daño__  2d8 + 8 Con plus *Agarrón *"

  - name: "[[Bestiario - Glosario de habilidades/Constreñir|Constreñir]]"
    desc: "`pf2:1`  2d8+3 contundente, `CD 23 Fortaleza`\n* * *\n\nEl monstruo inflige la cantidad indicada de daño a cualquier número de criaturas [[Estados/Agarrado|Agarradas]] o [[Estados/Neutralizado|Neutralizadas]] por él. Cada una de dichas criaturas puede hacer una salvación básica de Fortaleza con la CD indicada."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Una masa de sargazos es un montón de algas marinas semiinteligentes que flota en el océano, captando a sus víctimas con esporas alucinógenas. Los afectados por las esporas se ven atraídos hacia la masa, visualizando lo que su corazón más desea. Podría tratarse de un amor perdido, un niño que necesita ayuda, una sirena encantadora, la promesa de tierra firme, etc. Una vez que su presa está lo suficientemente cerca, la masa de sargazos ataca con sus zarcillos de algas y la aplasta hasta que la mata.
