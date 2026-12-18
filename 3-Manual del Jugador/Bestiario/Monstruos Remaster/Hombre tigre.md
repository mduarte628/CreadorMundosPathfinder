---
title: "Hombre tigre"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.1KyxDMaQOrEXjtww" 
tags:
  - pf2e/creature/type/beast
  - pf2e/creature/type/human
  - pf2e/creature/type/humanoid
  - pf2e/creature/type/werecreature
  - pf2eMonster
  - pf2e/creature/level/4
  - remaster
statblock: inline
name: "Hombre tigre"
level: 4
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/humanoid/werecreature/weretiger.webp| ]]
source: "Monstruos Remaster"
name: "Hombre tigre"
level: "Criatura 4"

alignment: ""
size: "Grande"
trait_01: [[Bestia]]
trait_02: [[Humano]]
trait_03: [[Humanoide]]
trait_04: [[werecreature]]
modifier: 11
perception:
  - name: "**Percepción**"
    desc: "+11; Visión en la penumbra, Olfato (Impreciso) 30 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Común; Empatía con los tigres"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +11, Atletismo: +12, Engaño: +7, Sociedad: +10, Sigilo: +11"
abilityMods: [4, 3, 3, 0, 3, -1]
sourcebook: "_PF2e_"
speed: 25 pies
ac: 21
armorclass:
  - name: CA
    desc: "21; <br> <br> __Fort__ +11, <br> __Ref__ +13, <br> __Vol__ +9"
hp: 75
health:
  - name: ""
  - name: PG
    desc: "75; __Debilidades__ plata 5"
abilities_top:
  - name: ""

  - name: "[[Glosario - Habilidades de familiares/(Licántropo) Empatía animal|empatía con los tigres]]"
    desc: "  El hombre tigre se puede comunicar con los felinos\n* * *\n\nEl licántropo puede formular preguntas, recibir respuestas y usar la habilidad Diplomacia con animales de su tipo general."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Ataque de oportunidad]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

attacks:
  - name: ""

  - name: "[[Glosario - Habilidades de familiares/(Licántropo) Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,polymorph,primal) *   **Humano**\n    *   **Cuerpo a cuerpo** puño +14 **Daño** 1d4+7\n*   **Tigre**\n    *   **Velocidad** 30 pies (9 m)\n* * *\n\nEl licántropo cambia a su forma humanoide, híbrida o animal. Cada forma tiene una apariencia específica y persistente. La forma natural de un licántropo verdadero es su forma híbrida.\n\nEn forma humanoide, el licántropo utiliza su tamaño humanoide original, pierde sus Golpes de mandíbulas y garras y obtiene un Golpe de puño cuerpo a cuerpo que inflige tanto daño contundente como el daño cortante infligido por su garra.\n\nEn forma animal, su Velocidad y su tamaño cambian a los del animal, obtiene cualquier efecto del Golpe específico del animal que aún no tiene (como por ejemplo Agarrón) y pierde sus Golpes con arma.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "[[Glosario - Habilidades de familiares/(Licántropo) Maldición de la licantropía|Maldición del hombre tigre]]"
    desc: " (curse,primal) Esta maldición afecta solo a los humanoides.\n* * *\n\n**Tirada de Salvación** `CD 21 Fortaleza`\n\nCada luna llena, la criatura maldita debe tener éxito en otra salvación de Fortaleza o convertirse en el mismo tipo de licántropo hasta el amanecer.\n\nLa criatura está bajo el control del DJ y causa estragos durante la mitad de la noche antes de quedar inconsciente hasta el amanecer"

  - name: "[[Glosario - Habilidades de familiares/(Licántropo) Frenesí lunar|Frenesí lunar]]"
    desc: " (polymorph,primal) Cuando hay luna llena en el cielo nocturno, el licántropo debe adoptar su forma híbrida, no puede luego cambiar de forma, queda de una categoría de tamaño más grande, aumenta su alcance en 5 pies (1,5 m) y aumenta en 2 el daño de sus fauces.\n\nCuando la luna desaparece o sale el sol, el licántropo regresa a su forma humanoide y queda [[Estados/Fatigado|Fatigado]] durante 2d4 horas.\n\n[[Efectos de Bestiario/Efecto_ Frenesí lunar|Efecto: Frenesí lunar]]"

  - name: "Abalanzarse"
    desc: "`pf2:1`  El hombre tigre da una Zancada y un Golpe al final de dicho movimiento. Si empieza esta acción [[Estados/Escondido|Escondido]], permanece escondido hasta después de asestar el Golpe."

  - name: "[[Bestiario - Glosario de habilidades/Rasgadura|Rasgadura]]"
    desc: "`pf2:1`  Garra\n* * *\n\nUna entrada de Rasgadura indica un Golpe del que dispone el monstruo.\n\n**Requisitos** El monstruo acierta al mismo enemigo con dos Golpes consecutivos del tipo indicado en el mismo asalto\n* * *\n\n**Efecto** El monstruo inflige de nuevo automáticamente el daño de dicho Golpe al enemigo."

  - name: "Forcejear"
    desc: "`pf2:1`  El hombre tigre realiza un Golpe con garra contra una criatura a la que está [[Estados/Agarrado|Agarrando]]. Si el ataque impacta, esa criatura queda [[Estados/Tumbado|Derribada]]."
 
```



Estos feroces licántropos acechan a sus presas con la astucia y la habilidad de un auténtico depredador alfa. Los hombres tigre suelen considerar a todo ser vivo como una comida en potencia. Poderosos cazadores nocturnos con excelentes sentidos que les ayudan a emboscar a sus presas, se adaptan a una amplia gama de entornos. Sin embargo, los que viven en ciudades densamente pobladas (potencialmente como cortesanos, asesinos o maestres gremiales) a menudo luchan para suprimir sus instintos asesinos, y se ven abrumados por el impulso de cazar.

* * *

Los licántropos son humanoides condenados a transformarse en animales y en híbridos de humanoide y animal bajo la luz de la luna llena. Estas criaturas cambiaformas son el resultado de una ancestral maldición primigenia que pueden, a su vez, transmitir a través de sus propios mordiscos. Su capacidad de acechar sin llamar la atención tanto en la Naturaleza como en asentamientos humanoides, combinado con el carácter contagioso de su aflicción, hace de los licántropos una causa perenne de sospecha y pánico. Aunque el nombre ‘licántropo’ deriva de ‘hombre lobo’, ha pasado a usarse para toda esta clase de cambiaformas animales.
