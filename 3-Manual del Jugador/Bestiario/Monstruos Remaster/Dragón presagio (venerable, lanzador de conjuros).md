---
title: "Dragón presagio (venerable, lanzador de conjuros)"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.2y0cwUPa2Z1E4NeA" 
tags:
  - pf2e/creature/type/dragon
  - pf2e/creature/type/occult
  - pf2eMonster
  - pf2e/creature/level/16
  - remaster
statblock: inline
name: "Dragón presagio (venerable, lanzador de conjuros)"
level: 16
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/dragon-omen-ancient.webp| ]]
source: "Monstruos Remaster"
name: "Dragón presagio (venerable, lanzador de conjuros)"
level: "Criatura 16"
rare_03: [[Poco Común]]
alignment: ""
size: "Enorme"
trait_01: [[dragon]]
trait_02: [[occult]]
modifier: 29
perception:
  - name: "**Percepción**"
    desc: "+29; Visión en la oscuridad, Olfato (Impreciso) 60 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Draconic, Fey, Jotun, Aklo"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +28, Atletismo: +30, Diplomacia: +29, Ocultismo: +33, Sociedad: +31, Saber (buenaventura): +33, Saber (una subcategoría cualquiera): +31"
abilityMods: [8, 6, 7, 9, 7, 5]
sourcebook: "_PF2e_"
speed: 60 pies, fly 180 pies
ac: 38
armorclass:
  - name: CA
    desc: "38; <br> <br> __Fort__ +27, <br> __Ref__ +28, <br> __Vol__ +29; +2 por estatus a todas las salvaciones contra ocultismo"
hp: 280
health:
  - name: ""
  - name: PG
    desc: "280; __Inmunidades__  confundido,  condenado,  paralizado,  Sueño"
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
    desc: "+30 (mágico, alcance 15 pies, sin armas)\n__Daño__  1d8 mental 3d8 + 14 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+30 (ágil, mágico, alcance 10 pies, sin armas)\n__Daño__  3d6 + 14 Cortante 1d8 mental"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+28 (mágico, alcance 20 pies)\n__Daño__  3d8 + 14 Con 1d8 mental"

  - name: "**Cuerpo a cuerpo** `pf2:1` Ala"
    desc: "+28 (ágil, mágico, alcance 15 pies)\n__Daño__  1d8 mental 2d8 + 14 Cortante"

  - name: "Conjuros ocultistas preparados"
    desc: "CD 39, ataque +31; __7ro __  _[[Conjuros/Distorsionar la mente|Distorsionar la mente]]_, _[[Conjuros/Visiones De Peligro|Visiones De Peligro]]_; __6ro __  _[[Conjuros/Escudriñamiento|Escudriñamiento]]_, _[[Conjuros/No importa|No importa]]_, _[[Conjuros/Rechazo|Rechazo]]_, _[[Conjuros/Visión verdadera|Visión verdadera]]_; __5ro __  _[[Conjuros/Ola de desesperación|Ola de desesperación]]_, _[[Conjuros/Recado|Recado]]_; __4ro __  _[[Conjuros/Clarividencia|Clarividencia]]_, _[[Conjuros/Confusión|Confusión]]_, _[[Conjuros/Leer augurios|Leer augurios]]_; __3ro __  _[[Conjuros/Hipercognición|Hipercognición]]_, _[[Conjuros/Localizar|Localizar]]_, _[[Conjuros/Mensaje onírico|Mensaje onírico]]_; __2ro __  _[[Conjuros/Anonadar|Anonadar]]_, _[[Conjuros/Despejar la mente|Despejar la mente]]_, _[[Conjuros/Estatus|Estatus]]_; __1ro __  _[[Conjuros/Miedo|Miedo]]_, _[[Conjuros/Orden|Orden]]_, _[[Conjuros/Protección|Protección]]_\n__Cantrips__  __(7ro)__ _[[Conjuros/Atontar|Atontar]]_, _[[Conjuros/Conocer el camino|Conocer el camino]]_, _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Leer el aura|Leer el aura]]_, _[[Conjuros/Mensaje|Mensaje]]_"

  - name: "Conjuros ocultistas innatos"
    desc: "CD 39, ataque +31; __8ro __  _[[Conjuros/Retrocognición|Retrocognición]]_; __7ro __  _[[Conjuros/Enlace mental|Enlace mental (a voluntad)]]_, _[[Conjuros/Mal fario|Mal fario (a voluntad)]]_, _[[Conjuros/Objetivo verdadero|Objetivo verdadero (x2)]]_\n__Cantrips__  __(8ro)__ _[[Conjuros/Orientación|Orientación]]_"

  - name: "Aliento del destino"
    desc: "`pf2:2` (mental,occult) El dragón exhala una niebla translúcida de potencialidades que abruma a las criaturas con visiones de futuros posibles, infligiendo 15d6 daño mental en un cono de 40 pies (12 m) salvación de `CD 39 Voluntad`. Una criatura que falla su salvación queda [[Estados/Lentificado|Lentificada 1]] durante 1 asalto (o [[Estados/Lentificado|Lentificada 2]] con un fallo crítico) mientras lucha con las visiones.\n\nEl dragón no puede utilizar de nuevo Aliento del destino durante 1d4 asaltos."

  - name: "Destino inminente"
    desc: "  Los ataques del dragón acercan más a sus enemigos a su eventual destino. Cuando el dragón asesta un impacto crítico con un Golpe o una criatura falla críticamente contra el Aliento del destino del dragón, la criatura queda [[Estados/Condenado|Condenada 1]] o incrementa en 1 su valor de condenado si no lo estaba."

  - name: "Alas proféticas"
    desc: "  El dragón o cualquier aliado puede echar un vistazo al futuro a través de las alas del dragón en un proceso que requiere 10 minutos de concentración. Esto equivale a un conjuro de [[Conjuros/Augurio|Augurio]] de 8.º rango, excepto que las alas pueden predecir resultados de hasta 1 año en el futuro y el dragón siempre pronuncia unas pocas palabras crípticas relacionadas con el resultado de la predicción.\n\nEl dragón solo puede utilizar las alas de esta forma una vez por dia, y una criatura determinada solo puede buscar un futuro en las alas una vez por semana."

  - name: "Recorrer las líneas temporales"
    desc: "`pf2:2` (occult) **Frecuencia** una vez por hora\n* * *\n\n**Efecto** El dragón se divide en dos versiones de sí mismo con destinos diferentes. Cada una da una Zancada o Vuela desde el espacio actual del dragón, y después lleva a cabo una acción individual. Si las acciones son ataques, utilizan el mismo penalizador al ataque múltiple, y cuentan como un solo ataque para el penalizador al ataque múltiple del dragón.\n\nTras ambas acciones, el dragón elige una de las dos ubicaciones como su destino actual y la otra versión de sí mismo desaparece."
 
```



En Golarion, el destino es un asunto voluble. Incluso con las profecías rotas en el mundo, hay formas de mirar hacia el futuro inmediato o adquirir un vago sentido de los acontecimientos que han de venir a largo plazo. Los dragones presagio están vinculados a ver el futuro (por nebuloso que parezca) en todo momento. Las visiones del futuro les persiguen como una suave canción que nunca deja de sonar en su mente. Si bien pueden centrarse en la música del destino en cualquier momento, o ignorarla, de cualquier forma la canción sigue sonando.

De un vistazo, los dragones presagios se parecen a otros dragones ocultistas, excepto por la membrana interior de sus alas, que parece un espejo. Sus alas ofrecen atisbos del futuro, nebulosos y vagos, pero generalmente correctos aunque solo lo sean técnicamente. Los dragones presagio tienen una compulsión natural para compartir los futuros que ven. No tienen remilgos sobre a quién enseñar las visiones y comparten por un igual su conocimiento con inocentes aldeanos y con malvados tiranos.

* * *

Los dragones adoptan miles de formas, y muchos de ellos tienen aptitudes mágicas o conexiones con la magia. Algunos extraen un poder mayor de la magia que otros, lo que les permite manifestar aptitudes o alterar su físico mediante una exposición prolongada a la magia. Estos se hacen más poderosos con la edad y refuerzan sus conexiones con sus orígenes mágicos. Los eruditos discuten la clasificación de estos dragones, con algunos prefiriendo el nombre de dragones mágicos y otros llamándoles dragones tradicionales debido a su conexión con tradiciones mágicas específicas. Sea cual sea su nombre, dichos dragones comparten cierto número de características: su aptitud para extraer energía mágica, un poder y una astucia intensificados conforme envejecen y una inclinación a amasar enormes cantidades de tesoros y de riquezas.

## Dragones lanzadores de conjuros

Cada dragón dispone de una barra lateral sobre los dragones lanzadores de conjuros de dicho tipo. Para crear un dragón lanzador de conjuros, quita las aptitudes Frenesí dracónico e Impulso dracónico y dale los conjuros indicados en su barra lateral. Puedes intercambiar cualquier cantidad de dichos conjuros por otros, mientras mantengas la misma cantidad para cada rango. También podrías querer incrementar en 1 o en 2 el modificador por Inteligencia, Sabiduría o Carisma para reflejar su dominio de la magia.
