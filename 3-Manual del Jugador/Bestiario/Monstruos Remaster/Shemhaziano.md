---
title: "Shemhaziano"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.mdgH6y3JGPcTG5wR" 
tags:
  - pf2e/creature/type/demon
  - pf2e/creature/type/fiend
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/16
  - remaster
statblock: inline
name: "Shemhaziano"
level: 16
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fiendish/demon/shemhazian.webp| ]]
source: "Monstruos Remaster"
name: "Shemhaziano"
level: "Criatura 16"

alignment: ""
size: "Gargantuesco"
trait_01: [[demon]]
trait_02: [[fiend]]
trait_03: [[unholy]]
modifier: 30
perception:
  - name: "**Percepción**"
    desc: "+30; Visión en la oscuridad, Olfato (Impreciso) 60 pies, Visión verdadera"
languages:
  - name: "**Idiomas**"
    desc:  "Chthonian, Draconic, Empyrean; telepatía 100 pies (30 m)"
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +31, Engaño: +25, Intimidación: +27, Medicina: +28, Religión: +30"
abilityMods: [9, 5, 7, 0, 6, 3]
sourcebook: "_PF2e_"
speed: 35 pies, climb 20 pies, fly 35 pies
ac: 39
armorclass:
  - name: CA
    desc: "39; <br> <br> __Fort__ +32, <br> __Ref__ +26, <br> __Vol__ +27; +1 por estatus a todas las salvaciones contra la magia"
hp: 350
health:
  - name: ""
  - name: PG
    desc: "350; __Debilidades__ hierro frio 15, sagrado 15"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Telepatía|Telepatía 100 pies (30 m)]]"
    desc: " (aura,magical,mental) Un monstruo con telepatía puede comunicarse mentalmente con cualquier criatura en el radio indicado, si comparten un idioma. Esto no le concede ningún acceso especial a sus pensamientos, ni comunica más información de lo que haría el habla normal."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "Mirada paralizante"
    desc: " (aura,divine,unholy,visual) 30 pies (9 m).\n\nUna criatura no demoníaca que acaba su turno en el aura debe hacer una salvación de `CD 35 Fortaleza`. Si falla, queda [[Estados/Lentificado|Lentificada 1]] durante 1 asalto y, si falla críticamente, queda [[Estados/Paralizado|Paralizada]] durante 1 asalto."

  - name: "Vulnerabilidad al auxilio"
    desc: "  Una mutilación de un shemhaziano forma parte de él, y no puede soportar verla revertida. La primera vez cada asalto que una criatura se cura del daño infligido por el shemhaziano en su último turno, el demonio sufre 3d6 daño mental."

  - name: "Coletazo"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance de la cola del shemhaziano abandona una casilla durante una acción de movimiento que está utilizando\n* * *\n\n**Efecto** El shemhaziano hace una prueba de Derribo contra la criatura desencadenante. Con un éxito, la criatura también sufre daño como si el shemhaziano le hubiera acertado con un Golpe de cola y, si estaba volando, cae 30 pies (9 m)."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+33 (mágico, alcance 20 pies, sin armas, sacrílego)\n__Daño__  3d12 + 17 Per plus *enfeebling-bite*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+33 (ágil, mágico, alcance 20 pies, sin armas, sacrílego)\n__Daño__  3d8 + 17 Cortante"

  - name: "**Cuerpo a cuerpo** `pf2:1` Pinza"
    desc: "+33 (mágico, alcance 20 pies, sacrílego)\n__Daño__  3d8 + 17 Con plus *Agarrón mejorado*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+33 (mágico, alcance 30 pies, sacrílego)\n__Daño__  3d6 + 17 Cortante"

  - name: "Conjuros divinos innatos"
    desc: "CD 37, ataque +29; __8ro __  _[[Conjuros/Decreto divino|Decreto divino]]_; __7ro __  _[[Conjuros/Visión verdadera|Visión verdadera (constante)]]_; __5ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio]]_, _[[Conjuros/Ojo explorador|Ojo explorador (x3)]]_; __4ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio (a voluntad)]]_, _[[Conjuros/Clarividencia|Clarividencia (x3)]]_; __2ro __  _[[Conjuros/Invisibilidad|Invisibilidad (a voluntad)]]_"

  - name: "Rituals"
    desc: "_Pacto demoníaco_"

  - name: "Mordisco debilitante"
    desc: " (divine) Si el Golpe de mandíbulas del shemhaziano daña a una criatura, el objetivo queda [[Estados/Debilitado|Debilitado 3]] durante 24 horas. Puede hacer una salvación de `CD 37 Fortaleza` para reducirlo a [[Estados/Debilitado|Debilitado 1]] (o no resultar afectado con un éxito crítico)."

  - name: "Enfocar mirada"
    desc: "`pf2:1` (concentrar,divine,incapacitation,visual) El shemhaziano enfoca su mirada en una criatura no demoníaca a 30 pies (9 m) o menos a la que puede ver. Si dicha criatura no está ya [[Estados/Lentificado|Lentificada]] por la Mirada paralizante del shemhaziano, debe salvar contra ella. Si está lentificada, ha de tener éxito en una salvación de `CD 35 Fortaleza` o quedar [[Estados/Paralizado|Paralizada]] durante 1 asalto.\n\nUn shemhaziano no puede utilizar esta aptitud contra una misma criatura más de una vez por asalto."

  - name: "[[Bestiario - Glosario de habilidades/Rasgadura|Rasgadura]]"
    desc: "`pf2:1`  Garra\n* * *\n\nUna entrada de Rasgadura indica un Golpe del que dispone el monstruo.\n\n**Requisitos** El monstruo acierta al mismo enemigo con dos Golpes consecutivos del tipo indicado en el mismo asalto\n* * *\n\n**Efecto** El monstruo inflige de nuevo automáticamente el daño de dicho Golpe al enemigo."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón mejorado|Agarrón mejorado]]"
    desc: "  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón mejorado en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Los shemhazianos se alzan de las almas de los torturadores y de quienes disfrutaban mutilando los cuerpos físicos de sus víctimas. Con una altura de 35 pies (10,5 m), un shemhaziano está bien equipado con una amplia gama de garras, pinzas y colmillos para continuar infligiendo dichos tormentos a aquellos con quienes se encuentra.

Le encanta, por supuesto, atormentar a los mortales, pero más que la mayoría de demonios, se deleita compartiendo el dolor con los de su propia especie. Por dicho motivo, otros demonios temen y odian a los shemhazianos, y solo los más poderosos de ellos están dispuestos a trabajar con uno para lograr un objetivo compartido. Incluso entonces, el shemhaziano siempre está atento a la oportunidad de provocar dolor y sufrimiento tanto a sus aliados como a sus enemigos.

* * *

Cuando el alma mortal de un pecador es juzgada y enviada a las Fisuras Exteriores, se puede convertir en un mortífero infernal: un demonio. Los demonios son encarnaciones vivas del pecado, ya se trate de los pecados clásicos como la ira o la gula, o de depravaciones más “especializadas” como la obsesión por la tortura o los actos de traición. Una vez formado, los objetivos de un demonio son dobles: amasar poder personal y corromper almas mortales para que queden mancilladas por el pecado. De esta forma, los demonios se aseguran un suministro inacabable de nuevos demonios para reforzar sus siempre crecientes filas en las Fisuras Exteriores.

Los demonios son criaturas egoístas y egocéntricas, y la mayoría cree firmemente que los mortales simplemente aparentan ser más virtuosos que los infernales. Les divierte tentar a los mortales para que se condenen porque satisface su ego a la vez que engrosa sus ejércitos. Como muchos otros infernales, una de las grandes recompensas de esta manipulación es satisfacer su hambre de almas. A sus ojos, el uso principal de dichas almas es engendrar nuevos demonios, que pueden servir como soldados, esclavos, peones o incluso moneda para sus amos, que son más poderosos.
