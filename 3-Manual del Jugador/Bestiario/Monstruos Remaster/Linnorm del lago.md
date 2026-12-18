---
title: "Linnorm del lago"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.NjiiU3LDak7GWiyk" 
tags:
  - pf2e/creature/type/acid
  - pf2e/creature/type/amphibious
  - pf2e/creature/type/dragon
  - pf2eMonster
  - pf2e/creature/level/20
  - remaster
statblock: inline
name: "Linnorm del lago"
level: 20
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/draconic/linnorms/tarn-linnorm.webp| ]]
source: "Monstruos Remaster"
name: "Linnorm del lago"
level: "Criatura 20"
rare_03: [[Poco Común]]
alignment: ""
size: "Gargantuesco"
trait_01: [[acid]]
trait_02: [[Anfibio]]
trait_03: [[dragon]]
modifier: 35
perception:
  - name: "**Percepción**"
    desc: "+35; Visión en la oscuridad, Olfato (Impreciso) 60 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Aklo, Draconic, Fey"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +32, Atletismo: +38, Sigilo: +34"
abilityMods: [10, 6, 8, -1, 7, 8]
sourcebook: "_PF2e_"
speed: 35 pies, fly 100 pies, swim 80 pies
ac: 46
armorclass:
  - name: CA
    desc: "46 visión periférica total; <br> <br> __Fort__ +36, <br> __Ref__ +32, <br> __Vol__ +31; +1 por estatus a todas las salvaciones contra la magia"
hp: 400
health:
  - name: ""
  - name: PG
    desc: "400, regeneración 15 (desactivada por el hierro frío); __Inmunidades__  ácido,  maldición,  paralizado,  Sueño; __Debilidades__ hierro frio 15"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Visión periférica total|Visión periférica total]]"
    desc: "  Este monstruo puede ver en todas direcciones de forma simultánea, y por lo tanto no puede ser flanqueado."

  - name: "[[Bestiario - Glosario de habilidades/Regeneración|Regeneración 15 (desactivada por el hierro frío)]]"
    desc: "  Un monstruo con esta aptitud recupera la cantidad indicada de Puntos de Golpe cada asalto al inicio de su turno. Su estado [[Estados/Moribundo|Moribundo]] nunca se incrementa más allá de moribundo 3 mientras la regeneración permanece activa. Sin embargo, si sufre daño de un tipo indicado en la entrada de regeneración, esta se desactiva hasta el final de su siguiente turno. Desactiva la regeneración antes de aplicar cualquier daño de un tipo indicado, puesto que dicho daño podría matar al monstruo llevándolo a moribundo 4."

  - name: "Maldición de muerte"
    desc: " (curse,death,primal) Cuando una criatura mata al linnorm del lago, ha de tener éxito en una salvación de `CD 46 Voluntad` o ya no puede recuperar Puntos de Golpe por ningún medio, como por ejemplo conjuros curativos, la habilidad Medicina o la curación natural derivada del reposo. Esto tiene una duración ilimitada."

  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Golpe reactivo (solo con la cola)]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+38 (mágico, alcance 30 pies, sin armas)\n__Daño__  4d12 + 18 Per plus *tarn-linnorm-venom*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+38 (ágil, mágico, alcance 30 pies, sin armas)\n__Daño__  4d8 + 18 Cortante"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+38 (ágil, mágico, alcance 30 pies)\n__Daño__  4d6 + 18 Con plus *Agarrón mejorado*"

  - name: "Conjuros primigenios innatos"
    desc: "CD 42, ataque +34; __9ro __  _[[Conjuros/Movimiento sin restricciones|Movimiento sin restricciones (constante)]]_; __8ro __  _[[Conjuros/Visión verdadera|Visión verdadera (constante)]]_"

  - name: "[[Bestiario - Glosario de habilidades/Constreñir|Constreñir]]"
    desc: "`pf2:1`  3d6+18 contundente, `CD 44 Fortaleza`\n* * *\n\nEl monstruo inflige la cantidad indicada de daño a cualquier número de criaturas [[Estados/Agarrado|Agarradas]] o [[Estados/Neutralizado|Neutralizadas]] por él. Cada una de dichas criaturas puede hacer una salvación básica de Fortaleza con la CD indicada."

  - name: "Aliento corrosivo"
    desc: "`pf2:2` (acid,veneno,primal) El linnorm puede exhalar, o bien una línea de 120 pies (36 m), o bien un cono de 60 pies (18 m), que inflige 20d6 daño por ácido a las criaturas del interior del área (salvación `CD 44 Reflejos`).\n\nNo puede utilizar de nuevo Aliento corrosivo o Doble aliento durante 1d4 asaltos.\n\nEl ácido crea vapores tóxicos. Al inicio del siguiente turno del linnorm, quienes han fallado la salvación de Reflejos del arma de aliento deben tener éxito en una salvación de `CD 42 Fortaleza` o quedar [[Estados/Indispuesto|Indispuestos 4]] debido a los vapores tóxicos."

  - name: "Doble mordisco"
    desc: "`pf2:1`  El linnorm del lago da una Zancada y después un Golpe de mandíbulas con cada una de sus cabezas, cada uno contra un objetivo diferente. Ambos ataques cuentan para su penalizador al ataque múltiple, pero este no se incrementa hasta después de que todos esos ataques se han llevado a cabo."

  - name: "Doble aliento"
    desc: "`pf2:3`  El linnorm del lago utiliza dos veces Aliento corrosivo. Una criatura hace solo una salvación y solo puede sufrir daño una vez.\n\nEl linnorm no puede utilizar de nuevo Aliento corrosivo o Doble aliento durante 2d4 asaltos."

  - name: "Veneno de linnorm del lago"
    desc: " (acid,injury,veneno) **Tirada de Salvación** `CD 44 Fortaleza`\n* * *\n\n**Duración máxima** 10 asaltos\n\n**Etapa 1** 7d6 daño por ácido y [[Estados/Drenado|Drenado 1]] (1 asalto)\n\n**Etapa 2** 11d6 daño por ácido y [[Estados/Drenado|Drenado 2]] (1 asalto)"

  - name: "[[Bestiario - Glosario de habilidades/Agarrón mejorado|Agarrón mejorado]]"
    desc: "  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón mejorado en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Aunque existen linnorms incluso más poderosos, el linnorm del lago, con sus muchas cabezas, puede provocar un asombroso nivel de devastación.

* * *

Los linnorms son inmensos dragones primigenios de los confines septentrionales del mundo, que odian a las criaturas a las que consideran inferiores, y que buscan infligir el máximo de sufrimiento posible a sus desafortunadas víctimas. Aunque puede que estas monstruosidades serpentinas no sean los poderosos dragones alados que la mayoría imaginan, tienen sin embargo una fuerza increíble y unos poderes letales a menudo equivalentes a la brutalidad más notoria de los dragones.
