---
title: "Gusano del magma"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.uv15OIoQjNIMShh1" 
tags:
  - pf2e/creature/type/beast
  - pf2e/creature/type/fire
  - pf2eMonster
  - pf2e/creature/level/18
  - remaster
statblock: inline
name: "Gusano del magma"
level: 18
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/bestial/invertebrate/worm-crimson.webp| ]]
source: "Monstruos Remaster"
name: "Gusano del magma"
level: "Criatura 18"
rare_03: [[Raro]]
alignment: ""
size: "Gargantuesco"
trait_01: [[Bestia]]
trait_02: [[fire]]
modifier: 25
perception:
  - name: "**Percepción**"
    desc: "+25; Visión en la oscuridad, Sentido de la vibración (Impreciso) 100 pies"
languages:
  - name: "**Idiomas**"
    desc:  ""
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +38"
abilityMods: [10, -1, 9, -3, -1, -1]
sourcebook: "_PF2e_"
speed: 40 pies, burrow 40 pies, swim 20 pies
ac: 40
armorclass:
  - name: CA
    desc: "40; <br> <br> __Fort__ +36, <br> __Ref__ +25, <br> __Vol__ +27"
hp: 410
health:
  - name: ""
  - name: PG
    desc: "410, curación por fuego; __Inmunidades__  fuego,  inmovilizado; __Debilidades__ frío 15"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Sentido de la vibración|Sentido de la vibración (impreciso) 100 pies (30 m)]]"
    desc: "  El sentido de la vibración permite un monstruo notar las vibraciones que causa el movimiento a través de una superficie sólida. Suele ser un sentido impreciso con un alcance limitado (que se indica en la aptitud). El sentido de la vibración solo funciona si el monstruo está en la misma superficie que el sujeto, y solo si este se está moviendo por la superficie (o excavando a través de ella)."

abilities_mid:
  - name: ""
  - name: "Curación por fuego"
    desc: "  Mientras un gusano del magma está en contacto con un fuego o masa de magma por lo menos tan grande como él, obtiene curación rápida 20. Cuando le impacta un efecto de fuego mágico de cualquier cosa distinta a él mismo, un gusano del magma recupera tantos puntos de Golpe como la mitad del daño por fuego que el efecto le hubiera infligido."

  - name: "Inexorable"
    desc: "  El gusano de magma se recupera de los estados [[Estados/Paralizado|Paralizado]], [[Estados/Lentificado|Lentificado]] y [[Estados/Aturdido|Aturdido]] al final de su turno. También resulta inmune a los penalizadores a sus velocidades y al estado [[Estados/Inmovilizado|Inmovilizado]], ignorando el terreno difícil y el terreno difícil mayor."

  - name: "Mudar piel"
    desc: "`pf2:r`  **Frecuencia** una vez al día\n\n**Desencadenante** El gusano de magma se vería afectado por un estado o efecto adverso (como por ejemplo [[Conjuros/Metamorfosis maldita|Metamorfosis maldita]])\n* * *\n\n**Efecto** El gusano de cueva niega el estado o efecto desencadenante, mudando la capa externa de su piel. Los efectos derivados de artefactos, dioses o fuentes similarmente poderosas no se pueden evitar de esta forma."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+36 (letal 3d10, fuego, alcance 20 pies, sin armas)\n__Daño__  3d10 + 18 Per plus *Agarrón mejorado* 2d6 fire plus *Agarrón mejorado*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Aguijón"
    desc: "+36 (ágil, fuego, veneno, alcance 20 pies)\n__Daño__  2d12 + 18 Per plus *magma-worm-venom* 2d6 fire plus *magma-worm-venom*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cuerpo"
    desc: "+34 (fuego, alcance 15 pies)\n__Daño__  2d10 + 16 Con 2d6 fire"

  - name: "Engullir rápido"
    desc: "`pf2:r`  **Desencadenante** El gusano tiene [[Estados/Agarrado|Agarrada]] a una criatura.\n* * *\n\n**Efecto** El gusano usa Engullir"

  - name: "Aliento de fuego"
    desc: "`pf2:2` (fire,primal) El gusano del magma desata una explosión de llamas en un cono de 60 pies (18 m) que inflige 18d6 daño por fuego a todas las criaturas en el área (salvación `CD 41 Reflejos`).\n\nNo puede usar de nuevo su Aliento de fuego durante 1d4 asaltos."

  - name: "Veneno de gusano del magma"
    desc: " (veneno) **Tirada de salvación** `CD 41 Fortaleza`\n* * *\n\n**Duración máxima** 6 asaltos\n\n**Etapa 1** 1d6 daño por veneno y [[Estados/Drenado|Drenado 1]] (1 asalto)\n\n**Etapa 2** 2d6 daño por veneno y drenado 1 (1 asalto)\n\n**Etapa 3** 2d6 daño por veneno y [[Estados/Drenado|Drenado 2]] (1 asalto)."

  - name: "Excavar roca"
    desc: "  Un gusano de magma puede atravesar la piedra sólida a una Velocidad de 20 pies (6 m). Si lo desea, puede dejar tras de sí un túnel, y normalmente lo hace."

  - name: "[[Bestiario - Glosario de habilidades/Engullir|Engullir]]"
    desc: "`pf2:1` (attack) Enorme, 3d10+10 contundente más 2d6 fuego, Liberarse 36\n* * *\n\nEl monstruo trata de engullir a una criatura del tamaño indicado o inferior, que tiene agarrada o neutralizada en sus mandíbulas o en su boca. Si una criatura engullida es del tamaño máximo indicado, el monstruo no puede usar de nuevo Engullir. Si la criatura es más pequeña que el máximo, el monstruo suele poder engullir más criaturas; el DJ es quien determina el máximo. El monstruo hace una prueba de Atletismo enfrentada a la CD de Reflejos del objetivo. Si tiene éxito, engulle a la criatura. Ni la boca ni las mandíbulas del monstruo aferran ya a una criatura a la que ha engullido, por lo que el monstruo es libre de nuevo de usarlas para dar un Golpe o un Agarrón. El monstruo no puede atacar a las criaturas a las que ha engullido.\n\nUna criatura engullida queda [[Estados/Agarrado|Agarrada]], [[Estados/Lentificado|Lentificada 1]] y tiene que contener la respiración o empieza a asfixiarse. Sufre la cantidad indicada de daño al ser engullida y al final de cada uno de los turnos en los que sigue estándolo. Si la víctima [[Acciones/Huir|Huye]] del estado agarrado de esta aptitud, sale por la boca del monstruo. Esto libera a cualquier otra criatura capturada que está en la boca o en las mandíbulas de la criatura. Una criatura engullida puede atacar al monstruo que la ha engullido, pero solo con ataques sin armas o con armas de Impedimenta ligera o menor. La criatura que engulle está [[Estados/Desprevenido|Desprevenida]] contra el ataque. Si el monstruo sufre daño perforante o cortante igual o mayor que el valor de Liberarse indicado, infligido por un solo ataque o conjuro, la criatura engullida se libera. Una criatura que se libera Huyendo o infligiendo daño puede respirar de inmediato y abandona el espacio del monstruo que la había engullido.\n\n[[Efectos de Bestiario/Efecto_ Envolver y Engullir|Efecto: Envolver y Engullir]]\n\nSi el monstruo muere, una criatura engullida puede ser liberada por otras criaturas adyacentes al cadáver si invierten un total de tres acciones combinadas abriendo el vientre del monstruo con un arma o un ataque sin armas que inflige daño perforante o cortante."

  - name: "Sacudirse"
    desc: "`pf2:2`  El gusano da un Golpe contra cada criatura a su alcance. Puede golpear hasta una vez con las mandíbulas, hasta una vez con el aguijón y cualquier número de veces con el cuerpo. Cada ataque cuenta para el penalizador al ataque múltiple del gusano, pero no se incrementa hasta después de haber hecho todos los ataques."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón mejorado|Agarrón mejorado]]"
    desc: "  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón mejorado en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Entre los más peligrosos de su especie se encuentra el fogoso gusano del magma. Además de ser más grande que los gusanos bénticos, al del magma le encanta excavar en las regiones volcánicas y eso, a lo largo de las generaciones, le ha infundido un vínculo sobrenatural con el Plano Elemental del Fuego. El corazón flamígero de un volcán activo es un cubil atractivo para un gusano del magma, así como los extensos campos de roca fundida que se encuentran en los confines más profundos de las Tierras Oscuras. Es probable que las leyendas sobre antiguas sociedades enanas y colonos de los Planos Elementales que habrían poblado fosos de lava con gusanos del magma tengan alguna base de verdad, aunque los métodos utilizados para mantener esos «gusanos de foso» contenidos y evitar que se abrieran paso a mordiscos por los cimientos de sus fortalezas tuvieron que haber sido muy significativos.

Los gusanos del magma a veces frecuentan áreas de la superficie donde el vulcanismo crea aguas termales u otros rasgos geotérmicos, pero incluso en ese caso prefieren pasar la mayor parte de su tiempo excavando el terreno en su inacabable búsqueda de alimento. Los terrenos de la superficie reclamados por ellos son notables por las madrigueras en forma de montículo que dichas criaturas dejan detrás al excavar.

* * *

Los gusanos de cueva son carroñeros gigantescos que excavan en las entrañas de la tierra, comiendo cualquier material que encuentran. Derivan su nombre de sus hábitats distintivos y son voraces además de exhibir capacidades destructivas abrumadoras. Gusanos de cueva de diferentes tipos y aptitudes acechan en los rincones más remotos del mundo; hay relatos de gusanos árticos que habitan en el interior de inmensos glaciares o icebergs y gusanos de las sepulturas que atraviesan excavando los osarios de ruinas largo tiempo olvidadas, por nombrar algunos.
