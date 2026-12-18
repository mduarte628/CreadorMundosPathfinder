---
title: "Oni de la nieve"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.6sA96CKfQ64YB1jc" 
tags:
  - pf2e/creature/type/cold
  - pf2e/creature/type/giant
  - pf2e/creature/type/humanoid
  - pf2e/creature/type/oni
  - pf2eMonster
  - pf2e/creature/level/13
  - remaster
statblock: inline
name: "Oni de la nieve"
level: 13
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fiendish/yai-ice.webp| ]]
source: "Monstruos Remaster"
name: "Oni de la nieve"
level: "Criatura 13"

alignment: ""
size: "Grande"
trait_01: [[cold]]
trait_02: [[giant]]
trait_03: [[Humanoide]]
trait_04: [[oni]]
modifier: 26
perception:
  - name: "**Percepción**"
    desc: "+26; Visión en la oscuridad mayor"
languages:
  - name: "**Idiomas**"
    desc:  "Común"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +24, Atletismo: +25, Engaño: +27"
abilityMods: [8, 5, 5, 0, 5, 8]
sourcebook: "_PF2e_"
speed: 40 pies, fly 40 pies
ac: 33
armorclass:
  - name: CA
    desc: "33; <br> <br> __Fort__ +23, <br> __Ref__ +25, <br> __Vol__ +21"
hp: 290
health:
  - name: ""
  - name: PG
    desc: "290; __Inmunidades__  frío; __Debilidades__ espiritual 15, Pánico a las alubias 1"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Visión en la oscuridad mayor|Visión en la oscuridad mayor]]"
    desc: "  Un monstruo con visión en la oscuridad mayor puede ver perfectamente en áreas de oscuridad y de luz tenue, aunque dicha visión es solo en blanco y negro. Un monstruo con Visión en la oscuridad mayor puede ver incluso a través de estas formas de oscuridad mágica."

  - name: "Visión en la nieve"
    desc: "  La nieve no perjudica la visión en la nieve de un oni; ignora el ocultamiento debido a una nevada."

abilities_mid:
  - name: ""
  - name: "Pánico a las alubias"
    desc: "  Se sabe que los oni tienen un extraño temor a las alubias, especialmente cuando se acerca el cambio de estación. Si una criatura Interactúa para arrojar un puñado de alubias contra el oni, este queda [[Estados/Asustado|Asustado 2]]. Mientras está asustado de esta forma, su debilidad al daño espiritual se incrementa en 5. A continuación queda inmune durante 24 horas al pánico a las alubias."

  - name: "Desvío gélido"
    desc: "`pf2:r`  **Desencadenante** El oni de la nieve es designado como objetivo por un Golpe a distancia o una tirada de ataque de conjuro que carece del efecto fuego\n* * *\n\n**Efecto** El oni de la nieve crea una barrera deflectora de hielo, lo que le concede un bonificador +4 por circunstancia a la CA contra la tirada de ataque desencadenante. Si el ataque falla, el oni redirige el ataque contra otra criatura a 20 pies (6 m) o menos de él. El atacante repite la tirada de ataque contra el nuevo objetivo."

  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Ataque de oportunidad]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Puño"
    desc: "+27 (ágil, mágico, alcance 10 pies, sin armas)\n__Daño__  2d8 + 16 Con 2d6 cold"

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+27 (mágico, alcance 10 pies, sin armas)\n__Daño__  2d6 + 16 Per 1d6 bleed"

  - name: "**A distancia** `pf2:1` Ice Dart"
    desc: "+25 (frío, mágico)\n__Daño__  3d10 + 4 cold 1d6 spirit"

  - name: "Conjuros primigenios innatos"
    desc: "CD 31, ataque +23; __2ro __  _[[Conjuros/Invisibilidad|Invisibilidad (a voluntad, solo a sí mismo)]]_"

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,polymorph) El oni de la nieve puede adoptar la apariencia de cualquier criatura humanoide Mediana o Grande. Esto no cambia su Velocidad o sus bonificadores al ataque y al daño con sus Golpes, pero podría cambiar el tipo de daño que infligen sus Golpes (típicamente a contundente).\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Combinación gélida"
    desc: "`pf2:1` (cold) El oni de la nieve da dos Golpes de puño designando como objetivo a la misma criatura. Si ambos aciertan, el objetivo queda [[Estados/Lentificado|Lentificado 1]] durante un asalto."

  - name: "Rayo congelado caído"
    desc: "`pf2:2` (cold,primal) El oni de la nieve hace caer un rayo de relámpago helado, blanco como la nieve recién caída. El rayo impacta en una ubicación a 60 pies (18 m) o menos, congelando el aire en una nube de nieve que llena una explosión de 20 pies (6 m) y dura 1 minuto.\n\nTodas las criaturas en el interior de la nieve quedan [[Estados/Oculto|Ocultas]] y todas las criaturas en el exterior de la nieve quedan ocultas de las criaturas de su interior. Una criatura que entra en la nieve o empieza su turno allí sufre 15 daño por frío, con una salvación básica de `CD 33 Fortaleza`."
 
```



Los oni de la nieve mantienen su hirviente temperamento incluso en sus gélidos hogares. El aislamiento de su entorno les confiere los adornos del ascetismo y muchos persiguen la perfección física, disfrutando del proceso de convertir su cuerpo en una poderosa máquina de luchar. Sin embargo, son tan hedonistas y brutales como cualquiera de sus congéneres, y les gustan los baños calientes, las bebidas fuertes y la carne de humanoide.

Como muchos oni, los de la nieve tienen un tercer ojo en el centro de la frente, que les concede un sentido místico que les permite ver a través incluso de las tormentas de nieve más densas.

* * *

Los oni son criaturas grandes y brutales, originarias de Tian Xia, que parecen humanoides con la piel vivamente coloreada, colmillos y cuernos. Aunque se les confunde comúnmente con los infernales, los primeros oni eran originariamente kami, espíritus tutelares de la Naturaleza. Estos kami sufrieron un trauma terrible, perdiendo los lugares sagrados que custodiaban debido a dramáticos desastres o bien a la insensibilidad de otros y, como resultado, se transformaron en las violentas criaturas que actualmente son. Mientras que algunos creen que pueden ser aplacados espiritualmente a través de una adoración ritual adecuada que les transforme otra vez en kami, muchos de estos aspirantes a salvadores caen ante la notoria fuerza bruta de los oni, sus dientes desgarradores de carne y su dominio de las tormentas.

Los oni tienen la aptitud de disfrazarse como otros humanoides. Raramente son creativos en sus disfraces, y a menudo eligen una apariencia específica similar a su forma de oni y se ciñen a ella. Sin embargo, esta simplicidad toma a muchos por sorpresa puesto que la gente supone que están limitados a una sola forma alternativa, y ese no es el caso.
