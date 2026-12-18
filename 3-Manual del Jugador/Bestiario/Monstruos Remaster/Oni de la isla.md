---
title: "Oni de la isla"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.XizFafcXs7ecp4h0" 
tags:
  - pf2e/creature/type/giant
  - pf2e/creature/type/humanoid
  - pf2e/creature/type/oni
  - pf2e/creature/type/water
  - pf2eMonster
  - pf2e/creature/level/17
  - remaster
statblock: inline
name: "Oni de la isla"
level: 17
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fiendish/yai-water.webp| ]]
source: "Monstruos Remaster"
name: "Oni de la isla"
level: "Criatura 17"

alignment: ""
size: "Enorme"
trait_01: [[giant]]
trait_02: [[Humanoide]]
trait_03: [[oni]]
trait_04: [[water]]
modifier: 32
perception:
  - name: "**Percepción**"
    desc: "+32; Visión en la oscuridad mayor"
languages:
  - name: "**Idiomas**"
    desc:  "Común"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +30, Atletismo: +33, Engaño: +32, Intimidación: +32, Naturaleza: +29"
abilityMods: [9, 6, 6, 2, 9, 6]
sourcebook: "_PF2e_"
speed: 40 pies, fly 40 pies, swim 50 pies
ac: 38
armorclass:
  - name: CA
    desc: "38; <br> <br> __Fort__ +26, <br> __Ref__ +28, <br> __Vol__ +34; +1 por estatus a todas las salvaciones contra agua"
hp: 390
health:
  - name: ""
  - name: PG
    desc: "390; __Inmunidades__  electricidad; __Debilidades__ espiritual 20, Pánico a las alubias 1"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Lanza larga|+2 Golpe mayor Lanza larga]]"
  - name: "[[Bestiario - Glosario de habilidades/Visión en la oscuridad mayor|Visión en la oscuridad mayor]]"
    desc: "  Un monstruo con visión en la oscuridad mayor puede ver perfectamente en áreas de oscuridad y de luz tenue, aunque dicha visión es solo en blanco y negro. Un monstruo con Visión en la oscuridad mayor puede ver incluso a través de estas formas de oscuridad mágica."

  - name: "Visión en la niebla"
    desc: "  Los oni de la isla ignoran el estado [[Estados/Oculto|Oculto]] debido a la niebla y la bruma."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "Pánico a las alubias"
    desc: "  Se sabe que los oni tienen un extraño temor a las alubias, especialmente cuando se acerca el cambio de estación. Si una criatura Interactúa para arrojar un puñado de alubias contra el oni, este queda [[Estados/Asustado|Asustado 2]]. Mientras está asustado de esta forma, su debilidad al daño espiritual se incrementa en 5. A continuación queda inmune durante 24 horas al pánico a las alubias."

  - name: "Isla del oni perdido"
    desc: " (aura,primal) Un oni de la isla puede reclamar para sí una isla de hasta una milla (1600 m) de radio en un proceso que dura 1 semana durante el cual tiene que derrotar a cualquiera que se presenta a desafiarle. Si tiene éxito, puede controlar libremente el clima de la isla y en un radio de una milla (1600 m) de la orilla, con el efecto de un ritual con éxito de [[Conjuros/Controlar el clima|Controlar el clima]].\n\nEste clima alterado rodea la isla con una niebla espesa, espejismos marinos u otros fenómenos que incrementan hasta 40 la CD de las pruebas (como por ejemplo Saber [navegación] o Supervivencia) para localizarla y navegar hasta ella, aunque el oni puede permitir a sus aliados que pasen libremente. Si muere o abandona la isla, el clima vuelve de inmediato a la normalidad."

  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Ataque de oportunidad]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Lanza larga"
    desc: "+35 (mágico, alcance 20 pies)\n__Daño__  3d8 + 10 Per 2d6 electricity"

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+33 (mágico, alcance 15 pies, sin armas)\n__Daño__  3d6 + 10 Per plus *Agarrón mejorado* 2d6 electricity plus *Agarrón mejorado*"

  - name: "**A distancia** `pf2:1` Thunderbolt"
    desc: "+30 (electricidad, mágico)\n__Daño__  3d12 + 12 electricity"

  - name: "Conjuros primigenios innatos"
    desc: "CD 37, ataque +29; __9ro __  _[[Conjuros/Caminar sobre las aguas|Caminar sobre las aguas (constante)]]_; __2ro __  _[[Conjuros/Invisibilidad|Invisibilidad (a voluntad, solo a sí mismo)]]_"

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,polymorph) El oni de la isla puede adoptar la apariencia de cualquier criatura humanoide Mediana o Grande. Esto no cambia su Velocidad o sus bonificadores al ataque y al daño con sus Golpes, pero podría cambiar el tipo de daño que infligen sus Golpes (típicamente a contundente).\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Aguacero conductivo"
    desc: "`pf2:2` (electricity,primal,water) El oni de la isla dispara un rayo al aire, que inmediatamente se cubre de nubes negras. La lluvia cae en una emanación de 60 pies (18 m) de radio, centrada en el oni, durante 1 minuto, llenando el aire y acumulándose en el suelo.\n\nLas criaturas en el interior del aura sufren debilidad 10 a la electricidad, y toda el área se convierte en terreno difícil mayor para las criaturas Voladoras y en terreno difícil para las criaturas que están a ras de suelo o Trepando, si no disponen de Velocidad de nadar.\n\n[[Efectos de Bestiario/Efecto_ Aguacero conductivo|Efecto: Aguacero conductivo]]"

  - name: "Lanzazo electrificante"
    desc: "`pf2:1` (electricity,primal) **Requisitos** La última acción del oni de la isla ha sido asestar con éxito un Golpe con su lanza larga contra un objetivo Mediano o más pequeño\n* * *\n\n**Efecto** El oni de la isla atraviesa al objetivo con la lanza y llama al relámpago sobre la misma. El objetivo sufre 6d6 daño por electricidad con una salvación `CD 37 Fortaleza`. Con un fallo, la criatura queda además empalada en la lanza. Está [[Estados/Agarrado|Agarrada]] y, si el oni se mueve, se la lleva consigo.\n\nEl oni de la isla no necesita utilizar acciones adicionales para mantener agarrada a la criatura; esta permanece agarrada mientras sigue empalada. La criatura agarrada puede tratar de [[Acciones/Huir|Huir]] de la forma normal. El oni de la isla solo puede tener a una criatura empalada de esta forma a la vez."

  - name: "[[Bestiario - Glosario de habilidades/Engullir|Engullir]]"
    desc: "`pf2:1` (attack) Mediano, 3d8+10 contundente, Liberarse 30\n* * *\n\nEl monstruo trata de engullir a una criatura del tamaño indicado o inferior, que tiene agarrada o neutralizada en sus mandíbulas o en su boca. Si una criatura engullida es del tamaño máximo indicado, el monstruo no puede usar de nuevo Engullir. Si la criatura es más pequeña que el máximo, el monstruo suele poder engullir más criaturas; el DJ es quien determina el máximo. El monstruo hace una prueba de Atletismo enfrentada a la CD de Reflejos del objetivo. Si tiene éxito, engulle a la criatura. Ni la boca ni las mandíbulas del monstruo aferran ya a una criatura a la que ha engullido, por lo que el monstruo es libre de nuevo de usarlas para dar un Golpe o un Agarrón. El monstruo no puede atacar a las criaturas a las que ha engullido.\n\nUna criatura engullida queda [[Estados/Agarrado|Agarrada]], [[Estados/Lentificado|Lentificada 1]] y tiene que contener la respiración o empieza a asfixiarse. Sufre la cantidad indicada de daño al ser engullida y al final de cada uno de los turnos en los que sigue estándolo. Si la víctima [[Acciones/Huir|Huye]] del estado agarrado de esta aptitud, sale por la boca del monstruo. Esto libera a cualquier otra criatura capturada que está en la boca o en las mandíbulas de la criatura. Una criatura engullida puede atacar al monstruo que la ha engullido, pero solo con ataques sin armas o con armas de Impedimenta ligera o menor. La criatura que engulle está [[Estados/Desprevenido|Desprevenida]] contra el ataque. Si el monstruo sufre daño perforante o cortante igual o mayor que el valor de Liberarse indicado, infligido por un solo ataque o conjuro, la criatura engullida se libera. Una criatura que se libera Huyendo o infligiendo daño puede respirar de inmediato y abandona el espacio del monstruo que la había engullido.\n\n[[Efectos de Bestiario/Efecto_ Envolver y Engullir|Efecto: Envolver y Engullir]]\n\nSi el monstruo muere, una criatura engullida puede ser liberada por otras criaturas adyacentes al cadáver si invierten un total de tres acciones combinadas abriendo el vientre del monstruo con un arma o un ataque sin armas que inflige daño perforante o cortante."

  - name: "Marea derribadora"
    desc: "`pf2:2` (water) El oni de la isla da un barrido circular con su lanza, liberando oleadas de agua marina. Todas las criaturas en una emanación de 20 pies (6 m) deben tener éxito en una salvación de `CD 37 Reflejos` o quedar [[Estados/Tumbado|Tumbadas]]."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón mejorado|Agarrón mejorado]]"
    desc: "  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón mejorado en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Los oni de la isla son aquellos lo suficientemente poderosos como para reclamar pequeñas islas costeras, reuniendo a menudo ejércitos improvisados de oni menores que saquean las tierras y las aguas circundantes. Los oni de la isla atesoran esta riqueza material, revistiéndose con ropas lujosas y adornando su monstruoso rostro con todo tipo de joyas.

Rebuscan armas, armaduras y tesoros en los buques naufragados. Esto les puede poner también en contacto con marineros muertos vivientes, a los que se sabe que los oni han obligado a servirles.

* * *

Los oni son criaturas grandes y brutales, originarias de Tian Xia, que parecen humanoides con la piel vivamente coloreada, colmillos y cuernos. Aunque se les confunde comúnmente con los infernales, los primeros oni eran originariamente kami, espíritus tutelares de la Naturaleza. Estos kami sufrieron un trauma terrible, perdiendo los lugares sagrados que custodiaban debido a dramáticos desastres o bien a la insensibilidad de otros y, como resultado, se transformaron en las violentas criaturas que actualmente son. Mientras que algunos creen que pueden ser aplacados espiritualmente a través de una adoración ritual adecuada que les transforme otra vez en kami, muchos de estos aspirantes a salvadores caen ante la notoria fuerza bruta de los oni, sus dientes desgarradores de carne y su dominio de las tormentas.

Los oni tienen la aptitud de disfrazarse como otros humanoides. Raramente son creativos en sus disfraces, y a menudo eligen una apariencia específica similar a su forma de oni y se ciñen a ella. Sin embargo, esta simplicidad toma a muchos por sorpresa puesto que la gente supone que están limitados a una sola forma alternativa, y ese no es el caso.
