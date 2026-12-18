---
title: "Gongorinan"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.GnvfDUHBem2BoGgf" 
tags:
  - pf2e/creature/type/fiend
  - pf2e/creature/type/qlippoth
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/11
  - remaster
statblock: inline
name: "Gongorinan"
level: 11
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/qlippoth-gongorinan.webp| ]]
source: "Monstruos Remaster"
name: "Gongorinan"
level: "Criatura 11"
rare_03: [[Poco Común]]
alignment: ""
size: "Mediano"
trait_01: [[fiend]]
trait_02: [[qlippoth]]
trait_03: [[unholy]]
modifier: 20
perception:
  - name: "**Percepción**"
    desc: "+20; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Chthonian; telepatía 100 pies (30 m)"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +23, Atletismo: +23, Intimidación: +21, Sigilo: +21"
abilityMods: [6, 6, 7, 1, 3, 4]
sourcebook: "_PF2e_"
speed: 40 pies, climb 40 pies, fly 40 pies
ac: 31
armorclass:
  - name: CA
    desc: "31; <br> <br> __Fort__ +24, <br> __Ref__ +21, <br> __Vol__ +20"
hp: 205
health:
  - name: ""
  - name: PG
    desc: "205; __Inmunidades__  controlado,  efectos del miedo; __Resistencias__ mental 10, físico 10 (excepto hierro frio)"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Clava|+1 De golpe Clava]]"
  - name: "[[Bestiario - Glosario de habilidades/Telepatía|Telepatía 100 pies (30 m)]]"
    desc: " (aura,magical,mental) Un monstruo con telepatía puede comunicarse mentalmente con cualquier criatura en el radio indicado, si comparten un idioma. Esto no le concede ningún acceso especial a sus pensamientos, ni comunica más información de lo que haría el habla normal."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Clava"
    desc: "+24 ()\n__Daño__  2d6 + 9 Con plus *reject-tools*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Pinza"
    desc: "+23 (mágico, sacrílego)\n__Daño__  2d6 mental plus *Agarrón * 2d10 + 9 Cortante plus *Agarrón *"

  - name: "**Cuerpo a cuerpo** `pf2:1` Tentáculo"
    desc: "+23 (ágil, mágico, alcance 10 pies, sin armas, sacrílego)\n__Daño__  2d6 + 9 Con 2d6 mental"

  - name: "**Cuerpo a cuerpo** `pf2:1` Aguijón"
    desc: "+23 (mágico, sacrílego)\n__Daño__  2d6 + 9 Per plus *gongorinan-venom*"

  - name: "Conjuros ocultistas innatos"
    desc: "CD 30, ataque +22; __6ro __  _[[Conjuros/Metamorfosis maldita|Metamorfosis maldita]]_, _[[Conjuros/Petrificar|Petrificar]]_; __4ro __  _[[Conjuros/Movimiento sin restricciones|Movimiento sin restricciones (constante)]]_; __3ro __  _[[Conjuros/Uno con la piedra|Uno con la piedra (a voluntad)]]_"

  - name: "Exhibición inquietante"
    desc: "`pf2:2` (concentrar,mental,occult,visual) El gongorinan abre sus fauces para revelar las formas [[Estados/Escondido|ocultas]] allí, haciendo que los observadores se cuestionen su propio cuerpo. Todas las criaturas en una emanación de 30 pies (9 m) deben hacer una salvación de `CD 30 Voluntad`, tras la cual quedan inmunes temporalmente a Exhibiciones inquietantes posteriores durante 1 minuto.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada.\n\n**Éxito** La criatura queda [[Estados/Torpe|Torpe 1]] durante 1 asalto.\n\n**Fallo** La criatura queda [[Estados/Torpe|Torpe 2]] y [[Estados/Lentificado|Lentificada 1]] durante 1 asalto.\n\n**Fallo crítico** Como fallo, pero durante 1 minuto."

  - name: "Veneno de gongorinan"
    desc: " (veneno,polymorph) **Tirada de Salvación** `CD 30 Fortaleza`\n* * *\n\n**Etapa 1** [[Estados/Anonadado|Anonadado 1]] y aparecen signos cosméticos de convertirse en un animal, hongo o planta (1 asalto)\n\n**Etapa 2** [[Estados/Anonadado|Anonadado 2]] y [[Estados/Torpe|Torpe 2]] (1 asalto)\n\n**Etapa 3** [[Estados/Anonadado|Anonadado 4]] y [[Estados/Torpe|Torpe 4]] (1 asalto)\n\n**Etapa 4** [[Estados/Paralizado|Paralizado]] cuando los cambios afectan a todo el cuerpo (1 asalto)\n\n**Etapa 5** la víctima se transforma permanentemente en un animal, hongo o planta tanto de mente como de cuerpo como una maldición permanente y la aflicción se acaba"

  - name: "Extremidades dolorosas"
    desc: "`pf2:2`  El gongorinan da hasta cuatro Golpes contra objetivos diferentes, utilizando cada vez una extremidad diferente. Los cuatro Golpes cuentan contra su penalizador por ataque múltiple, pero este no se incrementa hasta después de realizados todos los ataques."

  - name: "Rechazar herramientas"
    desc: " (mental,occult) Una criatura impactada por la clava de un gongorinan debe tener éxito en una salvación de `CD 30 Voluntad` o [[Acciones/Soltar|Soltar]] cualquier objeto manufacturado que empuña."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Mientras que la mayoría de los qlippoths se centran en barrer de la existencia a los mortales, los gongorinans siguen un plan divergente que consiste en atraparlos en formas incapaces de entender sus acciones y de llevar a cabo ningún pecado que merezca la condena a las Fisuras Exteriores. Lo que puede parecer para algunos misericordia es un asunto de extrema necesidad para los gongorinans, que consideran que matar mortales pecaminosos es lo mismo que proporcionar munición a sus enemigos.

* * *

Mucho antes de que las criaturas conocidas como demonios llegarán a convertirse en la fuerza dominante de las Fisuras Exteriores, los qlippoths gobernaban las innumerables grietas de la Esfera Exterior. Estas criaturas hostiles son una forma de mal primordial y alienígena anterior a la vida mortal y también a la mayor parte de la vida inmortal. Desde el ascenso del pecado mortal y la expansión de la vida demoníaca asociada a él en las Fisuras Exteriores, los qlippoths han sido empujados a los confines más profundos, donde hierven de rencor ante la pérdida de su reino. Pero en lugar de oponerse directamente a los demonios, los qlippoths dirigen su enemistad al origen (el pecado mortal) y libran una guerra interminable para erradicar a todas las criaturas capaces de llevar a cabo actos pecaminosos, a fin de hacer retroceder a la marea demoníaca. Para asegurarse de que no refuerzan las filas de sus enemigos, llevan a cabo horribles transformaciones de sus objetivos, convirtiendo a sus víctimas en seres incapaces de discernir el bien del mal; esto les hace incapaces de ser juzgados por los tribunales de Farasma y por lo tanto incapaces de convertirse en infernales. La mayoría de los mortales consideran que semejante “ayuda” por parte de los qlippoths es mucho peor que cualquier destino que les espere en la otra vida.
