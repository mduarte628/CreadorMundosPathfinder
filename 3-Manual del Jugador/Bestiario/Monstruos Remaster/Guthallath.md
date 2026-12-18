---
title: "Guthallath"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.L0PUKM0vy5IqXuyw" 
tags:
  - pf2e/creature/type/construct
  - pf2eMonster
  - pf2e/creature/level/19
  - remaster
statblock: inline
name: "Guthallath"
level: 19
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/constructed/magical/guthallath.webp| ]]
source: "Monstruos Remaster"
name: "Guthallath"
level: "Criatura 19"
rare_03: [[Raro]]
alignment: ""
size: "Gargantuesco"
trait_01: [[construct]]
modifier: 30
perception:
  - name: "**Percepción**"
    desc: "+30; Visión en la oscuridad, Visión verdadera"
languages:
  - name: "**Idiomas**"
    desc:  ""
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +25, Atletismo: +40"
abilityMods: [10, 2, 8, -4, 0, -1]
sourcebook: "_PF2e_"
speed: 40 pies, burrow 50 pies
ac: 43
armorclass:
  - name: CA
    desc: "43; <br> <br> __Fort__ +38, <br> __Ref__ +32, <br> __Vol__ +30"
hp: 325
health:
  - name: ""
  - name: PG
    desc: "325; __Inmunidades__  sangrado,  efectos de muerte,  enfermedad,  condenado,  drenado,  fatigado,  curación,  ataques no letales,  paralizado,  veneno,  indispuesto,  espiritual,  inconsciente,  vitalidad,  vacío; __Resistencias__ físico 15 (excepto adamantita), conjuros 15 (excepto frío, tierra o agua)"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "Aura de erosión"
    desc: " (aura,primal) 120 pies (36 m).\n\nEl guthallath erosiona la integridad física de todo lo que le rodea. Todas las criaturas y objetos en la emanación y que no son el guthallath ven sus Durezas y resistencias reducidas en 10.\n\nAl inicio de su turno, una criatura en el aura de erosión sufre 6d6 daño contundente con una salvación básica de `CD 39 Fortaleza`."

  - name: "Inmunidad a la magia"
    desc: "  El guthallath es inmune a los conjuros de 6.º rango o inferior y a las activaciones de objetos mágicos de 13.er nivel o inferior."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Puño"
    desc: "+38 (letal 3d12, mágico, alcance 20 pies, sin armas)\n__Daño__  4d12 + 18 Con plus *improved-grab,improved-push*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Pie"
    desc: "+38 (letal 3d12, mágico, alcance 20 pies, sin armas)\n__Daño__  4d8 + 18 Con plus *Derribo mejorado*"

  - name: "Conjuros primigenios innatos"
    desc: "CD 37, ataque +29; __8ro __  _[[Conjuros/Visión verdadera|Visión verdadera (constante)]]_; __3ro __  _[[Conjuros/Acelerar|Acelerar (constante)]]_"

  - name: "Rayos de aniquilación"
    desc: "`pf2:2`  Un guthallath libera dos rayos de destrucción desde sus ojos. Cada rayo es una línea de 120 pies (36 m). Todo lo que hay en cualquiera de ambas líneas sufre 13d10 daño con una salvación básica de `CD 41 Fortaleza`.\n\nUna criatura reducida a 0 PG queda reducida a un polvillo fino como por el conjuro [[Conjuros/Desintegrar|Desintegrar]]. No hay efecto adicional alguno sobre las criaturas en ningún área en la que se solapan los rayos.\n\nEl guthallath no puede utilizar de nuevo esta aptitud durante 1d4 asaltos."

  - name: "Lanzamiento mortal"
    desc: "`pf2:1`  **Requisitos** El guthallath tiene una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** El guthallath lanza la criatura al aire, a 100 pies (30 m) de altura y 50 pies (15 m) de distancia. Si la criatura lanzada aterriza sobre otra criatura, la de abajo sufre la misma cantidad de daño contundente.\n\nLa criatura de abajo puede hacer una salvación básica de `CD 41 Reflejos`."

  - name: "Golpes poderosos"
    desc: "  Si un guthallath acierta con un ataque y saca un 19 natural en el d20, el ataque es un impacto crítico. Esto no tiene efecto si el 19 hubiera sido un fallo."

  - name: "[[Bestiario - Glosario de habilidades/Pisotear|Pisotear]]"
    desc: "`pf2:3`  Enorme o más pequeño, pie, `CD 45 Reflejos`\n* * *\n\nEl monstruo da una Zancada hasta el doble de su Velocidad y puede atravesar el espacio de las criaturas del tamaño indicado, Pisoteando a cualquier criatura en cuyo espacio entra. El monstruo tan solo puede Pisotear a la misma criatura una vez en un solo uso de Pisotear. El monstruo inflige el daño del Golpe indicado, pero las criaturas pisoteadas pueden hacer una salvación básica de Reflejos con la CD indicada (sin daño con un éxito crítico, mitad de daño con un éxito y doble daño con un fallo crítico)."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón mejorado|Agarrón mejorado]]"
    desc: "  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón mejorado en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."

  - name: "[[Bestiario - Glosario de habilidades/Derribo Mejorado|Derribo Mejorado]]"
    desc: "  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Derribo mejorado en su entrada de daño\n* * *\n\n**Efecto** El monstruo trata de [[Actions/trip|trip]]{derribar} a la criatura como acción gratuita. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura."

  - name: "[[Bestiario - Glosario de habilidades/Empujón mejorado|Empujón mejorado 20 pies (6 m)]]"
    desc: "  El monstruo puede usar [[Bestiario - Glosario de habilidades/Empujar|Empujar]] como acción gratuita provocada por un impacto con su ataque inicial."
 
```



Un guthallath es un enorme constructo creado hace mucho por algún imperio desconocido, probablemente como máquina de guerra. Con casi 100 pies (30 m) de altura, esta enorme estatua de piedra se parece típicamente a un recio combatiente, vestido solo con un taparrabos y un gorro. Sin embargo, pocos han visto el cuerpo completo de un guthallath; la mayor parte del tiempo, la reliquia está enterrada hasta el cuello, cubierta de musgo y abandonada en algún lugar olvidado. Pero, cada cierto tiempo, uno de estos heraldos de la destrucción se reactiva en respuesta a algún estímulo desconocido o llamada a las armas y, cuando esto sucede, que no le pase nada a quien se cruce en su camino.

Si bien es probable que los antiguos enemigos de un guthallath ya no existan, sigue siendo una máquina de destrucción pura, diseñado para hacer incursiones durante semanas, e incluso meses. No es lo bastante inteligente como para disfrutar de sus actos o lamentarlos y no se puede razonar con él; tampoco le afecta la mayor parte de la magia y es impredecible en cómo elige sus objetivos (y a qué criaturas ignora).
