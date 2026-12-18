---
title: "Diablillo"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.SwBCGjsZVKpQCpan" 
tags:
  - pf2e/creature/type/fiend
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/1
  - remaster
statblock: inline
name: "Diablillo"
level: 1
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fiendish/devil/imp.webp| ]]
source: "Monstruos Remaster"
name: "Diablillo"
level: "Criatura 1"

alignment: ""
size: "Menudo"
trait_01: [[fiend]]
trait_02: [[unholy]]
modifier: 7
perception:
  - name: "**Percepción**"
    desc: "+7; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Diabolic, Chthonian, Daemonic; telepatía (toque)"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +7, Arcanos: +6, Engaño: +7, Religión: +5"
abilityMods: [-1, 4, 0, 1, 2, 2]
sourcebook: "_PF2e_"
speed: 20 pies, fly 30 pies
ac: 17
armorclass:
  - name: CA
    desc: "17; <br> <br> __Fort__ +5, <br> __Ref__ +9, <br> __Vol__ +7"
hp: 15
health:
  - name: ""
  - name: PG
    desc: "15; __Debilidades__ sagrado 3; __Resistencias__ veneno 3"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Telepatía|Telepatía (toque)]]"
    desc: " (aura,magical,mental) Un monstruo con telepatía puede comunicarse mentalmente con cualquier criatura en el radio indicado, si comparten un idioma. Esto no le concede ningún acceso especial a sus pensamientos, ni comunica más información de lo que haría el habla normal."

abilities_mid:
  - name: ""
attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Aguijón"
    desc: "+9 (ágil, sutil, mágico, alcance 0 pies, sacrílego)\n__Daño__  1d4 - 1 Per plus *imp-venom*"

  - name: "Conjuros divinos innatos"
    desc: "CD 17, ataque +9; __4ro __  _[[Conjuros/Leer augurios|Leer augurios]]_; __2ro __  _[[Conjuros/Invisibilidad|Invisibilidad (a voluntad, solo a sí mismo)]]_; __1ro __  _[[Conjuros/Hechizar|Hechizar]]_\n__Cantrips__  __(1ro)__ _[[Conjuros/Detectar magia|Detectar magia]]_"

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,polymorph) El diablillo adopta la apariencia de un animal Mediano o más pequeño. Mientras está transformado, pierde sus sentidos normales, sus conjuros innatos y sus acciones especiales, pero por lo demás no cambia sus estadísticas y sigue pudiendo hablar y usar la telepatía. También obtiene cualquier sentido especial del animal y cualquier Velocidad del mismo.\n\nEsto no cambia los modificadores al ataque y al daño de sus Golpes, pero podría cambiar el tipo de daño que estos infligen (dependiendo del tipo de ataques de que dispone el animal) e impide que exponga a las criaturas al veneno de diablillo.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Curación infernal"
    desc: "`pf2:1` (concentrar,divine,healing,vitality) **Frecuencia** una vez por asalto\n* * *\n\n**Efecto** El diablillo recupera 1d6 Puntos de Golpe."

  - name: "Tentación infernal"
    desc: "`pf2:1` (concentrar,divine,fortune,unholy) **Frecuencia** una vez al día\n* * *\n\n**Efecto** El diablillo ofrece un trato a alguien que no es un infernal y que está a 15 pies (4,5 m) o menos, concediéndole un don de buena suerte que la criatura debe aceptar voluntariamente y que dura 1 hora una vez aceptado.\n\nUna vez durante la hora, la criatura puede hacer dos veces una tirada de ataque o de salvación y utilizar el resultado más alto. Si la criatura muere mientras el don está activo, el diablillo decide a dónde viaja el alma de la misma. Esto suele vincularla para toda la eternidad al Plano natal del diablillo y la criatura queda incapaz de ser alzada o resucitada excepto por el ritual [[Conjuros/Deseo|Deseo]] u otra magia similar."

  - name: "Veneno de diablillo"
    desc: " (veneno) **Tirada de Salvación** `CD 16 Fortaleza`\n* * *\n\n**Duración máxima** 6 asaltos\n\n**Etapa 1** 1d6 veneno y [[Estados/Torpe|Torpe 1]] (1 asalto)\n\n**Etapa 2** 1d6 veneno, torpe 1 y [[Estados/Lentificado|Lentificado 1]] (1 asalto)"
 
```



Los diablillos son infiltradores y corruptores infernales que, a pesar de su diminuta estatura, son más que capaces de influenciar sutilmente a un individuo de voluntad débil para que, a lo largo del tiempo, lleve a cabo actos cada vez más malignos. A menudo, un diablillo aceptará servir a un mortal actuando dócil y lealmente en un complot a largo plazo para acabar con su amo muerto o su alma, condenada. Los diablillos nacen directamente de los propios Planos Exteriores, en lugar de a partir de almas mortales, y por lo tanto están fuera de las jerarquías infernales, lo que les concede libertad para dedicarse a sus especialidades. A pesar de medir tan solo 2 pies (60 cm), pueden ser combatientes feroces, volando fuera de alcance y haciéndose invisibles si la situación se les vuelve en contra.
