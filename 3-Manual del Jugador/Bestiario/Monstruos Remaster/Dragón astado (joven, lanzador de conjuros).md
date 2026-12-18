---
title: "Dragón astado (joven, lanzador de conjuros)"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.4kkmVNV6FjcQvlKh" 
tags:
  - pf2e/creature/type/amphibious
  - pf2e/creature/type/dragon
  - pf2e/creature/type/primal
  - pf2eMonster
  - pf2e/creature/level/8
  - remaster
statblock: inline
name: "Dragón astado (joven, lanzador de conjuros)"
level: 8
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/dragon-horned-young.webp| ]]
source: "Monstruos Remaster"
name: "Dragón astado (joven, lanzador de conjuros)"
level: "Criatura 8"

alignment: ""
size: "Grande"
trait_01: [[Anfibio]]
trait_02: [[dragon]]
trait_03: [[primal]]
modifier: 16
perception:
  - name: "**Percepción**"
    desc: "+16; Visión en la oscuridad, Olfato (Impreciso) 60 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Draconic"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +13, Arcanos: +16, Atletismo: +17, Engaño: +14, Diplomacia: +16, Intimidación: +16, Naturaleza: +14, Ocultismo: +17, Sociedad: +14, Sigilo: +15, Saber (bosques): +14"
abilityMods: [5, 1, 3, 2, 2, 4]
sourcebook: "_PF2e_"
speed: 30 pies, fly 120 pies, swim 30 pies
ac: 28
armorclass:
  - name: CA
    desc: "28; <br> <br> __Fort__ +16, <br> __Ref__ +16, <br> __Vol__ +17"
hp: 135
health:
  - name: ""
  - name: PG
    desc: "135; __Inmunidades__  paralizado,  veneno,  Sueño"
abilities_top:
  - name: ""

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Presencia temible|Presencia temible]]"
    desc: " (aura,emoción,fear,mental) 90 pies (27 m) `CD 24 Voluntad`\n* * *\n\nUna criatura que entre por primera vez en el área debe hacer una salvación de Voluntad.\n\nSin importar el resultado de la tirada, la criatura queda temporalmente inmune a la Presencia aterradora de dicho monstruo durante 1 minuto.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada por la presencia.\n\n**Éxito** La criatura queda [[Estados/Asustado|Asustada 1]].\n\n**Fallo** La criatura queda [[Estados/Asustado|Asustada 2]].\n\n**Fallo crítico** La criatura queda [[Estados/Asustado|Asustada 4]]."

  - name: "Cola serpenteante"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance de la cola del dragón utiliza una acción de movimiento o abandona una casilla durante una acción de movimiento que está utilizando\n* * *\n\n**Efecto** El dragón da un Golpe de cola a la criatura con un penalizador -2. Si el Golpe impacta, el dragón perturba la acción de la criatura."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+20 (mágico, veneno, alcance 10 pies, sin armas)\n__Daño__  2d10 + 8 Per 2d4 veneno"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+20 (ágil, mágico, sin armas)\n__Daño__  2d8 + 8 Cortante"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+18 (mágico, alcance 15 pies)\n__Daño__  2d8 + 7 Con"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cuerno"
    desc: "+18 (mágico, alcance 10 pies, sin armas)\n__Daño__  1d12 + 7 Per"

  - name: "Conjuros primigenios preparados"
    desc: "CD 26, ataque +20; __3ro __  _[[Conjuros/Lentificar|Lentificar]]_, _[[Conjuros/Muro de espinos|Muro de espinos]]_, _[[Conjuros/Velo de privacidad|Velo de privacidad]]_; __2ro __  _[[Conjuros/Cuerpo sano|Cuerpo sano]]_, _[[Conjuros/Disipar magia|Disipar magia]]_, _[[Conjuros/Forma humanoide|Forma humanoide]]_, _[[Conjuros/Uno con las plantas|Uno con las plantas]]_; __1ro __  _[[Conjuros/Desvanecer rastros|Desvanecer rastros]]_, _[[Conjuros/Ráfaga de viento|Ráfaga de viento]]_, _[[Conjuros/Ventriloquía|Ventriloquía]]_\n__Cantrips__  __(3ro)__ _[[Conjuros/Conocer el camino|Conocer el camino]]_, _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Leer el aura|Leer el aura]]_, _[[Conjuros/Luz|Luz]]_, _[[Conjuros/Zarcillo enmarañador|Zarcillo enmarañador]]_"

  - name: "Conjuros primigenios innatos"
    desc: "CD 26, ataque +18; __2ro __  _[[Conjuros/Flora enmarañante|Flora enmarañante]]_; __1ro __  _[[Conjuros/Hechizar|Hechizar]]_"

  - name: "Paso forestal"
    desc: "  El dragón astado ignora cualquier terreno difícil causado por las plantas, como matorrales, zarcillos y sotobosque. Ni siquiera las plantas manipuladas por la magia dificultan su avance."

  - name: "Carga empaladora"
    desc: "`pf2:2`  **Requisitos** El dragón no tiene a una criatura empalada en su cornamenta\n* * *\n\n**Efecto** El dragón pretende cornear a un enemigo. Da una Zancada, y después un Golpe de cuerno. Con un impacto, el objetivo queda empalado en la cornamenta del dragón. Mientras se encuentra allí, la criatura está [[Estados/Agarrado|Agarrada]] (y puede tratar de [[Acciones/Huir|Huir]] de la forma habitual). El dragón no necesita acciones adicionales para mantener agarrada a una criatura empalada. Si se mueve, se lleva consigo a la criatura agarrada."

  - name: "Aliento venenoso"
    desc: "`pf2:2` (veneno,primal) El dragón exhala una nube tóxica que inflige 9d6 daño por veneno en un cono de 40 pies (12 m) (salvación `CD 25 Fortaleza`).\n\nNo puede usar de nuevo Aliento venenoso durante 1d4 asaltos."
 
```



La magia que fluye a través de los dragones primigenios puede manifestar rasgos más ánimalistas o bestiales en un tipo determinado de dragón. Entre ellos destaca la enorme cornamenta del dragón astado. Si bien su recia estructura, coloración natural y prominentes escamas rugosas son notables de por sí, a primera vista los cuernos son lo más obvio e impactante. Los dragones astados utilizan los cuernos para empalar a su presa en una exhibición rápida y brutal de su poder. Por lo general son contemplativos y tienen una fijación por el conocimiento y la autodisciplina, rasgos que se contradicen con su apariencia bestial. Como resultado, suelen ser más abiertos a hablar con forasteros.

* * *

Los dragones adoptan miles de formas, y muchos de ellos tienen aptitudes mágicas o conexiones con la magia. Algunos extraen un poder mayor de la magia que otros, lo que les permite manifestar aptitudes o alterar su físico mediante una exposición prolongada a la magia. Estos se hacen más poderosos con la edad y refuerzan sus conexiones con sus orígenes mágicos. Los eruditos discuten la clasificación de estos dragones, con algunos prefiriendo el nombre de dragones mágicos y otros llamándoles dragones tradicionales debido a su conexión con tradiciones mágicas específicas. Sea cual sea su nombre, dichos dragones comparten cierto número de características: su aptitud para extraer energía mágica, un poder y una astucia intensificados conforme envejecen y una inclinación a amasar enormes cantidades de tesoros y de riquezas.

## Dragones lanzadores de conjuros

Cada dragón dispone de una barra lateral sobre los dragones lanzadores de conjuros de dicho tipo. Para crear un dragón lanzador de conjuros, quita las aptitudes Frenesí dracónico e Impulso dracónico y dale los conjuros indicados en su barra lateral. Puedes intercambiar cualquier cantidad de dichos conjuros por otros, mientras mantengas la misma cantidad para cada rango. También podrías querer incrementar en 1 o en 2 el modificador por Inteligencia, Sabiduría o Carisma para reflejar su dominio de la magia.
