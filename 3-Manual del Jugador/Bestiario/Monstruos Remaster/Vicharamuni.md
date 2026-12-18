---
title: "Vicharamuni"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.WeKI1Wjmzn9EXc4v" 
tags:
  - pf2e/creature/type/beast
  - pf2e/creature/type/holy
  - pf2eMonster
  - pf2e/creature/level/10
  - remaster
statblock: inline
name: "Vicharamuni"
level: 10
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/naga-vicharamuni.webp| ]]
source: "Monstruos Remaster"
name: "Vicharamuni"
level: "Criatura 10"
rare_03: [[Poco Común]]
alignment: ""
size: "Grande"
trait_01: [[Bestia]]
trait_02: [[Sagrado]]
modifier: 22
perception:
  - name: "**Percepción**"
    desc: "+22; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Empyrean"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +22, Atletismo: +21, Engaño: +18, Diplomacia: +21, Sigilo: +20, Saber (Cielo): +21"
abilityMods: [5, 6, 5, 3, 5, 4]
sourcebook: "_PF2e_"
speed: 25 pies, swim 25 pies
ac: 31
armorclass:
  - name: CA
    desc: "31; <br> <br> __Fort__ +20, <br> __Ref__ +21, <br> __Vol__ +22"
hp: 175
health:
  - name: ""
  - name: PG
    desc: "175"
abilities_top:
  - name: ""

abilities_mid:
  - name: ""
attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Colmillos"
    desc: "+22 (sutil, sagrado, alcance 10 pies)\n__Daño__  3d10 + 8 Per plus *vicharamuni-venom*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+22 (ágil, sutil, sagrado, alcance 20 pies)\n__Daño__  3d8 + 8 Con plus *coils-of-knowledge*"

  - name: "**A distancia** `pf2:1` Spit"
    desc: "+22 (ágil, sagrado, veneno)\n__Daño__ "

  - name: "Conjuros divinos espontáneo"
    desc: "CD 29, ataque +21; __5ro __ (4 slots) _[[Conjuros/Aliento vital|Aliento vital]]_, _[[Conjuros/Disipar magia|Disipar magia]]_, _[[Conjuros/Inmolación divina|Inmolación divina]]_; __4ro __ (4 slots) _[[Conjuros/Limpiar aflicción|Limpiar aflicción]]_, _[[Conjuros/Relámpago|Relámpago]]_, _[[Conjuros/Volar|Volar]]_; __3ro __ (4 slots) _[[Conjuros/Crisis de fe|Crisis de fe]]_, _[[Conjuros/Leer la mente|Leer la mente]]_, _[[Conjuros/Luz sagrada|Luz sagrada]]_; __2ro __ (4 slots) _[[Conjuros/Calmar|Calmar]]_, _[[Conjuros/Explosión de ruido|Explosión de ruido]]_, _[[Conjuros/Ver lo invisible|Ver lo invisible]]_; __1ro __ (4 slots) _[[Conjuros/Curar|Curar]]_, _[[Conjuros/Protección|Protección]]_, _[[Conjuros/Vínculo espiritual|Vínculo espiritual]]_\n__Cantrips__  __(5ro)__ _[[Conjuros/Atontar|Atontar]]_, _[[Conjuros/Congelación|Congelación]]_, _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Estabilizar|Estabilizar]]_, _[[Conjuros/Leer el aura|Leer el aura]]_, _[[Conjuros/Luz|Luz]]_, _[[Conjuros/Mano telecinética|Mano telecinética]]_"

  - name: "Anillos de conocimiento"
    desc: " (force,magical) El agarre de la naga es más espiritual que físico. Una criatura acertada por la cola de una smaranava debe tener éxito en una salvación de `CD 25 Voluntad` o quedar [[Estados/Agarrado|Agarrada]] por la cola hasta que [[Acciones/Huir|Huye]], la naga la libera con una acción de Interactuar o la naga muere.\n\nUn cautivo sufre un penalizador -4 por estatus a Huir, pero puede hacer una prueba de Ocultismo o de Religión para Huir en lugar de las opciones usuales, sin sufrir este penalizador."

  - name: "[[Bestiario - Glosario de habilidades/Constreñir mayor|Constreñir mayor]]"
    desc: "`pf2:1`  3d8+5 contundente, `CD 29 Fortaleza`\n* * *\n\nEl monstruo inflige la cantidad indicada de daño a cualquier número de criaturas [[Estados/Agarrado|Agarradas]] o [[Estados/Neutralizado|Neutralizadas]] por él. Cada una de dichas criaturas puede hacer una salvación básica de Fortaleza con la CD indicada. Una criatura que falla esta salvación queda [[Estados/Inconsciente|Inconsciente]] y la que tiene éxito queda a continuación temporalmente inmune a quedar inconsciente debido a Constreñir mayor durante 1 minuto."

  - name: "Veneno espiritual"
    desc: "  Una vicharamuni puede negar cualquier daño que su veneno inflige a una criatura. Además, la naga puede lanzar cualquiera de sus conjuros divinos sobre una criatura afectada por su veneno, sean cuales sean el alcance o la línea de efecto."

  - name: "Veneno de vicharamuni"
    desc: " (divine,holy,mental,veneno,spirit) **Tirada de Salvación** `CD 29 Voluntad`\n* * *\n\n**Duración máxima** 6 asaltos\n\n**Etapa 1** 3d6 espiritual (1 asalto)\n\n**Etapa 2** 3d6 espiritual y [[Estados/Drenado|Drenado 1]] (1 asalto)"
 
```



Las nagas despertadas son maestras sabias y benévolas de la gente y de los lugares. Buscan guiar y nutrir el mundo que les rodea, detectando a los mortales o a los lugares que tienen un significado sobrenatural en potencia. Una vez localizados, dichas nagas proporcionan instrucción y pruebas divinas con las que forjar a sus custodios para que sean fuertes e impartirles una comprensión más profunda del bien y el mal. Aunque los alumnos las consideran maestras adustas e intimidantes, aquellos a quienes ha enseñado una vicharamuni a menudo llegan a ser grandes héroes.

Las nagas despertadas son similarmente atentas en lo que a guiar a sus jóvenes se refiere. Al llegar a la edad adulta, a una naga se le presenta una prueba final antes de ser animada a abandonar el nido y buscar sus propias maravillas naturales o mortales prometedores. A veces generaciones enteras de nagas podrían guardar el mismo lugar o línea familiar, traspasando de padres a hijos el honor de dicho cuidado. En esos casos, las nagas progenitoras eligen por lo menos a uno de sus vástagos para que se quede atrás y se convierta en la guardiana de su custodiado ancestral, lo que proporciona a los progenitores la tranquilidad de saber que el lugar que protegieron continuará siendo protegido por sus descendientes.

* * *

Las nagas son seres serpentinos provistos de poderes mágicos y una aguda inteligencia. Físicamente parecen enormes serpientes, aunque a menudo lucen joyas y otros adornos que las separan claramente de sus parientes animales. Utilizan su magia innata y sus colmillos venenosos para mantener a raya a casi todos sus enemigos, excepto los más recios. Mantienen sus planes en secreto, considerando que su papel cósmico es sacrosanto y está más allá de la comprensión de los eruditos foráneos. Su escaso interés en explicarse a sí mismas, o incluso en sugerir alianzas, las ha llevado a una larga historia de conflictos con sus vecinos, que las ven como altivas, arrogantes o engañosas.

Las nagas a menudo tienen un fuerte sentido del deber hacia el papel que creen tener en el Universo, incluso si les conduce a fines violentos o trágicos. Muchos las ven como duras y adustas debido a su devoción, terroríficas en su majestad y a la vez poseídas de un aura de trascendencia.
