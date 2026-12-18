---
title: "Efrit"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.h9K8vIArAWdER0S8" 
tags:
  - pf2e/creature/type/elemental
  - pf2e/creature/type/fire
  - pf2e/creature/type/genie
  - pf2eMonster
  - pf2e/creature/level/9
  - remaster
statblock: inline
name: "Efrit"
level: 9
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/elemental/genie/efreeti.webp| ]]
source: "Monstruos Remaster"
name: "Efrit"
level: "Criatura 9"

alignment: ""
size: "Grande"
trait_01: [[elemental]]
trait_02: [[fire]]
trait_03: [[genie]]
modifier: 17
perception:
  - name: "**Percepción**"
    desc: "+17; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Pyric; habla verdadera"
skills:
  - name: "**Habilidades**"
    desc: "Arcanos: +14, Atletismo: +22, Artesanía: +14, Engaño: +19, Diplomacia: +17, Intimidación: +19, Sociedad: +14"
abilityMods: [5, 3, 4, 1, 2, 4]
sourcebook: "_PF2e_"
speed: 25 pies
ac: 28
armorclass:
  - name: CA
    desc: "28; <br> <br> __Fort__ +18, <br> __Ref__ +17, <br> __Vol__ +20"
hp: 175
health:
  - name: ""
  - name: PG
    desc: "175; __Inmunidades__  fuego; __Debilidades__ frío 10, agua 10"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Cimitarra|+1 De golpe Cimitarra]], [[Equipamiento/Coraza|Coraza]]"
  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Cimitarra"
    desc: "+21 (fuego, vigorosa, mágico, alcance 10 pies, barrido)\n__Daño__  2d6 + 11 Cortante 2d6 fire"

  - name: "**Cuerpo a cuerpo** `pf2:1` Puño"
    desc: "+20 (ágil, mágico, alcance 10 pies, sin armas)\n__Daño__  1d4 + 11 Con 2d6 fire"

  - name: "Conjuros arcanos innatos"
    desc: "CD 29, ataque +19; __7ro __  _[[Conjuros/Teletransporte interplanario|Teletransporte interplanario (solo al Plano Astral, los Planos Elementales o el Universo)]]_; __5ro __  _[[Conjuros/Habla verdadera|Habla verdadera (constante)]]_; __4ro __  _[[Conjuros/Bola de fuego|Bola de fuego]]_, _[[Conjuros/Invisibilidad|Invisibilidad (x2)]]_\n__Cantrips__  __(5ro)__ _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Ignición|Ignición]]_"

  - name: "Presa ardiente"
    desc: " (fire) Cuando el efrit [[Estados/Agarrado|Agarra]] o [[Estados/Neutralizado|Neutraliza]] a una criatura, esta sufre 2d6 daño por fuego y 2d6 daño adicional por fuego al final de cada uno de sus turnos hasta que es liberada."

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (arcane,concentrar,polymorph) The ifrit transforms into a Small or Medium fire elemental or reptile, such as a snake. This doesn't affect their statistics but could change the damage type of their Strikes.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas.\n\nla etiqueta será reemplazada con texto de la entrada del compendio [[Bestiario - Glosario de habilidades/Cambiar de forma]]\n\nEl ifrit se transforma en un elemental de fuego o reptil Pequeño o Mediano, como una serpiente. Esto no afecta sus estadísticas pero podría cambiar el tipo de daño de sus Golpes.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Agarrón en combate"
    desc: "`pf2:1`  **Requisitos** El efrit tiene una mano libre\n* * *\n\n**Efecto** El efrit da un Golpe cuerpo a cuerpo. Si el Golpe acierta, el objetivo queda [[Estados/Agarrado|Agarrado]] por la mano libre del efrit."

  - name: "Alas llameantes"
    desc: "`pf2:1` (arcane,fire) Al efrit le crecen alas de fuego en la espalda. Obtiene una Velocidad de vuelo de 35 pies (10,5 m) durante 1 minuto. Las llamas también crean un aura en una emanación de 5 pies (1,5 m) alrededor del efrit.\n\nToda criatura que acaba su turno en el aura sufre 2d6 daño por fuego, con una salvación `CD 25 Reflejos`."
 
```



Los feroces e implacables efrits proceden del Plano del Fuego, donde construyen metrópolis y centros comerciales que atraen a los viajeros extraplanarios. Muchos efrits son tiránicos o belicistas, y la mayoría utiliza su poder para conseguir sus objetivos.

* * *

Antes de la historia de los mortales, los genios fueron de las primeras creaciones del cosmos en tener libre albedrío. Formados de materia elemental, atravesaban el Universo y los seis Planos Elementales de agua, aire, fuego, madera, metal y tierra. Los genios que permanecieron en cada Plano elemental vieron que su materia era reemplazada por dichos elementos. Los genios de metal y de madera aparecen en _Rage of Elements_.

## Genios senex

Los genios más ancianos, sabios y poderosos tienen un poder mayor y se les adora con el título de senex (ajustado típicamente a “jequesa” en caso femenino o “jeque” en caso masculino). Generalmente unos 5 niveles por encima de un ejemplar típico de su especie, un senex obtiene conjuros adicionales. Lo más básico de los senex aparece aquí en barras laterales y se detalla más en _Rage of Elements_.

El más maravilloso de sus poderes es su aptitud de conceder deseos tres veces al año. Esta no es una aptitud innata, sino una práctica ritual transmitida a lo largo del tiempo en un intento de replicar las aptitudes de concesión de deseos de los janns.
