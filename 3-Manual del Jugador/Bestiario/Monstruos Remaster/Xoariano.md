---
title: "Xoariano"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.3HLb75LtN2JQ7jmn" 
tags:
  - pf2e/creature/type/aberration
  - pf2eMonster
  - pf2e/creature/level/8
  - remaster
statblock: inline
name: "Xoariano"
level: 8
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/dominion-of-the-black-xoarian.webp| ]]
source: "Monstruos Remaster"
name: "Xoariano"
level: "Criatura 8"
rare_03: [[Poco Común]]
alignment: ""
size: "Pequeño"
trait_01: [[aberration]]
modifier: 16
perception:
  - name: "**Percepción**"
    desc: "+16; Sentido del pensamiento (Preciso) 60 pies, Sentido de la vibración (Impreciso) 60 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Aklo; (no puede hablar ningún idioma), telepatía 100 pies (30 m)"
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +14, Engaño: +20, Diplomacia: +16, Ocultismo: +17, Sociedad: +17, Sigilo: +18"
abilityMods: [2, 4, 4, 5, 4, 6]
sourcebook: "_PF2e_"
speed: 35 pies, climb 20 pies
ac: 26
armorclass:
  - name: CA
    desc: "26; <br> <br> __Fort__ +14, <br> __Ref__ +16, <br> __Vol__ +18"
hp: 130
health:
  - name: ""
  - name: PG
    desc: "130; __Inmunidades__  cegado,  controlado,  emoción,  posesión"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Sentido de la vibración|Sentido de la vibración 60 pies (18 m)]]"
    desc: "  El sentido de la vibración permite un monstruo notar las vibraciones que causa el movimiento a través de una superficie sólida. Suele ser un sentido impreciso con un alcance limitado (que se indica en la aptitud). El sentido de la vibración solo funciona si el monstruo está en la misma superficie que el sujeto, y solo si este se está moviendo por la superficie (o excavando a través de ella)."

  - name: "[[Bestiario - Glosario de habilidades/Telepatía|Telepatía 100 pies (30 m)]]"
    desc: " (aura,magical,mental) Un monstruo con telepatía puede comunicarse mentalmente con cualquier criatura en el radio indicado, si comparten un idioma. Esto no le concede ningún acceso especial a sus pensamientos, ni comunica más información de lo que haría el habla normal."

  - name: "Identidad robada"
    desc: "  Mientras un xoariano utiliza Ladrón de cuerpos, obtiene la aptitud de entender y hablar todos los idiomas conocidos por el anfitrión, así como el conocimiento de las aptitudes corporales de este, su identidad, su papel en la sociedad y su personalidad. Sin embargo no obtiene los recuerdos específicos o el conocimiento del cuerpo del anfitrión."

  - name: "Sentido de los pensamientos 60 pies (18 m)"
    desc: "  El xoariano siente la esencia mental de una criatura como un sentido preciso en el rango indicado; no puede sentir con él a las criaturas descerebradas."

abilities_mid:
  - name: ""
attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Tentáculo"
    desc: "+18 (ágil, sutil, sin armas)\n__Daño__  2d10 + 5 Per"

  - name: "Conjuros ocultistas innatos"
    desc: "CD 27, ataque +19; __4ro __  _[[Conjuros/Confusión|Confusión]]_, _[[Conjuros/Globo disipador|Globo disipador]]_; __3ro __  _[[Conjuros/Paralizar|Paralizar (x3)]]_, _[[Conjuros/Reconfortar|Reconfortar (x3)]]_; __2ro __  _[[Conjuros/Invisibilidad|Invisibilidad (a voluntad, solo a si mismo)]]_, _[[Conjuros/Paranoia|Paranoia (a voluntad)]]_\n__Cantrips__  __(4ro)__ _[[Conjuros/Atontar|Atontar]]_, _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Leer el aura|Leer el aura]]_"

  - name: "Ladrón de cuerpos"
    desc: "`pf2:3` (manipulate,occult,possession) El xoariano se apretuja en la cabeza de una criatura que no lleva muerta más de un día, consumiendo y reemplazando el cerebro de la misma. Al inicio del siguiente turno del xoariano, el cuerpo revive con su cantidad máxima de Puntos de Golpe, controlado por el xoariano, que es consciente y puede sentir todo lo que podría sentir el cuerpo poseído. Cualquier efecto que acaba con la posesión mata al cuerpo anfitrión con los mismos efectos de Salir del cuerpo. El xoariano no puede usar ninguno de los conjuros de la criatura anfitrión con Ladrón de cuerpos pero puede usar sus propios conjuros innatos."

  - name: "Salir del cuerpo"
    desc: "`pf2:1` (move) **Requisitos** El xoariano está controlando un cuerpo con Ladrón de cuerpos\n\n**Efecto** El xoariano surge del cuerpo de su anfitrión, que muere instantáneamente y ya no se puede utilizar como anfitrión para una aptitud de Ladrón de cuerpos. El xoariano se extiende hasta su tamaño completo en un espacio adyacente."

  - name: "Consumir"
    desc: "`pf2:3`  El xoariano da dos Golpes de tentáculo contra una sola criatura [[Estados/Paralizado|Paralizada]], [[Estados/Neutralizado|Neutralizada]] o [[Estados/Inconsciente|Inconsciente]]. Si al objetivo le quedan 0 Puntos de Golpe después de Consumir, el xoariano puede utilizar una acción gratuita con el rasgo muerte para matarlo y ocuparlo con Ladrón de cuerpos."
 
```



Los xoarianos, criaturas con cinco tentáculos, se infiltran en muchas sociedades, aunque no queda claro qué parte del ejercicio es a petición del Dominio de la Oscuridad y que parte es para su propia y perversa diversión. Conocidos por los eruditos de Golarion como jinetes de cadáver, se sabe poco de sus orígenes más allá de la sospecha de que proceden de un planeta distante llamado Xoar.

Cuando un xoariano se infiltra en una comunidad, su primera prioridad es adquirir un cuerpo anfitrión. Para ello, suelen preferir a quienes han fallecido recientemente, porque asesinar a un anfitrión vivo podría atraer una atención no deseada. Cuando la aberración se comprime en la cavidad cerebral de un anfitrión, es capaz de hacer mover el cuerpo como si fuera el suyo. También adquiere una compleja gama de sentidos de los que normalmente carece.

Cada nuevo cuerpo trae la oportunidad de nuevos gustos, sonidos, vistas e incluso dolores. Cuando se reúnen en grupo, los xoarianos trabajan para aumentar su estatus y degustar las experiencias negadas a las clases inferiores. Los que controlan un cuerpo tienen poco que temer más allá de ser descubiertos, e incluso eso solo hace que pausar sus juegos. El daño al anfitrión es tan solo otra sensación que experimentar, y es fácil encontrar cuerpos de repuesto.

* * *

El Dominio de la Oscuridad es un conglomerado de conquistadores del espacio profundo, con una fuerte presencia en Aucturno, el planeta más remoto del sistema solar de Golarion. El Dominio tiene puestos avanzados secretos por todo Golarion; la mayoría de sus miembros en el planeta son exploradores, que utilizan sus habilidades para robar cerebros e identidades, reuniendo información sin tener consideración alguna por los habitantes de los mundos en los que se infiltran.
