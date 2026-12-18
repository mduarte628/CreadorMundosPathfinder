---
title: "Hombre rata"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.sKAENYpQEAAYWs3w" 
tags:
  - pf2e/creature/type/beast
  - pf2e/creature/type/human
  - pf2e/creature/type/humanoid
  - pf2e/creature/type/werecreature
  - pf2eMonster
  - pf2e/creature/level/2
  - remaster
statblock: inline
name: "Hombre rata"
level: 2
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/humanoid/werecreature/wererat.webp| ]]
source: "Monstruos Remaster"
name: "Hombre rata"
level: "Criatura 2"

alignment: ""
size: "Mediano"
trait_01: [[Bestia]]
trait_02: [[Humano]]
trait_03: [[Humanoide]]
trait_04: [[werecreature]]
modifier: 8
perception:
  - name: "**Percepción**"
    desc: "+8; Visión en la penumbra, Olfato (Impreciso) 30 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Común; empatía con las ratas"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +8, Atletismo: +6, Engaño: +5, Sociedad: +4, Sigilo: +8"
abilityMods: [2, 4, 2, 0, 2, 1]
sourcebook: "_PF2e_"
speed: 25 pies
ac: 19
armorclass:
  - name: CA
    desc: "19; <br> <br> __Fort__ +6, <br> __Ref__ +10, <br> __Vol__ +8"
hp: 45
health:
  - name: ""
  - name: PG
    desc: "45; __Debilidades__ plata 5"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Ballesta de mano|Ballesta de mano]], [[Equipamiento/Espada corta|Espada corta]], [[Equipamiento/Armadura de cuero|Armadura de cuero]], 20x [[Equipamiento/Virotes|Virotes]]"
  - name: "[[Glosario - Habilidades de familiares/(Licántropo) Empatía animal|Empatía con las ratas]]"
    desc: "  El hombre rata se puede comunicar con los roedores.\n* * *\n\nEl licántropo puede formular preguntas, recibir respuestas y usar la habilidad Diplomacia con animales de su tipo general."

abilities_mid:
  - name: ""
  - name: "Esquiva ágil"
    desc: "`pf2:r`  **Desencadenante** Una criatura designa como objetivo al hombre rata con un ataque y este puede ver al atacante\n* * *\n\n**Efecto** El hombre rata obtiene un bonificador +2 por circunstancia a su CA contra el ataque desencadenante."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Espada corta"
    desc: "+10 (ágil, sutil, versátil cor)\n__Daño__  1d6 + 4 Per"

  - name: "**A distancia** `pf2:1` Hand Crossbow"
    desc: "+10 (recarga 1)\n__Daño__  1d6 Per"

  - name: "[[Glosario - Habilidades de familiares/(Licántropo) Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,polymorph,primal) *   **Humano**\n    *   **Cuerpo a cuerpo** puño +10 **Daño** 1d4+2 contundente\n*   **Rata**\n    *   **Tamaño** pequeña\n    *   **Velocidad** 30 pies (9 m), trepar 10 pies (3 m)\n* * *\n\nEl licántropo cambia a su forma humanoide, híbrida o animal. Cada forma tiene una apariencia específica y persistente. La forma natural de un licántropo verdadero es su forma híbrida.\n\nEn forma humanoide, el licántropo utiliza su tamaño humanoide original, pierde sus Golpes de mandíbulas y garras y obtiene un Golpe de puño cuerpo a cuerpo que inflige tanto daño contundente como el daño cortante infligido por su garra.\n\nEn forma animal, su Velocidad y su tamaño cambian a los del animal, obtiene cualquier efecto del Golpe específico del animal que aún no tiene (como por ejemplo Agarrón) y pierde sus Golpes con arma.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "[[Glosario - Habilidades de familiares/(Licántropo) Maldición de la licantropía|Maldición del hombre rata]]"
    desc: " (curse,primal) Esta maldición afecta solo a los humanoides.\n* * *\n\n**Tirada de Salvación** `CD 15 Fortaleza`\n\nCada luna llena, la criatura maldita debe tener éxito en otra salvación de Fortaleza o convertirse en el mismo tipo de licántropo hasta el amanecer.\n\nLa criatura está bajo el control del DJ y causa estragos durante la mitad de la noche antes de quedar inconsciente hasta el amanecer"

  - name: "[[Glosario - Habilidades de familiares/(Licántropo) Frenesí lunar|Frenesí lunar]]"
    desc: " (polymorph,primal) Cuando hay luna llena en el cielo nocturno, el licántropo debe adoptar su forma híbrida, no puede luego cambiar de forma, queda de una categoría de tamaño más grande, aumenta su alcance en 5 pies (1,5 m) y aumenta en 2 el daño de sus fauces.\n\nCuando la luna desaparece o sale el sol, el licántropo regresa a su forma humanoide y queda [[Estados/Fatigado|Fatigado]] durante 2d4 horas.\n\n[[Efectos de Bestiario/Efecto_ Frenesí lunar|Efecto: Frenesí lunar]]"

  - name: "Ataque furtivo"
    desc: "  El hombre rata inflige 1d6 daño de precisión adicional a las criaturas [[Estados/Desprevenido|Desprevenidas]]."
 
```



Los hombres rata suelen ser egoístas, oportunistas, avariciosos y paranoicos como resultado de su maldición. Dado que suelen vivir en áreas metropolitanas donde pueden ocultarse a plena vista, prácticamente cualquier urbanita podría ser un hombre rata disfrazado, desde el discreto tendero hasta la mente maestra criminal de la ciudad. El bullicio de la multitud y los incontables agujeros de las paredes hacen que los guetos y los barrios de chabolas sean los hogares predilectos de los hombres rata, especialmente puesto que en estos barrios pobres pueden matar por avaricia o por miedo sin despertar demasiado el interés de las autoridades. En algunas ciudades, los hombres rata dirigen cofradías enteras de ladrones o montajes de crimen organizado, y ser miembro requiere someterse voluntariamente al mordisco maldito de un hombre rata. Los hombres rata tienen una apariencia muy similar a la de los rátidos cuando están en forma híbrida, salvo posibles diferencias de tamaño, pero los rátidos les detestan.

* * *

Los licántropos son humanoides condenados a transformarse en animales y en híbridos de animal y humanoide bajo la luz de la luna llena. Estas criaturas cambiaformas son el resultado de una maldición primigenia ancestral que pueden, a su vez, transmitir a través de sus mordiscos. Su aptitud para acechar sin llamar la atención tanto en las tierras vírgenes como entre las personas, combinada con lo contagioso de su estado, hace que los licántropos sean una causa perenne de sospecha y de pánico.
