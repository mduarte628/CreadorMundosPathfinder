---
title: "Juramentado de guerra"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.mfLaa8zkFHzVjy1J" 
tags:
  - pf2e/creature/type/undead
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/16
  - remaster
statblock: inline
name: "Juramentado de guerra"
level: 16
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/undead/warsworn.webp| ]]
source: "Monstruos Remaster"
name: "Juramentado de guerra"
level: "Criatura 16"
rare_03: [[Poco Común]]
alignment: ""
size: "Gargantuesco"
trait_01: [[undead]]
trait_02: [[unholy]]
modifier: 27
perception:
  - name: "**Percepción**"
    desc: "+27; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Común; (no puede hablar ningún idioma)"
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +33"
abilityMods: [9, 5, 7, -1, 5, 5]
sourcebook: "_PF2e_"
speed: 30 pies
ac: 37
armorclass:
  - name: CA
    desc: "37; <br> <br> __Fort__ +29, <br> __Ref__ +25, <br> __Vol__ +27;  +1 por estatus a todas las salvaciones contra vitalidad"
hp: 350
health:
  - name: ""
  - name: PG
    desc: "350, curación del vacío; __Inmunidades__  efectos de muerte,  enfermedad,  paralizado,  veneno,  inconsciente,  sangrado"
abilities_top:
  - name: ""

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Presencia temible|Presencia temible]]"
    desc: " (aura,emoción,fear,mental) 100 pies (30 m) `CD 35 Voluntad`\n* * *\n\nUna criatura que entre por primera vez en el área debe hacer una salvación de Voluntad.\n\nSin importar el resultado de la tirada, la criatura queda temporalmente inmune a la Presencia aterradora de dicho monstruo durante 1 minuto.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada por la presencia.\n\n**Éxito** La criatura queda [[Estados/Asustado|Asustada 1]].\n\n**Fallo** La criatura queda [[Estados/Asustado|Asustada 2]].\n\n**Fallo crítico** La criatura queda [[Estados/Asustado|Asustada 4]]."

  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Ataque de oportunidad]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

  - name: "[[Bestiario - Glosario de habilidades/Curación del vacío|Curación del vacío]]"
    desc: "  Una criatura con curación del vacío extrae salud de la energía del vacío en lugar de la energía de vitalidad. Resulta dañado por la energía de vitalidad y no es curado por los efectos curativos de vitalidad. No sufre daño por vacío y resulta curada por los efectos de vacío que curan a los muertos viviente."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Oleada de cadáveres"
    desc: "+32 (mágico)\n__Daño__  4d12 + 9 Con plus *energy-drain*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Arma animada"
    desc: "+30 (ágil, mágico, alcance 100 pies)\n__Daño__  4d4 + 9 Con"

  - name: "**A distancia** `pf2:1` Scrap Ball"
    desc: "+28 (mágico)\n__Daño__  4d12 + 9 Con plus *plummet*"

  - name: "Absorber"
    desc: " (death,divine,void) **Desencadenante** El juramentado de guerra se mueve al espacio de una criatura moribunda\n* * *\n\n**Efecto** El juramentado de guerra absorbe a su interior a la criatura moribunda, matándola de inmediato y curándose tantos Puntos de Golpe como el nivel de la criatura. Mientras exista el juramentado de guerra, las criaturas absorbidas no podrán ser resucitadas excepto mediante [[Conjuros/Deseo|Deseo]] o un efecto similarmente poderoso."

  - name: "Armas animadas"
    desc: " (aura,divine) 100 pies (30 m).\n\nEl juramentado de guerra controla automáticamente todas las armas desatendidas en el interior del aura, que levitan a su alrededor. Puede empuñar dichas armas telecinéticamente para dar Golpes cuerpo a cuerpo con un alcance de 100 pies (30 m). Estos Golpes infligen cuatro de los dados de daño del arma +9 y utilizan el tipo de daño del arma."

  - name: "Drenaje de energía"
    desc: " (divine,void) Cuando un juramentado de guerra impacta con un Golpe de oleada de cadáveres o daña a una criatura con Pisotear, el objetivo debe tener éxito en una salvación de `CD 35 Fortaleza` o quedar [[Estados/Drenado|Drenado 2]] y [[Estados/Condenado|Condenado 1]]. Con un éxito crítico, queda temporalmente inmune al drenaje de energía del juramentado de guerra durante 24 horas."

  - name: "Desplomarse"
    desc: "  Una criatura impactada por un Golpe de bola de chatarra de un juramentado de guerra debe hacer una salvación de `CD 37 Reflejos`. Con un fallo, el objetivo queda [[Estados/Tumbado|Tumbado]]; si estaba volando, cae hasta 120 pies (36 m), sufriendo daño por caída y aterrizando tumbado si el descenso lo lleva a ras de suelo. Con un fallo crítico, el objetivo acaba también aprisionado bajo un montón de chatarra ([[Actions/escape CD=37|escape CD=37]])."

  - name: "[[Bestiario - Glosario de habilidades/Pisotear|Pisotear]]"
    desc: "`pf2:3`  Enorme o más pequeño, oleada de cadáveres, `CD 37 Reflejos`\n* * *\n\nEl monstruo da una Zancada hasta el doble de su Velocidad y puede atravesar el espacio de las criaturas del tamaño indicado, Pisoteando a cualquier criatura en cuyo espacio entra. El monstruo tan solo puede Pisotear a la misma criatura una vez en un solo uso de Pisotear. El monstruo inflige el daño del Golpe indicado, pero las criaturas pisoteadas pueden hacer una salvación básica de Reflejos con la CD indicada (sin daño con un éxito crítico, mitad de daño con un éxito y doble daño con un fallo crítico)."
 
```



Un juramentado de guerra es una masa animada de cadáveres compuesta de docenas, y a veces de centenares, de víctimas de una batalla. Los crean las divinidades de la muerte en vida o de la guerra o, mucho más raramente, se manifiestan espontáneamente a partir de la devastación de una batalla especialmente horrenda.
