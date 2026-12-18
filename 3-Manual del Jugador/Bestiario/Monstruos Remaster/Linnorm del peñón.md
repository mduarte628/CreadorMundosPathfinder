---
title: "Linnorm del peñón"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.qSHIPjFQomLUKHDt" 
tags:
  - pf2e/creature/type/dragon
  - pf2e/creature/type/fire
  - pf2eMonster
  - pf2e/creature/level/21
  - remaster
statblock: inline
name: "Linnorm del peñón"
level: 21
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/draconic/linnorms/tor-linnorm.webp| ]]
source: "Monstruos Remaster"
name: "Linnorm del peñón"
level: "Criatura 21"
rare_03: [[Poco Común]]
alignment: ""
size: "Gargantuesco"
trait_01: [[dragon]]
trait_02: [[fire]]
modifier: 37
perception:
  - name: "**Percepción**"
    desc: "+37; Visión en la oscuridad, Olfato (Impreciso) 60 pies, Visión verdadera"
languages:
  - name: "**Idiomas**"
    desc:  "Aklo, Draconic, Fey"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +35, Atletismo: +40, Sigilo: +37"
abilityMods: [11, 8, 9, -1, 8, 9]
sourcebook: "_PF2e_"
speed: 35 pies, climb 35 pies, fly 100 pies, swim 60 pies
ac: 47
armorclass:
  - name: CA
    desc: "47; <br> <br> __Fort__ +38, <br> __Ref__ +35, <br> __Vol__ +33; +1 por estatus a todas las salvaciones contra la magia"
hp: 440
health:
  - name: ""
  - name: PG
    desc: "440, regeneración 20 (desactivada por el hierro frío); __Inmunidades__  maldición,  fuego,  paralizado,  Sueño; __Debilidades__ hierro frio 15"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Regeneración|Regeneración 20 (desactivada por el hierro frío)]]"
    desc: "  Un monstruo con esta aptitud recupera la cantidad indicada de Puntos de Golpe cada asalto al inicio de su turno. Su estado [[Estados/Moribundo|Moribundo]] nunca se incrementa más allá de moribundo 3 mientras la regeneración permanece activa. Sin embargo, si sufre daño de un tipo indicado en la entrada de regeneración, esta se desactiva hasta el final de su siguiente turno. Desactiva la regeneración antes de aplicar cualquier daño de un tipo indicado, puesto que dicho daño podría matar al monstruo llevándolo a moribundo 4."

  - name: "Maldición de sangre hirviente"
    desc: " (curse,fire,primal) Cuando una criatura mata a un linnorm del peñón, debe tener éxito en una salvación de `CD 48 Voluntad` o sufrir debilidad al fuego 20 y [[Estados/Lentificado|Lentificado 1]] debido al agonizante dolor que le azota en todo momento, con una duración ilimitada.\n\nMientras un PJ continúa sufriendo de esta maldición, su estado lentificado nunca puede verse reducido por debajo de 1.\n\n[[Efectos de Bestiario/Efecto_ Maldición de sangre hirviente|Efecto: Maldición de sangre hirviente]]"

  - name: "Afinidad por la lava"
    desc: "  El linnorm puede respirar y nadar libremente sumergido en lava y magma."

  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Golpe reactivo (solo con la cola)]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+40 (mágico, alcance 30 pies, sin armas)\n__Daño__  4d12 + 19 Per plus *tor-linnorm-venom*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+40 (ágil, mágico, alcance 30 pies, sin armas)\n__Daño__  4d8 + 19 Cortante"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+40 (ágil, mágico, alcance 30 pies)\n__Daño__  4d6 + 19 Con plus *Agarrón mejorado*"

  - name: "Conjuros primigenios innatos"
    desc: "CD 44, ataque +36; __9ro __  _[[Conjuros/Movimiento sin restricciones|Movimiento sin restricciones (constante)]]_; __8ro __  _[[Conjuros/Visión verdadera|Visión verdadera (constante)]]_"

  - name: "[[Bestiario - Glosario de habilidades/Constreñir|Constreñir]]"
    desc: "`pf2:1`  3d6+21 contundente, `CD 46 Fortaleza`\n* * *\n\nEl monstruo inflige la cantidad indicada de daño a cualquier número de criaturas [[Estados/Agarrado|Agarradas]] o [[Estados/Neutralizado|Neutralizadas]] por él. Cada una de dichas criaturas puede hacer una salvación básica de Fortaleza con la CD indicada."

  - name: "Aliento piroclástico"
    desc: "`pf2:2` (fire,primal) El linnorm exhala un cono de llamas y ceniza de 60 pies (18 m), que inflige 20d6 daño por fuego a las criaturas del interior del área (salvación `CD 46 Reflejos`).\n\nNo puede utilizar de nuevo Aliento piroclástico durante 1d4 asaltos.\n\nAl inicio de su siguiente turno, el área del Aliento piroclástico queda cubierta de un humo espeso y abrasador que quema tanto los pulmones como los ojos, infligiendo 10d6 daño por fuego adicional a todas las criaturas en el interior del área (salvación `CD 46 Reflejos`). Una criatura que pasa 1 asalto entero en el interior del humo con los ojos abiertos debe tener éxito en una salvación de `CD 44 Fortaleza` o quedar [[Estados/Cegado|Cegada]] durante 1 minuto.\n\nEl humo se disipa al cabo de 1 minuto; si el viento es fuerte, se disipa en 5 asaltos y, con vientos más potentes, podría disiparse con más rapidez aún."

  - name: "Garras lacerantes"
    desc: "`pf2:1`  El linnorm da cuatro Golpes con sus garras, cada uno contra un objetivo diferente. Dichos ataques cuentan para su penalizador al ataque múltiple, pero este no se incrementa hasta después de que todos esos ataques se han llevado a cabo."

  - name: "Veneno de linnorm del peñón"
    desc: " (fire,injury,veneno) **Tirada de Salvación** `CD 44 Fortaleza`;\n* * *\n\n**Duración máxima** 10 asaltos\n\n**Etapa 1** 8d6 daño por fuego y [[Estados/Drenado|Drenado 1]] (1 asalto)\n\n**Etapa 2** 12d6 daño por fuego y [[Estados/Drenado|Drenado 2]] (1 asalto)"

  - name: "[[Bestiario - Glosario de habilidades/Agarrón mejorado|Agarrón mejorado]]"
    desc: "  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón mejorado en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Los linnorms del peñón habitan en las montañas volcánicas más altas, o bien en cavernas formadas naturalmente, o bien en cráteres fundidos. El temperamento de un linnorm del peñón puede ser tan ardiente y destructivo como el magma al que la criatura recuerda.

* * *

Los linnorms son inmensos dragones primigenios de los confines septentrionales del mundo, que odian a las criaturas a las que consideran inferiores, y que buscan infligir el máximo de sufrimiento posible a sus desafortunadas víctimas. Aunque puede que estas monstruosidades serpentinas no sean los poderosos dragones alados que la mayoría imaginan, tienen sin embargo una fuerza increíble y unos poderes letales a menudo equivalentes a la brutalidad más notoria de los dragones.
