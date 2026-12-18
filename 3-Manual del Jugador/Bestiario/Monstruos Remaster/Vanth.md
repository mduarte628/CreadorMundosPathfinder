---
title: "Vanth"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.mW8ToXuU42CO1B0D" 
tags:
  - pf2e/creature/type/monitor
  - pf2e/creature/type/psychopomp
  - pf2eMonster
  - pf2e/creature/level/7
  - remaster
statblock: inline
name: "Vanth"
level: 7
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/monitor/psychopomp/vanth.webp| ]]
source: "Monstruos Remaster"
name: "Vanth"
level: "Criatura 7"

alignment: ""
size: "Mediano"
trait_01: [[monitor]]
trait_02: [[psychopomp]]
modifier: 15
perception:
  - name: "**Percepción**"
    desc: "+15; Visión en la oscuridad, Sentido de la vida  60 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Chthonian, Diabolic, Empyrean, Requian"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +17, Atletismo: +17, Intimidación: +15, Ocultismo: +13, Religión: +13, Sigilo: +17, Saber (Osario): +15"
abilityMods: [6, 4, 2, 2, 4, 2]
sourcebook: "_PF2e_"
speed: 25 pies, fly 40 pies
ac: 27
armorclass:
  - name: CA
    desc: "27; <br> <br> __Fort__ +15, <br> __Ref__ +13, <br> __Vol__ +17; +1 por estatus a todas las salvaciones contra la magia"
hp: 105
health:
  - name: ""
  - name: PG
    desc: "105; __Inmunidades__  efectos de muerte,  enfermedad; __Resistencias__ vacío 10, veneno 10"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Guadaña|+1 Guadaña]]"
  - name: "[[Bestiario - Glosario de habilidades/Sentir vida|Sentido de la vida 60 pies (18 m)]]"
    desc: "  El sentido de la vida permite a un monstruo percibir la esencia vital de las criaturas vivas y muertas vivientes en el alcance indicado. El sentido puede distinguir entre la energía de vitalidad que anima a las criaturas vivas y la energía del vacío que anima a las criaturas muertas vivientes, de parecida forma a como la vista distingue entre los colores."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Presencia temible|Presencia temible]]"
    desc: " (aura,emoción,fear,mental) 20 pies (6 m) `CD 22 Voluntad`\n* * *\n\nUna criatura que entre por primera vez en el área debe hacer una salvación de Voluntad.\n\nSin importar el resultado de la tirada, la criatura queda temporalmente inmune a la Presencia aterradora de dicho monstruo durante 1 minuto.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada por la presencia.\n\n**Éxito** La criatura queda [[Estados/Asustado|Asustada 1]].\n\n**Fallo** La criatura queda [[Estados/Asustado|Asustada 2]].\n\n**Fallo crítico** La criatura queda [[Estados/Asustado|Asustada 4]]."

  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Ataque de oportunidad]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Guadaña"
    desc: "+18 (letal d10, mágico, derribo)\n__Daño__  1d10 + 8 Cortante plus *spirit-touch*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+17 (ágil, sin armas)\n__Daño__  1d6 + 8 Cortante plus *spirit-touch*"

  - name: "Conjuros divinos innatos"
    desc: "CD 22, ataque +14; __5ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio]]_; __4ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio (a voluntad)]]_; __3ro __  _[[Conjuros/Localizar|Localizar (x3)]]_, _[[Conjuros/Luz sagrada|Luz sagrada (x3)]]_; __2ro __  _[[Conjuros/Invisibilidad|Invisibilidad (a voluntad, solo a sí mismo)]]_"

  - name: "Infundir arma"
    desc: " (divine) La guadaña de un vanth es su símbolo de autoridad y obtiene una parte de su propio poder. Se convierte en una _guadaña +1_ y se trata como si fuera adamantina cuando el vanth la empuña. Un vanth cuya guadaña es capturada o destruida puede infundir una nueva invirtiendo 1 hora de trabajo."

  - name: "Toque del pastor"
    desc: "  Los Golpes de un nosoi tienen el beneficio de una runa de propiedad _[[Equipamiento/Toque fantasmal|Toque fantasmal]]_ e infligen 2d6 daño por vacío adicional a las criaturas vivas y 2d6 daño por vitalidad a los muertos vivientes."

  - name: "Maldición del vanth"
    desc: "`pf2:2` (curse,divine,misfortune) **Frecuencia** 3 veces al día\n* * *\n\n**Efecto** El vanth impone una maldición a una criatura tocándola con su guadaña. La criatura debe hacer una salvación de `CD 25 Voluntad`.\n* * *\n\n**Éxito crítico** El objetivo no resulta afectado y queda temporalmente inmune a la Maldición del vanth durante 24 horas.\n\n**Éxito** El objetivo nota un estremecimiento momentáneo de fatalidad y queda [[Estados/Anonadado|Anonadado 1]] durante 1 minuto debido a la sensación distractora.\n\n**Fallo** El objetivo se vuelve taciturno y triste al aceptar su propio e inevitable destino. Durante 1 hora, queda [[Estados/Anonadado|Anonadado 2]]. Cada vez que el objetivo sufre el estado moribundo, el valor de su estado anonadado se incrementa en 1, hasta un valor máximo de [[Estados/Anonadado|Anonadado 4]].\n\n**Fallo crítico** Como fallo, pero el efecto es permanente."
 
```



Protectores del Osario, los severos y decididos guardianes de los muertos conocidos como vanths, son psicopompos que parecen esqueletos con alas de cuervo y una máscara que se asemeja a la calavera de un buitre. Los vanths llevan guadañas negras para luchar contra quienes perturban la progresión natural de las almas, y consideran que cualquier visitante del Osario es un agitador en potencia. Raramente dicen palabra y más raramente aún muestran emoción alguna que no sea una sombría lealtad al deber.

Cuando los ejércitos de los psicopompos van a la guerra, los vanths son sus soldados de primera línea. En particular, los daimonions hacen continuas incursiones en el Río de las Almas, lo que requiere un patrullaje constante. Guerreros implacables, los vanths vuelan en perfecta formación. Esto puede ser un contratiempo, puesto que a menudo eliminan cualquier adaptabilidad de que disponen cuando van a la guerra.

* * *

Los psicopompos son los guardianes y los guías de los difuntos en el Osario, el enorme Plano de las sepulturas donde las almas mortales son juzgadas y enviadas a su recompensa eterna o a su condenación eterna. Los psicopompos se aseguran de que los muertos aceptan su transición de la mortalidad y de que son correctamente clasificados para acceder a la otra vida que les corresponde. También protegen a las almas de los depredadores sobrenaturales. Casi todos llevan máscara, especialmente cuando es probable que interaccionen con los mortales, aunque los tipos de máscara que lucen son tan variados como los propios psicopompos. En los tribunales del Osario se emplea el requiano, un idioma sombrío pero melódico, que se habla lentamente con diversas variaciones tonales.

Muchos psicopompos están íntimamente implicados con la enorme burocracia del Osario. Pocos persiguen la misericordia, la justicia o las ganancias personales; sus deberes para con Farasma y con el Osario son lo que predomina. Sin embargo, hay psicopompos individuales que interpretan su deber de forma diferente, lo que podría enfrentarles a los mortales o incluso entre sí.
