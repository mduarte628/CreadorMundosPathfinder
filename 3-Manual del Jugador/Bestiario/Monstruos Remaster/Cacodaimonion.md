---
title: "Cacodaimonion"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.ZZMZXH6SaToBvLEx" 
tags:
  - pf2e/creature/type/daemon
  - pf2e/creature/type/fiend
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/1
  - remaster
statblock: inline
name: "Cacodaimonion"
level: 1
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fiendish/daemon/cacodaemon.webp| ]]
source: "Monstruos Remaster"
name: "Cacodaimonion"
level: "Criatura 1"

alignment: ""
size: "Menudo"
trait_01: [[daemon]]
trait_02: [[fiend]]
trait_03: [[unholy]]
modifier: 6
perception:
  - name: "**Percepción**"
    desc: "+6; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Daemonic; telepatía 100 pies (30 m)"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +8, Engaño: +5, Religión: +6, Sigilo: +8"
abilityMods: [0, 3, 2, -1, 1, 2]
sourcebook: "_PF2e_"
speed: 5 pies, fly 40 pies
ac: 16
armorclass:
  - name: CA
    desc: "16; <br> <br> __Fort__ +7, <br> __Ref__ +8, <br> __Vol__ +6"
hp: 22
health:
  - name: ""
  - name: PG
    desc: "22; __Inmunidades__  efectos de muerte; __Debilidades__ sagrado 3"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Telepatía|Telepatía 100 pies (30 m)]]"
    desc: " (aura,magical,mental) Un monstruo con telepatía puede comunicarse mentalmente con cualquier criatura en el radio indicado, si comparten un idioma. Esto no le concede ningún acceso especial a sus pensamientos, ni comunica más información de lo que haría el habla normal."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros a voluntad|Conjuros a voluntad]]"
    desc: "  El monstruo puede lanzar sus conjuros a voluntad cualquier número de veces sin gastar espacios de conjuro."

abilities_mid:
  - name: ""
attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+8 (ágil, enfermedad, sutil, mágico, alcance 0 pies, sin armas, sacrílego)\n__Daño__  1d8 Per plus *cacodaemonia*"

  - name: "Conjuros divinos innatos"
    desc: "CD 17, ataque +9; __4ro __  _[[Conjuros/Leer augurios|Leer augurios]]_; __2ro __  _[[Conjuros/Invisibilidad|Invisibilidad (a voluntad, solo a sí mismo)]]_; __1ro __  _[[Conjuros/Miedo|Miedo]]_\n__Cantrips__  __(1ro)__ _[[Conjuros/Detectar magia|Detectar magia]]_"

  - name: "Cacodaimonia"
    desc: " (disease) El cacodaimonion puede comunicar telepáticamente con la criatura afligida a cualquier distancia en el mismo Plano.\n\n**Tirada de Salvación** `CD 17 Fortaleza`\n* * *\n\n**Etapa 1** portador (1 día)\n\n**Etapa 2** [[Estados/Anonadado|Anonadado 1]] (1 día)\n\n**Etapa 3** [[Estados/Anonadado|Anonadado 2]] (1 día)"

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,divine,polymorph) *   **Escorpión**\n    \n    *   **Tamaño** Pequeño\n    *   **Velocidad** 30 pies (9 m)\n    *   **Habilidades** Atletismo +6\n    *   **Cuerpo a cuerpo** pinza +8 (ágil, sutil), **Daño** 1d6+1 contundente más [[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]\n    *   **Cuerpo a cuerpo** aguijón +8 (ágil, sutil), **Daño** 1d6+1 perforante más 1d4 veneno\n*   **Lagarto**\n    \n    *   **Velocidad** 20 pies (6 m)\n    *   **Cuerpo a cuerpo** mandíbulas +8 (ágil, sutil), **Daño** 1d8+1 perforante\n    *   **Cuerpo a cuerpo** aguijón +8 (ágil, sutil), **Daño** 1d6+1 perforante más 1d4 veneno\n*   **Pulpo**\n    \n    *   **Tamaño** Pequeño\n    *   **Velocidad** 20 pies (6 m), nadar 30 pies (9 m)\n    *   **Habilidades** Atletismo +6\n    *   **Cuerpo a cuerpo** tentáculo +8 (sutil), **Daño** 1d8+1 contundente más [[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]\n    *   **Cuerpo a cuerpo** pico +8 (ágil, sutil), **Daño** 1d6 perforante más 2 veneno\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Encerrar alma"
    desc: "`pf2:3` (death,divine) **Frecuencia** una vez al día\n* * *\n\n**Efecto** El cacodaimonion ingiere el alma de una criatura inteligente a 30 pies (9 m) o menos que ha muerto en el último minuto. Cuando lo hace, le crece en el buche una gema del alma del tamaño de un puño (Dureza 2, PG 8) que puede regurgitar a voluntad como una acción de Interactuar. Destruir la gema libera el alma de su interior, pero no devuelve la vida a la criatura fallecida. Si un lanzador quiere devolver a la vida a una criatura cuya alma está atrapada en una gema del alma, fracasa si no tiene éxito en una prueba de `CD 30 Religion check`. Un éxito hace que la gema se resquebraje, con lo que la criatura vuelve a la vida de la forma habitual para el conjuro.\n\nUn infernal puede Interactuar para ingerir una gema del alma que está sosteniendo, condenándola al Plano nativo del infernal. El infernal obtiene curación rápida 5 durante 1 minuto.\n\n[[Efectos de Bestiario/Efecto_ Encerrar alma (curación)|Efecto: Encerrar alma (curación)]]"
 
```



Estas retorcidas personificaciones de la violencia y del despecho se engendran a partir de los remolinos de almas furiosas y retorcidas que se forman en las nieblas de Abaddon. Los cacodaimonions siempre están hambrientos de almas mortales y ansían crear sufrimiento. Unas esferas mordedoras repletas de dientes, aletas y espinas, son los daimonions más débiles, una amalgama de diversas formas mezquinas de morir sin la fuerza que deriva de centrarse en una única causa de muerte.

* * *

Habitantes del frío y desolado plano de Abaddon, a los daimonions les concede su forma la destrucción de la vida en todos sus aspectos, y es a ello a lo que se dedican. Buscan la muerte de todo ser mortal de la forma más dolorosa y horrible, al servicio de los Jinetes del Apocalipsis. Cada tipo de daimonion representa una forma diferente de morir, y sus poderes casi siempre están dirigidos a extender esa forma de muerte en particular. Mediante el uso de dichos poderes, pretenden arrastrar a toda la existencia a un pozo de angustia y desesperación y abocar todas las almas al olvido.

Mientras que los mortales que convocan daimonions suelen pretender el uso de los poderes destructivos y corruptores de dichas criaturas para sus propios fines, dichas criaturas siempre buscan formas de sembrar el miedo, la duda y la desesperación dondequiera que van. A menudo, disfrazan sus tramas como si fueran obra de otros infernales, sabiendo que dicha confusión multiplica el miedo de los mortales y les impide utilizar las armas más efectivas. Como resultado, los mortales instruidos se refieren a veces a los daimonions como “jinetes” en referencia a sus líderes o como “vendedores de almas” en referencia a la más próspera de sus industrias.

Mientras que muchos infernales pretenden tentar a los mortales para que vivan de forma maligna y nihilista a fin de incrementar su propio número y poder en sus Planos nativos, a los daimonions les empuja un hambre sobrenatural de almas mortales, y utilizan una gran variedad de métodos (entre ellos las gemas del alma de los cacodaimonions) para atraparlas. En Abaddon y en otros lugares inhóspitos del multiverso, las almas son simultáneamente una delicatessen, una mercancía y una fuente de poder mágico, y los daimonions se cuentan entre los mayores glotones, mercaderes y abusadores de este “recurso” espiritual.
