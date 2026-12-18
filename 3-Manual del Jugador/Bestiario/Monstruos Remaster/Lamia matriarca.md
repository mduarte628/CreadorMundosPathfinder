---
title: "Lamia matriarca"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.xTWHwGBQH2JJjOvO" 
tags:
  - pf2e/creature/type/beast
  - pf2e/creature/type/humanoid
  - pf2eMonster
  - pf2e/creature/level/8
  - remaster
statblock: inline
name: "Lamia matriarca"
level: 8
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/humanoid/hybrid/lamia-matriarch.webp| ]]
source: "Monstruos Remaster"
name: "Lamia matriarca"
level: "Criatura 8"

alignment: ""
size: "Grande"
trait_01: [[Bestia]]
trait_02: [[Humanoide]]
modifier: 15
perception:
  - name: "**Percepción**"
    desc: "+15; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Chthonian, Común, Draconic"
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +18, Engaño: +20, Diplomacia: +20, Intimidación: +18, Ocultismo: +17, Sigilo: +16, Supervivencia: +13, Saber (sectas): +15"
abilityMods: [6, 4, 3, 3, 3, 6]
sourcebook: "_PF2e_"
speed: 30 pies, climb 30 pies, swim 30 pies
ac: 27
armorclass:
  - name: CA
    desc: "27; <br> <br> __Fort__ +13, <br> __Ref__ +18, <br> __Vol__ +17;  +1 por estatus a todas las salvaciones contra la magia"
hp: 135
health:
  - name: ""
  - name: PG
    desc: "135; __Inmunidades__  controlado; __Resistencias__ mental 10"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Cimitarra|+1 De golpe Cimitarra]]"
abilities_mid:
  - name: ""
attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Cimitarra"
    desc: "+19 (vigorosa, barrido)\n__Daño__  2d6 + 10 Cortante"

  - name: "Conjuros ocultistas espontáneos"
    desc: "CD 28, ataque +20; __3ro __ (4 slots) _[[Conjuros/Acelerar|Acelerar]]_, _[[Conjuros/Cautivar|Cautivar]]_, _[[Conjuros/Disipar magia|Disipar magia]]_, _[[Conjuros/Leer la mente|Leer la mente]]_; __2ro __ (4 slots) _[[Conjuros/Contorno borroso|Contorno borroso]]_, _[[Conjuros/Criatura ilusoria|Criatura ilusoria]]_, _[[Conjuros/Invisibilidad|Invisibilidad]]_; __1ro __ (4 slots) _[[Conjuros/Bendición|Bendición]]_, _[[Conjuros/Descarga de fuerza|Descarga de fuerza]]_, _[[Conjuros/Dolor fantasmal|Dolor fantasmal]]_, _[[Conjuros/Reconfortar|Reconfortar]]_\n__Cantrips__  __(3ro)__ _[[Conjuros/Atontar|Atontar]]_, _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Leer el aura|Leer el aura]]_, _[[Conjuros/Mano telecinética|Mano telecinética]]_, _[[Conjuros/Prestidigitación|Prestidigitación]]_"

  - name: "Conjuros ocultistas innatos"
    desc: "CD 28, ataque +20; __4ro __  _[[Conjuros/Hechizar|Hechizar (x3)]]_, _[[Conjuros/Sugerencia|Sugerencia (x3)]]_; __3ro __  _[[Conjuros/Dormir|Dormir]]_; __2ro __  _[[Conjuros/Contorno borroso|Contorno borroso]]_, _[[Conjuros/Disfraz ilusorio|Disfraz ilusorio (a voluntad)]]_, _[[Conjuros/Objeto ilusorio|Objeto ilusorio (a voluntad)]]_; __1ro __  _[[Conjuros/Ventriloquía|Ventriloquia (a voluntad)]]_"

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,occult,polymorph) La lamia matriarca puede adoptar la apariencia de un humanoide Mediano. Esto no cambia su Velocidad ni sus modificadores al ataque y al daño con sus Golpes, pero evita que utilice su Caricia de la matriarca. Cada lamia matriarca tiene una forma humanoide fija que se parece a su torso cuando está en su forma verdadera. Esta es la única forma humanoide que puede adoptar utilizando esta aptitud.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Caricia de la matriarca"
    desc: "`pf2:2` (curse,mental,occult) La lamia toca a una criatura, que debe tener éxito en una salvación de `CD 28 Voluntad` o quedar [[Estados/Anonadado|Anonadada 2]] ([[Estados/Anonadado|Anonadada 4]] con un fallo crítico). Si el objetivo falla salvaciones adicionales contra esta aptitud, el valor del estado se incrementa en 1 (hasta un máximo de [[Estados/Anonadado|Anonadado 4]]). El valor de este estado disminuye en 1 cada 24 horas."

  - name: "Tormenta de cimitarras"
    desc: "`pf2:3`  La lamia matriarca hace un ataque de cimitarra contra cada enemigo a su alcance. Cada uno cuenta para el penalizador al ataque múltiple, pero no se incrementa hasta después de efectuados todos los ataques. El primer enemigo al que inflige daño se ve sujeto a la Caricia de la matriarca."
 
```



Las inteligentes y poderosas lamias matriarcas albergan una ambición sin límites, siempre aspirando a poner más gente y más territorios en manos de su especie. Por consiguiente, suelen convertirse en las gobernantes de las demás lamias. A pesar de su crueldad hacia las demás criaturas, son ferozmente protectoras de las demás lamias y rápidamente ascienden al gobierno de sus sectas o de sus partidas de guerra. Sea cual sea el género de una lamia, estas lamias ascendidas son siempre conocidas como matriarcas. A una lamia matriarca la separa de su especie el poder oculto que persigue y algunas incluso han tenido designios grandilocuentes de romper la maldición animalista que las transformó. Sin embargo, todos los intentos llevados a cabo hasta ahora han acabado con la caída de dicha matriarca.

* * *

Las lamias son víctimas sanguinarias de una antigua maldición, de la que culpan a los dioses. De cintura hacia arriba, la mayor parte son humanoides, pero de cintura para abajo suelen tener cuerpo de serpiente. La magia siniestra es un don natural para una lamia, que prefiere usar ilusiones para engañar a sus presas y consumirlas después, o simplemente para torturarlas.
