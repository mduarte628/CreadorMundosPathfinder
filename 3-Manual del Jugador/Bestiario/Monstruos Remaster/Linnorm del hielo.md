---
title: "Linnorm del hielo"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.kpRMKhIU6a5p8h0A" 
tags:
  - pf2e/creature/type/cold
  - pf2e/creature/type/dragon
  - pf2eMonster
  - pf2e/creature/level/17
  - remaster
statblock: inline
name: "Linnorm del hielo"
level: 17
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/draconic/linnorms/ice-linnorm.webp| ]]
source: "Monstruos Remaster"
name: "Linnorm del hielo"
level: "Criatura 17"
rare_03: [[Poco Común]]
alignment: ""
size: "Gargantuesco"
trait_01: [[cold]]
trait_02: [[dragon]]
modifier: 29
perception:
  - name: "**Percepción**"
    desc: "+29; Visión en la oscuridad, Olfato (Impreciso) 60 pies, Visión verdadera"
languages:
  - name: "**Idiomas**"
    desc:  "Aklo, Draconic, Fey"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +28, Atletismo: +32"
abilityMods: [9, 5, 7, -3, 6, 7]
sourcebook: "_PF2e_"
speed: 35 pies, fly 100 pies, swim 40 pies
ac: 41
armorclass:
  - name: CA
    desc: "41; <br> <br> __Fort__ +32, <br> __Ref__ +28, <br> __Vol__ +27; +1 por estatus a todas las salvaciones contra la magia"
hp: 330
health:
  - name: ""
  - name: PG
    desc: "330, regeneración 10 (desactivada por el hierro frío); __Inmunidades__  frío,  maldición,  paralizado,  Sueño; __Debilidades__ hierro frio 15, fuego 10"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Regeneración|Regeneración 10 (desactivada por el hierro)]]"
    desc: "  Un monstruo con esta aptitud recupera la cantidad indicada de Puntos de Golpe cada asalto al inicio de su turno. Su estado [[Estados/Moribundo|Moribundo]] nunca se incrementa más allá de moribundo 3 mientras la regeneración permanece activa. Sin embargo, si sufre daño de un tipo indicado en la entrada de regeneración, esta se desactiva hasta el final de su siguiente turno. Desactiva la regeneración antes de aplicar cualquier daño de un tipo indicado, puesto que dicho daño podría matar al monstruo llevándolo a moribundo 4."

  - name: "Maldición de escarcha"
    desc: " (cold,curse,primal) Cuando una criatura mata a un linnorm del hielo, debe tener éxito en una salvación de `CD 40 Voluntad` o sufrir debilidad al frío 15 con una duración ilimitada.\n\n[[Efectos de Bestiario/Efecto_ Maldición de escarcha|Efecto: Maldición de escarcha]]"

  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Golpe reactivo (solo con la cola)]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+34 (mágico, alcance 25 pies, sin armas)\n__Daño__  3d12 + 17 Per plus *ice-linnorm-venom*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+34 (ágil, mágico, alcance 20 pies, sin armas)\n__Daño__  3d8 + 17 Cortante"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+34 (ágil, mágico, alcance 25 pies)\n__Daño__  3d6 + 17 Con plus *Agarrón mejorado*"

  - name: "Conjuros primigenios innatos"
    desc: "CD 38, ataque +30; __8ro __  _[[Conjuros/Movimiento sin restricciones|Movimiento sin restricciones (constante)]]_; __7ro __  _[[Conjuros/Visión verdadera|Visión verdadera (constante)]]_"

  - name: "[[Bestiario - Glosario de habilidades/Constreñir|Constreñir]]"
    desc: "`pf2:1`  2d6+18 contundente, `CD 38 Fortaleza`\n* * *\n\nEl monstruo inflige la cantidad indicada de daño a cualquier número de criaturas [[Estados/Agarrado|Agarradas]] o [[Estados/Neutralizado|Neutralizadas]] por él. Cada una de dichas criaturas puede hacer una salvación básica de Fortaleza con la CD indicada."

  - name: "Veneno de linnorm del hielo"
    desc: " (cold,injury,veneno) **Tirada de Salvación** `CD 38 Fortaleza`\n* * *\n\n**Duración máxima** 10 asaltos\n\n**Etapa 1** 5d6 daño por frío y [[Estados/Drenado|Drenado 1]] (1 asalto)\n\n**Etapa 2** 7d6 daño por frío y [[Estados/Drenado|Drenado 2]] (1 asalto)"

  - name: "Aliento de cieno helado"
    desc: "`pf2:2` (cold,primal) El linnorm exhala una explosión de cieno congelador y viscoso en un cono de 60 pies (36 m) que inflige 15d6 daño por frío a las criaturas del interior del área (salvación `CD 38 Reflejos`).\n\nEl cieno se aferra a las criaturas impactadas y se endurece hasta formar gruesas placas de hielo. Una criatura que falla la tirada de salvación queda [[Estados/Inmovilizado|Inmovilizada]] por el hielo hasta que consigue superar una prueba de [[Actions/escape CD=34|escape CD=34]], o bien ella o algún aliado [[Actions/force-open CD=34|force-open CD=34]]{Abre por la fuerza} el hielo (CD 34 para uno y otro caso). Al inicio de su turno, una criatura aún inmovilizada por el hielo sufre 4d6 daño por frío. Otra criatura puede liberar a un objetivo congelado infligiéndole un total de 20 daño por fuego. Si se deja desatendido, el hielo se desmorona por su cuenta al cabo de 1 minuto.\n\nLas criaturas con el rasgo fuego no pueden ser congeladas por Aliento de fuego helado. Las criaturas voladoras caen si quedan congeladas y las criaturas que nadan y quedan congeladas emergen a la superficie del agua a una velocidad de 60 pies (18 m) por asalto.\n\nEl linnorm no puede utilizar de nuevo Aliento de cieno helado durante 1d4 asaltos."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón mejorado|Agarrón mejorado]]"
    desc: "  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón mejorado en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



El linnorm de hielo habita entre fisuras glaciares, en lo alto de picos de montaña barridos por el viento o en cavernas brillantes esculpidas en el corazón de los más grandes icebergs.

* * *

Los linnorms son inmensos dragones primigenios de los confines septentrionales del mundo, que odian a las criaturas a las que consideran inferiores, y que buscan infligir el máximo de sufrimiento posible a sus desafortunadas víctimas. Aunque puede que estas monstruosidades serpentinas no sean los poderosos dragones alados que la mayoría imaginan, tienen sin embargo una fuerza increíble y unos poderes letales a menudo equivalentes a la brutalidad más notoria de los dragones.
