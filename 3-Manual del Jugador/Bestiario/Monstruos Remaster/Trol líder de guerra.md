---
title: "Trol líder de guerra"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.RtSPbnOyxxQzkLek" 
tags:
  - pf2e/creature/type/giant
  - pf2e/creature/type/humanoid
  - pf2e/creature/type/troll
  - pf2e/creature/type/wood
  - pf2eMonster
  - pf2e/creature/level/10
  - remaster
statblock: inline
name: "Trol líder de guerra"
level: 10
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/humanoid/troll/troll-king.webp| ]]
source: "Monstruos Remaster"
name: "Trol líder de guerra"
level: "Criatura 10"

alignment: ""
size: "Grande"
trait_01: [[giant]]
trait_02: [[Humanoide]]
trait_03: [[troll]]
trait_04: [[Madera]]
modifier: 19
perception:
  - name: "**Percepción**"
    desc: "+19; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Jotun"
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +21, Artesanía: +15, Intimidación: +22, Naturaleza: +17, Supervivencia: +17"
abilityMods: [7, 3, 7, -1, 1, 4]
sourcebook: "_PF2e_"
speed: 30 pies
ac: 29
armorclass:
  - name: CA
    desc: "29 (26 más visión periférica total después de Quitarse la armadura); <br> <br> __Fort__ +23, <br> __Ref__ +17, <br> __Vol__ +15"
hp: 240
health:
  - name: ""
  - name: PG
    desc: "240, regeneración 20 (desactivada por electricidad o fuego); __Debilidades__ fuego 10, electricidad 10"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "2x [[Equipamiento/Hacha de batalla|+1 De golpe Hacha de batalla]], [[Equipamiento/Armadura de placas y mallas|Armadura de placas y mallas]]"
  - name: "Fácilmente engañado"
    desc: "  El trol líder de guerra sufre un penalizador -4 por circunstancia a la CD de sus pruebas de Percepción contra las pruebas de Engaño."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Regeneración|Regeneración 20 (desactivada por electricidad o fuego)]]"
    desc: "  Un monstruo con esta aptitud recupera la cantidad indicada de Puntos de Golpe cada asalto al inicio de su turno. Su estado [[Estados/Moribundo|Moribundo]] nunca se incrementa más allá de moribundo 3 mientras la regeneración permanece activa. Sin embargo, si sufre daño de un tipo indicado en la entrada de regeneración, esta se desactiva hasta el final de su siguiente turno. Desactiva la regeneración antes de aplicar cualquier daño de un tipo indicado, puesto que dicho daño podría matar al monstruo llevándolo a moribundo 4."

  - name: "Rugido furioso"
    desc: "`pf2:r`  **Desencadenante** El trol líder de guerra sufre daño por fuego o electricidad\n* * *\n\n**Efecto** El líder de guerra utiliza su Rugido primordial y, si es consciente del origen del daño, puede dar una Zancada en esa dirección. Si está sufriendo daño persistente por fuego, hace una `CD 15 Básico` para eliminarlo."

  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Ataque de oportunidad]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+23 (alcance 10 pies, sin armas)\n__Daño__  2d12 + 13 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+23 (ágil, alcance 10 pies, sin armas)\n__Daño__  2d8 + 13 Cortante"

  - name: "**Cuerpo a cuerpo** `pf2:1` Hacha de batalla"
    desc: "+24 (mágico, alcance 10 pies, barrido)\n__Daño__  2d8 + 13 Cortante"

  - name: "Rugido primordial"
    desc: "`pf2:1` (auditivo,emoción,fear,mental) El líder de guerra desata un rugido bestial. Cada criatura que no es un trol en una emanación de 100 pies (30 m), debe hacer una salvación de `CD 29 Voluntad`. A continuación, la criatura queda temporalmente inmune durante 10 minutos.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada.\n\n**Éxito** La criatura queda [[Estados/Asustado|Asustada 1]].\n\n**Fallo** La criatura queda [[Estados/Asustado|Asustada 2]].\n\n**Fallo crítico** La criatura queda [[Estados/Asustado|Asustada 3]]."

  - name: "Quitarse la armadura"
    desc: "`pf2:1` (manipulate) El líder de guerra suelta la armadura de su carne. Automáticamente se cura 60 Puntos de Golpe en una oleada de regeneración, además de hacer crecer extremidades retorcidas y rostros deformes.\n\nSin su armadura, la CA del líder de guerra baja a 26 pero tiene [[Bestiario - Glosario de habilidades/Visión periférica total|Visión periférica total]] de las nuevas caras.\n\nVolverse a poner la armadura requiere 10 minutos y esta aptitud no se puede utilizar de nuevo hasta que ha pasado 1 hora."

  - name: "Barrido con las hachas"
    desc: "`pf2:3`  **Requisitos** El líder de guerra está empuñando dos hachas de batalla\n* * *\n\n**Efecto** El líder de guerra da un Golpe de hacha de batalla contra cada criatura a su alcance y el bonificador por barrido se aplica a cada ataque. Estos ataques cuentan contra su penalizador al ataque múltiple, pero el penalizador no se incrementa hasta después de todos los ataques."
 
```



Debido a su larga vida, a veces los troles se abren camino a través de las distracciones gemelas del hambre y del dolor para averiguar más cosas acerca del mundo que les rodea. Para gestionar su regeneración, aprenden a cubrirse con toscas armaduras que lentamente quedan integradas en la capa superior de su carne. Marcados por esta armadura y ayudados por su inteligencia superior, estos líderes de guerra reúnen a un buen número de congéneres para sus partidas de incursión.

El líder de guerra presentado aquí es un trol del bosque, pero también podría ser de otro tipo. Muchos de ellos se han adaptado a las tácticas de batalla que mejor encajan con su entorno natal.

* * *

Brutales, voraces, crueles y prácticamente invencibles: esta es la descripción estándar que daría un aldeano de los temibles monstruos conocidos como troles. Los orígenes de estos relatos son ciertamente verdaderos. Su carne vuelve a crecer de forma infinita, llegando incluso a hacer que les broten extremidades aberrantes o cabezas adicionales si no se las poda y, junto con semejante crecimiento sin restricciones, va un hambre infinita. Sin embargo, incluso en el proceso de atiborrarse, encuentran oportunidad para burlarse de sus presas e infligirles crueldades mezquinas.

Su aptitud para sobrevivir es tan fuerte que creen que incluso el trozo más pequeño de carne se regenerará lentamente hasta reconstruir por completo una forma nueva, sufriendo mientras todos los poderes de la tierra se reúnen para revivirlo. A pesar del dolor, consideran que su inatacable vitalidad es una bendición de su creador. Pocos de ellos han oído la risa de los demonios que afirman que dicho creador maldijo a los troles y los arrojó desde una enorme altura, atándoles de forma que jamás se alzaran de nuevo.

Prefieren permanecer solitarios, acaparando toda la comida. En raras circunstancias, un ejemplar viejo y poderoso dirige grupos de otros troles. Dichos líderes de guerra tienen la suficiente astucia para dirigir a sus hordas en asaltos y masacres devastadores, de forma que su presencia altera permanentemente el ecosistema que les rodea. Su vínculo con su entorno es un aspecto a menudo mal entendido de estos monstruos, y se hace más agudo con la edad y el poder de uno de ellos. Esto no quiere decir que sean valerosos protectores de la Naturaleza. Son crueles y territoriales y marchitarían su propio territorio para siempre si eso significara más comida para un solo día.
