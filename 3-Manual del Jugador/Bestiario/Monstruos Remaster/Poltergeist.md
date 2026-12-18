---
title: "Poltergeist"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.lf7ElxCWR1oXc8HH" 
tags:
  - pf2e/creature/type/incorporeal
  - pf2e/creature/type/spirit
  - pf2e/creature/type/undead
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/5
  - remaster
statblock: inline
name: "Poltergeist"
level: 5
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/undead/ghostly/poltergeist.webp| ]]
source: "Monstruos Remaster"
name: "Poltergeist"
level: "Criatura 5"

alignment: ""
size: "Mediano"
trait_01: [[incorporeal]]
trait_02: [[spirit]]
trait_03: [[undead]]
trait_04: [[unholy]]
modifier: 11
perception:
  - name: "**Percepción**"
    desc: "+11; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Común"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +14, Intimidación: +15, Sigilo: +14"
abilityMods: [-5, 5, 0, -1, 2, 4]
sourcebook: "_PF2e_"
speed: 5 pies, fly 20 pies
ac: 22
armorclass:
  - name: CA
    desc: "22; <br> <br> __Fort__ +9, <br> __Ref__ +14, <br> __Vol__ +13"
hp: 55
health:
  - name: ""
  - name: PG
    desc: "55, curación del vacío, rejuvenecimiento; __Inmunidades__  efectos de muerte,  enfermedad,  paralizado,  veneno,  precisión,  inconsciente,  sangrado; __Resistencias__ todo el daño 5 (excepto fuerza, toque fantasmal, vitalidad o espiritual; resistencia doble frente a no mágico)"
abilities_top:
  - name: ""

  - name: "Ligado a una ubicación"
    desc: "  Un poltergeist está vinculado a un lugar concreto y no puede alejarse más de 120 pies (36 m) de donde fue creado o se formó. En lugar de ello, algunos están ligados a una habitación específica, edificio o área similar."

abilities_mid:
  - name: ""
  - name: "Invisibilidad natural"
    desc: "  Un poltergeist es naturalmente [[Estados/Invisible|Invisible]]. Solo se vuelve visible cuando utiliza Asustar."

  - name: "Rejuvenecimiento"
    desc: " (occult) Cuando un poltergeist es destruido, se vuelve a formar, completamente curado, en el mismo lugar en el que fue destruido después de 2d4 días. Solo se le puede destruir de forma permanente si alguien determina la razón de su existencia y arregla cualquier cosa que evita el descanso del espíritu."

  - name: "Defensa telecinética"
    desc: "`pf2:r`  **Desencadenante** Una criatura se acerca a 10 pies (3 m) o menos del poltergeist.\n* * *\n\n**Efecto** El poltergeist da un Golpe de objeto telecinético contra la criatura desencadenante."

  - name: "[[Bestiario - Glosario de habilidades/Curación del vacío|Curación del vacío]]"
    desc: "  Una criatura con curación del vacío extrae salud de la energía del vacío en lugar de la energía de vitalidad. Resulta dañado por la energía de vitalidad y no es curado por los efectos curativos de vitalidad. No sufre daño por vacío y resulta curada por los efectos de vacío que curan a los muertos viviente."

attacks:
  - name: ""

  - name: "**A distancia** `pf2:1` Telekinetic Object"
    desc: "+13 (mágico, ocultista)\n__Daño__  2d12 untyped"

  - name: "Conjuros ocultistas innatos"
    desc: "CD 23, ataque +13; __3ro __  _[[Conjuros/Maniobra telecinética|Maniobra telecinética]]_\n__Cantrips__  __(3ro)__ _[[Conjuros/Mano telecinética|Mano telecinética]]_"

  - name: "Asustar"
    desc: "`pf2:1` (concentrar,emoción,fear,incapacitation,mental) **Requisitos** El poltergeist debe ser [[Estados/Invisible|Invisible]]\n* * *\n\n**Efecto** El poltergeist se hace visible, apareciendo como un humanoide esquelético y fantasmal. Cada criatura a 20 pies (9 m) o menos debe hacer una salvación de `CD 21 Voluntad`, quedando [[Estados/Asustado|Asustada 2]] con un fallo. Con un fallo crítico, está además [[Estados/Huyendo|Huyendo]] el mismo tiempo que está asustada. Con un éxito, la criatura queda temporalmente inmune durante 1 minuto.\n\nAl inicio de su siguiente turno, el poltergeist se vuelve invisible de nuevo."

  - name: "Tormenta telecinética"
    desc: "`pf2:2` (concentrar,occult) El poltergeist arroja telecinéticamente numerosos objetos pequeños, como por ejemplo docenas de cubiertos de plata o de libros, o bien esparciéndolos entre muchos enemigos o dirigiéndolos a un solo objetivo.\n\n*   Cuando este efecto se dispersa entre múltiples enemigos, el poltergeist da un Golpe de objeto telecinético con un penalizador -2 contra cada criatura a 30 pies (9 m) o menos, que cuentan como un solo ataque para el penalizador al ataque múltiple del poltergeist, que no se incrementa hasta después de todos los ataques.\n*   Cuando este efecto solo tiene un objetivo, el poltergeist da un Golpe de objeto telecinético contra el objetivo y el daño se incrementa a 3d12. Inflige 1d12 daño con un fallo y no inflige daño con un fallo crítico."
 
```



Cuando una criatura muere y por cualquier motivo su espíritu es incapaz de abandonar el lugar de su muerte o se niega a ello, dicho espíritu se puede manifestar como un poltergeist: un espíritu invisible e inquieto, capaz todavía de manipular objetos físicos. Muchos poltergeists perecieron de formas que resultaron de un trauma emocional extremo o que condujeron al mismo.
