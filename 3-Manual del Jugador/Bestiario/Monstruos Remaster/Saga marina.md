---
title: "Saga marina"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.iQ9RTWtyPpztQMBy" 
tags:
  - pf2e/creature/type/amphibious
  - pf2e/creature/type/hag
  - pf2e/creature/type/humanoid
  - pf2eMonster
  - pf2e/creature/level/3
  - remaster
statblock: inline
name: "Saga marina"
level: 3
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/humanoid/hag/sea-hag.webp| ]]
source: "Monstruos Remaster"
name: "Saga marina"
level: "Criatura 3"

alignment: ""
size: "Mediano"
trait_01: [[Anfibio]]
trait_02: [[hag]]
trait_03: [[Humanoide]]
modifier: 10
perception:
  - name: "**Percepción**"
    desc: "+10; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Aklo, Común, Jotun, Fey, Thalassic"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +8, Atletismo: +11, Engaño: +10, Ocultismo: +8, Sigilo: +8"
abilityMods: [4, 3, 4, 1, 3, 3]
sourcebook: "_PF2e_"
speed: 25 pies, swim 35 pies
ac: 19
armorclass:
  - name: CA
    desc: "19; <br> <br> __Fort__ +11, <br> __Ref__ +8, <br> __Vol__ +10; +1 por estatus a todas las salvaciones contra la magia"
hp: 45
health:
  - name: ""
  - name: PG
    desc: "45; __Inmunidades__  polimorfía; __Debilidades__ hierro frio 3"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Aquelarre|Aquelarre]]"
    desc: " (mental,occult) Una saga marina añade [[Conjuros/Caminar sobre las aguas|Caminar sobre las aguas]], [[Conjuros/Forma humanoide|Forma humanoide]] y [[Conjuros/Maldición del marinero|Maldición del marinero]] a los conjuros de su aquelarre. Su CD de conjuros cuando dirige un aquelarre es 20.\n* * *\n\nEste monstruo puede crear un aquelarre con otras dos o más criaturas que también disponen de dicha aptitud. Esto implica llevar a cabo una ceremonia de 8 horas con todos los futuros miembros. Una vez formado, cada miembro obtiene ajustes de élite, ajustando su nivel como corresponde. Los miembros de un aquelarre pueden sentir la ubicación y el estado de otros miembros invirtiendo una acción individual, que tiene el rasgo concentrar, y pueden percibir qué está sintiendo otro miembro del aquelarre como una actividad de dos acciones, que tiene también el rasgo concentrar.\n\nLos aquelarres también conceden conjuros y rituales a sus miembros, pero éstos sólo se pueden lanzar en cooperación entre tres miembros del aquelarre a menos de 30 pies (9 m) de distancia unos de otros. Un miembro del aquelarre puede contribuir a un conjuro de aquelarre con una actividad de lanzamiento de conjuros de una sola acción que tenga un único componente verbal. Si dos miembros del aquelarre han contribuido con estas acciones en el último asalto, un tercer miembro puede lanzar un conjuro de aquelarre en su turno gastando las acciones de lanzamiento de conjuros habituales. Un aquelarre puede lanzar sus conjuros de aquelarre un número ilimitado de veces, pero sólo puede lanzar un conjuro de aquelarre en cada asalto. Todos los aquelarres conceden el conjuro [[Conjuros/Metamorfosis maldita|Metamorfosis maldita]] de 8.º nivel y todos los conjuros siguientes, que el aquelarre puede lanzar a cualquier nivel hasta el 5.º: [[Conjuros/Augurio|Augurio]], [[Conjuros/Cadáver parlante|Cadáver parlante]], [[Conjuros/Clariaudiencia|Clariaudiencia]], [[Conjuros/Clarividencia|Clarividencia]], [[Conjuros/Disfraz ilusorio|Disfraz ilusorio]], [[Conjuros/Escena ilusoria|Escena ilusoria]], [[Conjuros/Hechizar|Hechizar]], [[Conjuros/Mensaje onírico|Mensaje onírico]] y [[Conjuros/Ojo explorador|Ojo explorador]]. Las criaturas individuales con la aptitud aquelarre también conceden conjuros adicionales a cualquier aquelarre al que se unan. Un aquelarre también puede lanzar el ritual [[Conjuros/Controlar el clima|Controlar el clima]], con una CD de 23 en lugar de la CD normal.\n\nSi un miembro del aquelarre lo abandona o la muerte de un miembro provoca que el aquelarre tenga menos de tres miembros, los miembros restantes mantienen sus ajustes de élite durante 24 horas, pero, sin suficientes miembros para contribuir a las acciones necesarias, no pueden lanzar conjuros de aquelarre."

  - name: "Trato de la saga marina"
    desc: " (concentrar,exploration,occult,polymorph) La saga marina puede hacer un trato con una criatura voluntaria, cuya mente debe estar en buen estado. La criatura entrega una cualidad especial o apreciada, como por ejemplo su valor, su belleza o su voz. A cambio, la saga invierte 1 minuto polimorfando a la criatura a una forma que esta desea.\n\nEsto funciona como [[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]. Podría tratarse de una transformación total o tan solo de cambiar uno o más aspectos del cuerpo del objetivo, y no puede hacer que la criatura acabe siendo más de un tamaño menor o mayor. La criatura cambia sus Velocidades de acuerdo con la nueva forma. No cambia los bonificadores al ataque y al daño de sus Golpes, pero podría cambiar el tipo de daño que estos infligen. Esto tiene una duración ilimitada y, mientras está transformada, la criatura está [[Estados/Indispuesto|Indispuesta 2]] y no puede reducir por debajo de 2 su estado indispuesta. La criatura puede comer y beber lenta y cuidadosamente a pesar de estar indispuesta. La única forma de recuperar la cualidad perdida usada como pago es derrotar a la saga marina o hacer otro trato para su retorno. Acabar con el trato de esta forma también elimina la transformación."

abilities_mid:
  - name: ""
attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+12 (ágil, mágico, sin armas)\n__Daño__  1d10 + 4 Cortante"

  - name: "Conjuros de aquelarre"
    desc: "CD 20, ataque +12; __8ro __ (1 slots) _[[Conjuros/Metamorfosis maldita|Metamorfosis maldita]]_; __5ro __ (1 slots) _[[Conjuros/Augurio|Augurio]]_, _[[Conjuros/Cadáver parlante|Cadáver parlante]]_, _[[Conjuros/Caminar sobre las aguas|Caminar sobre las aguas]]_, _[[Conjuros/Clariaudiencia|Clariaudiencia]]_, _[[Conjuros/Clarividencia|Clarividencia]]_, _[[Conjuros/Disfraz ilusorio|Disfraz ilusorio]]_, _[[Conjuros/Escena ilusoria|Escena ilusoria]]_, _[[Conjuros/Forma humanoide|Forma humanoide]]_, _[[Conjuros/Hechizar|Hechizar]]_, _[[Conjuros/Maldición del marinero|Maldición del marinero]]_, _[[Conjuros/Mensaje onírico|Mensaje onírico]]_, _[[Conjuros/Ojo explorador|Ojo explorador]]_"

  - name: "Rituals"
    desc: "_Controlar el clima_"

  - name: "Mirada fatal"
    desc: "`pf2:2` (curse,emoción,fear,mental,occult) La saga mira a una criatura, afligiéndola con un sentido mordiente de inminente perdición, con un resultado que depende de su salvación de Voluntad (CD 20). No hace falta que el objetivo sea capaz de verla.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada.\n\n**Éxito** La criatura queda [[Estados/Asustado|Asustada 1]].\n\n**Fallo** La criatura queda asustada 1 y [[Estados/Lentificado|Lentificada 1]] durante un asalto. Si el objetivo estaba moribundo, queda [[Estados/Inconsciente|Inconsciente]] durante 1 día. Al final del día, debe hacer una salvación de `CD 20 Fortaleza`; si falla, muere.\n\n**Fallo crítico** Como fallo, pero la criatura queda [[Estados/Asustado|Asustada 2]] y lentificada 1 durante 1 minuto."
 
```



Las sagas marinas se especializan en la magia de transformación, abusando de quienes están desesperados por cambiar algún aspecto de su apariencia física. Los objetivos a menudo incluyen a quienes sufren inseguridad acerca de su cuerpo o a quienes están desesperados por residir en un entorno diferente, como por ejemplo las criaturas acuáticas que quieren vivir en tierra firme. A estas sagas se las conoce por tentar a sus desesperadas víctimas con ofertas trágicas y muy dolorosas, aunque se sabe que también les gusta ahogar y devorar a los marineros que se acercan demasiado a donde viven.

Una saga marina tiene la parte superior de un humanoide y la parte inferior de un pulpo, con la piel translúcida y luces brillantes visibles por debajo de su carne. Una saga marina puede formar parte de un aquelarre, pero su naturaleza acuática a menudo le impide reunirse con otros tipos de sagas en aquelarres mixtos.

* * *

Las sagas son depredadores maléficos que utilizan la magia y la manipulación para atraer a sus garras a niños y jóvenes adultos. Aunque sus formas verdaderas son espeluznantes y horribles, pasan gran parte de su vida disfrazadas de mujeres normales. Buscan objetivos infelices, inocentes o de alguna forma vulnerables, abusando de sus debilidades antes de arrebatarlos. La saga típica es abusiva, controladora y narcisista. Aunque posiblemente existen sagas menos maliciosas, raramente revelan su forma verdadera, haciendo que sea casi imposible dar con ellas.
