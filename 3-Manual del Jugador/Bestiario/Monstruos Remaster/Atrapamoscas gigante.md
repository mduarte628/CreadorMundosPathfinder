---
title: "Atrapamoscas gigante"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.QntTmKJuh14XQ2pu" 
tags:
  - pf2e/creature/type/mindless
  - pf2e/creature/type/plant
  - pf2eMonster
  - pf2e/creature/level/10
  - remaster
statblock: inline
name: "Atrapamoscas gigante"
level: 10
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/plant/flytrap-giant.webp| ]]
source: "Monstruos Remaster"
name: "Atrapamoscas gigante"
level: "Criatura 10"

alignment: ""
size: "Enorme"
trait_01: [[mindless]]
trait_02: [[Planta]]
modifier: 17
perception:
  - name: "**Percepción**"
    desc: "+17; Sentido de la vibración (Impreciso) 60 pies"
languages:
  - name: "**Idiomas**"
    desc:  ""
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +23, Sigilo: +21"
abilityMods: [7, 5, 5, -5, 3, -2]
sourcebook: "_PF2e_"
speed: 25 pies
ac: 29
armorclass:
  - name: CA
    desc: "29; <br> <br> __Fort__ +21, <br> __Ref__ +17, <br> __Vol__ +15"
hp: 185
health:
  - name: ""
  - name: PG
    desc: "185; __Inmunidades__  mental; __Debilidades__ fuego 10; __Resistencias__ ácido 10"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Sentido de la vibración|sentido de la vibración (impreciso) 60 pies (18 m)]]"
    desc: "  El sentido de la vibración permite un monstruo notar las vibraciones que causa el movimiento a través de una superficie sólida. Suele ser un sentido impreciso con un alcance limitado (que se indica en la aptitud). El sentido de la vibración solo funciona si el monstruo está en la misma superficie que el sujeto, y solo si este se está moviendo por la superficie (o excavando a través de ella)."

abilities_mid:
  - name: ""
  - name: "Captura veloz"
    desc: "`pf2:r`  **Desencadenante** Una criatura impacta o toca al atrapamoscas\n* * *\n\n**Efecto** El atrapamoscas da un Golpe de hoja contra la criatura desencadenante. Si impacta, la criatura es [[Estados/Agarrado|Agarrada]] por dicha hoja."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Hoja"
    desc: "+23 (alcance 15 pies)\n__Daño__  2d8 + 7 Per plus *Agarrón mejorado* 2d6 acid plus *Agarrón mejorado*"

  - name: "Asalto concentrado"
    desc: "`pf2:2`  El atrapamoscas ataca a un solo objetivo con sus cuatro hojas. El atrapamoscas da un Golpe de hoja. Con un éxito inflige el daño de un Golpe de hoja más 1d8 daño adicional por cada hoja más allá de la primera. Con un fallo inflige el daño de un Golpe de hoja, pero no puede utilizar Agarrón mejorado. Con un fallo crítico no inflige daño alguno. Esto cuenta para el penalizador al ataque múltiple del atrapamoscas como tantos ataques como el número de hojas que la criatura tiene."

  - name: "Ráfaga hambrienta"
    desc: "`pf2:2`  El atrapamoscas da cuatro Golpes de hoja con un penalizador -2, cada uno contra un objetivo diferente. Estos ataques cuentan para su penalizador al ataque múltiple, pero este no se incrementa hasta que ha llevado a cabo todos sus ataques."

  - name: "[[Bestiario - Glosario de habilidades/Engullir|Engullir]]"
    desc: "`pf2:1` (attack) Grande, 2d8+3 contundente más 2d6 ácido, Liberarse 17\n* * *\n\nEl monstruo trata de engullir a una criatura del tamaño indicado o inferior, que tiene agarrada o neutralizada en sus mandíbulas o en su boca. Si una criatura engullida es del tamaño máximo indicado, el monstruo no puede usar de nuevo Engullir. Si la criatura es más pequeña que el máximo, el monstruo suele poder engullir más criaturas; el DJ es quien determina el máximo. El monstruo hace una prueba de Atletismo enfrentada a la CD de Reflejos del objetivo. Si tiene éxito, engulle a la criatura. Ni la boca ni las mandíbulas del monstruo aferran ya a una criatura a la que ha engullido, por lo que el monstruo es libre de nuevo de usarlas para dar un Golpe o un Agarrón. El monstruo no puede atacar a las criaturas a las que ha engullido.\n\nUna criatura engullida queda [[Estados/Agarrado|Agarrada]], [[Estados/Lentificado|Lentificada 1]] y tiene que contener la respiración o empieza a asfixiarse. Sufre la cantidad indicada de daño al ser engullida y al final de cada uno de los turnos en los que sigue estándolo. Si la víctima [[Acciones/Huir|Huye]] del estado agarrado de esta aptitud, sale por la boca del monstruo. Esto libera a cualquier otra criatura capturada que está en la boca o en las mandíbulas de la criatura. Una criatura engullida puede atacar al monstruo que la ha engullido, pero solo con ataques sin armas o con armas de Impedimenta ligera o menor. La criatura que engulle está [[Estados/Desprevenido|Desprevenida]] contra el ataque. Si el monstruo sufre daño perforante o cortante igual o mayor que el valor de Liberarse indicado, infligido por un solo ataque o conjuro, la criatura engullida se libera. Una criatura que se libera Huyendo o infligiendo daño puede respirar de inmediato y abandona el espacio del monstruo que la había engullido.\n\n[[Efectos de Bestiario/Efecto_ Envolver y Engullir|Efecto: Envolver y Engullir]]\n\nSi el monstruo muere, una criatura engullida puede ser liberada por otras criaturas adyacentes al cadáver si invierten un total de tres acciones combinadas abriendo el vientre del monstruo con un arma o un ataque sin armas que inflige daño perforante o cortante."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón mejorado|Agarrón mejorado]]"
    desc: "  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón mejorado en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Como quiera que se camuflan tan bien con el follaje que les rodean, los atrapamoscas gigantes pueden utilizar el elemento sorpresa para llevar a cabo ataques rápidos contra aventureros desprevenidos y viajeros del bosque.

* * *

Los atrapamoscas se alimentan ávidamente de humanoides, insectos monstruosos y presas aún mayores.
