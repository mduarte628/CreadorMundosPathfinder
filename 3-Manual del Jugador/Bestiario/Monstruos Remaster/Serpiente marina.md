---
title: "Serpiente marina"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.rS6hL7B3mTF0O0mc" 
tags:
  - pf2e/creature/type/animal
  - pf2e/creature/type/aquatic
  - pf2eMonster
  - pf2e/creature/level/12
  - remaster
statblock: inline
name: "Serpiente marina"
level: 12
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/bestial/aquatic/sea-serpent.webp| ]]
source: "Monstruos Remaster"
name: "Serpiente marina"
level: "Criatura 12"
rare_03: [[Poco Común]]
alignment: ""
size: "Gargantuesco"
trait_01: [[animal]]
trait_02: [[Acuatico]]
modifier: 22
perception:
  - name: "**Percepción**"
    desc: "+22; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  ""
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +18, Atletismo: +26, Sigilo: +28"
abilityMods: [8, 4, 6, -4, 2, 0]
sourcebook: "_PF2e_"
speed: 20 pies, swim 60 pies
ac: 35
armorclass:
  - name: CA
    desc: "35; <br> <br> __Fort__ +25, <br> __Ref__ +21, <br> __Vol__ +21"
hp: 210
health:
  - name: ""
  - name: PG
    desc: "210"
abilities_top:
  - name: ""

  - name: "Indetectable"
    desc: " (primal) Una serpiente marina hace una prueba de contrarrestar contra cualquier efecto de detección, escudriñamiento o revelación hecho contra ella, utilizando su modificador por `Sigilo check` como modificador a contrarrestar."

abilities_mid:
  - name: ""
attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+27 (alcance 20 pies, sin armas)\n__Daño__  3d10 + 14 Per plus *Agarrón *"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+27 (ágil, alcance 30 pies)\n__Daño__  2d10 + 14 Con plus *Agarrón *"

  - name: "**A distancia** `pf2:1` Water Spout"
    desc: "+25 (brutal, agua)\n__Daño__  2d6 + 12 Con plus *sea-serpent-algae*"

  - name: "Zozobrar"
    desc: "`pf2:1` (attack) La serpiente marina trata de hacer zozobrar un navío acuático de su tamaño o más pequeño al que está adyacente. Debe tener éxito en una prueba de `CD 35 Atletismo` con una CD de 35 (reducida en 5 por cada tamaño menor que la serpiente marina) o la CD de Saber (navegar) del timonel, la mayor de ambas cosas."

  - name: "[[Bestiario - Glosario de habilidades/Constreñir|Constreñir]]"
    desc: "`pf2:1`  1d10+14 contundente, `CD 32 Fortaleza`\n* * *\n\nEl monstruo inflige la cantidad indicada de daño a cualquier número de criaturas [[Estados/Agarrado|Agarradas]] o [[Estados/Neutralizado|Neutralizadas]] por él. Cada una de dichas criaturas puede hacer una salvación básica de Fortaleza con la CD indicada."

  - name: "Algas de serpiente marina"
    desc: " (incapacitation,veneno) El agua de los órganos de lastre alrededor del cuello de la serpiente marina está llena de algas psicotrópicas.\n\n**Tirada de Salvación** `CD 34 Fortaleza`\n* * *\n\n**Duración máxima** 6 asaltos\n\n**Etapa 1** [[Estados/Confundido|Confundido]] y, si está volando, invierte su primera acción de cada turno en descender 20 pies (6 m) (1 asalto)\n\n**Etapa 2** confundido y, si está volando, desciende hasta llegar al suelo o al agua que tiene debajo (1 asalto)"

  - name: "Espinas desgarradoras"
    desc: "`pf2:2` (attack,move) La serpiente marina extiende las espinas que tiene en el lomo y Nada o da una Zancada. Cada criatura a la que la serpiente está adyacente en cualquier punto de su movimiento sufre 4d6+8 daño cortante, con una salvación `CD 32 Reflejos`."

  - name: "[[Bestiario - Glosario de habilidades/Engullir|Engullir]]"
    desc: "`pf2:1` (attack) Enorme, 2d10+6 contundente, Liberarse 20\n* * *\n\nEl monstruo trata de engullir a una criatura del tamaño indicado o inferior, que tiene agarrada o neutralizada en sus mandíbulas o en su boca. Si una criatura engullida es del tamaño máximo indicado, el monstruo no puede usar de nuevo Engullir. Si la criatura es más pequeña que el máximo, el monstruo suele poder engullir más criaturas; el DJ es quien determina el máximo. El monstruo hace una prueba de Atletismo enfrentada a la CD de Reflejos del objetivo. Si tiene éxito, engulle a la criatura. Ni la boca ni las mandíbulas del monstruo aferran ya a una criatura a la que ha engullido, por lo que el monstruo es libre de nuevo de usarlas para dar un Golpe o un Agarrón. El monstruo no puede atacar a las criaturas a las que ha engullido.\n\nUna criatura engullida queda [[Estados/Agarrado|Agarrada]], [[Estados/Lentificado|Lentificada 1]] y tiene que contener la respiración o empieza a asfixiarse. Sufre la cantidad indicada de daño al ser engullida y al final de cada uno de los turnos en los que sigue estándolo. Si la víctima [[Acciones/Huir|Huye]] del estado agarrado de esta aptitud, sale por la boca del monstruo. Esto libera a cualquier otra criatura capturada que está en la boca o en las mandíbulas de la criatura. Una criatura engullida puede atacar al monstruo que la ha engullido, pero solo con ataques sin armas o con armas de Impedimenta ligera o menor. La criatura que engulle está [[Estados/Desprevenido|Desprevenida]] contra el ataque. Si el monstruo sufre daño perforante o cortante igual o mayor que el valor de Liberarse indicado, infligido por un solo ataque o conjuro, la criatura engullida se libera. Una criatura que se libera Huyendo o infligiendo daño puede respirar de inmediato y abandona el espacio del monstruo que la había engullido.\n\n[[Efectos de Bestiario/Efecto_ Envolver y Engullir|Efecto: Envolver y Engullir]]\n\nSi el monstruo muere, una criatura engullida puede ser liberada por otras criaturas adyacentes al cadáver si invierten un total de tres acciones combinadas abriendo el vientre del monstruo con un arma o un ataque sin armas que inflige daño perforante o cortante."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Estas fabulosas bestias parecen serpientes colosales, con largas crestas espinadas recorriendo su espalda. Temperamentales y territoriales, las serpientes marinas pueden hacer zozobrar un bote con facilidad y la mayor parte de ellas no dudan en hacerlo si tienen hambre o se sienten amenazadas. Abundan los relatos sobre capitanes agraviados que se pasan la vida persiguiendo al esquivo monstruo que hundió su barco y le arruinó la vida. Estas persecuciones se basan en rumores y atisbos de las bestias, puesto que pocos sobreviven a las catástrofes provocadas por una serpiente marina.

Mientras que muchos relatos de pescadores las pintan como guardianas del océano designadas por los dioses o bien como
