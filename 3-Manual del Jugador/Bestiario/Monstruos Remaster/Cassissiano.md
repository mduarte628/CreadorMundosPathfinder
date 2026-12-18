---
title: "Cassissiano"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.wcYOXUuTIWLw6Od4" 
tags:
  - pf2e/creature/type/angel
  - pf2e/creature/type/celestial
  - pf2e/creature/type/holy
  - pf2eMonster
  - pf2e/creature/level/1
  - remaster
statblock: inline
name: "Cassissiano"
level: 1
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/divine/angel/cassisian.webp| ]]
source: "Monstruos Remaster"
name: "Cassissiano"
level: "Criatura 1"

alignment: ""
size: "Menudo"
trait_01: [[angel]]
trait_02: [[celestial]]
trait_03: [[Sagrado]]
modifier: 6
perception:
  - name: "**Percepción**"
    desc: "+6; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Diabolic, Draconic, Empyrean"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +6, Diplomacia: +6, Religión: +6, Sigilo: +6"
abilityMods: [-1, 1, 2, -1, 1, 1]
sourcebook: "_PF2e_"
speed: 5 pies, fly 40 pies
ac: 16
armorclass:
  - name: CA
    desc: "16 +1 por estatus contra criaturas sacrílegas; <br> <br> __Fort__ +7, <br> __Ref__ +6, <br> __Vol__ +4; +1 por estatus a todas las salvaciones contra criaturas sacrílegas"
hp: 20
health:
  - name: ""
  - name: PG
    desc: "20; __Debilidades__ sacrílego 3; __Resistencias__ frío 3, fuego 3"
abilities_top:
  - name: ""

abilities_mid:
  - name: ""
  - name: "Transferir protección"
    desc: " (holy) Una criatura puede llevar puesto a un cassissiano voluntario como yelmo. Mientras lo hace, el cassissiano no puede actuar, pero extiende a su portador su bonificador +1 por estatus a la CA y a las salvaciones contra las criaturas sacrílegas. En cualquier momento, se puede separar de su portador con una acción individual.\n\n[[Efectos de Bestiario/Efecto_ Transferir protección|Efecto: Transferir protección]]"

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Cabezazo"
    desc: "+6 (ágil, sutil, sagrado, mágico, alcance 0 pies)\n__Daño__  1d6 - 1 Con"

  - name: "Conjuros divinos innatos"
    desc: "CD 16, ataque +8; __4ro __  _[[Conjuros/Leer augurios|Leer augurios]]_; __1ro __  _[[Conjuros/Curar|Curar]]_\n__Cantrips__  __(1ro)__ _[[Conjuros/Conocer el camino|Conocer el camino]]_, _[[Conjuros/Luz|Luz]]_"

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,divine,polymorph) Un cassissiano puede adoptar la apariencia de una paloma, un humanoide alado, un perro o un pez. Nuevamente, esto no cambia su velocidad o los bonificadores al ataque y al daño de sus Golpes, pero podría cambiar el tipo de daño que infligen dichos Golpes (por lo general a contundente). Cualquier cambio adicional debido a una forma específica se indica a continuación.\n\n*   **Perro**\n    \n    *   **tamaño** Pequeño\n    *   [[Bestiario - Glosario de habilidades/Olfato|Olfato (impreciso) 30 pies (9 m)]]\n    *   **Velocidad** 40 pies (12 m)\n    *   **Habilidades** Atletismo +6\n    *   **Cuerpo a cuerpo** `pf2:1` mandíbulas +7, **Daño** 1d6+2 perforante más [[Bestiario - Glosario de habilidades/Derribo|Derribo]]\n*   **Pez**\n    \n    *   **Velocidad** nadar 30 pies (9 m)\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Rayos oculares"
    desc: "`pf2:2` (concentrar,divine,holy) El cassissiano emite rayos de calor o de frío desde sus ojos, que infligen 2d6 daño por frío o 2d6 daño por fuego (salvación `CD 17 Reflejos`) a todas las criaturas en una línea de 15 pies (4,5 m). A continuación, no puede volver a usar Rayos oculares durante 1d4 asaltos."

  - name: "Depósito de Saber"
    desc: "  Aunque un cassissiano no es particularmente inteligente, tiene una memoria perfecta y puede recordar todo lo que ve y oye. Esto le permite hacer pruebas de Saber sobre cualquier tema con un modificador +10, supuesto (a discreción del DJ) que se haya tropezado anteriormente con el tema en cuestión. La limitada inteligencia del cassissiano a menudo le impide aprovechar dicho conocimiento activamente, por lo que es mejor como recurso que como agente en cuanto a utilizar la información se requiere."

  - name: "[[Bestiario - Glosario de habilidades/Derribo|Derribo]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Derribo en su entrada de daño\n* * *\n\n**Efecto** El monstruo trata de [[Actions/trip|trip]]{derribar} a la criatura como acción gratuita. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura."
 
```



Los más débiles de los ángeles, los cassissianos suelen funcionar como lacayos y mensajeros de ángeles más poderosos o bien como guías espirituales para los mortales. A pesar de su limitada inteligencia, tienen un don para los recuerdos precisos, particularmente con la escritura. La mayoría se forman a partir de las almas de mortales de confianza, pero otros se alzan de fragmentos de ángeles mayores destruidos al servicio de los reinos celestiales.

* * *

Las huestes celestiales de los ángeles son mensajeros y guerreros, y se dividen en coros basándose en sus aptitudes y en sus ámbitos de influencia. Los ángeles fueron una de las primeras creaciones de los dioses y muchos siguen ayudando a través del cosmos a sus justos creadores. Sin embargo, la mayor parte de los ángeles de los tiempos modernos no son creaciones directas de lo divino sino que consisten en almas mortales ascendidas de los Planos celestiales.

La mayoría de los ángeles no afiliados viven en el Nirvana, el plano de la virtud y la ilustración. Los ángeles afiliados con algún dios viven en los dominios de este o en otras áreas en la que este tiene influencia. Sin importar dónde residen o el servicio que prestan, los ángeles siguen siendo mensajeros benévolos, que disponen de auras mágicas para ayudar a sus aliados.
