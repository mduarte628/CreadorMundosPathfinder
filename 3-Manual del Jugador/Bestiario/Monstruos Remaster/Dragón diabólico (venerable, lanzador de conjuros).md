---
title: "Dragón diabólico (venerable, lanzador de conjuros)"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.nMWRfv6wddT1dMDp" 
tags:
  - pf2e/creature/type/divine
  - pf2e/creature/type/dragon
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/20
  - remaster
statblock: inline
name: "Dragón diabólico (venerable, lanzador de conjuros)"
level: 20
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/dragon-diabolic-adult.webp| ]]
source: "Monstruos Remaster"
name: "Dragón diabólico (venerable, lanzador de conjuros)"
level: "Criatura 20"
rare_03: [[Poco Común]]
alignment: ""
size: "Gargantuesco"
trait_01: [[divine]]
trait_02: [[dragon]]
trait_03: [[unholy]]
modifier: 33
perception:
  - name: "**Percepción**"
    desc: "+33; Visión en la oscuridad mayor, Olfato (Impreciso) 60 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Diabolic, Draconic, Empyrean, Necril, Pyric, Aklo, Chthonian"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +33, Atletismo: +38, Engaño: +34, Diplomacia: +36, Intimidación: +34, Religión: +35, Sociedad: +33, Latrocinio: +33, Saber (Infierno): +33, Saber (legal): +35"
abilityMods: [10, 5, 8, 5, 7, 8]
sourcebook: "_PF2e_"
speed: 70 pies, fly 180 pies
ac: 44
armorclass:
  - name: CA
    desc: "44; <br> <br> __Fort__ +36, <br> __Ref__ +32, <br> __Vol__ +32; +2 por estatus a todas las salvaciones contra divino"
hp: 390
health:
  - name: ""
  - name: PG
    desc: "390; __Inmunidades__  fuego,  paralizado,  Sueño; __Debilidades__ sagrado 15"
abilities_top:
  - name: ""

  - name: "Visión en el humo"
    desc: "  El humo no perjudica la visión del dragón; ignora el estado [[Estados/Oculto|Oculto]] debido al humo."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Presencia temible|Presencia temible]]"
    desc: " (aura,emoción,fear,mental) 90 pies (27 m) `CD 40 Voluntad`\n* * *\n\nUna criatura que entre por primera vez en el área debe hacer una salvación de Voluntad.\n\nSin importar el resultado de la tirada, la criatura queda temporalmente inmune a la Presencia aterradora de dicho monstruo durante 1 minuto.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada por la presencia.\n\n**Éxito** La criatura queda [[Estados/Asustado|Asustada 1]].\n\n**Fallo** La criatura queda [[Estados/Asustado|Asustada 2]].\n\n**Fallo crítico** La criatura queda [[Estados/Asustado|Asustada 4]]."

  - name: "Aguijón del Infierno"
    desc: "`pf2:r` (divine,mental,unholy) **Desencadenante** El dragón sufre un impacto crítico de un ataque cuerpo a cuerpo\n* * *\n\n**Efecto** El dragón canaliza el rencor del Infierno al cuerpo de su enemigo, abrumándolo con un asalto infernal a la mente. La criatura desencadenante sufre 10d6 daño mental con una salvación básica de `CD 42 Voluntad`. Las criaturas sagradas utilizan un resultado un grado de éxito peor que el obtenido en la tirada de dado."

  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Ataque de oportunidad]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+38 (fuego, mágico, alcance 20 pies, sin armas, sacrílego)\n__Daño__  2d6 fire 4d12 + 18 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garras"
    desc: "+38 (ágil, fuego, mágico, alcance 15 pies, sacrílego)\n__Daño__  2d6 fire plus *Agarrón mejorado* 4d8 + 18 Per plus *Agarrón mejorado*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+36 (fuego, mágico, alcance 25 pies, sacrílego)\n__Daño__  4d8 + 18 Con plus *Derribo mejorado* 2d6 fire plus *Derribo mejorado*"

  - name: "Conjuros divinos preparados"
    desc: "CD 42, ataque +38; __9ro __  _[[Conjuros/Aullidos de los condenados|Aullidos de los condenados]]_, _[[Conjuros/Masacre|Masacre]]_; __8ro __  _[[Conjuros/Cántico del dolor eterno|Cántico del dolor eterno]]_, _[[Conjuros/Ubicar|Ubicar]]_; __7ro __  _[[Conjuros/Ejecutar|Ejecutar]]_, _[[Conjuros/Explosión de eclipse|Explosión de eclipse]]_, _[[Conjuros/Sello planario|Sello planario]]_; __6ro __  _[[Conjuros/Dominar|Dominar]]_, _[[Conjuros/Límite bendito|Límite bendito]]_; __5ro __  _[[Conjuros/Destierro|Destierro]]_, _[[Conjuros/Habla verdadera|Habla verdadera]]_, _[[Conjuros/Recado|Recado]]_; __4ro __  _[[Conjuros/Atadura planaria|Atadura planaria]]_, _[[Conjuros/Cambiar de sitio|Cambiar de sitio]]_, _[[Conjuros/Globo disipador|Globo disipador]]_, _[[Conjuros/Ira divina|Ira divina]]_; __3ro __  _[[Conjuros/Ceguera|Ceguera]]_, _[[Conjuros/Oscuridad congeladora|Oscuridad congeladora]]_; __2ro __  _[[Conjuros/Oscuridad|Oscuridad]]_, _[[Conjuros/Traducir|Traducir]]_, _[[Conjuros/Vendetta de sangre|Vendetta de sangre]]_; __1ro __  _[[Conjuros/Dañar|Dañar]]_, _[[Conjuros/Miedo|Miedo]]_, _[[Conjuros/Orden|Orden]]_\n__Cantrips__  __(9ro)__ _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Distorsión del vacío|Distorsión del vacío]]_, _[[Conjuros/Lanza divina|Lanza divina]]_, _[[Conjuros/Mensaje|Mensaje]]_, _[[Conjuros/Sello|Sello]]_"

  - name: "Conjuros divinos innatos"
    desc: "CD 40, ataque +32; __9ro __  _[[Conjuros/Caída de estrellas|Caída de estrellas (solo fuego)]]_, _[[Conjuros/Inmolación divina|Inmolación divina (a voluntad)]]_, _[[Conjuros/Muro de fuego|Muro de fuego (a voluntad)]]_; __8ro __  _[[Conjuros/Convocar infernal|Convocar infernal (solo fistófiles; a voluntad)]]_; __7ro __  _[[Conjuros/Teletransporte interplanario|Teletransporte interplanario (a voluntad, solo a sí mismo)]]_\n__Cantrips__  __(10ro)__ _[[Conjuros/Ignición|Ignición]]_"

  - name: "Fuego diabólico"
    desc: "  Cualquier daño por fuego infligido por un dragón diabólico, incluyendo el daño por fuego de los conjuros, está imbuido por el poder sacrílego del Infierno para que también chamusque el espíritu. Una criatura sufre daño espiritual en lugar de daño por fuego si ello sería más perjudicial para la criatura (a determinar por el DJ). Un dragón diabólico es inmune al fuego diabólico de otros dragones diabólicos, el fuego de inmolación divina y efectos similares."

  - name: "Aliento de fuego infernal"
    desc: "`pf2:2` (divine,fire,unholy) El dragón desata una explosión de fuego infernal que inflige 21d6 daño por fuego en un cono de 60 pies (18 m) (salvación `CD 42 Reflejos`).\n\nEl dragón no puede usar de nuevo Aliento de fuego infernal durante 1d4 asaltos."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón mejorado|Agarrón mejorado]]"
    desc: "  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón mejorado en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."

  - name: "[[Bestiario - Glosario de habilidades/Derribo Mejorado|Derribo Mejorado]]"
    desc: "  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Derribo mejorado en su entrada de daño\n* * *\n\n**Efecto** El monstruo trata de [[Actions/trip|trip]]{derribar} a la criatura como acción gratuita. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura."
 
```



El Infierno, según algunos teólogos, es un ser vivo en sí y de por sí. Según estos eruditos, los dragones diabólicos son tan solo extensiones del Plano, criaturas vivas que se separan del Infierno para ejecutar la voluntad de este. Si esto es verdad o si son simplemente las almas renacidas de los dragones enviados al Infierno, queda el hecho de que son poderosos, astutos y tiránicos. El objetivo de cada uno de ellos es hacer avanzar la voluntad del Infierno, aunque la forma en que ello sucede puede variar. San cuales sean sus objetivos, estos dragones siempre abordan a los recién llegados con una calma inquietante.

* * *

Los dragones adoptan miles de formas, y muchos de ellos tienen aptitudes mágicas o conexiones con la magia. Algunos extraen un poder mayor de la magia que otros, lo que les permite manifestar aptitudes o alterar su físico mediante una exposición prolongada a la magia. Estos se hacen más poderosos con la edad y refuerzan sus conexiones con sus orígenes mágicos. Los eruditos discuten la clasificación de estos dragones, con algunos prefiriendo el nombre de dragones mágicos y otros llamándoles dragones tradicionales debido a su conexión con tradiciones mágicas específicas. Sea cual sea su nombre, dichos dragones comparten cierto número de características: su aptitud para extraer energía mágica, un poder y una astucia intensificados conforme envejecen y una inclinación a amasar enormes cantidades de tesoros y de riquezas.

## Dragones lanzadores de conjuros

Cada dragón dispone de una barra lateral sobre los dragones lanzadores de conjuros de dicho tipo. Para crear un dragón lanzador de conjuros, quita las aptitudes Frenesí dracónico e Impulso dracónico y dale los conjuros indicados en su barra lateral. Puedes intercambiar cualquier cantidad de dichos conjuros por otros, mientras mantengas la misma cantidad para cada rango. También podrías querer incrementar en 1 o en 2 el modificador por Inteligencia, Sabiduría o Carisma para reflejar su dominio de la magia.
