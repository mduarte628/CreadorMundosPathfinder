---
title: "Hombre oso"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.GHQNRcyhMxlnLSEX" 
tags:
  - pf2e/creature/type/beast
  - pf2e/creature/type/human
  - pf2e/creature/type/humanoid
  - pf2e/creature/type/werecreature
  - pf2eMonster
  - pf2e/creature/level/4
  - remaster
statblock: inline
name: "Hombre oso"
level: 4
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/humanoid/werecreature/werebear.webp| ]]
source: "Monstruos Remaster"
name: "Hombre oso"
level: "Criatura 4"
rare_03: [[Poco Común]]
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
    desc:  "Común; empatía con los osos"
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +12, Medicina: +9, Naturaleza: +11, Sigilo: +11, Supervivencia: +11"
abilityMods: [5, 2, 4, 1, 3, -1]
sourcebook: "_PF2e_"
speed: 25 pies
ac: 23
armorclass:
  - name: CA
    desc: "23; <br> <br> __Fort__ +12, <br> __Ref__ +10, <br> __Vol__ +10"
hp: 75
health:
  - name: ""
  - name: PG
    desc: "75; __Debilidades__ plata 5"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Gran hacha|Gran hacha]], 8x [[Equipamiento/Hacha de mano|Hacha de mano]], [[Equipamiento/Camisote de malla|Camisote de malla]]"
  - name: "[[Glosario - Habilidades de familiares/(Licántropo) Empatía animal|Empatía con los osos]]"
    desc: "  El hombre oso se puede comunicar con las criaturas ursinas.\n* * *\n\nEl licántropo puede formular preguntas, recibir respuestas y usar la habilidad Diplomacia con animales de su tipo general."

abilities_mid:
  - name: ""
attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Gran hacha"
    desc: "+13 (alcance 10 pies, barrido)\n__Daño__  1d12 + 7 Cortante"

  - name: "**Cuerpo a cuerpo** `pf2:1` Hacha de mano"
    desc: "+13 (ágil, barrido)\n__Daño__  1d6 + 7 Cortante"

  - name: "**A distancia** `pf2:1` Hacha de mano"
    desc: "+10 (ágil, barrido, arrojadiza 10 pies.)\n__Daño__  1d6 + 7 Cortante"

  - name: "[[Glosario - Habilidades de familiares/(Licántropo) Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,polymorph,primal) *   **Humano**\n    *   **Cuerpo a cuerpo** puño +13 **Daño** 1d4+7\n*   **Oso pardo**\n    *   **Velocidad** 35 pies (10,5 m)\n* * *\n\nEl licántropo cambia a su forma humanoide, híbrida o animal. Cada forma tiene una apariencia específica y persistente. La forma natural de un licántropo verdadero es su forma híbrida.\n\nEn forma humanoide, el licántropo utiliza su tamaño humanoide original, pierde sus Golpes de mandíbulas y garras y obtiene un Golpe de puño cuerpo a cuerpo que inflige tanto daño contundente como el daño cortante infligido por su garra.\n\nEn forma animal, su Velocidad y su tamaño cambian a los del animal, obtiene cualquier efecto del Golpe específico del animal que aún no tiene (como por ejemplo Agarrón) y pierde sus Golpes con arma.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "[[Glosario - Habilidades de familiares/(Licántropo) Maldición de la licantropía|Maldición del hombre oso]]"
    desc: " (curse,primal) Esta maldición afecta solo a los humanoides.\n* * *\n\n**Tirada de Salvación** `CD 18 Fortaleza`\n\nCada luna llena, la criatura maldita debe tener éxito en otra salvación de Fortaleza o convertirse en el mismo tipo de licántropo hasta el amanecer.\n\nLa criatura está bajo el control del DJ y causa estragos durante la mitad de la noche antes de quedar inconsciente hasta el amanecer"

  - name: "Perseguir presa"
    desc: "`pf2:1` (concentrar) El hombre oso designa a una sola criatura a la que puede ver y oír, o una a la que está Rastreando, como su presa. Obtiene un bonificador +2 por circunstancia a las pruebas de Percepción cuando [[Acciones/Buscar|Busca]] a su presa y a las pruebas de Supervivencia cuando [[Acciones/Rastrear|Rastrea]] a su presa. La primera vez que impacta a su presa designada en un asalto, inflige 1d8 daño de precisión adicional a la misma. Dichos efectos duran hasta que utiliza de nuevo Perseguir presa."

  - name: "Vapuleador"
    desc: "  El hombre oso obtiene un bonificador +2 por circunstancia a las tiradas de daño contra las criaturas que tiene [[Estados/Agarrado|agarradas]]."

  - name: "[[Glosario - Habilidades de familiares/(Licántropo) Frenesí lunar|Frenesí lunar]]"
    desc: " (polymorph,primal) Cuando hay luna llena en el cielo nocturno, el licántropo debe adoptar su forma híbrida, no puede luego cambiar de forma, queda de una categoría de tamaño más grande, aumenta su alcance en 5 pies (1,5 m) y aumenta en 2 el daño de sus fauces.\n\nCuando la luna desaparece o sale el sol, el licántropo regresa a su forma humanoide y queda [[Estados/Fatigado|Fatigado]] durante 2d4 horas.\n\n[[Efectos de Bestiario/Efecto_ Frenesí lunar|Efecto: Frenesí lunar]]"
 
```



Durante sus transformaciones, un hombre oso se llena de una convicción inquebrantable. Esto le puede llevar a perseguir de forma celosa causas nobles, pero también le puede hacer implacable, violento y obstinado. Las alianzas se le pueden escapar de la mente cuando su temperamento bestial le supera y su objetivo lo centra todo. Como resultado, son solitarios, y muy raramente viven juntos como familias más allá de lo necesario. Si no hay nada a su alrededor que les amenace a ellos o al área natural que protegen (típicamente un bosque) en su forma animal se suelen contentar con forrajear y dormir por la noche.

* * *

Los licántropos son humanoides condenados a transformarse en animales y en híbridos de humanoide y animal bajo la luz de la luna llena. Estas criaturas cambiaformas son el resultado de una ancestral maldición primigenia que pueden, a su vez, transmitir a través de sus propios mordiscos. Su capacidad de acechar sin llamar la atención tanto en la Naturaleza como en asentamientos humanoides, combinado con el carácter contagioso de su aflicción, hace de los licántropos una causa perenne de sospecha y pánico. Aunque el nombre ‘licántropo’ deriva de ‘hombre lobo’, ha pasado a usarse para toda esta clase de cambiaformas animales.
