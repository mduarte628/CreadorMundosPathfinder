---
title: "Gusano del vacío"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.gG996DKEdYMiT2na" 
tags:
  - pf2e/creature/type/monitor
  - pf2e/creature/type/protean
  - pf2eMonster
  - pf2e/creature/level/1
  - remaster
statblock: inline
name: "Gusano del vacío"
level: 1
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/monitor/protean/voidworm.webp| ]]
source: "Monstruos Remaster"
name: "Gusano del vacío"
level: "Criatura 1"

alignment: ""
size: "Menudo"
trait_01: [[monitor]]
trait_02: [[protean]]
modifier: 4
perception:
  - name: "**Percepción**"
    desc: "+4; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Chthonian, Protean"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +7, Engaño: +6, Religión: +4, Sigilo: +7"
abilityMods: [-1, 4, 0, -1, -1, 1]
sourcebook: "_PF2e_"
speed: 20 pies, fly 40 pies
ac: 17
armorclass:
  - name: CA
    desc: "17; <br> <br> __Fort__ +5, <br> __Ref__ +9, <br> __Vol__ +6"
hp: 16
health:
  - name: ""
  - name: PG
    desc: "16, curación rápida 1; __Resistencias__ precisión 3, anatomía proteica 5"
abilities_top:
  - name: ""

  - name: "Sentido de la entropía (impreciso) 30 pies (9 m)"
    desc: " (divine,prediction) Un gusano del vacío puede anticipar la presencia más probable de una criatura mediante una comprensión sobrenatural de las probabilidades caóticas y del azar. Esto le concede la aptitud de sentir a las criaturas en el rango indicado. [[Conjuros/Velo de privacidad|Velo de privacidad]] evita automáticamente (sin prueba de contrarrestar) que la criatura sea detectada mediante el sentido de la entropía."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Curación rápida|Curación rápida 1]]"
    desc: "  Un monstruo con esta aptitud recupera la cantidad indicada de Puntos de Golpe cada asalto al inicio de su turno."

  - name: "[[Glosario - Habilidades de familiares/(Proteica) Anatomía proteica|Anatomía proteica 5]]"
    desc: " (divine) Los órganos vitales del gusano del vacío se mueven y cambian de forma y de posición constantemente. Inmediatamente después de que el gusano del vacío sufre daño por ácido, electricidad o sónico, obtiene la cantidad indicada de resistencia a dicho tipo de daño. Esto dura 1 hora o hasta la siguiente vez que el proteico sufre daño de uno de los demás tipos (en cuyo caso su resistencia cambia para encajar con dicho tipo), lo que sucede primero.\n\nEl gusano del vacío es inmune a los efectos de polimorfia si no es un objetivo voluntario. Si queda [[Estados/Cegado|Cegado]] o [[Estados/Ensordecido|Ensordecido]], se recupera automáticamente al final de su siguiente turno, puesto que nuevos órganos sensoriales crecen para reemplazar a los afectados.\n\n[[Efectos de Bestiario/Efecto_ Anatomía proteica|Efecto: Anatomía proteica]]"

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+9 (sutil, mágico, sin armas)\n__Daño__  1d8 + 1 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+9 (sutil, mágico)\n__Daño__  1d4 + 1 Cortante plus *confounding-lash*"

  - name: "Conjuros divinos innatos"
    desc: "CD 16, ataque +8; __4ro __  _[[Conjuros/Leer augurios|Leer augurios]]_, _[[Conjuros/Movimiento sin restricciones|Movimiento sin restricciones (constante)]]_; __2ro __  _[[Conjuros/Contorno borroso|Contorno borroso (solo a sí mismo)]]_, _[[Conjuros/Niebla|Niebla]]_\n__Cantrips__  __(4ro)__ _[[Conjuros/Fantasía|Fantasía]]_, _[[Conjuros/Luz|Luz]]_, _[[Conjuros/Prestidigitación|Prestidigitación]]_"

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,divine,polymorph) El gusano del vacío adopta la apariencia de un animal Menudo. Esto no cambia su Velocidad ni sus bonificadores al ataque y al daño con sus Golpes, pero podría cambiar el tipo de daño que sus Golpes infligen.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Látigo desconcertante"
    desc: " (divine,emoción,mental) Una criatura impactada por el Golpe de cola de un gusano del vacío queda [[Estados/Anonadado|Anonadada 1]] durante 1 asalto ([[Estados/Anonadado|Anonadada 2]] con un impacto crítico). Una salvación con éxito de `CD 16 Voluntad` niega este efecto y concede inmunidad temporal al látigo desconcertante durante 1 minuto."
 
```



Otros proteicos no consideran que el ser volador e iridiscente conocido como gusano del vacío forme parte de ninguna casta proteica, sino que en su lugar es tan solo un vergonzoso efecto secundario de la constantemente revuelta energía del Maelstrom. Llamar proteico a un gusano del vacío en presencia de un proteico más poderoso es una forma infalible de empezar una pelea.

Los propios gusanos del vacío tienen poco interés en saber si alguien les considera proteicos o no. Mantienen una ecología próspera en el Maelstrom, revoloteando en bancos de hasta veinte ejemplares y jugando en el caos de sus siempre cambiantes realidades. En cualquier otra parte (como por ejemplo en el Universo), los gusanos del vacío quedan fascinados por el principio de la permanencia de los objetos; muchos se anclan a rasgos específicos de una región (como por ejemplo una ladera o un estanque) y revolotean a su alrededor durante meses o incluso años esperando que el objeto de su curiosidad cambie. Cambios menores (como por ejemplo el cambio de color de un árbol en otoño, la lenta descomposición de un cadáver o las periódicas emisiones de vapor de un géiser) resultan fascinantes para ellos. Un gusano del vacío mide unos 2 pies (60 cm) de longitud y pesa 2 libras (900 g).

* * *

Guardianes del desorden y nativos del Plano del caos primigenio conocido como Maelstrom, los proteicos consideran que su razón de ser es fomentar el desorden y acelerar los finales entrópicos. Los más poderosos de ellos son unos semidioses colectivamente conocidos como los señores de los proteicos, aunque son unos seres muy misteriosos, cuyos cultos en el Universo tienden a ser desconocidos y herméticos.

Los proteicos se dividen entre sí en un sistema de castas poco rígido y disponen de una asombrosa variedad de poderes. La mayoría tiene el cuerpo serpentiforme, con la cabeza de una bestia primigenia. Los eruditos llevan mucho tiempo interrogándose sobre este hecho (que los vástagos de la disolución y del desorden compartan tantos rasgos), señalando que hay alguna semblanza de orden incluso en el caos más puro. Otros notan que la forma serpentina es una de las más primigenias, quizá sugiriendo que en una realidad del alba de los tiempos, semejantes formas eran todo lo que podía existir. Por su parte, los proteicos no dicen gran cosa sobre el asunto, lo que quizá irónicamente no hace sino añadir más leña a la hoguera de la confusión y la falta de consenso que les rodea. Después de todo, si ni siquiera se puede confiar en que el caos sea caótico, ¿no es esa la forma más pura de entropía?.
