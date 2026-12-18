---
title: "Keketar"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.N6boridCRcdXCe7k" 
tags:
  - pf2e/creature/type/monitor
  - pf2e/creature/type/protean
  - pf2eMonster
  - pf2e/creature/level/17
  - remaster
statblock: inline
name: "Keketar"
level: 17
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/monitor/protean/keketar.webp| ]]
source: "Monstruos Remaster"
name: "Keketar"
level: "Criatura 17"

alignment: ""
size: "Grande"
trait_01: [[monitor]]
trait_02: [[protean]]
modifier: 30
perception:
  - name: "**Percepción**"
    desc: "+30; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Chthonian, Empyrean, Protean; telepatía 100 pies (30 m), habla verdadera"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +26, Atletismo: +33, Engaño: +32, Diplomacia: +34, Intimidación: +34, Religión: +30, Sigilo: +30"
abilityMods: [8, 5, 7, 5, 7, 7]
sourcebook: "_PF2e_"
speed: 40 pies, fly 50 pies, swim 40 pies
ac: 40
armorclass:
  - name: CA
    desc: "40; <br> <br> __Fort__ +30, <br> __Ref__ +28, <br> __Vol__ +34; +1 por estatus a todas las salvaciones contra la magia"
hp: 260
health:
  - name: ""
  - name: PG
    desc: "260, curación rápida 10; __Resistencias__ precisión 10, anatomía proteica 25"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Telepatía|Telepatía 100 pies (30 m)]]"
    desc: " (aura,magical,mental) Un monstruo con telepatía puede comunicarse mentalmente con cualquier criatura en el radio indicado, si comparten un idioma. Esto no le concede ningún acceso especial a sus pensamientos, ni comunica más información de lo que haría el habla normal."

  - name: "Sentido de la entropía (impreciso) 60 pies (18 m)"
    desc: " (divine,prediction) Un keketar puede anticipar la presencia más probable de una criatura mediante una comprensión sobrenatural de las probabilidades caóticas y del azar. Esto le concede la aptitud de sentir a las criaturas en el rango indicado. [[Conjuros/Velo de privacidad|Velo de privacidad]] evita automáticamente (sin prueba de contrarrestar) que la criatura sea detectada mediante el sentido de la entropía."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Curación rápida|Curación rápida 10]]"
    desc: "  Un monstruo con esta aptitud recupera la cantidad indicada de Puntos de Golpe cada asalto al inicio de su turno."

  - name: "[[Glosario - Habilidades de familiares/(Proteica) Anatomía proteica|Anatomía proteica 25]]"
    desc: " (divine) Los órganos vitales del Keketar se mueven y cambian de forma y de posición constantemente. Inmediatamente después de que el Keketar sufre daño por ácido, electricidad o sónico, obtiene la cantidad indicada de resistencia a dicho tipo de daño. Esto dura 1 hora o hasta la siguiente vez que el proteico sufre daño de uno de los demás tipos (en cuyo caso su resistencia cambia para encajar con dicho tipo), lo que sucede primero.\n\nEl Keketar es inmune a los efectos de polimorfia si no es un objetivo voluntario. Si queda [[Estados/Cegado|Cegado]] o [[Estados/Ensordecido|Ensordecido]], se recupera automáticamente al final de su siguiente turno, puesto que nuevos órganos sensoriales crecen para reemplazar a los afectados.\n\n[[Efectos de Bestiario/Efecto_ Anatomía proteica|Efecto: Anatomía proteica]]"

  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Ataque de oportunidad]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

  - name: "Contracorriente espacial"
    desc: " (aura,divine) 30 pies (9 m).\n\nUna criatura que use una aptitud de teletransporte en el interior del aura o que llegue a la misma mediante teletransporte, deberá tener éxito en una salvación de `CD 38 Fortaleza` o desvanecerse de la existencia durante 1d4 asaltos antes de completar el teletransporte. La criatura no puede actuar, sentir nada ni ser designada como objetivo. Si tiene éxito la salvación, la criatura completa normalmente el teletransporte, pero queda [[Estados/Aturdido|Aturdida 1]].\n\nLos keketars son inmunes a este efecto."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+33 (mágico, alcance 10 pies, sin armas)\n__Daño__  3d12 + 16 Per plus *warpwave-strike*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+33 (ágil, mágico, alcance 10 pies, sin armas)\n__Daño__  2d12 + 16 Cortante plus *warpwave-strike*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+33 (alcance 15 pies)\n__Daño__  2d12 + 16 Con plus *Agarrón *"

  - name: "Conjuros divinos innatos"
    desc: "CD 42, ataque +32; __9ro __  _[[Conjuros/Canción insondable|Canción insondable]]_, _[[Conjuros/Ira divina|Ira divina]]_; __8ro __  _[[Conjuros/Confusión|Confusión]]_, _[[Conjuros/Metamorfosis maldita|Metamorfosis maldita]]_; __7ro __  _[[Conjuros/Desintegrar|Desintegrar]]_, _[[Conjuros/Estallar|Desintegrar (a voluntad)]]_, _[[Conjuros/Disipar magia|Disipar magia (a voluntad)]]_, _[[Conjuros/Distorsionar la mente|Distorsionar la mente (x3)]]_; __6ro __  _[[Conjuros/Teletransporte|Teletransporte (a voluntad, solo a sí mismo)]]_; __5ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio]]_, _[[Conjuros/Creación|Creación (a voluntad)]]_, _[[Conjuros/Espejismo|Espejismo (ver remodelar la realidad) (x2)]]_, _[[Conjuros/Habla verdadera|Habla verdadera (constante)]]_; __4ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio (a voluntad)]]_, _[[Conjuros/Confusión|Confusión (a voluntad)]]_, _[[Conjuros/Movimiento sin restricciones|Movimiento sin restricciones (constante)]]_"

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,divine,polymorph) El keketar adopta la apariencia de cualquier criatura Enorme o más pequeña (pág. 358). Esto no cambia su Velocidad ni sus bonificadores al ataque y al daño con sus Golpes, pero podría cambiar el tipo de daño que sus Golpes infligen.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "[[Bestiario - Glosario de habilidades/Constreñir|Constreñir]]"
    desc: "`pf2:1`  1d10 + 15 contundente, `CD 42 Fortaleza`\n* * *\n\nEl monstruo inflige la cantidad indicada de daño a cualquier número de criaturas [[Estados/Agarrado|Agarradas]] o [[Estados/Neutralizado|Neutralizadas]] por él. Cada una de dichas criaturas puede hacer una salvación básica de Fortaleza con la CD indicada."

  - name: "Remodelar la realidad"
    desc: " (concentrar,divine,polymorph) Cuando un keketar lanza [[Conjuros/Espejismo|Espejismo]], infunde la ilusión con una sustancia casi real. Las criaturas que no descreen la ilusión tratan las estructuras del terreno creado por el conjuro como si fueran reales, subiendo por escaleras ilusorias, quedando atrapadas en arenas movedizas ilusorias, y así sucesivamente."

  - name: "Golpe de oleada deformante"
    desc: " (divine,polymorph) Una criatura impactada por un Golpe de mandíbulas o de garra de un keketar ha de tener éxito en una salvación de `CD 36 Fortaleza` o quedar sujeta a [[Glosario - Habilidades de familiares/(Proteica) Onda de disformidad|Oleada deformante]]."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



La casta gobernante de los proteicos es la de los keketars, que orquestan ataques contra los bastiones de la ley y resuelven las disputas entre proteicos de forma firme pero caprichosa. Un keketar parece una criatura serpentina brillante con espinas, garras y la cabeza como la de un dragón. Su apariencia real está en flujo constante, pero suele medir unos 18 pies (5,4 m) de longitud, con un peso de unas 1500 libras (675 kg). Si bien su forma física puede variar, hay dos cosas que permanecen constantes: en primer lugar, sus ojos siempre son de un tono intenso de ámbar o violeta. En segundo lugar, su símbolo de autoridad (una corona de símbolos cambiantes que flota sobre su cabeza) nunca cambia. Un keketar no puede quitarse la corona pero sí suprimirla, aunque muchos odian hacerlo y consideran semejante acto como una cobardía o una vergüenza.

En la sociedad de los proteicos, los keketars cumplen el papel de una especie de sacerdocio, funcionando como intermediarios entre los demás proteicos y los Portavoces de las Profundidades. Todos los demás proteicos defieren a ellos, tratándoles de forma similar a como los habitantes de una ciudad mortal tratarían a unos nobles respetados; incluso los proteicos más poderosos acatan la voluntad de los keketars. Como sucede con muchas religiones, el dogma y la teología se prestan a la interpretación y al cambio y, entre los proteicos, la situación es aún más pronunciada. Sean cuales sean la naturaleza y los deseos de los Portavoces de las Profundidades, a menudo los keketars individuales llegan a conclusiones dramáticamente diferentes sobre su voluntad y sus intenciones. Sin embargo, para los proteicos, esta disonancia inherente es una fortaleza en lugar de una debilidad.

* * *

Guardianes del desorden y nativos del Plano del caos primigenio conocido como Maelstrom, los proteicos consideran que su razón de ser es fomentar el desorden y acelerar los finales entrópicos. Los más poderosos de ellos son unos semidioses colectivamente conocidos como los señores de los proteicos, aunque son unos seres muy misteriosos, cuyos cultos en el Universo tienden a ser desconocidos y herméticos.

Los proteicos se dividen entre sí en un sistema de castas poco rígido y disponen de una asombrosa variedad de poderes. La mayoría tiene el cuerpo serpentiforme, con la cabeza de una bestia primigenia. Los eruditos llevan mucho tiempo interrogándose sobre este hecho (que los vástagos de la disolución y del desorden compartan tantos rasgos), señalando que hay alguna semblanza de orden incluso en el caos más puro. Otros notan que la forma serpentina es una de las más primigenias, quizá sugiriendo que en una realidad del alba de los tiempos, semejantes formas eran todo lo que podía existir. Por su parte, los proteicos no dicen gran cosa sobre el asunto, lo que quizá irónicamente no hace sino añadir más leña a la hoguera de la confusión y la falta de consenso que les rodea. Después de todo, si ni siquiera se puede confiar en que el caos sea caótico, ¿no es esa la forma más pura de entropía?.
