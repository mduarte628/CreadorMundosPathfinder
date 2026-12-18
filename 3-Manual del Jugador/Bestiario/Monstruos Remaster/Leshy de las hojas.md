---
title: "Leshy de las hojas"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.XFy0KKWrOLiimdbQ" 
tags:
  - pf2e/creature/type/leshy
  - pf2e/creature/type/plant
  - pf2eMonster
  - pf2e/creature/level/0
  - remaster
statblock: inline
name: "Leshy de las hojas"
level: 0
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/plant/leshy/leaf-leshy.webp| ]]
source: "Monstruos Remaster"
name: "Leshy de las hojas"
level: "Criatura 0"

alignment: ""
size: "Pequeño"
trait_01: [[leshy]]
trait_02: [[Planta]]
modifier: 4
perception:
  - name: "**Percepción**"
    desc: "+4; Visión en la penumbra"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Fey; hablar con las plantas (sólo árboles)"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +4, Naturaleza: +4, Sigilo: +4"
abilityMods: [-1, 2, 2, -2, 2, 1]
sourcebook: "_PF2e_"
speed: 25 pies
ac: 18
armorclass:
  - name: CA
    desc: "18; <br> <br> __Fort__ +6, <br> __Ref__ +6, <br> __Vol__ +4"
hp: 15
health:
  - name: ""
  - name: PG
    desc: "15; __Debilidades__ fuego 2"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Lanza larga|Lanza larga]]"
  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "Estallido de vegetación"
    desc: " (healing,primal,vitality) Cuando un leshy de las hojas muere, un estallido de energía primigenia brota de su cuerpo, restableciendo 1d4 Puntos de Golpe a todas las criaturas planta en una emanación de 30 pies (9 m). Esa área se llena de pimpollos de árbol y pasa a ser terreno difícil.\n\nSi el terreno no es un entorno viable para esos árboles, se marchitan al cabo de 24 horas."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Lanza larga"
    desc: "+3 (alcance 10 pies)\n__Daño__  1d8 - 1 Per"

  - name: "**A distancia** `pf2:1` Seedpod"
    desc: "+6 ()\n__Daño__  1d6 Con plus *deafening-blow*"

  - name: "Conjuros primigenios innatos"
    desc: "CD 14, ataque +6; __3ro __  _[[Conjuros/Hablar con las plantas|Hablar con las plantas (constante, sólo árboles)]]_"

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,polymorph,primal) El leshy de las hojas se transforma en un árbol Pequeño. Por lo demás, esta aptitud tiene los mismos efectos que [[Conjuros/Uno con las plantas|Uno con las plantas]].\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Impacto ensordecedor"
    desc: "  Cuando un leshy de las hojas impacta con un Golpe de vaina de semillas, el objetivo debe hacer una salvación de `CD 16 Fortaleza`.\n* * *\n\n**Éxito crítico** El objetivo no se ve afectado y queda temporalmente inmune durante 24 horas.\n\n**Éxito** El objetivo no se ve afectado.\n\n**Fallo** El objetivo está [[Estados/Ensordecido|Ensordecido]] durante 1 asalto.\n\n**Fallo crítico** El objetivo está ensordecido durante 1 minuto."

  - name: "Planear"
    desc: "`pf2:1` (move) El leshy planea suavemente a través del aire, moviéndose 5 pies (1,5 m) hacia el suelo y hasta 25 pies (7,5 m) horizontalmente. Mientras el leshy invierta por lo menos 1 acción en planear cada asalto, permanece en el aire al final de cada turno. A efectos de determinar el daño debido a caídas, un leshy de las hojas siempre se considera que ha caído 20 pies (6 m) menos de lo que realmente ha caído."
 
```



Los leshys de las hojas son diminutos protectores de los bosques, ataviados con armaduras hechas de piñas y gorros de frutas, flores u hojas. Les gustan las batallas simuladas, pero en las de verdad actúan con cautela.

* * *

Los leshys son criaturas vegetales inteligentes que vigilan zonas de Naturaleza primigenia o poder terrestre. Fueron creados originalmente por hadas de gran poder y se manifiestan cuando un hábil practicante de la magia primigenia (normalmente un druida) combina un espíritu natural con un cuerpo cultivado cuidadosamente a partir de la vegetación local. Los ritos y materiales necesarios para crear un leshy dependen de su tipo. Normalmente cobran vida en una zona de gran importancia natural, como una arboleda de arborales, un círculo druídico, un anillo de hadas o una gran maravilla natural.
