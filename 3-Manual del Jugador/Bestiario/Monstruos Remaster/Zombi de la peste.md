---
title: "Zombi de la peste"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.oZ1leocbObJMNrPX" 
tags:
  - pf2e/creature/type/mindless
  - pf2e/creature/type/undead
  - pf2e/creature/type/unholy
  - pf2e/creature/type/zombie
  - pf2eMonster
  - pf2e/creature/level/1
  - remaster
statblock: inline
name: "Zombi de la peste"
level: 1
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/undead/zombie-plague.webp| ]]
source: "Monstruos Remaster"
name: "Zombi de la peste"
level: "Criatura 1"

alignment: ""
size: "Mediano"
trait_01: [[mindless]]
trait_02: [[undead]]
trait_03: [[unholy]]
trait_04: [[zombie]]
modifier: 3
perception:
  - name: "**Percepción**"
    desc: "+3; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  ""
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +9"
abilityMods: [4, -2, 3, -5, 0, -2]
sourcebook: "_PF2e_"
speed: 25 pies
ac: 13
armorclass:
  - name: CA
    desc: "13; <br> <br> __Fort__ +6, <br> __Ref__ +3, <br> __Vol__ +4"
hp: 50
health:
  - name: ""
  - name: PG
    desc: "50, curación del vacío; __Inmunidades__  efectos de muerte,  enfermedad,  paralizado,  veneno,  inconsciente,  sangrado,  mental; __Debilidades__ vitalidad 10, cortante 10"
abilities_top:
  - name: ""

  - name: "Lento"
    desc: "  Un zombi está permanentemente [[Estados/Lentificado|Lentificado 1]] y no puede usar reacciones."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Curación del vacío|Curación del vacío]]"
    desc: "  Una criatura con curación del vacío extrae salud de la energía del vacío en lugar de la energía de vitalidad. Resulta dañado por la energía de vitalidad y no es curado por los efectos curativos de vitalidad. No sufre daño por vacío y resulta curada por los efectos de vacío que curan a los muertos viviente."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Puño"
    desc: "+9 (sin armas)\n__Daño__  1d8 + 4 Con plus *grab,zombie-rot*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+9 (sin armas)\n__Daño__  1d12 + 4 Per plus *zombie-rot*"

  - name: "Podredumbre de zombi"
    desc: " (disease,divine,void) Una criatura infectada no puede curarse el daño que sufre debido a la podredumbre de zombi hasta que ha sido curado de la enfermedad.\n* * *\n\n**Tirada de salvación** `CD 18 Fortaleza`\n\n**Etapa 1** portador sin síntomas nocivos (1 día)\n\n**Etapa 2** 1d6 daño por vacío (1 día)\n\n**Etapa 3** 1d6 daño por vacío (1 día)\n\n**Etapa 4** 1d6 daño por vacío (1 día)\n\n**Etapa 5** muerto, y se alza de inmediato como un zombi de la peste"

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Los zombis de la peste están infectados con una enfermedad contagiosa.

* * *

El único deseo de un zombi es consumir a los vivos. Estos heraldos de la muerte descerebrados y tambaleantes solo se detienen cuando son destruidos.
