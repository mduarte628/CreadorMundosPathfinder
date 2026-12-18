---
title: "Megalodon"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.f1MIC2qrNeSlf3e6" 
tags:
  - pf2e/creature/type/animal
  - pf2e/creature/type/aquatic
  - pf2eMonster
  - pf2e/creature/level/9
  - remaster
statblock: inline
name: "Megalodon"
level: 9
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/bestial/aquatic/megalodon.webp| ]]
source: "Monstruos Remaster"
name: "Megalodon"
level: "Criatura 9"
rare_03: [[Poco Común]]
alignment: ""
size: "Gargantuesco"
trait_01: [[animal]]
trait_02: [[Acuatico]]
modifier: 20
perception:
  - name: "**Percepción**"
    desc: "+20; Olfato (Impreciso) 100 pies"
languages:
  - name: "**Idiomas**"
    desc:  ""
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +21, Sigilo: +19, Supervivencia: +16"
abilityMods: [8, 2, 5, -4, 3, -2]
sourcebook: "_PF2e_"
speed: 5 pies, swim 80 pies
ac: 27
armorclass:
  - name: CA
    desc: "27; <br> <br> __Fort__ +21, <br> __Ref__ +16, <br> __Vol__ +17"
hp: 180
health:
  - name: ""
  - name: PG
    desc: "180"
abilities_top:
  - name: ""

  - name: "Oler sangre"
    desc: "  El megalodon puede oler sangre en el agua hasta una milla (1,6 km) de distancia."

abilities_mid:
  - name: ""
attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+22 (alcance 10 pies, sin armas)\n__Daño__  2d12 + 10 Per plus *Agarrón mejorado*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+22 (ágil, alcance 15 pies)\n__Daño__  2d8 + 10 Per plus *Empujar*"

  - name: "Emerger"
    desc: "`pf2:1` (attack,move) El megalodon Nada hasta su Velocidad de nado, y después [[Acciones/Saltar|Salta verticalmente]] del agua hasta 25 pies (7,5 m) de altura, dando un Golpe contra una criatura en cualquier momento del salto (esto le permite atacar a una criatura hasta 35 pies (10,5 m) por encima de la superficie del agua (o 40 pies [12 m] con la cola). Después del Golpe, el tiburón vuelve a zambullirse."

  - name: "Zarandear"
    desc: "`pf2:1`  **Requisitos** El megalodon ha impactado con un Golpe de mandíbulas en su última acción de este turno.\n* * *\n\n**Efecto** La criatura impactada por el tiburón sufre 2d12 daño cortante."

  - name: "[[Bestiario - Glosario de habilidades/Engullir|Engullir]]"
    desc: "`pf2:1` (attack) Enorme, 2d8+5 contundente, Liberarse 20\n* * *\n\nEl monstruo trata de engullir a una criatura del tamaño indicado o inferior, que tiene agarrada o neutralizada en sus mandíbulas o en su boca. Si una criatura engullida es del tamaño máximo indicado, el monstruo no puede usar de nuevo Engullir. Si la criatura es más pequeña que el máximo, el monstruo suele poder engullir más criaturas; el DJ es quien determina el máximo. El monstruo hace una prueba de Atletismo enfrentada a la CD de Reflejos del objetivo. Si tiene éxito, engulle a la criatura. Ni la boca ni las mandíbulas del monstruo aferran ya a una criatura a la que ha engullido, por lo que el monstruo es libre de nuevo de usarlas para dar un Golpe o un Agarrón. El monstruo no puede atacar a las criaturas a las que ha engullido.\n\nUna criatura engullida queda [[Estados/Agarrado|Agarrada]], [[Estados/Lentificado|Lentificada 1]] y tiene que contener la respiración o empieza a asfixiarse. Sufre la cantidad indicada de daño al ser engullida y al final de cada uno de los turnos en los que sigue estándolo. Si la víctima [[Acciones/Huir|Huye]] del estado agarrado de esta aptitud, sale por la boca del monstruo. Esto libera a cualquier otra criatura capturada que está en la boca o en las mandíbulas de la criatura. Una criatura engullida puede atacar al monstruo que la ha engullido, pero solo con ataques sin armas o con armas de Impedimenta ligera o menor. La criatura que engulle está [[Estados/Desprevenido|Desprevenida]] contra el ataque. Si el monstruo sufre daño perforante o cortante igual o mayor que el valor de Liberarse indicado, infligido por un solo ataque o conjuro, la criatura engullida se libera. Una criatura que se libera Huyendo o infligiendo daño puede respirar de inmediato y abandona el espacio del monstruo que la había engullido.\n\n[[Efectos de Bestiario/Efecto_ Envolver y Engullir|Efecto: Envolver y Engullir]]\n\nSi el monstruo muere, una criatura engullida puede ser liberada por otras criaturas adyacentes al cadáver si invierten un total de tres acciones combinadas abriendo el vientre del monstruo con un arma o un ataque sin armas que inflige daño perforante o cortante."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón mejorado|Agarrón mejorado]]"
    desc: "  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón mejorado en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."

  - name: "[[Bestiario - Glosario de habilidades/Empujar|Empujón 15 pies (4,5 m)]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Empujar en su entrada de daño\n* * *\n\n**Efecto** El monstruo trata de [[Acciones/Empujar|Empujar]] a la criatura. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura. Si Empujar indica una distancia, cambia la distancia indicada en un éxito por dicha distancia."
 
```



Tiburones prehistóricos de increíble tamaño, fuerza y velocidad, los megalodones exploran tanto las aguas profundas como las costeras para saciar su considerable apetito. La presencia de un megalodon afecta de forma innegable al ecosistema acuático local.

* * *

Tiburones de todo tipo y tamaño llevan acechando por los océanos desde los tiempos primordiales, sin haber cambiado mucho en todo este tiempo. Son depredadores eficaces e implacables, con múltiples hileras de dientes afilados como navajas, capaces de desgarrar a sus presas en un instante. Su asombrosa capacidad de oler sangre en el agua significa que se pueden presentar en cualquier escena de masacre acuática.
