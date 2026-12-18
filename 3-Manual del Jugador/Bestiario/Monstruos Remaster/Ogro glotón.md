---
title: "Ogro glotón"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.xoxH6PLtYX5P6pqE" 
tags:
  - pf2e/creature/type/giant
  - pf2e/creature/type/humanoid
  - pf2eMonster
  - pf2e/creature/level/4
  - remaster
statblock: inline
name: "Ogro glotón"
level: 4
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/humanoid/giant/ogre-glutton.webp| ]]
source: "Monstruos Remaster"
name: "Ogro glotón"
level: "Criatura 4"

alignment: ""
size: "Grande"
trait_01: [[giant]]
trait_02: [[Humanoide]]
modifier: 6
perception:
  - name: "**Percepción**"
    desc: "+6; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Jotun"
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +12, Intimidación: +10, Supervivencia: +6"
abilityMods: [6, -1, 4, -2, 0, -2]
sourcebook: "_PF2e_"
speed: 30 pies
ac: 18
armorclass:
  - name: CA
    desc: "18; <br> <br> __Fort__ +14, <br> __Ref__ +7, <br> __Vol__ +6"
hp: 70
health:
  - name: ""
  - name: PG
    desc: "70"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Gran hacha|Gran hacha]], [[Equipamiento/Armadura de cuero|Armadura de cuero]]"
abilities_mid:
  - name: ""
attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Gran hacha"
    desc: "+14 (alcance 10 pies, barrido)\n__Daño__  1d12 + 8 Cortante"

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+14 (sin armas)\n__Daño__  1d8 + 8 Per plus *gluttons-feast,grab*"

  - name: "Festín del glotón"
    desc: "  Si el ogro glotón daña a una criatura viva con su Golpe de mandíbulas, obtiene 1d4 Puntos de Golpe temporales durante 1 minuto.\n\n[[Efectos de Bestiario/Efecto_ Festín del glotón|Efecto: Festín del glotón]]"

  - name: "Acometida del glotón"
    desc: "`pf2:2`  El ogro glotón da dos Zancadas y un Golpe de mandíbulas. Si daña a una criatura viva con este Golpe, los Puntos de Golpe temporales que obtiene de festín del glotón se incrementan a 2d4."

  - name: "[[Bestiario - Glosario de habilidades/Engullir|Engullir]]"
    desc: "`pf2:1` (attack) Pequeño, 2d4+4 contundente, Liberarse 14\n* * *\n\nEl monstruo trata de engullir a una criatura del tamaño indicado o inferior, que tiene agarrada o neutralizada en sus mandíbulas o en su boca. Si una criatura engullida es del tamaño máximo indicado, el monstruo no puede usar de nuevo Engullir. Si la criatura es más pequeña que el máximo, el monstruo suele poder engullir más criaturas; el DJ es quien determina el máximo. El monstruo hace una prueba de Atletismo enfrentada a la CD de Reflejos del objetivo. Si tiene éxito, engulle a la criatura. Ni la boca ni las mandíbulas del monstruo aferran ya a una criatura a la que ha engullido, por lo que el monstruo es libre de nuevo de usarlas para dar un Golpe o un Agarrón. El monstruo no puede atacar a las criaturas a las que ha engullido.\n\nUna criatura engullida queda [[Estados/Agarrado|Agarrada]], [[Estados/Lentificado|Lentificada 1]] y tiene que contener la respiración o empieza a asfixiarse. Sufre la cantidad indicada de daño al ser engullida y al final de cada uno de los turnos en los que sigue estándolo. Si la víctima [[Acciones/Huir|Huye]] del estado agarrado de esta aptitud, sale por la boca del monstruo. Esto libera a cualquier otra criatura capturada que está en la boca o en las mandíbulas de la criatura. Una criatura engullida puede atacar al monstruo que la ha engullido, pero solo con ataques sin armas o con armas de Impedimenta ligera o menor. La criatura que engulle está [[Estados/Desprevenido|Desprevenida]] contra el ataque. Si el monstruo sufre daño perforante o cortante igual o mayor que el valor de Liberarse indicado, infligido por un solo ataque o conjuro, la criatura engullida se libera. Una criatura que se libera Huyendo o infligiendo daño puede respirar de inmediato y abandona el espacio del monstruo que la había engullido.\n\n[[Efectos de Bestiario/Efecto_ Envolver y Engullir|Efecto: Envolver y Engullir]]\n\nSi el monstruo muere, una criatura engullida puede ser liberada por otras criaturas adyacentes al cadáver si invierten un total de tres acciones combinadas abriendo el vientre del monstruo con un arma o un ataque sin armas que inflige daño perforante o cortante."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Los ogros glotones llevan el acto de alimentarse a extremos horripilantes, puesto que son capaces de extender sus bocazas hasta engullir entero a un mediano. Son comunes los relatos de los ogros glotones engañados para que se comieran escudos con el borde afilado como una navaja o barriles llenos de carne envenenada, pero ese es un pobre consuelo para quienes han sido tragados vivos por estos famélicos gigantes. Además de sus sádicos modales en la mesa, los ogros glotones tienen una inquietante facilidad para diseñar «juegos» violentos que son poco más que torturas prolongadas, aunque quienes de alguna forma consiguen ganar a un glotón siguiendo las reglas de su propio juego, pueden irritarle lo suficiente como para que la rabieta resultante les proporcione una oportunidad para escapar.

* * *

Para muchas sociedades, los ogros personifican la brutalidad, la violencia amoral y la crueldad avariciosa. De 10 pies (3 m) de altura y densamente musculados, suelen ser tan fuertes como crueles. Los peores son sádicos que disfrutan del asesinato, la tortura y la violencia en todas sus formas, sin remordimiento alguno. Aunque prefieren desahogar sus impulsos violentos contra otros humanoides (cuanto más pequeños, mejor) la cautividad a manos de un ogro puede acabar de forma terrorífica para cualquiera lo suficientemente desafortunado: siendo su cena. Pero con todo y su gran creatividad a la hora de infligir dolor, a menudo olvidan que sus juguetes carecen de su propia y robusta fortaleza y de su elevada tolerancia al dolor, por lo que muchos de sus cautivos mueren antes de lo que ellos querrían. Mientras tanto, quienes consiguen sobrevivir a la cautividad en la despensa de un ogro a menudo salen de la misma con cicatrices mentales duraderas. Sin embargo, un cautivo capaz de mantenerse alerta puede a veces engañar a los brutos prometiéndoles tesoro, fuentes de alimentación más abundantes u otras crudas diversiones, sacando partido de la inteligencia (a menudo limitada) del ogro para ingeniarse oportunidades de huir o de vengarse.

Se reúnen en grupos llamados familias, aunque sus miembros no siempre tienen consanguinidad. El ogro más poderoso de cualquier familia es el «jefe», por lo general el patriarca o la matriarca de la familia, a quien los demás aprenden a obedecer rápidamente, so pena de ser apalizados por los leales a aquél. Los ogros anidan en cavernas, ruinas desmoronadas o cabañas dilapidadas, lo suficientemente cerca de los asentamientos humanoides o de los senderos de caza como para que les sea fácil hacer incursiones. Sus guaridas son asquerosas y frecuentemente contienen evidencias demasiado reconocibles de su depravación, junto a tesoros surtidos robados a cautivos del pasado.
