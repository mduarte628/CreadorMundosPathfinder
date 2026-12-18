---
title: "Dragón presagio (adulto, lanzador de conjuros)"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.vkit0nlEM9mbVOy6" 
tags:
  - pf2e/creature/type/dragon
  - pf2e/creature/type/occult
  - pf2eMonster
  - pf2e/creature/level/11
  - remaster
statblock: inline
name: "Dragón presagio (adulto, lanzador de conjuros)"
level: 11
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/dragon-omen-adult.webp| ]]
source: "Monstruos Remaster"
name: "Dragón presagio (adulto, lanzador de conjuros)"
level: "Criatura 11"

alignment: ""
size: "Grande"
trait_01: [[dragon]]
trait_02: [[occult]]
modifier: 21
perception:
  - name: "**Percepción**"
    desc: "+21; Visión en la oscuridad, Olfato (Impreciso) 60 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Draconic, Fey, Jotun"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +21, Atletismo: +22, Diplomacia: +20, Ocultismo: +24, Sociedad: +22, Saber (buenaventura): +26, Saber (una subcategoría cualquiera): +24"
abilityMods: [7, 4, 5, 7, 6, 3]
sourcebook: "_PF2e_"
speed: 50 pies, fly 130 pies
ac: 30
armorclass:
  - name: CA
    desc: "30; <br> <br> __Fort__ +20, <br> __Ref__ +19, <br> __Vol__ +23; +2 por estatus a todas las salvaciones contra ocultismo"
hp: 185
health:
  - name: ""
  - name: PG
    desc: "185; __Inmunidades__  confundido,  condenado,  paralizado,  Sueño"
abilities_top:
  - name: ""

abilities_mid:
  - name: ""
  - name: "Desafiar al destino"
    desc: "`pf2:r` (misfortune,occult) **Desencadenante** El dragón es designado como objetivo de un ataque\n* * *\n\n**Efecto** Ese destino no está esculpido en piedra. El atacante hace dos tiradas de ataque y utiliza el peor de los resultados."

  - name: "Desatado del destino"
    desc: "  El dragón puede negar cualquier efecto de fortuna o de desventura que le afectaría; otras criaturas siguen afectadas de la forma habitual."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+22 (mágico, alcance 10 pies, sin armas)\n__Daño__  1d8 mental 2d8 + 11 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+22 (ágil, mágico, sin armas)\n__Daño__  2d6 + 11 Cortante 1d8 mental"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+20 (mágico, alcance 15 pies)\n__Daño__  2d8 + 11 Con 1d8 mental"

  - name: "**Cuerpo a cuerpo** `pf2:1` Ala"
    desc: "+20 (ágil, mágico, alcance 10 pies)\n__Daño__  1d8 mental 1d8 + 11 Cortante"

  - name: "Conjuros ocultistas preparados"
    desc: "CD 30, ataque +22; __5ro __  _[[Conjuros/Ola de desesperación|Ola de desesperación]]_; __4ro __  _[[Conjuros/Clarividencia|Clarividencia]]_, _[[Conjuros/Confusión|Confusión]]_, _[[Conjuros/Leer augurios|Leer augurios]]_; __3ro __  _[[Conjuros/Hipercognición|Hipercognición]]_, _[[Conjuros/Localizar|Localizar]]_, _[[Conjuros/Mensaje onírico|Mensaje onírico]]_; __2ro __  _[[Conjuros/Anonadar|Anonadar]]_, _[[Conjuros/Despejar la mente|Despejar la mente]]_, _[[Conjuros/Estatus|Estatus]]_; __1ro __  _[[Conjuros/Miedo|Miedo]]_, _[[Conjuros/Orden|Orden]]_, _[[Conjuros/Protección|Protección]]_\n__Cantrips__  __(5ro)__ _[[Conjuros/Atontar|Atontar]]_, _[[Conjuros/Conocer el camino|Conocer el camino]]_, _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Leer el aura|Leer el aura]]_, _[[Conjuros/Mensaje|Mensaje]]_"

  - name: "Conjuros ocultistas innatos"
    desc: "CD 30, ataque +22; __5ro __  _[[Conjuros/Enlace mental|Enlace mental (a voluntad)]]_, _[[Conjuros/Golpe seguro|Golpe seguro (x2)]]_, _[[Conjuros/Mal fario|Mal fario (a voluntad)]]_\n__Cantrips__  __(6ro)__ _[[Conjuros/Orientación|Orientación]]_"

  - name: "Aliento del destino"
    desc: "`pf2:2` (mental,occult) El dragón exhala una niebla translúcida de potencialidades que abruma a las criaturas con visiones de futuros posibles, infligiendo 10d6 daño mental en un cono de 30 pies (9 m) salvación de `CD 30 Voluntad`. Una criatura que falla su salvación queda [[Estados/Lentificado|Lentificada 1]] durante 1 asalto (o [[Estados/Lentificado|Lentificada 2]] con un fallo crítico) mientras lucha con las visiones.\n\nEl dragón no puede utilizar de nuevo Aliento del destino durante 1d4 asaltos."

  - name: "Alas proféticas"
    desc: "  El dragón o cualquier aliado puede echar un vistazo al futuro a través de las alas del dragón en un proceso que requiere 10 minutos de concentración. Esto equivale a un conjuro de [[Conjuros/Augurio|Augurio]] de 6.º rango, excepto que las alas pueden predecir resultados de hasta 1 mes en el futuro y el dragón siempre pronuncia unas pocas palabras crípticas relacionadas con el resultado de la predicción.\n\nEl dragón solo puede utilizar las alas de esta forma una vez por dia, y una criatura determinada solo puede buscar un futuro en las alas una vez por semana."

  - name: "Recorrer las líneas temporales"
    desc: "`pf2:2` (occult) **Frecuencia** una vez por hora\n* * *\n\n**Efecto** El dragón se divide en dos versiones de sí mismo con destinos diferentes. Cada una da una Zancada o Vuela desde el espacio actual del dragón, y después lleva a cabo una acción individual. Si las acciones son ataques, utilizan el mismo penalizador al ataque múltiple, y cuentan como un solo ataque para el penalizador al ataque múltiple del dragón.\n\nTras ambas acciones, el dragón elige una de las dos ubicaciones como su destino actual y la otra versión de sí mismo desaparece."
 
```



En Golarion, el destino es un asunto voluble. Incluso con las profecías rotas en el mundo, hay formas de mirar hacia el futuro inmediato o adquirir un vago sentido de los acontecimientos que han de venir a largo plazo. Los dragones presagio están vinculados a ver el futuro (por nebuloso que parezca) en todo momento. Las visiones del futuro les persiguen como una suave canción que nunca deja de sonar en su mente. Si bien pueden centrarse en la música del destino en cualquier momento, o ignorarla, de cualquier forma la canción sigue sonando.

De un vistazo, los dragones presagios se parecen a otros dragones ocultistas, excepto por la membrana interior de sus alas, que parece un espejo. Sus alas ofrecen atisbos del futuro, nebulosos y vagos, pero generalmente correctos aunque solo lo sean técnicamente. Los dragones presagio tienen una compulsión natural para compartir los futuros que ven. No tienen remilgos sobre a quién enseñar las visiones y comparten por un igual su conocimiento con inocentes aldeanos y con malvados tiranos.

* * *

Los dragones adoptan miles de formas, y muchos de ellos tienen aptitudes mágicas o conexiones con la magia. Algunos extraen un poder mayor de la magia que otros, lo que les permite manifestar aptitudes o alterar su físico mediante una exposición prolongada a la magia. Estos se hacen más poderosos con la edad y refuerzan sus conexiones con sus orígenes mágicos. Los eruditos discuten la clasificación de estos dragones, con algunos prefiriendo el nombre de dragones mágicos y otros llamándoles dragones tradicionales debido a su conexión con tradiciones mágicas específicas. Sea cual sea su nombre, dichos dragones comparten cierto número de características: su aptitud para extraer energía mágica, un poder y una astucia intensificados conforme envejecen y una inclinación a amasar enormes cantidades de tesoros y de riquezas.

## Dragones lanzadores de conjuros

Cada dragón dispone de una barra lateral sobre los dragones lanzadores de conjuros de dicho tipo. Para crear un dragón lanzador de conjuros, quita las aptitudes Frenesí dracónico e Impulso dracónico y dale los conjuros indicados en su barra lateral. Puedes intercambiar cualquier cantidad de dichos conjuros por otros, mientras mantengas la misma cantidad para cada rango. También podrías querer incrementar en 1 o en 2 el modificador por Inteligencia, Sabiduría o Carisma para reflejar su dominio de la magia.
