---
title: "Parca"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.f05EP7wHuFj8pAml" 
tags:
  - pf2e/creature/type/undead
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/21
  - remaster
statblock: inline
name: "Parca"
level: 21
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/undead/skeletal/grim-reaper.webp| ]]
source: "Monstruos Remaster"
name: "Parca"
level: "Criatura 21"
rare_03: [[Unico]]
alignment: ""
size: "Mediano"
trait_01: [[undead]]
trait_02: [[unholy]]
modifier: 41
perception:
  - name: "**Percepción**"
    desc: "+41; Visión en la oscuridad, Visión verdadera, Ver invisibilidad"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Necril"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +43, Atletismo: +38, Engaño: +40, Intimidación: +43, Religión: +39, Sociedad: +36, Sigilo: +43"
abilityMods: [8, 10, 8, 5, 7, 8]
sourcebook: "_PF2e_"
speed: 50 pies, fly 75 pies
ac: 47
armorclass:
  - name: CA
    desc: "47; <br> <br> __Fort__ +37, <br> __Ref__ +41, <br> __Vol__ +38; +1 por estatus a todas las salvaciones contra la magia"
hp: 320
health:
  - name: ""
  - name: PG
    desc: "320, gracia de la muerte, curación del vacío; __Inmunidades__  efectos de muerte,  enfermedad,  paralizado,  veneno,  inconsciente,  sangrado; __Resistencias__ todo el daño 15"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Guadaña|Guadaña]]"
  - name: "Gracia de la muerte"
    desc: "  La Parca puede elegir si cuenta o no como muerto viviente para los efectos que afectan de forma diferente a los muertos vivientes. Incluso si no cuenta como un muerto viviente, la Parca nunca cuenta como una criatura viva."

  - name: "Vista de estatus"
    desc: "  La Parca conoce automáticamente los Puntos de Golpe, estados, aflicciones y emociones de todas las criaturas a las que puede ver."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "Aura de desventura"
    desc: " (aura,divine,misfortune) 20 pies (6 m)\n\nLas criaturas vivas en el aura deben hacer dos veces todas las tiradas de d20 y utilizar el peor de los resultados.\n\n[[Efectos de Bestiario/Efecto_ Aura de desventura|Efecto: Aura de desventura]]"

  - name: "Muerte acechante"
    desc: "`pf2:r` (divine,teleportation) **Desencadenante** Una criatura a 100 pies (30 m) hace un ataque a distancia o usa una acción con el rasgo concentrar, manipular o movimiento\n* * *\n\n**Efecto** La Parca se teletransporta a una casilla adyacente a la criatura desencadenante y da un Golpe cuerpo a cuerpo contra ella. Si el Golpe impacta, la Parca perturba la acción desencadenante."

  - name: "[[Bestiario - Glosario de habilidades/Curación del vacío|Curación del vacío]]"
    desc: "  Una parca puede elegir entre sufrir o no daño por vitalidad.\n* * *\n\nUna criatura con curación del vacío extrae salud de la energía del vacío en lugar de la energía de vitalidad. Resulta dañado por la energía de vitalidad y no es curado por los efectos curativos de vitalidad. No sufre daño por vacío y resulta curada por los efectos de vacío que curan a los muertos viviente."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Guadaña afilada"
    desc: "+40 (ágil, letal 3d10, mágico, alcance 10 pies, derribo)\n__Daño__  4d10 + 23 Cortante plus *death-strike,energy-drain*"

  - name: "Conjuros divinos innatos"
    desc: "CD 47, ataque +37; __10ro __  _[[Conjuros/Ejecutar|Ejecutar (x4)]]_; __7ro __  _[[Conjuros/Teletransporte interplanario|Teletransporte interplanario]]_; __6ro __  _[[Conjuros/Visión verdadera|visión verdadera (constante)]]_; __3ro __  _[[Conjuros/Acelerar|Acelerar (constante)]]_; __2ro __  _[[Conjuros/Ver lo invisible|ver lo invisible (constante)]]_"

  - name: "Golpe mortal"
    desc: " (death) Una criatura que sufre un impacto crítico de cualquiera de los ataques de la Parca o que sufre un fallo crítico contra cualquiera de sus conjuros debe tener éxito en una salvación de `CD 47 Fortaleza` o morir."

  - name: "Drenaje de energía"
    desc: "  Cuando la Parca impacta inflige daño con la guadaña, recupera 20 Puntos de Golpe y el objetivo debe tener éxito en una salvación de `CD 43 Fortaleza` o quedar [[Estados/Condenado|Condenado 1]]. Si el objetivo ya estaba condenado, su valor de condenado se incrementa en 1 (hasta un máximo de [[Estados/Condenado|Condenado 3]])."

  - name: "Muerte definitiva"
    desc: "  Una criatura que muere a manos de la Parca no puede ser devuelta a la vida por ningún método excepto una intervención divina."

  - name: "Infundir arma"
    desc: " (divine) Cualquier guadaña obtiene el rasgo ágil, no puede ser desarmada y se convierte en una _guadaña +3 de golpe superior afilada_ cuando la empuña la Parca.\n\nSi la Parca Golpea a una criatura que tiene una debilidad a cualquier tipo específico de daño, el daño de la guadaña cuenta como de ese tipo, además de cortante."
 
```



La Parca es la personificación impávida de la muerte. Silencioso como una tumba e inexorable como el propio tiempo, este ser legendario persigue y aniquila a las criaturas que han evadido a la muerte durante demasiado tiempo. A veces la Parca llega sin avisar. Otras veces llega para rematar la faena que otros no han podido acabar. La Parca no sirve a ningún dios, infernal, eón o ser de otro mundo. La temen y la desprecian tanto los psicopompos como los celestiales, pero pocos (si es que hay alguno) se atreven a interponerse en su camino. Como una plaga eterna, mata a cualquiera que intenta curar de su presencia al multiverso. Está sola y mantiene en secreto sus razonamientos. Los lamentos, tanto de los mortales como de los inmortales, caen en oídos sordos una vez la Parca ha elegido su presa. Su razonamiento es silencioso e inescrutable para la mente mortal pero, sea cual sea su elección, el resultado es definitivo.

Mientras que algunas leyendas afirman que la Parca se aparece a todos cuando mueren, la verdad es más inquietante. Semejantes vigilias son en realidad competencia de los psicopompos, inmortales encargados de la protección y de la guía de las almas mortales hasta la otra vida (pág. 293). En su lugar, la Parca pone en práctica los siniestros planes de Abaddon, donde gobiernan los Jinetes del Apocalipsis. De hecho, hay muchas similaridades de forma y tamaño entre la Parca y Caronte, el Jinete de la Muerte, pero no hay registros que demuestren que dichos seres trabajan juntos. En su lugar, la Parca es algo parecido a una manifestación del propio Abaddon y, en este contexto, se cree que es una encarnación del misterioso Primer Jinete. Cuando la Parca visita un mundo, no lo hace como un ángel misericordioso, sino como un implacable segador de vidas. Quienes caen ante la Parca, no es que estuvieran destinados a morir, sino que fueron seleccionados, perseguidos y abatidos.

Quizá el detalle más aterrador que rodea a la leyenda de la Parca es su naturaleza como un solo ser, puesto que algunos creen que existe más de una en el Gran Más Allá. Existen rumores de una cábala de por lo menos nueve Parcas, acechando la realidad y segando a los vivos como si fueran servidoras de la auténtica entropía. Según las enseñanzas de algunas sectas mortales, el objetivo final de la Parca es acabar con el ciclo de la vida y de la muerte y gobernar como ama silenciosa de un Universo vacío.
