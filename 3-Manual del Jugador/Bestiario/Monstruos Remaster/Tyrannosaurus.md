---
title: "Tyrannosaurus"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.pVcZKj4HpZBG3k6E" 
tags:
  - pf2e/creature/type/animal
  - pf2e/creature/type/dinosaur
  - pf2eMonster
  - pf2e/creature/level/10
  - remaster
statblock: inline
name: "Tyrannosaurus"
level: 10
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/bestial/reptilian/tyrannosaurus.webp| ]]
source: "Monstruos Remaster"
name: "Tyrannosaurus"
level: "Criatura 10"

alignment: ""
size: "Gargantuesco"
trait_01: [[animal]]
trait_02: [[Dinosaurio]]
modifier: 19
perception:
  - name: "**Percepción**"
    desc: "+19; Visión en la penumbra, Olfato (Impreciso) 30 pies"
languages:
  - name: "**Idiomas**"
    desc:  ""
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +15, Atletismo: +24"
abilityMods: [8, 1, 5, -4, 3, 0]
sourcebook: "_PF2e_"
speed: 40 pies
ac: 29
armorclass:
  - name: CA
    desc: "29; <br> <br> __Fort__ +21, <br> __Ref__ +15, <br> __Vol__ +19"
hp: 180
health:
  - name: ""
  - name: PG
    desc: "180"
abilities_top:
  - name: ""

abilities_mid:
  - name: ""
attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+22 (letal d12, alcance 20 pies, sin armas)\n__Daño__  2d12 + 12 Per plus *Agarrón *"

  - name: "**Cuerpo a cuerpo** `pf2:1` Pata"
    desc: "+22 (alcance 15 pies, sin armas)\n__Daño__  2d10 + 12 Con"

  - name: "Lanzar por los aires"
    desc: "`pf2:1`  **Requisitos** Una criatura está [[Estados/Agarrado|agarrada]] en las mandíbulas del tyrannosaurus\n* * *\n\n**Efecto** El tyrannosaurus lanza la criatura por los aires hasta 10 pies (3 m) de altura desde su boca y a 20 pies (6 m) de distancia. La criatura cae 25 pies (7,5 m) (suponiendo que el tyrannosaurus la lanza todo lo alto que puede) y sufre el daño por caída correspondiente. Si la criatura lanzada aterriza sobre otra criatura, la de abajo sufre la misma cantidad de daño contundente. La criatura de abajo puede hacer una salvación básica de `CD 23 Reflejos`."

  - name: "Inmovilizar presa"
    desc: "`pf2:r`  **Desencadenante** El tyrannosaurus asesta un impacto crítico a un enemigo Grande o más pequeño con su pata\n* * *\n\n**Efecto** La criatura impactada por la pata queda [[Estados/Tumbado|Tumbada]] y sujeta donde está. Mientras el tyrannosaurus no se mueva de su posición, la criatura inmovilizada permanecerá [[Estados/Agarrado|Agarrada]].\n\nUn tyrannosaurus obtiene un bonificador +2 por circunstancia para atacar a una criatura a la que tiene inmovilizada de esta forma, pero tan solo puede Engullirla si la tiene agarrada con las mandíbulas."

  - name: "[[Bestiario - Glosario de habilidades/Engullir|Engullir]]"
    desc: "`pf2:1` (attack) Mediano, 3d6+8 contundente, Liberarse 26\n* * *\n\nEl monstruo trata de engullir a una criatura del tamaño indicado o inferior, que tiene agarrada o neutralizada en sus mandíbulas o en su boca. Si una criatura engullida es del tamaño máximo indicado, el monstruo no puede usar de nuevo Engullir. Si la criatura es más pequeña que el máximo, el monstruo suele poder engullir más criaturas; el DJ es quien determina el máximo. El monstruo hace una prueba de Atletismo enfrentada a la CD de Reflejos del objetivo. Si tiene éxito, engulle a la criatura. Ni la boca ni las mandíbulas del monstruo aferran ya a una criatura a la que ha engullido, por lo que el monstruo es libre de nuevo de usarlas para dar un Golpe o un Agarrón. El monstruo no puede atacar a las criaturas a las que ha engullido.\n\nUna criatura engullida queda [[Estados/Agarrado|Agarrada]], [[Estados/Lentificado|Lentificada 1]] y tiene que contener la respiración o empieza a asfixiarse. Sufre la cantidad indicada de daño al ser engullida y al final de cada uno de los turnos en los que sigue estándolo. Si la víctima [[Acciones/Huir|Huye]] del estado agarrado de esta aptitud, sale por la boca del monstruo. Esto libera a cualquier otra criatura capturada que está en la boca o en las mandíbulas de la criatura. Una criatura engullida puede atacar al monstruo que la ha engullido, pero solo con ataques sin armas o con armas de Impedimenta ligera o menor. La criatura que engulle está [[Estados/Desprevenido|Desprevenida]] contra el ataque. Si el monstruo sufre daño perforante o cortante igual o mayor que el valor de Liberarse indicado, infligido por un solo ataque o conjuro, la criatura engullida se libera. Una criatura que se libera Huyendo o infligiendo daño puede respirar de inmediato y abandona el espacio del monstruo que la había engullido.\n\n[[Efectos de Bestiario/Efecto_ Envolver y Engullir|Efecto: Envolver y Engullir]]\n\nSi el monstruo muere, una criatura engullida puede ser liberada por otras criaturas adyacentes al cadáver si invierten un total de tres acciones combinadas abriendo el vientre del monstruo con un arma o un ataque sin armas que inflige daño perforante o cortante."

  - name: "[[Bestiario - Glosario de habilidades/Pisotear|Pisotear]]"
    desc: "`pf2:3`  Enorme o más pequeño, pata, `CD 29 Reflejos`\n* * *\n\nEl monstruo da una Zancada hasta el doble de su Velocidad y puede atravesar el espacio de las criaturas del tamaño indicado, Pisoteando a cualquier criatura en cuyo espacio entra. El monstruo tan solo puede Pisotear a la misma criatura una vez en un solo uso de Pisotear. El monstruo inflige el daño del Golpe indicado, pero las criaturas pisoteadas pueden hacer una salvación básica de Reflejos con la CD indicada (sin daño con un éxito crítico, mitad de daño con un éxito y doble daño con un fallo crítico)."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Generalmente considerado como el rey de los dinosaurios, el tyrannosaurus es un depredador enorme, con una boca ancha repleta de dientes afilados como cuchillos. Algunas tribus de gigantes han entrenado tyrannosaurus como monturas o bestias de guerra.

* * *

Vestigios de las eras más primitivas del mundo, estos enormes reptiles aún existen en grandes cantidades en tierras vírgenes remotas o bajo tierra en cavernas mágicas de las Tierras Oscuras. Los hombres lagarto, los orcos, los gigantes y otros humanoides que viven cerca de los dinosaurios utilizan a dichos animales como montura, guardia o bestia de caza. De vez en cuando, nobles ricos coleccionan dinosaurios para exhibirlos en zoológicos, lo que lleva casi de forma inevitable a que los rechazos tengan que ser cuidados por druidas u otros campeones de la Naturaleza. Cuando los dinosaurios se establecen en regiones ajenas a su hábitat normal, a menudo es el resultado de haber puesto en libertad a una gran colección.
