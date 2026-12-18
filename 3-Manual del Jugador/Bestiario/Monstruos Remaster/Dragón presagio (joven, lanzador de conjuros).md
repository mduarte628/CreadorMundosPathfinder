---
title: "Dragón presagio (joven, lanzador de conjuros)"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.AGNoqarSGH8pzv2K" 
tags:
  - pf2e/creature/type/dragon
  - pf2e/creature/type/occult
  - pf2eMonster
  - pf2e/creature/level/7
  - remaster
statblock: inline
name: "Dragón presagio (joven, lanzador de conjuros)"
level: 7
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/dragon-omen-young.webp| ]]
source: "Monstruos Remaster"
name: "Dragón presagio (joven, lanzador de conjuros)"
level: "Criatura 7"

alignment: ""
size: "Grande"
trait_01: [[dragon]]
trait_02: [[occult]]
modifier: 15
perception:
  - name: "**Percepción**"
    desc: "+15; Visión en la oscuridad, Olfato (Impreciso) 60 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Draconic"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +14, Atletismo: +16, Diplomacia: +13, Ocultismo: +17, Sociedad: +17, Saber (buenaventura): +19, Saber (una subcategoría cualquiera): +17"
abilityMods: [5, 3, 4, 6, 4, 2]
sourcebook: "_PF2e_"
speed: 40 pies, fly 100 pies
ac: 24
armorclass:
  - name: CA
    desc: "24; <br> <br> __Fort__ +15, <br> __Ref__ +14, <br> __Vol__ +17; +2 por estatus a todas las salvaciones contra ocultismo"
hp: 100
health:
  - name: ""
  - name: PG
    desc: "100; __Inmunidades__  confundido,  condenado,  paralizado,  Sueño"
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
    desc: "+16 (mágico, alcance 10 pies, sin armas)\n__Daño__  1d8 mental 2d8 + 5 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+16 (ágil, mágico, sin armas)\n__Daño__  2d6 + 5 Cortante 1d8 mental"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+14 (mágico, alcance 15 pies)\n__Daño__  2d8 + 5 Con 1d8 mental"

  - name: "**Cuerpo a cuerpo** `pf2:1` Ala"
    desc: "+14 (ágil, mágico, alcance 10 pies)\n__Daño__  1d8 mental 1d8 + 5 Cortante"

  - name: "Conjuros ocultistas preparados"
    desc: "CD 25, ataque +17; __3ro __  _[[Conjuros/Hipercognición|Hipercognición]]_, _[[Conjuros/Mensaje onírico|Mensaje onírico]]_; __2ro __  _[[Conjuros/Anonadar|Anonadar]]_, _[[Conjuros/Despejar la mente|Despejar la mente]]_, _[[Conjuros/Estatus|Estatus]]_; __1ro __  _[[Conjuros/Miedo|Miedo]]_, _[[Conjuros/Orden|Orden]]_, _[[Conjuros/Protección|Protección]]_\n__Cantrips__  __(3ro)__ _[[Conjuros/Atontar|Atontar]]_, _[[Conjuros/Conocer el camino|Conocer el camino]]_, _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Leer el aura|Leer el aura]]_, _[[Conjuros/Mensaje|Mensaje]]_"

  - name: "Conjuros ocultistas innatos"
    desc: "CD 25, ataque +17; __3ro __  _[[Conjuros/Enlace mental|Enlace mental]]_, _[[Conjuros/Golpe seguro|Golpe seguro (x2)]]_, _[[Conjuros/Mal fario|Mal fario]]_\n__Cantrips__  __(4ro)__ _[[Conjuros/Orientación|Orientación]]_"

  - name: "Aliento del destino"
    desc: "`pf2:2` (mental,occult) El dragón exhala una niebla translúcida de potencialidades que abruma a las criaturas con visiones de futuros posibles, infligiendo 6d6 daño mental en un cono de 20 pies (6 m) salvación de `CD 25 Voluntad`. Una criatura que falla su salvación queda [[Estados/Lentificado|Lentificada 1]] durante 1 asalto (o [[Estados/Lentificado|Lentificada 2]] con un fallo crítico) mientras lucha con las visiones.\n\nEl dragón no puede utilizar de nuevo Aliento del destino durante 1d4 asaltos."

  - name: "Alas proféticas"
    desc: "  El dragón o cualquier aliado puede echar un vistazo al futuro a través de las alas del dragón en un proceso que requiere 10 minutos de concentración. Esto equivale a un conjuro de [[Conjuros/Augurio|Augurio]] de 4.º rango, excepto que las alas pueden predecir resultados de hasta 1 día en el futuro y el dragón siempre pronuncia unas pocas palabras crípticas relacionadas con el resultado de la predicción.\n\nEl dragón solo puede utilizar las alas de esta forma una vez por hora, y una criatura determinada solo puede buscar un futuro en las alas una vez por semana."
 
```



En Golarion, el destino es un asunto voluble. Incluso con las profecías rotas en el mundo, hay formas de mirar hacia el futuro inmediato o adquirir un vago sentido de los acontecimientos que han de venir a largo plazo. Los dragones presagio están vinculados a ver el futuro (por nebuloso que parezca) en todo momento. Las visiones del futuro les persiguen como una suave canción que nunca deja de sonar en su mente. Si bien pueden centrarse en la música del destino en cualquier momento, o ignorarla, de cualquier forma la canción sigue sonando.

De un vistazo, los dragones presagios se parecen a otros dragones ocultistas, excepto por la membrana interior de sus alas, que parece un espejo. Sus alas ofrecen atisbos del futuro, nebulosos y vagos, pero generalmente correctos aunque solo lo sean técnicamente. Los dragones presagio tienen una compulsión natural para compartir los futuros que ven. No tienen remilgos sobre a quién enseñar las visiones y comparten por un igual su conocimiento con inocentes aldeanos y con malvados tiranos.

* * *

Los dragones adoptan miles de formas, y muchos de ellos tienen aptitudes mágicas o conexiones con la magia. Algunos extraen un poder mayor de la magia que otros, lo que les permite manifestar aptitudes o alterar su físico mediante una exposición prolongada a la magia. Estos se hacen más poderosos con la edad y refuerzan sus conexiones con sus orígenes mágicos. Los eruditos discuten la clasificación de estos dragones, con algunos prefiriendo el nombre de dragones mágicos y otros llamándoles dragones tradicionales debido a su conexión con tradiciones mágicas específicas. Sea cual sea su nombre, dichos dragones comparten cierto número de características: su aptitud para extraer energía mágica, un poder y una astucia intensificados conforme envejecen y una inclinación a amasar enormes cantidades de tesoros y de riquezas.

## Dragones lanzadores de conjuros

Cada dragón dispone de una barra lateral sobre los dragones lanzadores de conjuros de dicho tipo. Para crear un dragón lanzador de conjuros, quita las aptitudes Frenesí dracónico e Impulso dracónico y dale los conjuros indicados en su barra lateral. Puedes intercambiar cualquier cantidad de dichos conjuros por otros, mientras mantengas la misma cantidad para cada rango. También podrías querer incrementar en 1 o en 2 el modificador por Inteligencia, Sabiduría o Carisma para reflejar su dominio de la magia.
