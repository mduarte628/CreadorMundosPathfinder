---
title: "Quai Dau To"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.PGcU3Z7r6Dq62nWZ" 
tags:
  - pf2e/creature/type/beast
  - pf2eMonster
  - pf2e/creature/level/13
  - remaster
statblock: inline
name: "Quai Dau To"
level: 13
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/quai-dau-to.webp| ]]
source: "Monstruos Remaster"
name: "Quai Dau To"
level: "Criatura 13"

alignment: ""
size: "Enorme"
trait_01: [[Bestia]]
modifier: 25
perception:
  - name: "**Percepción**"
    desc: "+25; Visión en la oscuridad, Olfato (Impreciso) 120 pies"
languages:
  - name: "**Idiomas**"
    desc:  ""
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +27, Sigilo: +25, Supervivencia: +24"
abilityMods: [8, 4, 8, -3, 5, -1]
sourcebook: "_PF2e_"
speed: 40 pies, swim 30 pies
ac: 32
armorclass:
  - name: CA
    desc: "32; <br> <br> __Fort__ +26, <br> __Ref__ +19, <br> __Vol__ +21"
hp: 300
health:
  - name: ""
  - name: PG
    desc: "300; __Inmunidades__  cegado,  deslumbrado; __Debilidades__ sónico 15"
abilities_top:
  - name: ""

  - name: "Visión en la neblina"
    desc: "  El quai dau to ignora el estado [[Estados/Oculto|Oculto]] debido a la neblina y la niebla."

abilities_mid:
  - name: ""
  - name: "Visión espantosa"
    desc: " (aura,emoción,fear,mental,visual) 60 pies (18 m).\n\nEsta aura funciona como una aura de presencia espantosa `CD 32 Voluntad`, pero una criatura no hace su salvación hasta que ve al quai dau to.\n* * *\n\nUna criatura que entre por primera vez en el área debe hacer una salvación de Voluntad.\n\nSin importar el resultado de la tirada, la criatura queda temporalmente inmune a la Presencia aterradora de dicho monstruo durante 1 minuto.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada por la presencia.\n\n**Éxito** La criatura queda [[Estados/Asustado|Asustada 1]].\n\n**Fallo** La criatura queda [[Estados/Asustado|Asustada 2]].\n\n**Fallo crítico** La criatura queda [[Estados/Asustado|Asustada 4]]."

  - name: "Escamas reflectantes"
    desc: "`pf2:r`  **Desencadenante** Una criatura a 30 pies (9 m) o menos lanza un conjuro con el rasgo luz o usa una aptitud con el rasgo luz\n* * *\n\n**Efecto** El quai dau to ajusta su posición para reflejar la luz con sus escamas en una exhibición cegadora. Todas las criaturas en una emanación de 30 pies (9 m) deben tener éxito en una salvación de `CD 33 Fortaleza` o quedar [[Estados/Cegado|Cegadas]] durante 1 asalto."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+27 (alcance 10 pies, sin armas)\n__Daño__  3d12 + 14 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+27 (alcance 20 pies)\n__Daño__  3d8 + 14 Con"

  - name: "**Cuerpo a cuerpo** `pf2:1` Pata"
    desc: "+27 (ágil, sin armas)\n__Daño__  3d8 + 14 Con"

  - name: "Drenar agua"
    desc: "`pf2:1` (manipulate) **Requisitos** El quai dau to está a 10 pies (3 m) o menos de una masa de agua que por lo menos tiene 10 pies (3 m) de profundidad y su vejiga de agua está vacía\n* * *\n\n**Efecto** El quai dau to absorbe agua por la trompa para llenar su vejiga, reduciendo en 10 pies (3 m) el nivel de la masa de agua. Todas las criaturas en el agua en una emanación de 30 pies (9 m) quedan [[Estados/Desprevenido|Desprevenidas]] hasta el inicio del siguiente turno del quai dau to."

  - name: "Hinchar"
    desc: "`pf2:1`  El quai dau to hincha su cuerpo. Pasa a tamaño Gargantuesco, obtiene una Velocidad de vuelo de 30 pies (9 m) hasta el final del siguiente turno y a continuación Vuela. Se deshincha si queda [[Estados/Inconsciente|Inconsciente]] o si Disipa este efecto."

  - name: "Aliento de neblina"
    desc: "`pf2:1` (primal,water) **Requisitos** La vejiga de agua del quai dau to está llena\n* * *\n\n**Efecto** El quai dau to vacía su vejiga de agua para exhalar neblina en una emanación de 10 pies (3 m). Todas las criaturas en el interior de la neblina quedan [[Estados/Oculto|Ocultas]], y todas las criaturas en el exterior quedan ocultas a las criaturas del interior. La neblina se disipa al cabo de 1 asalto."

  - name: "Chorrear agua"
    desc: "`pf2:2` (primal,water) **Requisitos** La vejiga de agua del quai dau to está llena\n* * *\n\n**Efecto** El quai dau to vacía su vejiga de agua soplándola a través de su trompa, infligiendo 9d10 daño contundente a todas las criaturas en una línea de 90 pies (27 m), con una salvación `CD 33 Reflejos`. Una criatura que falla es empujada 10 pies (3 m) (o 20 pies [6 m] con un fallo crítico)."
 
```



Esta bestia de cabeza grande está cubierta de escamas brillantes; sus ojos son como grandes cacerolas de cobre y tiene la boca llena de dientes afilados. A pesar de su apariencia íctea, pasa la mayor parte de su tiempo en tierra cazando a lo largo de las orillas de los ríos o de los lagos. Utiliza la trompa para drenar el agua que le rodea antes de emplearla con habilidad mortal, y puede expeler el agua con una fuerza suficiente como para desmontar a un caballero con armadura de su caballo o con la suficiente delicadeza como para rodearse de un velo de niebla.

Un quai dau to es extremadamente sensible al sonido. Si oye demasiado ruido cerca de su terreno de caza, ataca violentamente. Su movimiento silencioso le permite sorprender a presas distraída a pesar de su enorme tamaño. Los investigadores han descubierto, tras muchos estudios, que carece de orejas en el sentido tradicional. Dispone de un órgano en la parte superior de su cráneo que se infla para contener el agua que utiliza en sus ataques. Este órgano es extremadamente sensible a las vibraciones del aire y lo utiliza como pseudooreja.
