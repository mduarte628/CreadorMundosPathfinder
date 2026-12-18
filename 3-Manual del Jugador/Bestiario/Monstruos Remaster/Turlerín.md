---
title: "Turlerín"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.wlfaHPay32BEg2bN" 
tags:
  - pf2e/creature/type/fey
  - pf2eMonster
  - pf2e/creature/level/12
  - remaster
statblock: inline
name: "Turlerín"
level: 12
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fey/gimmerling.webp| ]]
source: "Monstruos Remaster"
name: "Turlerín"
level: "Criatura 12"

alignment: ""
size: "Pequeño"
trait_01: [[fey]]
modifier: 21
perception:
  - name: "**Percepción**"
    desc: "+21; Visión en la penumbra"
languages:
  - name: "**Idiomas**"
    desc:  "Aklo, Común, Fey"
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +22, Artesanía: +23, Engaño: +25, Naturaleza: +21, Sigilo: +25, Latrocinio: +25"
abilityMods: [4, 7, 4, 5, 3, 4]
sourcebook: "_PF2e_"
speed: 30 pies
ac: 34
armorclass:
  - name: CA
    desc: "34; <br> <br> __Fort__ +22, <br> __Ref__ +25, <br> __Vol__ +19"
hp: 235
health:
  - name: ""
  - name: PG
    desc: "235; __Debilidades__ hierro frio 10"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Ballesta de mano|+1 De golpe Ballesta de mano]], 20x [[Equipamiento/Virotes|Virotes]]"
  - name: "Sentido del hambre (impreciso) 30 pies (9 m)"
    desc: "  El turlerín siente a las criaturas que requieren comida para vivir."

abilities_mid:
  - name: ""
  - name: "Aura traicionera"
    desc: " (aura,primal) 15 pies (4,5 m).\n\nRaíces enredadas, pequeños agujeros, rocas puntiagudas y otros obstáculos aparecen en las superficies del interior del aura, creando terreno difícil."

  - name: "Zancadilla"
    desc: "`pf2:r`  **Desencadenante** Una criatura falla críticamente un ataque cuerpo a cuerpo para acertar al turlerín o se mueve a un espacio en el interior de su Aura traicionera\n* * *\n\n**Efecto** La criatura desencadenante debe hacer una salvación de `CD 32 Reflejos`.\n* * *\n\n**Éxito crítico** El objetivo no resulta afectado.\n\n**Éxito** El objetivo queda [[Estados/Desprevenido|Desprevenido]] hasta el inicio de su siguiente turno.\n\n**Fallo** La criatura sufre 2d10 daño contundente y queda desprevenida hasta el inicio de su siguiente turno.\n\n**Fallo crítico** Igual que fallo, y el objetivo queda [[Estados/Tumbado|Tumbado]]."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+26 (ágil, sutil, sin armas)\n__Daño__  2d8 + 7 Cortante plus *disarm*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+26 (sutil, sin armas)\n__Daño__  3d8 + 7 Per 2d6 veneno"

  - name: "**A distancia** `pf2:1` Hand Crossbow"
    desc: "+28 (recarga 1)\n__Daño__  2d6 + 3 Per 2d6 veneno"

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,polymorph,primal) El turlerín adopta la apariencia de cualquier humanoide. En forma humanoide, pierde su aura traicionera y su equipo parecen ser baratijas o juguetes. Si la forma elegida carece de garras o de colmillos, pierde el Golpe correspondiente. Si pierde su Golpe de garra, obtiene un Golpe de puño que es idéntico excepto que inflige daño contundente.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Desarme taimado"
    desc: "`pf2:1`  **Requisitos** La última acción del turlerín fue un Golpe de garra con éxito\n* * *\n\n**Efecto** El turlerín trata de [[Acciones/Desarmar|Desarmar]] a la criatura impactada. Obtiene un bonificador +4 por estatus a las pruebas de Atletismo. Esto ni aplica ni cuenta para el penalizador por ataque múltiple del turlerín."

  - name: "Ataque furtivo"
    desc: "  El turlerín inflige 2d6 daño de precisión adicional a las criaturas [[Estados/Desprevenido|Desprevenidas]]."

  - name: "Paso del embaucador"
    desc: "  El turlerín ignora el terreno difícil y no desencadena trampas con su movimiento."
 
```



Los turlerines son hadas pequeñas cambiaformas, que tienden emboscadas para saciar su hambre inacabable y su avaricia infantil. Estas hadas, curiosamente crueles, se obsesionan buscando y construyendo trampas poco usuales y armas sádicas, y su diversión favorita es ver esas trampas disparadas o las armas, empuñadas. Cuando residen en Golarion, se las encuentra frecuentemente en zonas urbanas, particularmente suburbios u otras partes de la población donde pueden pasar desapercibidas o ser fácilmente olvidadas, además de disponer de muchas víctimas entre las que elegir.

Un turlerín típico se disfraza como un niño en peligro, esperando atraer a otras criaturas suficientemente cerca como para robarlas. Se coloca en un peligro aparente utilizando una trampa, un constructo, un aliado sobornado o incluso un monstruo coaccionado.

Como quiera que a veces intercambian técnicas poco conocidas de herrería o de fabricación de trampas por regalos que sacian su curiosidad, su avaricia o su hambre, a veces han sido adorados como dioses menores de la forja. Algunos turlerines disciplinados funcionan como honorables artesanos, guardias de élite o espías para los semidioses conocidos como los Primogénitos, que habitan en las profundidades del Primer Mundo.
