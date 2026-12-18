---
title: "Astradaimonion"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.2YRjLbRVEmbFDd9V" 
tags:
  - pf2e/creature/type/daemon
  - pf2e/creature/type/fiend
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/16
  - remaster
statblock: inline
name: "Astradaimonion"
level: 16
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fiendish/daemon/astradaemon.webp| ]]
source: "Monstruos Remaster"
name: "Astradaimonion"
level: "Criatura 16"

alignment: ""
size: "Grande"
trait_01: [[daemon]]
trait_02: [[fiend]]
trait_03: [[unholy]]
modifier: 28
perception:
  - name: "**Percepción**"
    desc: "+28; Visión en la oscuridad, Sentido de la vida  30 pies, Visión verdadera"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Daemonic; telepatía 100 pies (30 m)"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +28, Atletismo: +32, Intimidación: +33, Religión: +26, Sigilo: +28, Supervivencia: +26"
abilityMods: [8, 6, 7, 2, 4, 7]
sourcebook: "_PF2e_"
speed: 60 pies, fly 60 pies
ac: 39
armorclass:
  - name: CA
    desc: "39; <br> <br> __Fort__ +27, <br> __Ref__ +30, <br> __Vol__ +26; +1 por estatus a todas las salvaciones contra la magia"
hp: 240
health:
  - name: ""
  - name: PG
    desc: "240; __Inmunidades__  efectos de muerte,  vacío; __Debilidades__ sagrado 15"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Telepatía|Telepatía 100 pies (30 m)]]"
    desc: " (aura,magical,mental) Un monstruo con telepatía puede comunicarse mentalmente con cualquier criatura en el radio indicado, si comparten un idioma. Esto no le concede ningún acceso especial a sus pensamientos, ni comunica más información de lo que haría el habla normal."

  - name: "[[Bestiario - Glosario de habilidades/Sentir vida|Sentido de la vida 30 pies (9 m)]]"
    desc: "  El sentido de la vida permite a un monstruo percibir la esencia vital de las criaturas vivas y muertas vivientes en el alcance indicado. El sentido puede distinguir entre la energía de vitalidad que anima a las criaturas vivas y la energía del vacío que anima a las criaturas muertas vivientes, de parecida forma a como la vista distingue entre los colores."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "Desviar la luz"
    desc: " (divine,illusion,visual) Un astradaimonion parece ligeramente desplazado de su posición verdadera, aunque aún en el mismo espacio. Las criaturas que designan como objetivo al astradaimonion deben tener éxito en una `CD 11 Básico` para hacerlo, como si estuviera escondido, incluso aunque sigue estando observado.\n\nLas aptitudes que aplican a la prueba plana contra las criaturas escondidas aplican también contra Desviar la luz."

  - name: "Succionar almas"
    desc: " (aura,divine,force) 30 pies (9 m).\n\nUn astradaimonion extrae poder de las almas de los recientemente fallecidos. Si una criatura viva Pequeña o más grande muere en el interior de su aura, el astradaimonion obtiene 5 Puntos de Golpe temporales y un bonificador +1 por estatus a las tiradas de ataque y de daño durante 1 asalto, si la muerte de la criatura no se ha debido a la aptitud Devorar alma de un astradaimonion.\n\nLos muertos vivientes incorporales y los espíritus vivos que viajan fuera de un cuerpo sufren 1d8 daño espiritual cada asalto en el interior del aura al extraer el astradaimonion fragmentos de sus almas.\n\n[[Efectos de Bestiario/Efecto_ Succionar almas|Efecto: Succionar almas]]"

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+32 (mágico, alcance 10 pies, sin armas, sacrílego)\n__Daño__  3d6 + 8 Per plus *essence-drain,grab*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+32 (ágil, mágico, alcance 10 pies, sin armas, sacrílego)\n__Daño__  2d6 + 8 Cortante plus *essence-drain*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+32 (mágico, alcance 15 pies, sacrílego)\n__Daño__  3d10 + 8 Con plus *essence-drain*"

  - name: "Conjuros divinos innatos"
    desc: "CD 37, ataque +29; __8ro __  _[[Conjuros/Ejecutar|Ejecutar]]_, _[[Conjuros/Ubicar|Ubicar]]_; __7ro __  _[[Conjuros/Teletransporte interplanario|Teletransporte interplanario (x2)]]_; __6ro __  _[[Conjuros/Visión verdadera|Visión verdadera (constante)]]_; __5ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio]]_; __4ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio (a voluntad)]]_"

  - name: "Devorar alma"
    desc: "`pf2:1` (divine,incapacitation) **Requisitos** El astradaimonion aún no ha utilizado una acción con el rasgo ataque en ese turno\n* * *\n\n**Efecto** El astradaimonion extrae y consume el alma de una criatura viva que tiene [[Estados/Agarrado|Agarrada]].\n\nLa criatura ha de tener éxito en una salvación de `CD 35 Fortaleza` o morir al instante. Si muere, el astradaimonion obtiene 10 Puntos de Golpe temporales y un bonificador +2 por estatus a las tiradas de ataque y de daño durante 1 minuto o durante 1 día si la víctima era de 15.º nivel o superior.\n\nUna víctima muerta de esta forma puede ser devuelta a la vida de forma normal. Una criatura que sobrevive queda temporalmente inmune durante 1 minuto.\n\n[[Efectos de Bestiario/Efecto_ Devorar alma|Efecto: Devorar alma]]\n\n[[Efectos de Bestiario/Efecto_ Devorar alma (víctima 15.º nivel o superior)|Efecto: Devorar alma (victima 15.º nivel o superior)]]"

  - name: "Drenar esencia"
    desc: " (divine,void) Cuando un astradaimonion acierta con su garra, mandíbulas o cola, drena la esencia espiritual y vital de un objetivo.\n\nEste sufre 2d10 daño por vacío y el daimonion recupera una cantidad igual de Puntos de Golpe. El objetivo ha de tener éxito en una salvación de `CD 37 Fortaleza` o quedar [[Estados/Condenado|Condenado 1]] y [[Estados/Drenado|Drenado 1]]. Si el objetivo ya estaba drenado o condenado, en su lugar incrementa en 1 ambos estados, hasta un máximo de 4."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Estos inquietantes daimonions representan la muerte debida al asalto directo contra el alma o la fuerza vital. Raramente vistos en el Universo mortal, pasan la mayor parte de su tiempo de cacería por las sendas entre el mundo de los vivos y la otra vida. Allí, capturan almas migrantes y les arrebatan su merecida recompensa o castigo para arrastrarlas a Abaddon como tributo a sus inmortales amos. A estos horripilantes depredadores de los muertos también se les puede ver acechando en las orillas del río de las Almas en el Plano Astral, en búsqueda constante de nuevas víctimas.

* * *

Habitantes del frío y desolado plano de Abaddon, a los daimonions les concede su forma la destrucción de la vida en todos sus aspectos, y es a ello a lo que se dedican. Buscan la muerte de todo ser mortal de la forma más dolorosa y horrible, al servicio de los Jinetes del Apocalipsis. Cada tipo de daimonion representa una forma diferente de morir, y sus poderes casi siempre están dirigidos a extender esa forma de muerte en particular. Mediante el uso de dichos poderes, pretenden arrastrar a toda la existencia a un pozo de angustia y desesperación y abocar todas las almas al olvido.

Mientras que los mortales que convocan daimonions suelen pretender el uso de los poderes destructivos y corruptores de dichas criaturas para sus propios fines, dichas criaturas siempre buscan formas de sembrar el miedo, la duda y la desesperación dondequiera que van. A menudo, disfrazan sus tramas como si fueran obra de otros infernales, sabiendo que dicha confusión multiplica el miedo de los mortales y les impide utilizar las armas más efectivas. Como resultado, los mortales instruidos se refieren a veces a los daimonions como “jinetes” en referencia a sus líderes o como “vendedores de almas” en referencia a la más próspera de sus industrias.

Mientras que muchos infernales pretenden tentar a los mortales para que vivan de forma maligna y nihilista a fin de incrementar su propio número y poder en sus Planos nativos, a los daimonions les empuja un hambre sobrenatural de almas mortales, y utilizan una gran variedad de métodos (entre ellos las gemas del alma de los cacodaimonions) para atraparlas. En Abaddon y en otros lugares inhóspitos del multiverso, las almas son simultáneamente una delicatessen, una mercancía y una fuente de poder mágico, y los daimonions se cuentan entre los mayores glotones, mercaderes y abusadores de este “recurso” espiritual.
