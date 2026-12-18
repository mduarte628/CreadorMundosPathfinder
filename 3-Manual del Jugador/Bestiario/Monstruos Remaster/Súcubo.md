---
title: "Súcubo"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.5L12qTbQpd9n5gvc" 
tags:
  - pf2e/creature/type/demon
  - pf2e/creature/type/fiend
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/7
  - remaster
statblock: inline
name: "Súcubo"
level: 7
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fiendish/demon/succubus.webp| ]]
source: "Monstruos Remaster"
name: "Súcubo"
level: "Criatura 7"
rare_03: [[Poco Común]]
alignment: ""
size: "Mediano"
trait_01: [[demon]]
trait_02: [[fiend]]
trait_03: [[unholy]]
modifier: 15
perception:
  - name: "**Percepción**"
    desc: "+15; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Chthonian, Común, Draconic, Empyrean; telepatía 100 pies (30 m)"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +14, Engaño: +18, Diplomacia: +20, Intimidación: +16, Religión: +13, Sociedad: +15, Sigilo: +14"
abilityMods: [2, 3, 4, 4, 2, 7]
sourcebook: "_PF2e_"
speed: 25 pies, fly 35 pies
ac: 23
armorclass:
  - name: CA
    desc: "23; <br> <br> __Fort__ +15, <br> __Ref__ +14, <br> __Vol__ +17; +1 por estatus a todas las salvaciones contra la magia"
hp: 100
health:
  - name: ""
  - name: PG
    desc: "100; __Debilidades__ hierro frio 5, sagrado 5"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Telepatía|Telepatía 100 pies (30 m)]]"
    desc: " (aura,magical,mental) Un monstruo con telepatía puede comunicarse mentalmente con cualquier criatura en el radio indicado, si comparten un idioma. Esto no le concede ningún acceso especial a sus pensamientos, ni comunica más información de lo que haría el habla normal."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "Vulnerabilidad al rechazo"
    desc: "  Como quiera que los súcubos son seres de pura lujuria, las criaturas que rechazan la misma pueden dañarles metafísicamente. Cuando un súcubo falla una prueba de Diplomacia para un Abrazo o una Petición, o cuando una criatura tiene éxito en su salvación contra un conjuro o aptitud mental de un súcubo, este sufre 2d6 daño mental.\n\nDurante 1 hora tras causar un daño mental a un súcubo de esta forma, una criatura podrá infligir 2d6 daño mental al mismo mediante una acción con éxito de [[Acciones/Desmoralizar|Desmoralizar]] que incorpore su rechazo."

  - name: "Presencia seductora"
    desc: " (aura,emoción,mental) 10 pies (3 m).\n\nToda criatura en el interior del aura, que puede verse sexualmente atraída por un súcubo, sufre un penalizador -2 por circunstancia a las pruebas y a las CD para oponerse a los conjuros mentales, el Engaño y la Diplomacia de este."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+16 (ágil, sutil, mágico, sin armas, sacrílego)\n__Daño__  2d8 + 8 Cortante"

  - name: "Conjuros divinos innatos"
    desc: "CD 26, ataque +18; __6ro __  _[[Conjuros/Dominar|Dominar]]_; __5ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio]]_, _[[Conjuros/Habla verdadera|Habla verdadera (constante)]]_; __4ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio (a voluntad)]]_, _[[Conjuros/Sugerencia|Sugerencia (a voluntad)]]_; __3ro __  _[[Conjuros/Leer la mente|Leer la mente (a voluntad)]]_; __1ro __  _[[Conjuros/Hechizar|Hechizar (a voluntad)]]_"

  - name: "Rituals"
    desc: "_Pacto demoníaco_"

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,divine,polymorph) El súcubo puede adoptar la apariencia de cualquier humanoide Pequeño o Mediano. Ello no cambia su Velocidad o sus modificadores al ataque y al daño con sus Golpes, pero podría cambiar el tipo de daño que sus Golpes infligen (típicamente a contundente).\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Abrazo"
    desc: "`pf2:1` (attack) El súcubo hace una [[Actions/grapple skill=diplomacy|grapple skill=diplomacy]]{Presa} a una criatura utilizando su bonificador por Diplomacia en lugar de Atletismo. Si la criatura es voluntaria, el súcubo tiene éxito automáticamente."

  - name: "Beso pasional"
    desc: "`pf2:1` (divine,emoción,mental,unholy,void) **Frecuencia** una vez por asalto\n* * *\n\n**Efecto** El súcubo emprende un abrazo u otro acto de pasión con una criatura a la que tiene [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]] para drenar su esencia vital.\n\nEl beso hace que la criatura quede [[Estados/Drenado|Drenada 1]] o incrementa en 1 su valor de drenada hasta un máximo de 4. La criatura sufre 3d6 daño por vacío y el súcubo recupera tantos Puntos de Golpe como el daño infligido. El objetivo ha de tener éxito en una salvación de `CD 26 Voluntad` o quedará afectado por una [[Conjuros/Sugerencia|Sugerencia]] para someterse a más acciones de pasión en lugar de [[Acciones/Huir|Huir]]."

  - name: "Don profano"
    desc: "`pf2:3` (divine,mental) **Frecuencia** una vez al día\n* * *\n\n**Efecto** El súcubo otorga un don profano a un humanoide voluntario. Dicha criatura obtiene un bonificador +1 por estatus a las tiradas de ataque, tiradas de habilidad y tiradas de salvación. Mientras el don persiste, el súcubo se puede comunicar telepáticamente con el objetivo a cualquier distancia, ver a través de sus sentidos y designar como objetivo a la criatura con sugerencia mediante el vínculo telepático. Además, la criatura usa un desenlace con un grado de éxito peor que lo que le sale en los dados en sus tiradas de salvación contra los conjuros de [[Conjuros/Sugerencia|Sugerencia]] del súcubo.\n\nUn humanoide no puede tener más de un don profano a la vez, y un súcubo no puede conceder más de un don profano a la vez. Eliminar el don requiere un ritual de expiar. El súcubo puede eliminar el don como una acción gratuita haciendo que el receptor quede [[Estados/Anonadado|Atontado 3]] con una duración ilimitada.\n\nUn súcubo convocado no puede conceder un don profano.\n\n[[Efectos de Bestiario/Efecto_ Don profano|Efecto: Don profano]]"
 
```



Los súcubos son manifestaciones del pecado de la lujuria destructiva, además de ser los más atractivos de todos los demonios, como requiere su papel de seducir a los mortales para que caigan en el pecado. El concepto de género es fluido para un súcubo y pueden adoptar incontables formas humanoides de cualquier género para que les ayuden en sus objetivos. La mayoría tiene una forma verdadera femenina (los íncubos, que por lo general tienen una forma verdadera masculina, son un tipo de demonio diferente) pero, sea cual sea su género aparente, un demonio de la lujuria es sobrenaturalmente bello o agradable, pero con cuernos curvos, alas de murciélago, garras afiladas y cola sinuosa.

Cuando va disfrazado como un humanoide mortal en el Universo, un súcubo susurra a los oídos de los mortales, animándolos a perseguir sus deseos más oscuros y destructivos, empujándolos a la depravación y utilizando la magia tan solo si falla la persuasión. Si bien los mortales a menudo se centran en la aplicación de la lujuria por parte de los súcubos, estos demonios también pueden explotar fácilmente el ansia de poder, conocimiento, fama o cualquier otro deseo tan fácilmente como los apetitos más carnales. Su capacidad para infiltrarse en las sociedades les convierte en excelentes espías, asesinos y saboteadores políticos. En definitiva, los súcubos disfrutan de cualquier forma de socavar la cultura de los mortales.

* * *

Cuando el alma mortal de un pecador es juzgada y enviada a las Fisuras Exteriores, se puede convertir en un mortífero infernal: un demonio. Los demonios son encarnaciones vivas del pecado, ya se trate de los pecados clásicos como la ira o la gula, o de depravaciones más “especializadas” como la obsesión por la tortura o los actos de traición. Una vez formado, los objetivos de un demonio son dobles: amasar poder personal y corromper almas mortales para que queden mancilladas por el pecado. De esta forma, los demonios se aseguran un suministro inacabable de nuevos demonios para reforzar sus siempre crecientes filas en las Fisuras Exteriores.

Los demonios son criaturas egoístas y egocéntricas, y la mayoría cree firmemente que los mortales simplemente aparentan ser más virtuosos que los infernales. Les divierte tentar a los mortales para que se condenen porque satisface su ego a la vez que engrosa sus ejércitos. Como muchos otros infernales, una de las grandes recompensas de esta manipulación es satisfacer su hambre de almas. A sus ojos, el uso principal de dichas almas es engendrar nuevos demonios, que pueden servir como soldados, esclavos, peones o incluso moneda para sus amos, que son más poderosos.
