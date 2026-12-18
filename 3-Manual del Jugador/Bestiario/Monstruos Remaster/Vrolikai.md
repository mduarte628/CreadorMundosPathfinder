---
title: "Vrolikai"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.DRDem6hgibMWXPap" 
tags:
  - pf2e/creature/type/demon
  - pf2e/creature/type/fiend
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/20
  - remaster
statblock: inline
name: "Vrolikai"
level: 20
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fiendish/demon/vrolikai.webp| ]]
source: "Monstruos Remaster"
name: "Vrolikai"
level: "Criatura 20"

alignment: ""
size: "Grande"
trait_01: [[demon]]
trait_02: [[fiend]]
trait_03: [[unholy]]
modifier: 34
perception:
  - name: "**Percepción**"
    desc: "+34; Visión en la oscuridad, Visión verdadera"
languages:
  - name: "**Idiomas**"
    desc:  "Chthonian, Draconic, Empyrean, Necril; telepatía 100 pies (30 m)"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +37, Arcanos: +33, Atletismo: +36, Engaño: +36, Intimidación: +38, Religión: +34, Sigilo: +34, Supervivencia: +34"
abilityMods: [10, 7, 9, 6, 6, 8]
sourcebook: "_PF2e_"
speed: 35 pies, fly 50 pies
ac: 45
armorclass:
  - name: CA
    desc: "45; <br> <br> __Fort__ +35, <br> __Ref__ +33, <br> __Vol__ +34; +1 a todas las salvaciones contra la magia"
hp: 440
health:
  - name: ""
  - name: PG
    desc: "440; __Inmunidades__  efectos de muerte; __Debilidades__ hierro frio 15, sagrado 15"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Telepatía|Telepatía 100 pies (30 m)]]"
    desc: " (aura,magical,mental) Un monstruo con telepatía puede comunicarse mentalmente con cualquier criatura en el radio indicado, si comparten un idioma. Esto no le concede ningún acceso especial a sus pensamientos, ni comunica más información de lo que haría el habla normal."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "Mirada que roba la muerte"
    desc: " (aura,divine,visual) 30 pies (9 m).\n\nCuando una criatura que no es un demonio acaba su turno en el aura, tiene que hacer una salvación de `Fortaleza`{Drenada 1}.\n\nUna criatura que muere mientras está drenada por la mirada de un vrolikai se alza como un gul a la medianoche siguiente. El DJ es quien determina qué tipo de gul."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+38 (mágico, alcance 10 pies, sin armas, sacrílego)\n__Daño__  4d12 + 18 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cuchillo de llama negra"
    desc: "+40 (ágil, mágico, sacrílego)\n__Daño__  3d4 + 18 Per 2d6 void"

  - name: "**Cuerpo a cuerpo** `pf2:1` Aguijón"
    desc: "+38 (mágico, alcance 15 pies, sacrílego)\n__Daño__  4d8 + 18 Per plus *mindwarping*"

  - name: "Conjuros divinos innatos"
    desc: "CD 44, ataque +36; __10ro __  _[[Conjuros/Desangramiento vampírico|Desangramiento vampírico]]_, _[[Conjuros/Ejecutar|Ejecutar]]_, _[[Conjuros/Masacre|Masacre]]_, _[[Conjuros/Paralizar|Paralizar]]_; __7ro __  _[[Conjuros/Regenerar|Regenerar]]_; __6ro __  _[[Conjuros/Visión verdadera|Visión verdadera (constante)]]_; __4ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio (a voluntad)]]_"

  - name: "Rituals"
    desc: "_Pacto demoníaco_"

  - name: "Cuchillos de llama negra"
    desc: "`pf2:1` (divine,unholy) El vrolikai manifiesta un cuchillo en forma de daga de lo que parece llama negra cristalizada en cada una de sus cuatro manos. Dichas armas funcionan como dagas _+2 de golpe mayor_ que infligen 2d6 daño por vacío adicional. Se desvanecen en la nada 1 minuto después de que un vrolikai deja de empuñarlas."

  - name: "Consumir muerte"
    desc: "`pf2:1` (concentrar,divine,visual) El vrolikai centra su mirada que roba la muerte en un solo objetivo al que puede ver y que está a 30 pies (9 m) o menos, que tiene que hacer de inmediato una salvación de Fortaleza contra la mirada que roba la muerte.\n* * *\n\n**Éxito** La criatura no resulta afectada.\n\n**Fallo** La criatura resulta afectada por la mirada que roba la muerte y queda [[Estados/Drenado|Drenada 1]]. Si ya estaba drenada 1 por la mirada antes de hacer la salvación, una salvación fallida incrementa en 1 el valor de drenado, hasta un máximo de [[Estados/Drenado|Drenado 4]]. El vrolikai obtiene 10 Puntos de Golpe temporales y la criatura drenada queda inmune temporalmente hasta el inicio del siguiente turno de aquel.\n\n**Fallo crítico** Igual que fallo, pero la criatura ve incrementada en 2 la cantidad de drenaje."

  - name: "Llamas enfocadas"
    desc: "`pf2:2`  El vrolikai ataca a un solo objetivo con todos sus cuchillos de llama negra. El demonio da un Golpe de cuchillo de llama negra con los siguientes efectos adicionales. Esto cuenta para su penalizador al ataque múltiple como tantos ataques como el número de cuchillos utilizados.\n* * *\n\n**Éxito crítico** El objetivo sufre 2d6 daño por vacío adicional por cada cuchillo más allá del primero (típicamente 6d6 daño adicional) y además 4d6 daño persistente por vacío.\n\n**Éxito** El objetivo sufre 2d6 daño por vacío adicional por cada cuchillo más allá del primero.\n\n**Fallo** El vrolikai inflige el daño que su Golpe de cuchillo de llama negra inflige de manera normal con un impacto."

  - name: "Distorsión mental"
    desc: " (emoción,mental) El aguijón de un vrolikai es capaz de distorsionar la mente. Una criatura impactada por él debe hacer una salvación de `CD 44 Voluntad`.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada.\n\n**Éxito** La criatura queda [[Estados/Anonadado|Anonadada 1]] durante 1 minuto.\n\n**Fallo** La criatura queda anonadada 1. Si ya lo estaba, en su lugar dicho valor se incrementa en 1 (hasta un máximo de [[Estados/Anonadado|Anonadado 4]]).\n\n**Fallo crítico** Igual que fallo, y además la criatura está [[Estados/Confundido|Confundida]] durante 1 minuto."
 
```



Los poderosos vrolikais están al mando de los indómitos ejércitos demoníacos, uniéndolos bajo su deseo unificador de muerte y destrucción. A diferencia de otros demonios, los temidos vrolikais no se forman directamente a partir de una sola alma, sino que en su lugar se manifiestan cuando un demonio devora tantas almas condenadas que sus propios deseos individuales se pierden en la cacofonía del pecado. Un vrolikai que sobrevive a este proceso obtiene un gran poder y puede reclamar una región de las Fisuras Exteriores como dominio propio.

La entusiasta aceptación por parte de los vrolikais de la multitud de pecados les hace ser adecuados de una forma única para dirigir y unir a los demonios, y tanto es así que incluso los señores demoníacos a menudo tienen que basarse en los vrolikais para mandar a sus fuerzas. Las caóticas y conflictivas motivaciones de los demonios dejan poco lugar para encontrar terreno común, pero los vrolikais pueden explayarse sobre la belleza de todos los tipos de pecado mientras dirigen a la batalla a los ejércitos demoníacos.

* * *

Cuando el alma mortal de un pecador es juzgada y enviada a las Fisuras Exteriores, se puede convertir en un mortífero infernal: un demonio. Los demonios son encarnaciones vivas del pecado, ya se trate de los pecados clásicos como la ira o la gula, o de depravaciones más “especializadas” como la obsesión por la tortura o los actos de traición. Una vez formado, los objetivos de un demonio son dobles: amasar poder personal y corromper almas mortales para que queden mancilladas por el pecado. De esta forma, los demonios se aseguran un suministro inacabable de nuevos demonios para reforzar sus siempre crecientes filas en las Fisuras Exteriores.

Los demonios son criaturas egoístas y egocéntricas, y la mayoría cree firmemente que los mortales simplemente aparentan ser más virtuosos que los infernales. Les divierte tentar a los mortales para que se condenen porque satisface su ego a la vez que engrosa sus ejércitos. Como muchos otros infernales, una de las grandes recompensas de esta manipulación es satisfacer su hambre de almas. A sus ojos, el uso principal de dichas almas es engendrar nuevos demonios, que pueden servir como soldados, esclavos, peones o incluso moneda para sus amos, que son más poderosos.
