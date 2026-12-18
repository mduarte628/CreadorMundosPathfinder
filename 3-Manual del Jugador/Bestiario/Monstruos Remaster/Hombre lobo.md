---
title: "Hombre lobo"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.39ceVLoQ4BKXwaGA" 
tags:
  - pf2e/creature/type/beast
  - pf2e/creature/type/human
  - pf2e/creature/type/humanoid
  - pf2e/creature/type/werecreature
  - pf2eMonster
  - pf2e/creature/level/3
  - remaster
statblock: inline
name: "Hombre lobo"
level: 3
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/humanoid/werecreature/werewolf.webp| ]]
source: "Monstruos Remaster"
name: "Hombre lobo"
level: "Criatura 3"

alignment: ""
size: "Mediano"
trait_01: [[Bestia]]
trait_02: [[Humano]]
trait_03: [[Humanoide]]
trait_04: [[werecreature]]
modifier: 9
perception:
  - name: "**Percepción**"
    desc: "+9; Visión en la penumbra, Olfato (Impreciso) 30 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Común; empatía con los lobos"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +7, Atletismo: +9, Supervivencia: +10"
abilityMods: [4, 2, 2, -1, 2, 1]
sourcebook: "_PF2e_"
speed: 25 pies
ac: 17
armorclass:
  - name: CA
    desc: "17; <br> <br> __Fort__ +11, <br> __Ref__ +9, <br> __Vol__ +7"
hp: 63
health:
  - name: ""
  - name: PG
    desc: "63; __Debilidades__ plata 5"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Hacha de batalla|Hacha de batalla]], [[Equipamiento/Arco corto compuesto|Arco corto compuesto]], [[Equipamiento/Armadura de cuero tachonado|Armadura de cuero tachonado]], 20x [[Equipamiento/Flechas|Flechas]]"
  - name: "[[Glosario - Habilidades de familiares/(Licántropo) Empatía animal|Empatía con los lobos]]"
    desc: "  El hombre lobo se puede comunicar con las criaturas caninas.\n* * *\n\nEl licántropo puede formular preguntas, recibir respuestas y usar la habilidad Diplomacia con animales de su tipo general."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Ataque de oportunidad]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Hacha de batalla"
    desc: "+11 (barrido)\n__Daño__  1d8 + 8 Cortante"

  - name: "**A distancia** `pf2:1` Composite Shortbow"
    desc: "+9 (letal d10, recarga 0)\n__Daño__  1d6 + 4 Per"

  - name: "[[Glosario - Habilidades de familiares/(Licántropo) Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,polymorph,primal) *   **Humano**\n    *   **Cuerpo a cuerpo** puño +11 **Daño** 1d4+8\n*   **Lobo**\n    *   **Velocidad** 40 pies (12 m)\n    *   **Cuepo a cuerpo** Mandíbulas con [[Bestiario - Glosario de habilidades/Derribo|Derribar]]\n* * *\n\nEl licántropo cambia a su forma humanoide, híbrida o animal. Cada forma tiene una apariencia específica y persistente. La forma natural de un licántropo verdadero es su forma híbrida.\n\nEn forma humanoide, el licántropo utiliza su tamaño humanoide original, pierde sus Golpes de mandíbulas y garras y obtiene un Golpe de puño cuerpo a cuerpo que inflige tanto daño contundente como el daño cortante infligido por su garra.\n\nEn forma animal, su Velocidad y su tamaño cambian a los del animal, obtiene cualquier efecto del Golpe específico del animal que aún no tiene (como por ejemplo Agarrón) y pierde sus Golpes con arma.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "[[Glosario - Habilidades de familiares/(Licántropo) Maldición de la licantropía|Maldición del hombre lobo]]"
    desc: " (curse,primal) Esta maldición afecta solo a los humanoides.\n* * *\n\n**Tirada de Salvación** `CD 17 Fortaleza`\n\nCada luna llena, la criatura maldita debe tener éxito en otra salvación de Fortaleza o convertirse en el mismo tipo de licántropo hasta el amanecer.\n\nLa criatura está bajo el control del DJ y causa estragos durante la mitad de la noche antes de quedar inconsciente hasta el amanecer"

  - name: "[[Glosario - Habilidades de familiares/(Licántropo) Frenesí lunar|Frenesí lunar]]"
    desc: " (polymorph,primal) Cuando hay luna llena en el cielo nocturno, el licántropo debe adoptar su forma híbrida, no puede luego cambiar de forma, queda de una categoría de tamaño más grande, aumenta su alcance en 5 pies (1,5 m) y aumenta en 2 el daño de sus fauces.\n\nCuando la luna desaparece o sale el sol, el licántropo regresa a su forma humanoide y queda [[Estados/Fatigado|Fatigado]] durante 2d4 horas.\n\n[[Efectos de Bestiario/Efecto_ Frenesí lunar|Efecto: Frenesí lunar]]"

  - name: "Ataque en manada"
    desc: "  Los Golpes del hombre lobo infligen 1d6 daño adicional a las criaturas al alcance de por lo menos dos de los aliados del hombre lobo."

  - name: "[[Compendium.pf2e.bestiary-ability-glossary-srd.Item.BCLvAx4Pz4MLa2pu|Derribo tag se reemplazará con el texto de la entrada de compendio @UUID\[Compendium.pf2e.bestiary-ability-glossary-srd.Item.BCLvAx4Pz4MLa2pu]
Derribar (Forma Animal)]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Derribo en su entrada de daño\n* * *\n\n**Efecto** El monstruo trata de [[Actions/trip|trip]]{derribar} a la criatura como acción gratuita. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura."
 
```



La maldición del hombre lobo (conocida por muchos como licantropía) instila en sus portadores el ansia de sangre y los instintos depredadores de un lobo. Tienden a habitar en los márgenes de la sociedad, en pequeños asentamientos donde trabajan como braceros, cazadores, granjeros o tramperos en su forma humanoide. Sin embargo, de noche, estos mismos aldeanos se transforman en violentos asesinos y acechadores sádicos, que se alimentan de sus vecinos. Los hombres lobo son la quintaesencia de los licántropos, y lo primero que viene a la imaginación cuando la mayoría de la gente habla de ellos.

Aunque la mayoría esconde su maldición adoptando estilos de vida solitarios, algunos retienen la mentalidad de manada de los lobos auténticos. Un grupito de estos hombres lobo suele formar una manada parecida a una familia, donde el más anciano o más poderoso es el líder. Los nuevos miembros de la manada son elegidos cuidadosamente y se les inculca en la familia conforme crece su influencia.

* * *

Los licántropos son humanoides condenados a transformarse en animales y en híbridos de humanoide y animal bajo la luz de la luna llena. Estas criaturas cambiaformas son el resultado de una ancestral maldición primigenia que pueden, a su vez, transmitir a través de sus propios mordiscos. Su capacidad de acechar sin llamar la atención tanto en la Naturaleza como en asentamientos humanoides, combinado con el carácter contagioso de su aflicción, hace de los licántropos una causa perenne de sospecha y pánico. Aunque el nombre ‘licántropo’ deriva de ‘hombre lobo’, ha pasado a usarse para toda esta clase de cambiaformas animales.
