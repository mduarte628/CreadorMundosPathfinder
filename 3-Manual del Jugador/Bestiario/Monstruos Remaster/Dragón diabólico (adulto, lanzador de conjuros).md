---
title: "Dragón diabólico (adulto, lanzador de conjuros)"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.5Ht4nYcNw6NPJGnQ" 
tags:
  - pf2e/creature/type/divine
  - pf2e/creature/type/dragon
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/15
  - remaster
statblock: inline
name: "Dragón diabólico (adulto, lanzador de conjuros)"
level: 15
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/dragon-diabolic-adult.webp| ]]
source: "Monstruos Remaster"
name: "Dragón diabólico (adulto, lanzador de conjuros)"
level: "Criatura 15"

alignment: ""
size: "Enorme"
trait_01: [[divine]]
trait_02: [[dragon]]
trait_03: [[unholy]]
modifier: 26
perception:
  - name: "**Percepción**"
    desc: "+26; Visión en la oscuridad mayor, Olfato (Impreciso) 60 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Diabolic, Draconic, Pyric, Empyrean, Necril"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +27, Atletismo: +30, Engaño: +26, Diplomacia: +28, Intimidación: +26, Religión: +26, Sociedad: +24, Latrocinio: +27, Saber (Infierno): +24, Saber (legal): +26"
abilityMods: [8, 4, 6, 3, 5, 5]
sourcebook: "_PF2e_"
speed: 60 pies, fly 150 pies
ac: 36
armorclass:
  - name: CA
    desc: "36; <br> <br> __Fort__ +29, <br> __Ref__ +25, <br> __Vol__ +26; +2 por estatus a todas las salvaciones contra divino"
hp: 285
health:
  - name: ""
  - name: PG
    desc: "285; __Inmunidades__  fuego,  paralizado,  Sueño; __Debilidades__ sagrado 10"
abilities_top:
  - name: ""

  - name: "Visión en el humo"
    desc: "  El humo no perjudica la visión del dragón; ignora el estado [[Estados/Oculto|Oculto]] debido al humo."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Presencia temible|Presencia temible]]"
    desc: " (aura,emoción,fear,mental) 90 pies (27 m) `CD 34 Voluntad`\n* * *\n\nUna criatura que entre por primera vez en el área debe hacer una salvación de Voluntad.\n\nSin importar el resultado de la tirada, la criatura queda temporalmente inmune a la Presencia aterradora de dicho monstruo durante 1 minuto.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada por la presencia.\n\n**Éxito** La criatura queda [[Estados/Asustado|Asustada 1]].\n\n**Fallo** La criatura queda [[Estados/Asustado|Asustada 2]].\n\n**Fallo crítico** La criatura queda [[Estados/Asustado|Asustada 4]]."

  - name: "Aguijón del Infierno"
    desc: "`pf2:r` (divine,mental,unholy) **Desencadenante** El dragón sufre un impacto crítico de un ataque cuerpo a cuerpo\n* * *\n\n**Efecto** El dragón canaliza el rencor del Infierno al cuerpo de su enemigo, abrumándolo con un asalto infernal a la mente. La criatura desencadenante sufre 8d6 daño mental con una salvación básica de `CD 36 Voluntad`. Las criaturas sagradas utilizan un resultado un grado de éxito peor que el obtenido en la tirada de dado."

  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Ataque de oportunidad]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+30 (fuego, mágico, alcance 15 pies, sin armas, sacrílego)\n__Daño__  2d6 fire 3d12 + 11 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garras"
    desc: "+30 (ágil, fuego, mágico, alcance 10 pies, sacrílego)\n__Daño__  2d6 fire plus *Agarrón * 3d8 + 11 Per plus *Agarrón *"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+28 (fuego, mágico, alcance 20 pies, sacrílego)\n__Daño__  3d8 + 11 Con plus *Derribo* 2d6 fire plus *Derribo*"

  - name: "Conjuros divinos preparados"
    desc: "CD 36, ataque +30; __6ro __  _[[Conjuros/Dominar|Dominar]]_, _[[Conjuros/Límite bendito|Límite bendito]]_; __5ro __  _[[Conjuros/Destierro|Destierro]]_, _[[Conjuros/Habla verdadera|Habla verdadera]]_, _[[Conjuros/Recado|Recado]]_; __4ro __  _[[Conjuros/Atadura planaria|Atadura planaria]]_, _[[Conjuros/Cambiar de sitio|Cambiar de sitio]]_, _[[Conjuros/Globo disipador|Globo disipador]]_, _[[Conjuros/Ira divina|Ira divina]]_; __3ro __  _[[Conjuros/Ceguera|Ceguera]]_, _[[Conjuros/Oscuridad congeladora|Oscuridad congeladora]]_; __2ro __  _[[Conjuros/Oscuridad|Oscuridad]]_, _[[Conjuros/Traducir|Traducir]]_, _[[Conjuros/Vendetta de sangre|Vendetta de sangre]]_; __1ro __  _[[Conjuros/Dañar|Dañar]]_, _[[Conjuros/Miedo|Miedo]]_, _[[Conjuros/Orden|Orden]]_\n__Cantrips__  __(6ro)__ _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Distorsión del vacío|Distorsión del vacío]]_, _[[Conjuros/Lanza divina|Lanza divina]]_, _[[Conjuros/Mensaje|Mensaje]]_, _[[Conjuros/Sello|Sello]]_"

  - name: "Conjuros divinos innatos"
    desc: "CD 34, ataque +26; __7ro __  _[[Conjuros/Inmolación divina|Inmolación divina]]_, _[[Conjuros/Muro de fuego|Muro de fuego (a voluntad)]]_, _[[Conjuros/Teletransporte interplanario|Teletransporte interplanario (a voluntad, solo a sí mismo)]]_\n__Cantrips__  __(8ro)__ _[[Conjuros/Ignición|Ignición]]_"

  - name: "Fuego diabólico"
    desc: "  Cualquier daño por fuego infligido por un dragón diabólico, incluyendo el daño por fuego de los conjuros, está imbuido por el poder sacrílego del Infierno para que también chamusque el espíritu. Una criatura sufre daño espiritual en lugar de daño por fuego si ello sería más perjudicial para la criatura (a determinar por el DJ). Un dragón diabólico es inmune al fuego diabólico de otros dragones diabólicos, el fuego de inmolación divina y efectos similares."

  - name: "Aliento de fuego infernal"
    desc: "`pf2:2` (divine,fire,unholy) El dragón desata una explosión de fuego infernal que inflige 16d6 daño por fuego en un cono de 50 pies (15 m) (salvación `CD 36 Reflejos`).\n\nEl dragón no puede usar de nuevo Aliento de fuego infernal durante 1d4 asaltos."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."

  - name: "[[Bestiario - Glosario de habilidades/Derribo|Derribo]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Derribo en su entrada de daño\n* * *\n\n**Efecto** El monstruo trata de [[Actions/trip|trip]]{derribar} a la criatura como acción gratuita. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura."
 
```



El Infierno, según algunos teólogos, es un ser vivo en sí y de por sí. Según estos eruditos, los dragones diabólicos son tan solo extensiones del Plano, criaturas vivas que se separan del Infierno para ejecutar la voluntad de este. Si esto es verdad o si son simplemente las almas renacidas de los dragones enviados al Infierno, queda el hecho de que son poderosos, astutos y tiránicos. El objetivo de cada uno de ellos es hacer avanzar la voluntad del Infierno, aunque la forma en que ello sucede puede variar. San cuales sean sus objetivos, estos dragones siempre abordan a los recién llegados con una calma inquietante.

* * *

Los dragones adoptan miles de formas, y muchos de ellos tienen aptitudes mágicas o conexiones con la magia. Algunos extraen un poder mayor de la magia que otros, lo que les permite manifestar aptitudes o alterar su físico mediante una exposición prolongada a la magia. Estos se hacen más poderosos con la edad y refuerzan sus conexiones con sus orígenes mágicos. Los eruditos discuten la clasificación de estos dragones, con algunos prefiriendo el nombre de dragones mágicos y otros llamándoles dragones tradicionales debido a su conexión con tradiciones mágicas específicas. Sea cual sea su nombre, dichos dragones comparten cierto número de características: su aptitud para extraer energía mágica, un poder y una astucia intensificados conforme envejecen y una inclinación a amasar enormes cantidades de tesoros y de riquezas.

## Dragones lanzadores de conjuros

Cada dragón dispone de una barra lateral sobre los dragones lanzadores de conjuros de dicho tipo. Para crear un dragón lanzador de conjuros, quita las aptitudes Frenesí dracónico e Impulso dracónico y dale los conjuros indicados en su barra lateral. Puedes intercambiar cualquier cantidad de dichos conjuros por otros, mientras mantengas la misma cantidad para cada rango. También podrías querer incrementar en 1 o en 2 el modificador por Inteligencia, Sabiduría o Carisma para reflejar su dominio de la magia.
