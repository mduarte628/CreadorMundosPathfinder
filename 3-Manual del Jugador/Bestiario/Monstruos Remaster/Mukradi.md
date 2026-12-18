---
title: "Mukradi"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.WPNvmOAUxmBISzF9" 
tags:
  - pf2e/creature/type/beast
  - pf2eMonster
  - pf2e/creature/level/15
  - remaster
statblock: inline
name: "Mukradi"
level: 15
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/bestial/invertebrate/mukradi.webp| ]]
source: "Monstruos Remaster"
name: "Mukradi"
level: "Criatura 15"

alignment: ""
size: "Gargantuesco"
trait_01: [[Bestia]]
modifier: 24
perception:
  - name: "**Percepción**"
    desc: "+24; Visión en la oscuridad, Sentido de la vibración (Impreciso) 60 pies"
languages:
  - name: "**Idiomas**"
    desc:  ""
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +32"
abilityMods: [9, 0, 7, -3, 3, 0]
sourcebook: "_PF2e_"
speed: 60 pies, burrow 60 pies, climb 60 pies
ac: 37
armorclass:
  - name: CA
    desc: "37 visión periférica total; <br> <br> __Fort__ +32, <br> __Ref__ +23, <br> __Vol__ +26"
hp: 300
health:
  - name: ""
  - name: PG
    desc: "300; __Resistencias__ ácido 20, electricidad 20, fuego 20"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Sentido de la vibración|sentido de la vibración (impreciso) 60 pies (18 m)]]"
    desc: "  El sentido de la vibración permite un monstruo notar las vibraciones que causa el movimiento a través de una superficie sólida. Suele ser un sentido impreciso con un alcance limitado (que se indica en la aptitud). El sentido de la vibración solo funciona si el monstruo está en la misma superficie que el sujeto, y solo si este se está moviendo por la superficie (o excavando a través de ella)."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Visión periférica total|Visión periférica total]]"
    desc: "  Este monstruo puede ver en todas direcciones de forma simultánea, y por lo tanto no puede ser flanqueado."

  - name: "Anatomía segmentada"
    desc: "`pf2:0`  **Desencadenante** El mukradi quedaría [[Estados/Aturdido|Aturdido]], [[Estados/Confundido|Confundido]], [[Estados/Lentificado|Lentificado]] o [[Estados/Paralizado|Paralizado]]\n* * *\n\n**Efecto** El mukradi confina el efecto debilitante a una cierta parte de su sistema nervioso, ignorándolo pero haciendo que una de sus mandíbulas, a su elección, quede inutilizada mientras dura. Dicha mandíbula no se puede utilizar para dar un Golpe ni para Exhalar energía durante ese tiempo. Esta aptitud no se puede utilizar si todas las cabezas del mukradi están inutilizadas."

  - name: "Rabia escupidora"
    desc: "`pf2:r`  **Desencadenante** Una criatura asesta un impacto crítico al mukradi\n* * *\n\n**Efecto** El Exhalar energía del mukradi se recarga y puede utilizar Exhalar energía de inmediato como parte de esta reacción. No puede utilizar esta reacción de nuevo hasta que recarga Exhalar energía de forma natural."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas ácidas"
    desc: "+32 (mágico, alcance 20 pies)\n__Daño__  2d12 + 17 Per 3d6 acid"

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas flamígeras"
    desc: "+32 (mágico, alcance 20 pies)\n__Daño__  2d12 + 17 Per 3d6 fire"

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas electrizantes"
    desc: "+32 (mágico, alcance 20 pies)\n__Daño__  2d12 + 17 Per 3d6 electricity"

  - name: "**Cuerpo a cuerpo** `pf2:1` Pata"
    desc: "+32 (ágil, mágico, alcance 15 pies)\n__Daño__  2d10 + 17 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Coletazo"
    desc: "+32 (mágico, alcance 30 pies)\n__Daño__  3d10 + 17 Cortante plus *Derribo*"

  - name: "Exhalar energía"
    desc: "`pf2:2` (primal) El mukradi exhala una explosión de energía a partir de una de sus tres cabezas; cada criatura en el área debe hacer una salvación básica de `CD 36 Reflejos`.\n\nEl mukradi no puede Exhalar energía de nuevo durante 1d4 asaltos.\n\n*   **Mandíbulas ácidas** (ácido) línea de ácido de 60 pies (18 m) y 10 pies (3 m) de anchura que inflige 16d6 daño por ácido.\n*   **Mandíbulas flamígeras** (fuego) cono de fuego de 60 pies (18 m) que inflige 16d6 daño por fuego.\n*   **Mandíbulas electrizantes** (electricidad) línea de electricidad de 120 pies (36 m) que inflige 16d6 daño por electricidad."

  - name: "Despedazar"
    desc: "`pf2:2`  El mukradi da dos Golpes con diferentes mandíbulas contra el mismo objetivo. Si ambos aciertan, el objetivo sufre 2d12+13 daño cortante adicional, con una salvación `CD 36 Fortaleza`. Con un fallo crítico, la criatura es despedazada y muere.\n\nEl penalizador al ataque múltiple del mukradi solo se incrementa después de haberse llevado a cabo todos los ataques."

  - name: "Sacudirse"
    desc: "`pf2:2`  El mukradi da un Golpe contra cada criatura a su alcance. Puede dar uno de dichos Golpes con cada una de sus mandíbulas, otro con la cola y el resto con las patas. Cada ataque sufre un penalizador -2 por circunstancia y cuenta para el penalizador al ataque múltiple del mukradi, pero este no se incrementa hasta que no se han llevado a cabo todos los ataques."

  - name: "[[Bestiario - Glosario de habilidades/Pisotear|Pisotear]]"
    desc: "`pf2:3`  Enorme o menor, pata, `CD 36 Reflejos`\n* * *\n\nEl monstruo da una Zancada hasta el doble de su Velocidad y puede atravesar el espacio de las criaturas del tamaño indicado, Pisoteando a cualquier criatura en cuyo espacio entra. El monstruo tan solo puede Pisotear a la misma criatura una vez en un solo uso de Pisotear. El monstruo inflige el daño del Golpe indicado, pero las criaturas pisoteadas pueden hacer una salvación básica de Reflejos con la CD indicada (sin daño con un éxito crítico, mitad de daño con un éxito y doble daño con un fallo crítico)."

  - name: "[[Bestiario - Glosario de habilidades/Derribo|Derribo]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Derribo en su entrada de daño\n* * *\n\n**Efecto** El monstruo trata de [[Actions/trip|trip]]{derribar} a la criatura como acción gratuita. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura."
 
```



Las temibles criaturas parecidas a ciempiés llamadas mukradis son depredadores de tres cabezas con un devastador arsenal de formas de matar, quemar y desmembrar. Se dice que existe una versión de mukradi que vive en las Tierras Oscuras, que esas variantes tienen las escamas negras y que todas sus cabezas escupen una pasta negra y ácida que se anima antes de ser reabsorbida por los mukradis.
