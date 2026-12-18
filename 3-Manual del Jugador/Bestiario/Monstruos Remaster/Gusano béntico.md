---
title: "Gusano béntico"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.77vJc6d6xBjcy3eS" 
tags:
  - pf2e/creature/type/amphibious
  - pf2e/creature/type/animal
  - pf2eMonster
  - pf2e/creature/level/15
  - remaster
statblock: inline
name: "Gusano béntico"
level: 15
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/bestial/invertebrate/worm-azure.webp| ]]
source: "Monstruos Remaster"
name: "Gusano béntico"
level: "Criatura 15"

alignment: ""
size: "Gargantuesco"
trait_01: [[Anfibio]]
trait_02: [[animal]]
modifier: 22
perception:
  - name: "**Percepción**"
    desc: "+22; Visión en la oscuridad, Sentido de la vibración (Impreciso) 100 pies"
languages:
  - name: "**Idiomas**"
    desc:  ""
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +33, Sigilo: +20"
abilityMods: [10, -1, 8, -5, -1, -1]
sourcebook: "_PF2e_"
speed: 40 pies, burrow 40 pies, swim 60 pies
ac: 35
armorclass:
  - name: CA
    desc: "35; <br> <br> __Fort__ +32, <br> __Ref__ +20, <br> __Vol__ +23"
hp: 320
health:
  - name: ""
  - name: PG
    desc: "320; __Inmunidades__  inmovilizado"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Sentido de la vibración|Sentido de la vibración (impreciso) 100 pies (30 m)]]"
    desc: "  El sentido de la vibración permite un monstruo notar las vibraciones que causa el movimiento a través de una superficie sólida. Suele ser un sentido impreciso con un alcance limitado (que se indica en la aptitud). El sentido de la vibración solo funciona si el monstruo está en la misma superficie que el sujeto, y solo si este se está moviendo por la superficie (o excavando a través de ella)."

abilities_mid:
  - name: ""
  - name: "Inexorable"
    desc: "  El gusano béntico se recupera de los estados [[Estados/Paralizado|Paralizado]], [[Estados/Lentificado|Lentificado]] y [[Estados/Aturdido|Aturdido]] al final de su turno. También resulta inmune a los penalizadores a sus velocidades y al estado [[Estados/Inmovilizado|Inmovilizado]], ignorando el terreno difícil y el terreno difícil mayor."

  - name: "Mudar piel"
    desc: "`pf2:r`  **Frecuencia** una vez al día\n\n**Desencadenante** El gusano béntico se vería afectado por un estado o efecto adverso (como por ejemplo [[Conjuros/Metamorfosis maldita|Metamorfosis maldita]])\n* * *\n\n**Efecto** El gusano de cueva niega el estado o efecto desencadenante, mudando la capa externa de su piel. Los efectos derivados de artefactos, dioses o fuentes similarmente poderosas no se pueden evitar de esta forma."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+31 (letal 2d10, alcance 15 pies, sin armas)\n__Daño__  3d12 + 16 Per plus *Agarrón mejorado*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Aguijón"
    desc: "+31 (ágil, veneno, alcance 15 pies)\n__Daño__  4d6 + 16 Per plus *azure-worm-venom*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cuerpo"
    desc: "+29 (alcance 15 pies)\n__Daño__  2d8 + 14 Con"

  - name: "Veneno de gusano béntico"
    desc: " (veneno) **Tirada de salvación** `CD 37 Fortaleza`\n* * *\n\n**Duración máxima** 6 asaltos\n\n**Etapa 1** 3d6 daño por veneno y [[Estados/Torpe|Torpe 2]] (1 asalto)\n\n**Etapa 2** 4d6 daño por veneno y torpe 2 (1 asalto)\n\n**Etapa 3** 6d6 daño por veneno y torpe 2 (1 asalto)"

  - name: "Emerger"
    desc: "`pf2:2`  El gusano béntico Nada hasta su Velocidad de nado, y después [[Acciones/Saltar|Salta verticalmente]] fuera del agua hasta 30 pies (9 m), dando un Golpe contra una criatura en la cúspide del salto (esto le permite atacar a una criatura a 45 pies [13,5 m] o menos de la superficie del agua). Después del Golpe, el gusano vuelve a zambullirse. Puede utilizar [[Bestiario - Glosario de habilidades/Agarrón mejorado|Agarrón mejorado]] con este Golpe y seguir con Tragar de golpe."

  - name: "Engullir rápido"
    desc: "`pf2:r`  **Desencadenante** El gusano tiene [[Estados/Agarrado|Agarrada]] a una criatura.\n* * *\n\n**Efecto** El gusano usa Engullir"

  - name: "[[Bestiario - Glosario de habilidades/Engullir|Engullir]]"
    desc: "`pf2:1` (attack) Enorme, 3d8+10 contundente, Liberarse 27\n* * *\n\nEl monstruo trata de engullir a una criatura del tamaño indicado o inferior, que tiene agarrada o neutralizada en sus mandíbulas o en su boca. Si una criatura engullida es del tamaño máximo indicado, el monstruo no puede usar de nuevo Engullir. Si la criatura es más pequeña que el máximo, el monstruo suele poder engullir más criaturas; el DJ es quien determina el máximo. El monstruo hace una prueba de Atletismo enfrentada a la CD de Reflejos del objetivo. Si tiene éxito, engulle a la criatura. Ni la boca ni las mandíbulas del monstruo aferran ya a una criatura a la que ha engullido, por lo que el monstruo es libre de nuevo de usarlas para dar un Golpe o un Agarrón. El monstruo no puede atacar a las criaturas a las que ha engullido.\n\nUna criatura engullida queda [[Estados/Agarrado|Agarrada]], [[Estados/Lentificado|Lentificada 1]] y tiene que contener la respiración o empieza a asfixiarse. Sufre la cantidad indicada de daño al ser engullida y al final de cada uno de los turnos en los que sigue estándolo. Si la víctima [[Acciones/Huir|Huye]] del estado agarrado de esta aptitud, sale por la boca del monstruo. Esto libera a cualquier otra criatura capturada que está en la boca o en las mandíbulas de la criatura. Una criatura engullida puede atacar al monstruo que la ha engullido, pero solo con ataques sin armas o con armas de Impedimenta ligera o menor. La criatura que engulle está [[Estados/Desprevenido|Desprevenida]] contra el ataque. Si el monstruo sufre daño perforante o cortante igual o mayor que el valor de Liberarse indicado, infligido por un solo ataque o conjuro, la criatura engullida se libera. Una criatura que se libera Huyendo o infligiendo daño puede respirar de inmediato y abandona el espacio del monstruo que la había engullido.\n\n[[Efectos de Bestiario/Efecto_ Envolver y Engullir|Efecto: Envolver y Engullir]]\n\nSi el monstruo muere, una criatura engullida puede ser liberada por otras criaturas adyacentes al cadáver si invierten un total de tres acciones combinadas abriendo el vientre del monstruo con un arma o un ataque sin armas que inflige daño perforante o cortante."

  - name: "Sacudirse"
    desc: "`pf2:2`  El gusano da un Golpe contra cada criatura a su alcance. Puede golpear hasta una vez con las mandíbulas, hasta una vez con el aguijón y cualquier número de veces con el cuerpo. Cada ataque cuenta para el penalizador al ataque múltiple del gusano, pero no se incrementa hasta después de haber hecho todos los ataques."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón mejorado|Agarrón mejorado]]"
    desc: "  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón mejorado en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



El gusano béntico es una criatura de color azul intenso, que se encuentra más a gusto en los túneles inundados que en las cavernas secas. Aunque es un buen nadador, prefiere emboscarse en las paredes, el suelo o incluso el techo de las cavernas inundadas, listo para emerger de golpe y emboscar a las criaturas que pasan nadando junto a su escondite. El gusano béntico es particularmente odiado y temido por las culturas que habitan en las Tierras Oscuras, debido al hecho de que a menudo lleva consigo las aguas del río o lago sumergido en el que habita. Cuando resulta evidente que hay un gusano béntico cerca de un asentamiento de las Tierras Oscuras, sus habitantes rápidamente preparan una partida de caza para ocuparse de la criatura antes de que provoque un desastre.

* * *

Los gusanos de cueva son carroñeros gigantescos que excavan en las entrañas de la tierra, comiendo cualquier material que encuentran. Derivan su nombre de sus hábitats distintivos y son voraces además de exhibir capacidades destructivas abrumadoras. Gusanos de cueva de diferentes tipos y aptitudes acechan en los rincones más remotos del mundo; hay relatos de gusanos árticos que habitan en el interior de inmensos glaciares o icebergs y gusanos de las sepulturas que atraviesan excavando los osarios de ruinas largo tiempo olvidadas, por nombrar algunos.
