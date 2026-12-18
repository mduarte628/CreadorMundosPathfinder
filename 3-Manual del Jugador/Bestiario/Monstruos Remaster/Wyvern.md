---
title: "Wyvern"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.mlRucgff2KwAVsOs" 
tags:
  - pf2e/creature/type/dragon
  - pf2eMonster
  - pf2e/creature/level/6
  - remaster
statblock: inline
name: "Wyvern"
level: 6
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/draconic/drakes/wyvern.webp| ]]
source: "Monstruos Remaster"
name: "Wyvern"
level: "Criatura 6"

alignment: ""
size: "Grande"
trait_01: [[dragon]]
modifier: 13
perception:
  - name: "**Percepción**"
    desc: "+13; Visión en la oscuridad, Olfato (Impreciso) 30 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Draconic"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +14, Atletismo: +15, Sigilo: +12"
abilityMods: [5, 2, 4, -2, 3, 0]
sourcebook: "_PF2e_"
speed: 20 pies, fly 60 pies
ac: 24
armorclass:
  - name: CA
    desc: "24; <br> <br> __Fort__ +16, <br> __Ref__ +12, <br> __Vol__ +13"
hp: 95
health:
  - name: ""
  - name: PG
    desc: "95; __Inmunidades__  paralizado,  Sueño"
abilities_top:
  - name: ""

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Ataque de oportunidad]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

  - name: "Salvajismo"
    desc: "`pf2:r`  **Desencadenante** Una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]] por el wyvern sufre un fallo crítico en una prueba de habilidad para [[Acciones/Huir|Huir]]\n* * *\n\n**Efecto** El wyvern da un Golpe de aguijón contra la criatura desencadenante."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Colmillos"
    desc: "+17 ()\n__Daño__  2d12 + 5 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+17 (sin armas)\n__Daño__  2d8 + 5 Cortante plus *Agarrón *"

  - name: "**Cuerpo a cuerpo** `pf2:1` Aguijón"
    desc: "+15 (ágil, alcance 10 pies)\n__Daño__  2d6 + 5 Per plus *wyvern-venom*"

  - name: "Picado poderoso"
    desc: "`pf2:2` (move) El wyvern Vuela hasta el máximo de su Velocidad de vuelo y tiene que moverse a la vez hacia adelante por lo menos 20 pies (6 m) y descender por lo menos 10 pies (3 m). Si acaba su movimiento al alcance cuerpo a cuerpo de por lo menos un enemigo de su tamaño o menor, puede dar un Golpe de garra contra dicho enemigo. Si la garra impacta, y como una acción gratuita, puede o bien Apresar automáticamente al objetivo o bien [[Estados/Tumbado|Tumbarlo]]."

  - name: "Impulso castigador"
    desc: "`pf2:1`  **Requisitos** El wyvern ha [[Estados/Agarrado|Agarrado]] a una criatura este turno utilizando Picado poderoso\n* * *\n\n**Efecto** El wyvern puede Volar a la mitad de su Velocidad mientras sostiene a la criatura en sus garras, llevándola consigo y dejándola caer al final de su movimiento. Alternativamente, puede dar un Golpe de aguijón a la criatura con un bonificador +2 por circunstancia."

  - name: "Veneno de wyvern"
    desc: " (veneno) **Tirada de Salvación** `CD 22 Fortaleza`\n* * *\n\n**Duración máxima** 6 asaltos\n\n**Etapa 1** 2d6 daño por veneno (1 asalto)\n\n**Etapa 2** 3d6 daño por veneno (1 asalto)\n\n**Etapa 3** 4d6 daño por veneno (1 asalto)"

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Un wyvern es un draco venenoso, con una merecida reputación de impaciencia y agresividad. Mide hasta 15 pies (4,5 m) de largo y pesa hasta 1000 libras (450 kg); su resiliente cuerpo le permite lanzarse con las garras por delante contra presas grandes sin correr graves riesgos. Un wyvern utiliza su impulso para aturdir a su objetivo antes de inyectarle un veneno abrasador o para arrastrarlo, arrojándolo por un barranco cercano. Como quiera que carece de la fuerza necesaria para arrastrar intacta a su presa hasta su nido, es mucho más probable que levante a su víctima y la deje caer por un cañón o cañada y permita que la gravedad le ayude para después bajar y hacerse con los trozos más interesantes.

La conversación tiene poco interés para un wyvern, puesto que la criatura suele hablar tan solo para provocar a su presa, hacer reclamaciones territoriales o exigir tributo. Aun así, a muchos les divierte el humor macabro y los relatos de actos violentos, especialmente si fueron cometidos por quien los narra. A veces, un wyvern adecuadamente apaciguado con carne, entretenimiento y tesoros se muestra de acuerdo en proporcionar asistencia, lo que va desde dar indicaciones hasta hacer de montura para un humanoide poderoso.

Sin embargo, estos acuerdos raramente duran más de unas pocas semanas antes de que el orgullo, la malicia o la insolencia del wyvern le inspiren a huir o incluso a traicionar a sus aliados. Solo quienes son auténticamente crueles pueden acobardar a un wyvern para que les sirva durante un período prolongado, puesto que la mayoría de ellos son tan egoístas que son capaces de desviarse de su camino para no ayudar a otros.

* * *

Voraces, bestiales y empujados por su instinto, los dracos son monstruos dracónicos que han heredado una fracción del aterrador poder de los dragones primigenios con quienes comparten raíces evolutivas. Aunque son más débiles, más lentos y menos razonables que los dragones, aun así son una amenaza para las criaturas y los asentamientos que les rodean. Su propensión a formar partidas de incursión (pequeños grupos sociales llamados, adecuadamente, “devastaciones”) les hace aún más peligrosos; una sola partida de dracos fluviales puede devastar rápidamente un poblado fluvial y las devastaciones errantes de los dracos desérticos son una pesadilla para las caravanas mercantiles.

Los dracos comparten cierto número de características físicas que les unen como una sola especie, a pesar de su amplia variedad de hábitats y aptitudes. Por ejemplo, carecen de extremidades superiores, lo que les deja solo con sus formidables mandíbulas y su cola fuertemente protegida por escamas para usar en combate cuerpo a cuerpo. Sin embargo, la mayoría optan por evitarlo, prefiriendo utilizar su aliento mágico para sembrar el caos en una amplia franja desde una distancia cómoda mientras la sobrevuelan. Finalmente, todos tienen pequeñas reservas de su poder dracónico ancestral, a las que pueden recurrir para llevar a cabo increíbles gestas de velocidad.

Las diferentes especies de draco raramente entran en conflicto entre sí. Parte se debe a sus hábitats diferentes, pero también están abiertos a negociar acuerdos sencillos entre devastaciones. Esta cortesía no la extienden a los dragoncitos, a los que los dracos no tienen problema alguno en designar como presa. Los dracos domados solitarios también son excluidos de semejantes acuerdos y se les considera caza libre si su domador no es lo suficientemente fuerte como para protegerlos.

### Huevos de draco

Si bien las pieles de draco no son más valiosas que las de otras criaturas de tamaño similar, los huevos de draco son un objeto muy buscado. Se utilizan como componentes en conjuros poderosos, y diversas culturas se los comen, pero el uso más común es hacerlos eclosionar y criar dracos para que sirvan como monturas y como guardianes.

Un draco típico pone 2d4 huevos cada 5 años. Los huevos eclosionan al cabo de entre 3 y 6 semanas, y durante ese tiempo deben mantenerse en condiciones apropiadas a su entorno natural, lo que quizá representa el aspecto más difícil de su cría. Si bien es relativamente fácil para los criadores incubar huevos de los dracos desérticos o selváticos (que requieren temperaturas relativamente cálidas) o de los dracos fluviales (que tienen que estar sumergidos en agua corriente) los huevos de los dracos flamígeros y de los dracos gélidos requieren temperaturas extremas para eclosionar, que pueden ser difíciles de reproducir de forma segura.

Un huevo de draco es un objeto con Dureza 3, 5 PG y sin Umbral de rotura. Su coloración varía muy poco de una especie a otra. Una criatura ha de tener éxito en una prueba de `CD 20 Nature check` o una prueba clase dificultad 20 del Saber relevante para identificar la especie de draco a la que pertenece un huevo específico.

Una vez sale del cascarón, se fija en la primera criatura a la que ve. Una criatura fijada de esta forma puede utilizar Naturaleza para Entrenar y Comandar a dicho draco. El precio de mercado de un huevo de draco varía dependiendo del tipo y de la situación legal exacta. Como quiera que son criaturas inteligentes y a la vez peligrosas, muchas sociedades no permiten el comercio de huevos de draco y criminalizan a quienes se dedican a él.

Hacen falta 2 años para que una cría de draco crezca hasta su tamaño completo. Uno bien entrenado puede ser una temible montura o guardián, pero muchos aspirantes a entrenadores de draco descuidados acaban siendo devorados por sus pupilos.
