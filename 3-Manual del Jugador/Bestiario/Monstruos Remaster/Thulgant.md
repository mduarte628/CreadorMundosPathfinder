---
title: "Thulgant"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.VRAdtZFJLGed3pmU" 
tags:
  - pf2e/creature/type/fiend
  - pf2e/creature/type/qlippoth
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/18
  - remaster
statblock: inline
name: "Thulgant"
level: 18
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fiendish/thulgant.webp| ]]
source: "Monstruos Remaster"
name: "Thulgant"
level: "Criatura 18"
rare_03: [[Poco Común]]
alignment: ""
size: "Grande"
trait_01: [[fiend]]
trait_02: [[qlippoth]]
trait_03: [[unholy]]
modifier: 30
perception:
  - name: "**Percepción**"
    desc: "+30; Visión en la oscuridad, Visión verdadera"
languages:
  - name: "**Idiomas**"
    desc:  "Chthonian; telepatía 100 pies (30 m)"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +32, Atletismo: +35, Ocultismo: +33, Sigilo: +32"
abilityMods: [9, 6, 6, 5, 6, 9]
sourcebook: "_PF2e_"
speed: 30 pies, climb 30 pies, fly 50 pies
ac: 42
armorclass:
  - name: CA
    desc: "42; <br> <br> __Fort__ +30, <br> __Ref__ +28, <br> __Vol__ +32"
hp: 305
health:
  - name: ""
  - name: PG
    desc: "305, curación rápida 10; __Inmunidades__  controlado,  efectos del miedo; __Resistencias__ mental 15, físico 15 (excepto hierro frio)"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Telepatía|Telepatía 100 pies (30 m)]]"
    desc: " (aura,magical,mental) Un monstruo con telepatía puede comunicarse mentalmente con cualquier criatura en el radio indicado, si comparten un idioma. Esto no le concede ningún acceso especial a sus pensamientos, ni comunica más información de lo que haría el habla normal."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Curación rápida|Curación rápida 10]]"
    desc: "  Un monstruo con esta aptitud recupera la cantidad indicada de Puntos de Golpe cada asalto al inicio de su turno."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Aguijón"
    desc: "+35 (alcance 10 pies, sacrílego)\n__Daño__  3d12 + 17 Per plus *thulgant-venom* 4d6 mental plus *thulgant-venom*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Tentáculo"
    desc: "+35 (ágil, mágico, alcance 10 pies, sin armas, sacrílego)\n__Daño__  3d8 + 17 Con plus *Agarrón * 3d6 acid plus *Agarrón *"

  - name: "Conjuros ocultistas innatos"
    desc: "CD 40, ataque +32; __9ro __  _[[Conjuros/Calamidad fantasmal|Calamidad fantasmal]]_, _[[Conjuros/Petrificar|Petrificar (x3)]]_; __8ro __  _[[Conjuros/Decreto divino|Decreto divino]]_, _[[Conjuros/Dilema|Dilema]]_, _[[Conjuros/Disipar magia|Disipar magia]]_, _[[Conjuros/Dolor fantasmal|Dolor fantasmal (x3)]]_; __7ro __  _[[Conjuros/Teletransporte interplanario|Teletransporte interplanario]]_; __6ro __  _[[Conjuros/Visión verdadera|Visión verdadera (constante)]]_; __4ro __  _[[Conjuros/Movimiento sin restricciones|Movimiento sin restricciones (constante)]]_\n__Cantrips__  __(9ro)__ _[[Conjuros/Atontar|Atontar]]_, _[[Conjuros/Detectar magia|Detectar magia]]_"

  - name: "Rituals"
    desc: "_Cautiverio_"

  - name: "Cazador de demonios"
    desc: "`pf2:1` (occult) El thulgant hace que un demonio a 30 pies (9 m) o menos sufra el efecto de su vulnerabilidad pecaminosa."

  - name: "[[Bestiario - Glosario de habilidades/Constreñir mayor|Constreñir mayor]]"
    desc: "`pf2:1`  2d6+17 contundente y 1d6 ácido, `CD 40 Fortaleza`\n* * *\n\nEl monstruo inflige la cantidad indicada de daño a cualquier número de criaturas [[Estados/Agarrado|Agarradas]] o [[Estados/Neutralizado|Neutralizadas]] por él. Cada una de dichas criaturas puede hacer una salvación básica de Fortaleza con la CD indicada. Una criatura que falla esta salvación queda [[Estados/Inconsciente|Inconsciente]] y la que tiene éxito queda a continuación temporalmente inmune a quedar inconsciente debido a Constreñir mayor durante 1 minuto."

  - name: "Aguijón desgarrador de mentes"
    desc: "`pf2:1` (virulent) **Requisito** El thulgant acierta al mismo enemigo con dos Golpes de aguijón consecutivos en el mismo asalto\n* * *\n\n**Efecto** El thulgant inflige 3d12+17 daño mental al enemigo. Si el enemigo es afectado por el veneno de thulgant, dicho veneno obtiene el rasgo virulento."

  - name: "Exhibición aturdidora"
    desc: "`pf2:2` (concentrar,emoción,fear,incapacitation,mental,occult,visual) El thulgant se alza sobre sus extremidades crispadas y presenta sus numerosos tentáculos y aguijones en una exhibición espantosa y horripilante. Todas las criaturas en una emanación de 30 pies (9 m) deben hacer una salvación de `CD 40 Voluntad`, tras la cual quedan inmunes temporalmente a Exhibiciones aturdidoras posteriores durante 1 minuto.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada.\n\n**Éxito** La criatura queda [[Estados/Aturdido|Aturdida 1]].\n\n**Fallo** La criatura queda [[Estados/Aturdido|Aturdida 4]].\n\n**Fallo crítico** La criatura queda [[Estados/Aturdido|Aturdida 8]]."

  - name: "Veneno de thulgant"
    desc: " (veneno) **Tirada de Salvación** `CD 40 Fortaleza`\n* * *\n\n**Duración máxima** 6 asaltos\n\n**Etapa 1** 3d6 daño por veneno y la víctima sufre uno de los siguientes estados al azar: [[Estados/Torpe|Torpe 1]], [[Estados/Debilitado|Debilitado 1]], or [[Estados/Anonadado|Anonadado 1]] (1 asalto)\n\n**Etapa 2** 6d6 daño por veneno y la víctima sufre dos de los siguientes estados al azar: [[Estados/Torpe|Torpe 2]], [[Estados/Debilitado|Debilitado 2]], or [[Estados/Anonadado|Anonadado 2]] (1 round)\n\n**Etapa 3** 9d6 daño por veneno y la víctima sufre tres de los siguientes estados al azar: [[Estados/Torpe|Torpe 3]], [[Estados/Debilitado|Debilitado 3]], and [[Estados/Anonadado|Anonadado 3]] (1 round)"

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Los thulgants son qlippoths poderosos e inteligentes, creados a partir de los frenesís caníbales de los augnagars. Aunque se pasan la mayor parte del tiempo cazando y combatiendo a los demonios por el control de las Fisuras Exteriores, tienen una gran variedad de distracciones, como mantener galerías de mortales petrificados o construir enormes guaridas parecidas a colmenas llenas de esbirros esclavizados. Cada uno es una horrible maraña de extremidades, con patas de araña, tentáculos retorcidos que surgen de la parte superior de su cabeza y tres aguijones parecidos a los de un escorpión.

* * *

Mucho antes de que las criaturas conocidas como demonios llegarán a convertirse en la fuerza dominante de las Fisuras Exteriores, los qlippoths gobernaban las innumerables grietas de la Esfera Exterior. Estas criaturas hostiles son una forma de mal primordial y alienígena anterior a la vida mortal y también a la mayor parte de la vida inmortal. Desde el ascenso del pecado mortal y la expansión de la vida demoníaca asociada a él en las Fisuras Exteriores, los qlippoths han sido empujados a los confines más profundos, donde hierven de rencor ante la pérdida de su reino. Pero en lugar de oponerse directamente a los demonios, los qlippoths dirigen su enemistad al origen (el pecado mortal) y libran una guerra interminable para erradicar a todas las criaturas capaces de llevar a cabo actos pecaminosos, a fin de hacer retroceder a la marea demoníaca. Para asegurarse de que no refuerzan las filas de sus enemigos, llevan a cabo horribles transformaciones de sus objetivos, convirtiendo a sus víctimas en seres incapaces de discernir el bien del mal; esto les hace incapaces de ser juzgados por los tribunales de Farasma y por lo tanto incapaces de convertirse en infernales. La mayoría de los mortales consideran que semejante “ayuda” por parte de los qlippoths es mucho peor que cualquier destino que les espere en la otra vida.
