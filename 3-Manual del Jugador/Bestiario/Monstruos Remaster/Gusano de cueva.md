---
title: "Gusano de cueva"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.i3qHO8UQfjcEK9fT" 
tags:
  - pf2e/creature/type/animal
  - pf2eMonster
  - pf2e/creature/level/13
  - remaster
statblock: inline
name: "Gusano de cueva"
level: 13
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/bestial/invertebrate/worm-purple.webp| ]]
source: "Monstruos Remaster"
name: "Gusano de cueva"
level: "Criatura 13"

alignment: ""
size: "Gargantuesco"
trait_01: [[animal]]
modifier: 20
perception:
  - name: "**Percepción**"
    desc: "+20; Visión en la oscuridad, Sentido de la vibración (Impreciso) 100 pies"
languages:
  - name: "**Idiomas**"
    desc:  ""
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +30"
abilityMods: [9, -1, 7, -5, -1, -1]
sourcebook: "_PF2e_"
speed: 40 pies, burrow 40 pies, swim 20 pies
ac: 32
armorclass:
  - name: CA
    desc: "32; <br> <br> __Fort__ +28, <br> __Ref__ +21, <br> __Vol__ +21"
hp: 270
health:
  - name: ""
  - name: PG
    desc: "270; __Inmunidades__  inmovilizado"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Sentido de la vibración|Sentido de la vibración (impreciso) 100 pies (30 m)]]"
    desc: "  El sentido de la vibración permite un monstruo notar las vibraciones que causa el movimiento a través de una superficie sólida. Suele ser un sentido impreciso con un alcance limitado (que se indica en la aptitud). El sentido de la vibración solo funciona si el monstruo está en la misma superficie que el sujeto, y solo si este se está moviendo por la superficie (o excavando a través de ella)."

abilities_mid:
  - name: ""
  - name: "Inexorable"
    desc: "  El gusano de cueva se recupera de los estados [[Estados/Paralizado|Paralizado]], [[Estados/Lentificado|Lentificado]] y [[Estados/Aturdido|Aturdido]] al final de su turno. También resulta inmune a los penalizadores a sus velocidades y al estado [[Estados/Inmovilizado|Inmovilizado]], ignorando el terreno difícil y el terreno difícil mayor."

  - name: "Mudar piel"
    desc: "`pf2:r`  **Frecuencia** una vez al día\n\n**Desencadenante** El gusano de cueva se vería afectado por un estado o efecto adverso (como por ejemplo [[Conjuros/Metamorfosis maldita|Metamorfosis maldita]])\n* * *\n\n**Efecto** El gusano de cueva niega el estado o efecto desencadenante, mudando la capa externa de su piel. Los efectos derivados de artefactos, dioses o fuentes similarmente poderosas no se pueden evitar de esta forma."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+28 (letal 2d10, alcance 15 pies, sin armas)\n__Daño__  3d10 + 15 Per plus *Agarrón mejorado*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Aguijón"
    desc: "+28 (ágil, veneno, alcance 15 pies)\n__Daño__  2d12 + 15 Per plus *purple-worm-venom*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cuerpo"
    desc: "+26 (alcance 15 pies)\n__Daño__  1d10 + 13 Con"

  - name: "**A distancia** `pf2:1` Regurgitate"
    desc: "+26 (brutal)\n__Daño__ "

  - name: "Veneno de gusano de cueva"
    desc: " (veneno) **Tirada de salvación** `CD 32 Fortaleza`\n* * *\n\n**Duración máxima** 6 asaltos\n\n**Etapa 1** 5d6 daño por veneno y [[Estados/Debilitado|Debilitado 2]] (1 asalto)\n\n**Etapa 2** 6d6 daño por veneno y debilitado 2 (1 asalto)\n\n**Etapa 3** 8d6 daño por veneno y debilitado 2 (1 asalto)"

  - name: "Engullir rápido"
    desc: "`pf2:r`  **Desencadenante** El gusano de cueva tiene [[Estados/Agarrado|Agarrada]] a una criatura.\n* * *\n\n**Efecto** El gusano usa Engullir"

  - name: "Regurgitar"
    desc: "  El gusano de cueva puede regurgitar violentamente una criatura o peñasco que se ha tragado para llevar a cabo un Golpe a distancia. El Golpe inflige daño contundente dependiendo del tamaño del proyectil:\n\n*   uno Menudo inflige 2d6+13\n*   uno Pequeño, 3d6+13\n*   uno Mediano 4d6+13\n*   uno 5d6+13\n*   uno 6d6+13\n\nUna criatura regurgitada sufre daño por caída desde la altura a la que está o 20 pies (6 m), la mayor de ambas cosas.\n\nLos peñascos ocupan espacio en el estómago del gusano como una criatura de tamaño equivalente, y los gusanos de las cuevas a menudo llevan engullidos unos cuantos. Un gusano de cueva puede utilizar una acción individual para tragarse un nuevo peñasco."

  - name: "Excavar roca"
    desc: "  Un gusano de cueva puede atravesar la piedra sólida a una Velocidad de 20 pies (6 m). Si lo desea, puede dejar tras de sí un túnel, y normalmente lo hace."

  - name: "[[Bestiario - Glosario de habilidades/Engullir|Engullir]]"
    desc: "`pf2:1` (attack) Enorme, 3d6+9 contundente, Liberarse 24\n* * *\n\nEl monstruo trata de engullir a una criatura del tamaño indicado o inferior, que tiene agarrada o neutralizada en sus mandíbulas o en su boca. Si una criatura engullida es del tamaño máximo indicado, el monstruo no puede usar de nuevo Engullir. Si la criatura es más pequeña que el máximo, el monstruo suele poder engullir más criaturas; el DJ es quien determina el máximo. El monstruo hace una prueba de Atletismo enfrentada a la CD de Reflejos del objetivo. Si tiene éxito, engulle a la criatura. Ni la boca ni las mandíbulas del monstruo aferran ya a una criatura a la que ha engullido, por lo que el monstruo es libre de nuevo de usarlas para dar un Golpe o un Agarrón. El monstruo no puede atacar a las criaturas a las que ha engullido.\n\nUna criatura engullida queda [[Estados/Agarrado|Agarrada]], [[Estados/Lentificado|Lentificada 1]] y tiene que contener la respiración o empieza a asfixiarse. Sufre la cantidad indicada de daño al ser engullida y al final de cada uno de los turnos en los que sigue estándolo. Si la víctima [[Acciones/Huir|Huye]] del estado agarrado de esta aptitud, sale por la boca del monstruo. Esto libera a cualquier otra criatura capturada que está en la boca o en las mandíbulas de la criatura. Una criatura engullida puede atacar al monstruo que la ha engullido, pero solo con ataques sin armas o con armas de Impedimenta ligera o menor. La criatura que engulle está [[Estados/Desprevenido|Desprevenida]] contra el ataque. Si el monstruo sufre daño perforante o cortante igual o mayor que el valor de Liberarse indicado, infligido por un solo ataque o conjuro, la criatura engullida se libera. Una criatura que se libera Huyendo o infligiendo daño puede respirar de inmediato y abandona el espacio del monstruo que la había engullido.\n\n[[Efectos de Bestiario/Efecto_ Envolver y Engullir|Efecto: Envolver y Engullir]]\n\nSi el monstruo muere, una criatura engullida puede ser liberada por otras criaturas adyacentes al cadáver si invierten un total de tres acciones combinadas abriendo el vientre del monstruo con un arma o un ataque sin armas que inflige daño perforante o cortante."

  - name: "Sacudirse"
    desc: "`pf2:2`  El gusano da un Golpe contra cada criatura a su alcance. Puede golpear hasta una vez con las mandíbulas, hasta una vez con el aguijón y cualquier número de veces con el cuerpo. Cada ataque cuenta para el penalizador al ataque múltiple del gusano, pero no se incrementa hasta después de haber hecho todos los ataques."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón mejorado|Agarrón mejorado]]"
    desc: "  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón mejorado en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



El más común e infame de los gusanos de cueva otorga su nombre a toda la familia; un monstruo muy temido que recorre los túneles serpiente antes de las Tierras Oscuras, capaz de excavar sistemas completos de cavernas. Los túneles que perfora un gusano de cueva no siempre duran mucho tras el paso de dichas criaturas, y las áreas donde anidan son laberintos enloquecedores de pasadizos que no llevan a ninguna parte, pero quienes logran orientarse en el laberinto para encontrar el nido central del gusano a menudo encuentran increíbles tesoros dejados atrás por las anteriores víctimas del mismo.

* * *

Los gusanos de cueva son carroñeros gigantescos que excavan en las entrañas de la tierra, comiendo cualquier material que encuentran. Derivan su nombre de sus hábitats distintivos y son voraces además de exhibir capacidades destructivas abrumadoras. Gusanos de cueva de diferentes tipos y aptitudes acechan en los rincones más remotos del mundo; hay relatos de gusanos árticos que habitan en el interior de inmensos glaciares o icebergs y gusanos de las sepulturas que atraviesan excavando los osarios de ruinas largo tiempo olvidadas, por nombrar algunos.
