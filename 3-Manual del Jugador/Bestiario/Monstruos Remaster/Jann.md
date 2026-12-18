---
title: "Jann"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.vAhIYqlY5HAwnkYS" 
tags:
  - pf2e/creature/type/air
  - pf2e/creature/type/earth
  - pf2e/creature/type/elemental
  - pf2e/creature/type/fire
  - pf2e/creature/type/genie
  - pf2e/creature/type/metal
  - pf2e/creature/type/water
  - pf2e/creature/type/wood
  - pf2eMonster
  - pf2e/creature/level/4
  - remaster
statblock: inline
name: "Jann"
level: 4
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/elemental/genie/janni.webp| ]]
source: "Monstruos Remaster"
name: "Jann"
level: "Criatura 4"

alignment: ""
size: "Mediano"
trait_01: [[air]]
trait_02: [[Tierra]]
trait_03: [[elemental]]
trait_04: [[fire]]
trait_05: [[genie]]
trait_06: [[metal]]
trait_07: [[water]]
trait_08: [[Madera]]
modifier: 11
perception:
  - name: "**Percepción**"
    desc: "+11; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Muan, Petran, Pyric, Sussuran, Talican, Thalassic; habla verdadera"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +8, Arcanos: +10, Artesanía: +8, Engaño: +7, Supervivencia: +11"
abilityMods: [4, 2, 2, 3, 3, 1]
sourcebook: "_PF2e_"
speed: 25 pies, fly 15 pies
ac: 20
armorclass:
  - name: CA
    desc: "20; <br> <br> __Fort__ +10, <br> __Ref__ +10, <br> __Vol__ +13"
hp: 60
health:
  - name: ""
  - name: PG
    desc: "60; __Resistencias__ fuego 5, electricidad 5, frío 5, aire 5, tierra 5, metal 5, madera 5, agua 5"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Arco corto compuesto|Arco corto compuesto]], [[Equipamiento/Cimitarra|Cimitarra]], 20x [[Equipamiento/Flechas|Flechas]]"
  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "Presencia aterradora"
    desc: " (aura,emoción,fear,mental) 20 pies (6 m).\n\nUna criatura que entra en el aura ha de tener éxito en una salvación de `CD 19 Voluntad` o quedar [[Estados/Asustado|Asustada 1]] ([[Estados/Asustado|Asustada 2]] con un fallo crítico) y a continuación queda temporalmente inmune durante 1 minuto.\n\nUn genio (con la excepción de otro jann) sufre un penalizador -4 por circunstancia a su salvación."

  - name: "Resistencia elemental"
    desc: "  La resistencia elemental del jann se aplica al daño por electricidad, frío y fuego, así como a todo el daño de orígenes elementales (incluyendo el daño ambiental de los Planos Elementales y el daño de cualquier cosa con el rasgo agua, aire, fuego, madera, metal o tierra)."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Cimitarra"
    desc: "+14 (vigorosa, barrido)\n__Daño__  1d6 + 7 Cortante plus *all-made-one*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Puño"
    desc: "+14 (ágil, mágico, no letal, sin armas)\n__Daño__  1d4 + 7 Con plus *all-made-one*"

  - name: "**A distancia** `pf2:1` Composite Shortbow"
    desc: "+12 (letal d10, propulsión, recarga 0)\n__Daño__  1d6 + 5 Per plus *all-made-one*"

  - name: "Conjuros arcanos innatos"
    desc: "CD 21, ataque +13; __7ro __  _[[Conjuros/Teletransporte interplanario|Teletransporte interplanario (solo al Plano Astral, a los Planos Elementales o al Universo)]]_; __5ro __  _[[Conjuros/Habla verdadera|Habla verdadera (constante)]]_; __4ro __  _[[Conjuros/Leer augurios|Leer augurios]]_; __2ro __  _[[Conjuros/Invisibilidad|Invisibilidad (x2)]]_\n__Cantrips__  __(2ro)__ _[[Conjuros/Conocer el camino|Conocer el camino]]_, _[[Conjuros/Detectar magia|Detectar magia]]_"

  - name: "Todo en uno"
    desc: "`pf2:1`  El jann llama a todos los elementos que constituyen su ser para obtener un conjuro arcano adicional que puede lanzar a voluntad y potenciar sus Golpes con el elemento, infligiendo 1d4 daño adicional del tipo indicado. Dichos beneficios duran hasta que el jann utiliza de nuevo esta aptitud.\n\n*   Aire [[Conjuros/Viento de cola|Viento de cola]], 1d4 electricidad\n*   Agua [[Conjuros/Empujón hidráulico|Empujón hidráulico]], 1d4 contundente\n*   Fuego [[Conjuros/Respirar fuego|Respirar fuego]], 1d4 fuego\n*   Madera [[Conjuros/Convocar planta u hongo|Convocar planta u hongo]], 1d4 perforante\n*   Metal [[Conjuros/Rayo|Rayo]], 1d4 electricidad\n*   Tierra [[Conjuros/Escombros apaleadores|Escombros apaleadores]], 1d4 contundente."

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (arcane,concentrar,polymorph) El jann se transforma en cualquier animal Pequeño o Mediano. Esto no afecta a sus estadísticas, pero podría cambiar el tipo de daño de sus Golpes.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Deseo del vagabundo"
    desc: "`pf2:3`  **Frecuencia** 3 veces al año\n* * *\n\n**Efecto** El jann concede instantáneamente los beneficios de un éxito crítico con el ritual [[Conjuros/Deseo|Deseo]] a una criatura mortal. Esto carece de coste. La criatura específica qué desea, pero la interpretación queda a cargo del jann. Un jann intenta típicamente conceder deseos de alguna forma que anima el crecimiento y la exploración.\n\nUn jann convocado no puede utilizar esta aptitud."
 
```



Los seis elementos confluyen en cada jann y le llenan con un deseo constante de viajar, típicamente por todo el Universo. Son los más antiguos de los genios y gozan del respeto de su parentela lejana. Cualquier jann puede conceder deseos, no solo los senex; un vestigio de su antiguo poder.

* * *

Antes de la historia de los mortales, los genios fueron de las primeras creaciones del cosmos en tener libre albedrío. Formados de materia elemental, atravesaban el Universo y los seis Planos Elementales de agua, aire, fuego, madera, metal y tierra. Los genios que permanecieron en cada Plano elemental vieron que su materia era reemplazada por dichos elementos. Los genios de metal y de madera aparecen en _Rage of Elements_.

## Genios senex

Los genios más ancianos, sabios y poderosos tienen un poder mayor y se les adora con el título de senex (ajustado típicamente a “jequesa” en caso femenino o “jeque” en caso masculino). Generalmente unos 5 niveles por encima de un ejemplar típico de su especie, un senex obtiene conjuros adicionales. Lo más básico de los senex aparece aquí en barras laterales y se detalla más en _Rage of Elements_.

El más maravilloso de sus poderes es su aptitud de conceder deseos tres veces al año. Esta no es una aptitud innata, sino una práctica ritual transmitida a lo largo del tiempo en un intento de replicar las aptitudes de concesión de deseos de los janns.
