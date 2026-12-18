---
title: "Dragón adamantino (venerable, lanzador de conjuros)"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.WK0mewmSrS2UzNBW" 
tags:
  - pf2e/creature/type/dragon
  - pf2e/creature/type/primal
  - pf2eMonster
  - pf2e/creature/level/18
  - remaster
statblock: inline
name: "Dragón adamantino (venerable, lanzador de conjuros)"
level: 18
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/dragon-adamantine-adult.webp| ]]
source: "Monstruos Remaster"
name: "Dragón adamantino (venerable, lanzador de conjuros)"
level: "Criatura 18"
rare_03: [[Poco Común]]
alignment: ""
size: "Gargantuesco"
trait_01: [[dragon]]
trait_02: [[primal]]
modifier: 30
perception:
  - name: "**Percepción**"
    desc: "+30; Visión en la oscuridad, Olfato (Impreciso) 60 pies, Sentido de la vibración (Impreciso) 120 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Draconic, Fey, Petran, Sakvroth, Aklo"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +28, Atletismo: +36, Intimidación: +32, Naturaleza: +29, Supervivencia: +31, Saber (minería): +30"
abilityMods: [9, 4, 8, 4, 5, 6]
sourcebook: "_PF2e_"
speed: 40 pies, burrow 50 pies, fly 180 pies
ac: 41
armorclass:
  - name: CA
    desc: "41; <br> <br> __Fort__ +32, <br> __Ref__ +26, <br> __Vol__ +29; +2 por estatus a todas las salvaciones contra primigenio"
hp: 300
health:
  - name: ""
  - name: PG
    desc: "300; __Inmunidades__  paralizado,  petrificado,  Sueño; __Resistencias__ físico 20 (excepto adamantita)"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Sentido de la vibración|Sentido de la vibración (impreciso) 120 pies (36 m)]]"
    desc: "  El sentido de la vibración permite un monstruo notar las vibraciones que causa el movimiento a través de una superficie sólida. Suele ser un sentido impreciso con un alcance limitado (que se indica en la aptitud). El sentido de la vibración solo funciona si el monstruo está en la misma superficie que el sujeto, y solo si este se está moviendo por la superficie (o excavando a través de ella)."

abilities_mid:
  - name: ""
  - name: "Abandonar armadura"
    desc: "  Una vez que el dragón adamantino queda reducido a menos de la mitad de sus Puntos de Golpe, su resistencia se reduce en 10 y obtiene un bonificador +10 pies (3 m) por circunstancia a sus Velocidades."

  - name: "[[Bestiario - Glosario de habilidades/Presencia temible|Presencia temible]]"
    desc: " (aura,emoción,fear,mental) 90 pies (27 m) `CD 37 Voluntad`\n* * *\n\nUna criatura que entre por primera vez en el área debe hacer una salvación de Voluntad.\n\nSin importar el resultado de la tirada, la criatura queda temporalmente inmune a la Presencia aterradora de dicho monstruo durante 1 minuto.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada por la presencia.\n\n**Éxito** La criatura queda [[Estados/Asustado|Asustada 1]].\n\n**Fallo** La criatura queda [[Estados/Asustado|Asustada 2]].\n\n**Fallo crítico** La criatura queda [[Estados/Asustado|Asustada 4]]."

  - name: "Forma resiliente"
    desc: "`pf2:r`  **Desencadenante** El dragón sufre un impacto crítico de un arma o ataque sin armas\n* * *\n\n**Efecto** Las recias escamas del dragón repelen los ataques mortales. El dragón hace una `CD 17 Básico`. Con un éxito, el ataque desencadenante se convierte en un impacto normal."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+36 (mágico, alcance 20 pies, sin armas, adamantita)\n__Daño__  3d12 + 18 Per plus *Agarrón mejorado*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+36 (ágil, mágico, alcance 15 pies, sin armas, adamantita)\n__Daño__  3d8 + 18 Cortante plus *Derribo*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+34 (mágico, alcance 25 pies, adamantita)\n__Daño__  3d10 + 18 Con"

  - name: "**A distancia** `pf2:1` Rock"
    desc: "+34 (brutal)\n__Daño__  3d8 + 18 Con"

  - name: "Conjuros primigenios preparados"
    desc: "CD 41, ataque +36; __8ro __  _[[Conjuros/Desecar|Desecar]]_, _[[Conjuros/Momento de renovación|Momento de renovación]]_, _[[Conjuros/Terremoto|Terremoto]]_; __7ro __  _[[Conjuros/Erupción volcánica|Erupción volcánica]]_, _[[Conjuros/Máscara del terror|Máscara del terror]]_, _[[Conjuros/Regenerar|Regenerar]]_; __6ro __  _[[Conjuros/Campo de vida|Campo de vida]]_, _[[Conjuros/Enredaderas enmarañantes|Enredaderas enmarañantes]]_, _[[Conjuros/Petrificar|Petrificar]]_; __5ro __  _[[Conjuros/Hablar con las piedras|Hablar con las piedras]]_, _[[Conjuros/Pasaje mágico|Pasaje mágico]]_, _[[Conjuros/Púa empaladora|Púa empaladora]]_; __4ro __  _[[Conjuros/Forma de vapor|Forma de vapor]]_, _[[Conjuros/Moldear la piedra|Moldear la piedra]]_, _[[Conjuros/Movimiento sin restricciones|Movimiento sin restricciones]]_; __3ro __  _[[Conjuros/Lentificar|Lentificar]]_, _[[Conjuros/Ligadura terrestre|Ligadura terrestre]]_, _[[Conjuros/Uno con la piedra|Uno con la piedra]]_; __2ro __  _[[Conjuros/Caminar sobre las aguas|Caminar sobre las aguas]]_, _[[Conjuros/Estallar|Estallar]]_, _[[Conjuros/Oscuridad|Oscuridad]]_; __1ro __  _[[Conjuros/Burbuja de aire|Burbuja de aire]]_, _[[Conjuros/Desvanecer rastros|Desvanecer rastros]]_, _[[Conjuros/Viento de cola|Viento de cola]]_\n__Cantrips__  __(8ro)__ _[[Conjuros/Conocer el camino|Conocer el camino]]_, _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Explosión cáustica|Explosión cáustica]]_, _[[Conjuros/Sello|Sello]]_, _[[Conjuros/Zarcillo enmarañador|Zarcillo enmarañador]]_"

  - name: "Cuerpo adamantino"
    desc: "  Los Golpes cuerpo a cuerpo sin armas del dragón son adamantinos."

  - name: "Aliento de avalancha"
    desc: "`pf2:2` (primal) El dragón exhala una masa de rocas que inflige 15d8 daño contundente en un cono de 40 pies (12 m) (salvación `CD 33 Reflejos`).\n\nNo puede usar de nuevo Aliento de avalancha durante 1d4 asaltos."

  - name: "Salto excavador"
    desc: "`pf2:3`  **Requisitos** El dragón está excavando\n* * *\n\n**Efecto** El dragón Excava, y después da un Salto, aterrizando en un punto a 25 pies (7,5 m) o menos. El dragón da un Golpe cuerpo a cuerpo contra una criatura a su alcance cuando aterriza. Si el Golpe resulta en un impacto crítico, el objetivo queda [[Estados/Tumbado|Tumbado]]."

  - name: "Engullir rápido"
    desc: "`pf2:r`  **Desencadenante** El dragón tiene agarrada a una criatura.\n* * *\n\n**Efecto** El dragón usa Engullir"

  - name: "Tunelador de roca"
    desc: "  El dragón puede excavar a través de roca sólida a una Velocidad de 20 pies (6 m). Puede dejar atrás un túnel si quiere, pero usualmente no lo hace."

  - name: "[[Bestiario - Glosario de habilidades/Engullir|Engullir]]"
    desc: "`pf2:1` (attack) Grande, 3d12+14 contundente, Liberarse 35\n* * *\n\nEl monstruo trata de engullir a una criatura del tamaño indicado o inferior, que tiene agarrada o neutralizada en sus mandíbulas o en su boca. Si una criatura engullida es del tamaño máximo indicado, el monstruo no puede usar de nuevo Engullir. Si la criatura es más pequeña que el máximo, el monstruo suele poder engullir más criaturas; el DJ es quien determina el máximo. El monstruo hace una prueba de Atletismo enfrentada a la CD de Reflejos del objetivo. Si tiene éxito, engulle a la criatura. Ni la boca ni las mandíbulas del monstruo aferran ya a una criatura a la que ha engullido, por lo que el monstruo es libre de nuevo de usarlas para dar un Golpe o un Agarrón. El monstruo no puede atacar a las criaturas a las que ha engullido.\n\nUna criatura engullida queda [[Estados/Agarrado|Agarrada]], [[Estados/Lentificado|Lentificada 1]] y tiene que contener la respiración o empieza a asfixiarse. Sufre la cantidad indicada de daño al ser engullida y al final de cada uno de los turnos en los que sigue estándolo. Si la víctima [[Acciones/Huir|Huye]] del estado agarrado de esta aptitud, sale por la boca del monstruo. Esto libera a cualquier otra criatura capturada que está en la boca o en las mandíbulas de la criatura. Una criatura engullida puede atacar al monstruo que la ha engullido, pero solo con ataques sin armas o con armas de Impedimenta ligera o menor. La criatura que engulle está [[Estados/Desprevenido|Desprevenida]] contra el ataque. Si el monstruo sufre daño perforante o cortante igual o mayor que el valor de Liberarse indicado, infligido por un solo ataque o conjuro, la criatura engullida se libera. Una criatura que se libera Huyendo o infligiendo daño puede respirar de inmediato y abandona el espacio del monstruo que la había engullido.\n\n[[Efectos de Bestiario/Efecto_ Envolver y Engullir|Efecto: Envolver y Engullir]]\n\nSi el monstruo muere, una criatura engullida puede ser liberada por otras criaturas adyacentes al cadáver si invierten un total de tres acciones combinadas abriendo el vientre del monstruo con un arma o un ataque sin armas que inflige daño perforante o cortante."

  - name: "[[Bestiario - Glosario de habilidades/Arrojar roca|Arrojar roca]]"
    desc: "`pf2:1`  El monstruo interacciona para echar mano a una roca que está a su alcance o recuperar una que lleva encima y la arroja, dando un Golpe a distancia."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón mejorado|Agarrón mejorado]]"
    desc: "  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón mejorado en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."

  - name: "[[Bestiario - Glosario de habilidades/Derribo|Derribo]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Derribo en su entrada de daño\n* * *\n\n**Efecto** El monstruo trata de [[Actions/trip|trip]]{derribar} a la criatura como acción gratuita. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura."
 
```



Los poderosos dragones adamantinos pertenecen al grupo de dragones conocidos como dragones de metal celeste. La magia innata que fluye a través de dichos dragones hace que atraigan a su cuerpo como imanes a metales particulares o, en algunos casos, que hagan crecer dichos metales en su cuerpo de forma natural. Los dragones adamantinos empiezan su vida con escamas duras que son reemplazadas de forma natural por placas más gruesas y aún más resistentes de adamantita conforme envejecen. Los dragones adamantinos suelen ser recios y leales Una vez se dedican a un determinado propósito, es prácticamente imposible hacerles cambiar de opinión.

* * *

Los dragones adoptan miles de formas, y muchos de ellos tienen aptitudes mágicas o conexiones con la magia. Algunos extraen un poder mayor de la magia que otros, lo que les permite manifestar aptitudes o alterar su físico mediante una exposición prolongada a la magia. Estos se hacen más poderosos con la edad y refuerzan sus conexiones con sus orígenes mágicos. Los eruditos discuten la clasificación de estos dragones, con algunos prefiriendo el nombre de dragones mágicos y otros llamándoles dragones tradicionales debido a su conexión con tradiciones mágicas específicas. Sea cual sea su nombre, dichos dragones comparten cierto número de características: su aptitud para extraer energía mágica, un poder y una astucia intensificados conforme envejecen y una inclinación a amasar enormes cantidades de tesoros y de riquezas.

## Dragones lanzadores de conjuros

Cada dragón dispone de una barra lateral sobre los dragones lanzadores de conjuros de dicho tipo. Para crear un dragón lanzador de conjuros, quita las aptitudes Frenesí dracónico e Impulso dracónico y dale los conjuros indicados en su barra lateral. Puedes intercambiar cualquier cantidad de dichos conjuros por otros, mientras mantengas la misma cantidad para cada rango. También podrías querer incrementar en 1 o en 2 el modificador por Inteligencia, Sabiduría o Carisma para reflejar su dominio de la magia.
