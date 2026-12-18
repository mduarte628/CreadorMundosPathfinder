---
title: "Anaconda gigante"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.boTjuIMvMy3mG4Iw" 
tags:
  - pf2e/creature/type/animal
  - pf2eMonster
  - pf2e/creature/level/8
  - remaster
statblock: inline
name: "Anaconda gigante"
level: 8
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/bestial/reptilian/anaconda-giant.webp| ]]
source: "Monstruos Remaster"
name: "Anaconda gigante"
level: "Criatura 8"

alignment: ""
size: "huge"
trait_01: [[animal]]
modifier: 17
perception:
  - name: "**Percepción**"
    desc: "+17; Visión en la penumbra, Olfato (Impreciso) 60 pies"
languages:
  - name: "**Idiomas**"
    desc:  ""
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +15, Atletismo: +21, Sigilo: +15, Supervivencia: +15"
abilityMods: [7, 3, 6, -4, 3, -2]
sourcebook: "_PF2e_"
speed: 30 pies, climb 30 pies, swim 30 pies
ac: 25
armorclass:
  - name: CA
    desc: "25; <br> <br> __Fort__ +20, <br> __Ref__ +17, <br> __Vol__ +15"
hp: 175
health:
  - name: ""
  - name: PG
    desc: "175"
abilities_top:
  - name: ""

abilities_mid:
  - name: ""
  - name: "Tensar los anillos"
    desc: "`pf2:r`  **Desencadenante** Una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]] por la anaconda gigante trata de [[Acciones/Huir|Huir]]\n* * *\n\n**Efecto** La CD de la prueba de Huir se incrementa en 2."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+19 (alcance 10 pies, sin armas)\n__Daño__  2d10 + 7 Per plus *Agarrón *"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+19 (ágil, alcance 15 pies)\n__Daño__  2d8 + 7 Con plus *Empujar*"

  - name: "[[Bestiario - Glosario de habilidades/Constreñir mayor|Constreñir mayor]]"
    desc: "`pf2:1`  1d10+7 contundente, `CD 26 Fortaleza`\n* * *\n\nEl monstruo inflige la cantidad indicada de daño a cualquier número de criaturas [[Estados/Agarrado|Agarradas]] o [[Estados/Neutralizado|Neutralizadas]] por él. Cada una de dichas criaturas puede hacer una salvación básica de Fortaleza con la CD indicada. Una criatura que falla esta salvación queda [[Estados/Inconsciente|Inconsciente]] y la que tiene éxito queda a continuación temporalmente inmune a quedar inconsciente debido a Constreñir mayor durante 1 minuto."

  - name: "Reptar"
    desc: "`pf2:1`  La anaconda gigante da una Zancada, Trepa o Nada hasta la mitad de su Velocidad, arrastrando consigo a cualquier criatura a la que tiene [[Estados/Agarrado|Agarrada]]."

  - name: "[[Bestiario - Glosario de habilidades/Engullir|Engullir]]"
    desc: "`pf2:1` (attack) Grande, 1d10+7 contundente, Liberarse 21\n* * *\n\nEl monstruo trata de engullir a una criatura del tamaño indicado o inferior, que tiene agarrada o neutralizada en sus mandíbulas o en su boca. Si una criatura engullida es del tamaño máximo indicado, el monstruo no puede usar de nuevo Engullir. Si la criatura es más pequeña que el máximo, el monstruo suele poder engullir más criaturas; el DJ es quien determina el máximo. El monstruo hace una prueba de Atletismo enfrentada a la CD de Reflejos del objetivo. Si tiene éxito, engulle a la criatura. Ni la boca ni las mandíbulas del monstruo aferran ya a una criatura a la que ha engullido, por lo que el monstruo es libre de nuevo de usarlas para dar un Golpe o un Agarrón. El monstruo no puede atacar a las criaturas a las que ha engullido.\n\nUna criatura engullida queda [[Estados/Agarrado|Agarrada]], [[Estados/Lentificado|Lentificada 1]] y tiene que contener la respiración o empieza a asfixiarse. Sufre la cantidad indicada de daño al ser engullida y al final de cada uno de los turnos en los que sigue estándolo. Si la víctima [[Acciones/Huir|Huye]] del estado agarrado de esta aptitud, sale por la boca del monstruo. Esto libera a cualquier otra criatura capturada que está en la boca o en las mandíbulas de la criatura. Una criatura engullida puede atacar al monstruo que la ha engullido, pero solo con ataques sin armas o con armas de Impedimenta ligera o menor. La criatura que engulle está [[Estados/Desprevenido|Desprevenida]] contra el ataque. Si el monstruo sufre daño perforante o cortante igual o mayor que el valor de Liberarse indicado, infligido por un solo ataque o conjuro, la criatura engullida se libera. Una criatura que se libera Huyendo o infligiendo daño puede respirar de inmediato y abandona el espacio del monstruo que la había engullido.\n\n[[Efectos de Bestiario/Efecto_ Envolver y Engullir|Efecto: Envolver y Engullir]]\n\nSi el monstruo muere, una criatura engullida puede ser liberada por otras criaturas adyacentes al cadáver si invierten un total de tres acciones combinadas abriendo el vientre del monstruo con un arma o un ataque sin armas que inflige daño perforante o cortante."

  - name: "Atrapar en los anillos"
    desc: "`pf2:1` (attack) **Requisitos** Una criatura Grande o más pequeña está agarrada o neutralizada por las mandíbulas de la anaconda gigante\n* * *\n\n**Efecto** La anaconda gigante mueve la criatura a sus anillos, liberando así sus mandíbulas para poder atacar y después utiliza Constreñir mayor contra la misma. Los anillos de una anaconda gigante pueden contener tantas criaturas como caben en su espacio."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."

  - name: "[[Bestiario - Glosario de habilidades/Empujar|Empujón 10 pies (3 m)]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Empujar en su entrada de daño\n* * *\n\n**Efecto** El monstruo trata de [[Acciones/Empujar|Empujar]] a la criatura. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura. Si Empujar indica una distancia, cambia la distancia indicada en un éxito por dicha distancia."
 
```



La monstruosa anaconda gigante es una serpiente constrictora capaz de tragarse criaturas enteras tan grandes como un caballo, por no hablar de su jinete. Aunque los habitantes novatos del bosque vigilan que no les caigan serpientes desde las ramas de los árboles, las anacondas gigantes se encuentran comúnmente en estanques y ríos, donde se alimentan de presas que incluyen manatíes y capibaras. Esta táctica de caza les permite ahogar a sus presas mientras las constriñen, reduciendo la probabilidad de resultar heridas mientras cazan. A pesar de los relatos sensacionalistas y espeluznantes extendidos por los aventureros, estas serpientes raramente atacan a los humanoides.

* * *

Hay muchos tipos de serpientes, desde las constrictoras que habitan en la selva y se enroscan alrededor de sus presas, hasta las víboras venenosas, cuya mordedura es letal. Aun así, todas las serpientes consumen a sus presas enteras desencajando su mandíbula y usando sus poderosos músculos para mover la comida cuello abajo hasta su estómago.
