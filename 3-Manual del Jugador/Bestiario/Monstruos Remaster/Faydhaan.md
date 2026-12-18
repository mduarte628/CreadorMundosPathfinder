---
title: "Faydhaan"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.fLKyMwX1jfDRZ6TU" 
tags:
  - pf2e/creature/type/elemental
  - pf2e/creature/type/genie
  - pf2e/creature/type/water
  - pf2eMonster
  - pf2e/creature/level/9
  - remaster
statblock: inline
name: "Faydhaan"
level: 9
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/elemental/genie/marid.webp| ]]
source: "Monstruos Remaster"
name: "Faydhaan"
level: "Criatura 9"

alignment: ""
size: "Grande"
trait_01: [[elemental]]
trait_02: [[genie]]
trait_03: [[water]]
modifier: 16
perception:
  - name: "**Percepción**"
    desc: "+16; Visión en la oscuridad, Sentido de las olas  (Impreciso) 60 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Thalassic, Muan, Petran, Pyric, Sussuran, Talican; habla verdadera"
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +19, Artesanía: +16, Engaño: +18, Diplomacia: +20, Naturaleza: +18, Interpretacion: +20, Sociedad: +16, Sigilo: +18"
abilityMods: [4, 5, 2, 1, 3, 5]
sourcebook: "_PF2e_"
speed: 25 pies, swim 40 pies
ac: 28
armorclass:
  - name: CA
    desc: "28; <br> <br> __Fort__ +17, <br> __Ref__ +18, <br> __Vol__ +18"
hp: 145
health:
  - name: ""
  - name: PG
    desc: "145; __Resistencias__ fuego 10"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Tridente|+1 De golpe Tridente]]"
  - name: "[[Bestiario - Glosario de habilidades/Sentir ondulaciones|Sentido de las olas (impreciso) 60 pies (18 m)]]"
    desc: "  Este sentido permite a un monstruo notar las vibraciones causadas por el movimiento a través de un líquido. Por lo general es un sentido impreciso con un rango de distancia limitado (que se indica en la aptitud). El sentido de las olas solo funciona si el monstruo y el sujeto están en la misma masa de líquido y solo si el sujeto se mueve a través del mismo."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "Mares turbulentos"
    desc: " (aura,water) 40 pies (12 m).\n\nEl agua en el interior del aura que también está en la misma masa de agua que el faydhaan se convierte en terreno difícil para las criaturas que Nadan. Las criaturas con el rasgo agua son inmunes."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Tridente"
    desc: "+20 (mágico, alcance 10 pies)\n__Daño__  2d8 + 10 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Puño"
    desc: "+20 (ágil, mágico, no letal, alcance 10 pies, sin armas)\n__Daño__  1d4 + 10 Con"

  - name: "**A distancia** `pf2:1` Tridente"
    desc: "+21 (mágico, arrojadiza 20 pies.)\n__Daño__  2d8 + 10 Per"

  - name: "Conjuros arcanos innatos"
    desc: "CD 24, ataque +12; __7ro __  _[[Conjuros/Teletransporte interplanario|Teletransporte interplanario (solo al Plano Astral, los Planos Elementales o el Universo)]]_; __5ro __  _[[Conjuros/Controlar las aguas|Controlar las aguas (a voluntad)]]_, _[[Conjuros/Habla verdadera|Habla verdadera (a voluntad)]]_, _[[Conjuros/Habla verdadera|Habla verdadera (constante)]]_, _[[Conjuros/Torrente hidráulico|Torrente hidráulico]]_; __4ro __  _[[Conjuros/Empujón hidráulico|Empujón hidráulico (a voluntad)]]_; __2ro __  _[[Conjuros/Crear agua |Crear agua (a voluntad)]]_, _[[Conjuros/Invisibilidad|Invisibilidad (x2)]]_, _[[Conjuros/Respiración acuática|Respiración acuática]]_\n__Cantrips__  __(5ro)__ _[[Conjuros/Detectar magia|Detectar magia]]_"

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (arcane,concentrar,polymorph) El faydhaan se transforma en un elemental de agua, animal acuático o humanoide Pequeño o Mediano. Esto no afecta a sus estadísticas, pero podría cambiar el tipo de daño de sus Golpes.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Regalo de la hospitalidad"
    desc: "`pf2:3` (arcane,emoción,mental) El faydhaan entrega a otra criatura voluntaria un regalo mágico o una conversación agradable. La criatura obtiene un bonificador +2 por estatus a las pruebas de Sociedad y de Diplomacia. Una criatura no puede tener más que un regalo a la vez, y un faydhaan no puede conceder más de un regalo a la vez.\n\nEl regalo se acaba si el objetivo actúa de forma hostil o si el faydhaan renuncia al receptor (una acción individual).\n\n[[Efectos de Bestiario/Efecto_ Regalo de la hospitalidad|Efecto: Regalo de la hospitalidad]]"

  - name: "Ensartar"
    desc: "`pf2:1`  El faydhaan da un Golpe de tridente, infligiendo 2d6 daño persistente adicional por sangrado en un impacto (4d6 en un impacto crítico)."
 
```



Los faydhaans del Plano del Agua son más poderosos que los demás genios que habitan en los Planos Elementales, pero prefieren forjar alianzas mediante la diplomacia y la adulación.

* * *

Antes de la historia de los mortales, los genios fueron de las primeras creaciones del cosmos en tener libre albedrío. Formados de materia elemental, atravesaban el Universo y los seis Planos Elementales de agua, aire, fuego, madera, metal y tierra. Los genios que permanecieron en cada Plano elemental vieron que su materia era reemplazada por dichos elementos. Los genios de metal y de madera aparecen en _Rage of Elements_.

## Genios senex

Los genios más ancianos, sabios y poderosos tienen un poder mayor y se les adora con el título de senex (ajustado típicamente a “jequesa” en caso femenino o “jeque” en caso masculino). Generalmente unos 5 niveles por encima de un ejemplar típico de su especie, un senex obtiene conjuros adicionales. Lo más básico de los senex aparece aquí en barras laterales y se detalla más en _Rage of Elements_.

El más maravilloso de sus poderes es su aptitud de conceder deseos tres veces al año. Esta no es una aptitud innata, sino una práctica ritual transmitida a lo largo del tiempo en un intento de replicar las aptitudes de concesión de deseos de los janns.
