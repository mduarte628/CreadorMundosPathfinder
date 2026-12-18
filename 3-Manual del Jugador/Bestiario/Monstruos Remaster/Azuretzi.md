---
title: "Azuretzi"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.7tEh5FxHDphUgsAg" 
tags:
  - pf2e/creature/type/monitor
  - pf2e/creature/type/protean
  - pf2eMonster
  - pf2e/creature/level/5
  - remaster
statblock: inline
name: "Azuretzi"
level: 5
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/monitor/protean/azuretzi.webp| ]]
source: "Monstruos Remaster"
name: "Azuretzi"
level: "Criatura 5"

alignment: ""
size: "Pequeño"
trait_01: [[monitor]]
trait_02: [[protean]]
modifier: 11
perception:
  - name: "**Percepción**"
    desc: "+11; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Chthonian, Empyrean, Protean"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +11, Arcanos: +11, Engaño: +13, Interpretacion: +13, Sigilo: +13, Supervivencia: +11, Latrocinio: +13"
abilityMods: [2, 4, 4, 4, 2, 4]
sourcebook: "_PF2e_"
speed: 25 pies, fly 25 pies, swim 25 pies
ac: 22
armorclass:
  - name: CA
    desc: "22; <br> <br> __Fort__ +11, <br> __Ref__ +15, <br> __Vol__ +11; +1 por estatus a todas las salvaciones contra la magia"
hp: 75
health:
  - name: ""
  - name: PG
    desc: "75, (curación rápida 2); __Resistencias__ precisión 5, anatomía proteica 8"
abilities_top:
  - name: ""

  - name: "Sentido de la entropía"
    desc: " (divine,prediction) Un azuretzi puede anticipar la presencia más probable de una criatura mediante una comprensión sobrenatural de las probabilidades caóticas y del azar. Esto le concede la aptitud de sentir a las criaturas en el rango indicado. [[Conjuros/Velo de privacidad|Velo de privacidad]] evita automáticamente (sin prueba de contrarrestar) que la criatura sea detectada mediante el sentido de la entropía."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Curación rápida|Curación rápida 2]]"
    desc: "  Un monstruo con esta aptitud recupera la cantidad indicada de Puntos de Golpe cada asalto al inicio de su turno."

  - name: "[[Glosario - Habilidades de familiares/(Proteica) Anatomía proteica|Anatomía proteica 8]]"
    desc: " (divine) Los órganos vitales del azuretsi se mueven y cambian de forma y de posición constantemente. Inmediatamente después de que el azuretzi sufre daño por ácido, electricidad o sónico, obtiene la cantidad indicada de resistencia a dicho tipo de daño. Esto dura 1 hora o hasta la siguiente vez que el proteico sufre daño de uno de los demás tipos (en cuyo caso su resistencia cambia para encajar con dicho tipo), lo que sucede primero.\n\nEl azuretsi es inmune a los efectos de polimorfia si no es un objetivo voluntario. Si queda [[Estados/Cegado|Cegado]] o [[Estados/Ensordecido|Ensordecido]], se recupera automáticamente al final de su siguiente turno, puesto que nuevos órganos sensoriales crecen para reemplazar a los afectados.\n\n[[Efectos de Bestiario/Efecto_ Anatomía proteica|Efecto: Anatomía proteica]]"

  - name: "Sustracción de conjuros"
    desc: "`pf2:r`  **Desencadenante** Una criatura con un efecto de conjuro activo a 30 pies (9 m) o menos del azuretzi no consigue resistir el Toque burlón de otro azuretzi\n* * *\n\n**Efecto** El azuretzi hace una prueba de `Latrocinio` para contrarrestar un conjuro que afecta a la criatura objetivo. Con un éxito, el azuretzi se transfiere a sí mismo el efecto de conjuro, manteniendo la duración restante. A continuación el objetivo queda temporalmente inmune durante 24 horas a Sustracción de conjuros."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+15 (sutil, mágico, sin armas)\n__Daño__  2d10 + 5 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+15 (ágil, sutil, mágico, sin armas)\n__Daño__  2d8 + 5 Cortante"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+13 (mágico, alcance 15 pies)\n__Daño__  2d12 + 5 Con plus *Agarrón *"

  - name: "Conjuros divinos innatos"
    desc: "CD 22, ataque +12; __4ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio]]_, _[[Conjuros/Movimiento sin restricciones|Movimiento sin restricciones (constante)]]_; __3ro __  _[[Conjuros/Crisis de fe|Crisis de fe]]_, _[[Conjuros/Disipar magia|Disipar magia]]_, _[[Conjuros/Estallar|Estallar]]_; __2ro __  _[[Conjuros/Ataque de risa|Ataque de risa]]_"

  - name: "[[Bestiario - Glosario de habilidades/Constreñir|Constreñir]]"
    desc: "`pf2:1`  1d12+5 contundente, `CD 21 Fortaleza`\n* * *\n\nEl monstruo inflige la cantidad indicada de daño a cualquier número de criaturas [[Estados/Agarrado|Agarradas]] o [[Estados/Neutralizado|Neutralizadas]] por él. Cada una de dichas criaturas puede hacer una salvación básica de Fortaleza con la CD indicada."

  - name: "Imitar forma"
    desc: "`pf2:2` (concentrar,divine,polymorph) Como Cambiar de forma, pero un azuretzi puede adoptar la forma de una criatura Mediana o más pequeña. Puede imitar a una criatura específica a la que puede ver, pero debe tener éxito en una prueba de `CD 25 Perception check` o la imitación resulta perturbada. Se puede transformar de nuevo en la misma criatura sin hacer prueba alguna, pero tan solo puede retener a la vez los detalles de una apariencia específica. Puede Disipar el efecto como una acción gratuita para volver a su forma natural.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Toque burlón"
    desc: "`pf2:2` (divine) **Requisitos** El azuretzi no está usando actualmente Toque burlón sobre un conjuro\n* * *\n\n**Efecto** El azuretzi imita con un toque la aptitud mágica de una criatura. El azuretzi hace una prueba de `Latrocinio` contra la CD de Voluntad del objetivo.\n* * *\n\n**Éxito crítico** El azuretzi aprende todos los conjuros de 3.er rango o menor que el objetivo tiene disponibles para lanzar y elige uno. Obtiene dicho conjuro como conjuro divino innato de imitación y puede lanzarlo una vez como un conjuro divino innato utilizando su propia CD y modificador al ataque de conjuros. El conjuro se pierde si no se utiliza en 24 horas. La criatura no puede lanzar el conjuro de imitación hasta que el azuretzi lo lanza primero o pasa el período de 24 horas, lo que antes sucede.\n\n**Éxito** Como éxito crítico, pero el conjuro de imitación se pierde al cabo de 1 hora y la criatura tocada puede lanzar el conjuro normalmente.\n\n**Fallo** Como éxito crítico, pero el conjuro de imitación se pierde al final del siguiente turno del azuretzi y la criatura tocada puede lanzar el conjuro normalmente.\n\n**Fallo crítico** Toque burlón no tiene efecto."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Los azuretzis son criaturas sinuosas y serpentinas con dientes afilados como dagas, cubiertas de escamas de color azul brillante con reflejos moteados de color púrpura y rosa, que brillan formando pareidolias de rostros lascivos y risueños. Las fuerzas caóticas del Maelstrom engendran a estos pequeños proteicos a partir de diversas fuentes: el apareamiento físico entre azuretzis de mayor edad, la promoción paradójica de los bestiales naunet y posiblemente a partir de peticionarios mortales, aunque podrían estar simplemente confundiendo los supuestos recuerdos de los mortales con experiencias obtenidas en juegos de mímica. No hay que esperar nunca que funcionen siguiendo reglas racionales y consistentes.

Los azuretzis representan el humor del caos, particularmente en la forma de la burla y la parodia mediante una mímica exagerada, convirtiendo los rasgos del objetivo en un hazmerreír.

* * *

Guardianes del desorden y nativos del Plano del caos primigenio conocido como Maelstrom, los proteicos consideran que su razón de ser es fomentar el desorden y acelerar los finales entrópicos. Los más poderosos de ellos son unos semidioses colectivamente conocidos como los señores de los proteicos, aunque son unos seres muy misteriosos, cuyos cultos en el Universo tienden a ser desconocidos y herméticos.

Los proteicos se dividen entre sí en un sistema de castas poco rígido y disponen de una asombrosa variedad de poderes. La mayoría tiene el cuerpo serpentiforme, con la cabeza de una bestia primigenia. Los eruditos llevan mucho tiempo interrogándose sobre este hecho (que los vástagos de la disolución y del desorden compartan tantos rasgos), señalando que hay alguna semblanza de orden incluso en el caos más puro. Otros notan que la forma serpentina es una de las más primigenias, quizá sugiriendo que en una realidad del alba de los tiempos, semejantes formas eran todo lo que podía existir. Por su parte, los proteicos no dicen gran cosa sobre el asunto, lo que quizá irónicamente no hace sino añadir más leña a la hoguera de la confusión y la falta de consenso que les rodea. Después de todo, si ni siquiera se puede confiar en que el caos sea caótico, ¿no es esa la forma más pura de entropía?.
