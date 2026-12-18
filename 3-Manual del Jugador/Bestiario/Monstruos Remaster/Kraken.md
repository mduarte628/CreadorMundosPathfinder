---
title: "Kraken"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.wq63XRIF0ZppvcBZ" 
tags:
  - pf2e/creature/type/aquatic
  - pf2e/creature/type/beast
  - pf2eMonster
  - pf2e/creature/level/18
  - remaster
statblock: inline
name: "Kraken"
level: 18
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/bestial/aquatic/kraken.webp| ]]
source: "Monstruos Remaster"
name: "Kraken"
level: "Criatura 18"
rare_03: [[Poco Común]]
alignment: ""
size: "Gargantuesco"
trait_01: [[Acuatico]]
trait_02: [[Bestia]]
modifier: 34
perception:
  - name: "**Percepción**"
    desc: "+34; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Thalassic"
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +38, Intimidación: +32, Naturaleza: +35, Sigilo: +33"
abilityMods: [9, 4, 9, 5, 6, 5]
sourcebook: "_PF2e_"
speed: 10 pies, swim 40 pies
ac: 42
armorclass:
  - name: CA
    desc: "42; <br> <br> __Fort__ +35, <br> __Ref__ +28, <br> __Vol__ +32"
hp: 360
health:
  - name: ""
  - name: PG
    desc: "360; __Inmunidades__  controlado,  emoción; __Resistencias__ frío 10, veneno 20"
abilities_top:
  - name: ""

abilities_mid:
  - name: ""
  - name: "Clima alterado"
    desc: " (aura,primal) Un kraken altera el clima a 2 millas (3,2 km) a su alrededor con los efectos del ritual [[Conjuros/Controlar el clima|Controlar el clima]], centrado en el kraken y basado en su estado emocional, a discreción del DJ. Si el kraken muere, el clima vuelve de inmediato a la normalidad."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Brazo"
    desc: "+37 (mágico, alcance 40 pies)\n__Daño__  4d10 + 17 Con plus *Agarrón *"

  - name: "**Cuerpo a cuerpo** `pf2:1` Tentáculo"
    desc: "+37 (ágil, mágico, alcance 60 pies, sin armas)\n__Daño__  3d10 + 17 Con plus *Agarrón *"

  - name: "**Cuerpo a cuerpo** `pf2:1` Pico"
    desc: "+37 (mágico, alcance 20 pies, sin armas)\n__Daño__  3d10 + 17 Per"

  - name: "Conjuros primigenios innatos"
    desc: "CD 40, ataque +32; __10ro __  _[[Conjuros/Dominar|Dominar (solo animales)]]_; __8ro __  _[[Conjuros/Vientos castigadores|Vientos castigadores]]_; __7ro __  _[[Conjuros/Resistir energía|Resistir energía]]_"

  - name: "[[Bestiario - Glosario de habilidades/Constreñir|Constreñir]]"
    desc: "`pf2:1`  2d10+17 contundente, `CD 40 Fortaleza`. Con una salvación fallida, una criatura que está conteniendo la respiración pierde 1d4 asaltos de aire.\n* * *\n\nEl monstruo inflige la cantidad indicada de daño a cualquier número de criaturas [[Estados/Agarrado|Agarradas]] o [[Estados/Neutralizado|Neutralizadas]] por él. Cada una de dichas criaturas puede hacer una salvación básica de Fortaleza con la CD indicada."

  - name: "Ataque doble"
    desc: "`pf2:1`  El kraken da dos Golpes con sendos brazos o tentáculos diferentes, donde cada extremidad designa como objetivo a una criatura diferente. Ataque doble cuenta como dos ataques para el penalizador al ataque múltiple del kraken, pero no se incrementa hasta después de que ambos ataques han sido efectuados. Si posteriormente el kraken utiliza la acción de Agarrón, Agarra a cualquier número de criaturas a las que ha acertado con Ataque doble."

  - name: "Nube de tinta"
    desc: "`pf2:1`  El kraken emite una nube de tinta negra y venenosa en una emanación de 80 pies (24 m). Dicha nube no tiene efecto alguno fuera del agua.\n\nLas criaturas en el interior de la misma quedan expuestas al veneno de tinta de kraken y permanecen [[Estados/No detectado|No detectadas]] mientras se encuentran allí.\n\nEl kraken no puede usar de nuevo Nube de tinta durante 2d6 asaltos, y la nube se disipa al cabo de 1 minuto."

  - name: "Propulsión"
    desc: "`pf2:1` (move) El kraken atraviesa el agua hasta 280 pies (84 m) en línea recta sin desencadenar reacciones."

  - name: "Tinta de kraken"
    desc: " (veneno) Los krakens son inmunes a este veneno\n\n**Tirada de Salvación** `CD 39 Fortaleza`;\n* * *\n\n**Duración máxima** 10 asaltos\n\n**Etapa 1** 4d6 daño por veneno e [[Estados/Indispuesto|Indispuesto 1]] (1 asalto)\n\n**Etapa 2** 5d6 daño por veneno e [[Estados/Indispuesto|Indispuesto 2]] (1 asalto)"

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Un kraken es un leviatán enorme y con forma de calamar, de una inteligencia cruel, que caza navíos, ballenas y héroes por un igual. El odio y la envidia que los krakens tienen por los alghollthus (pág. 10), sus rivales, ha conducido a muchos a fijar sus guaridas en ciudades sumergidas, donde pueden examinar saber antiguo y descubrir secretos arcanos largo tiempo perdidos.
