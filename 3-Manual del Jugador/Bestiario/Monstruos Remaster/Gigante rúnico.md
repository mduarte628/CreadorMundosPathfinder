---
title: "Gigante rúnico"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.jWpIZMp2ySfVjz6j" 
tags:
  - pf2e/creature/type/giant
  - pf2e/creature/type/humanoid
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/16
  - remaster
statblock: inline
name: "Gigante rúnico"
level: 16
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/humanoid/giant/rune-giant.webp| ]]
source: "Monstruos Remaster"
name: "Gigante rúnico"
level: "Criatura 16"
rare_03: [[Poco Común]]
alignment: ""
size: "Gargantuesco"
trait_01: [[giant]]
trait_02: [[Humanoide]]
trait_03: [[unholy]]
modifier: 28
perception:
  - name: "**Percepción**"
    desc: "+28; Visión en la penumbra"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Jotun, Petran"
skills:
  - name: "**Habilidades**"
    desc: "Arcanos: +28, Atletismo: +32, Artesanía: +28, Intimidación: +28, Sociedad: +27"
abilityMods: [9, 2, 7, 2, 6, 4]
sourcebook: "_PF2e_"
speed: 45 pies, fly 45 pies
ac: 38
armorclass:
  - name: CA
    desc: "38; <br> <br> __Fort__ +33, <br> __Ref__ +26, <br> __Vol__ +28"
hp: 330
health:
  - name: ""
  - name: PG
    desc: "330; __Inmunidades__  fuego"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Lanza larga|+1 De golpe Lanza larga]], [[Equipamiento/Mandoble|+2 Golpe mayor Mandoble]], [[Equipamiento/Armadura laminada|Armadura laminada]]"
  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Golpe reactivo (especial)]]"
    desc: "`pf2:r`  El gigante rúnico obtiene una reacción adicional al inicio de cada uno de sus turnos, que tan solo puede usar para asestar un Golpe reactivo.\n* * *\n\n**Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandoble"
    desc: "+33 (mágico, alcance 20 pies, versátil per)\n__Daño__  3d12 + 17 Cortante"

  - name: "**Cuerpo a cuerpo** `pf2:1` Espada larga"
    desc: "+32 (mágico, alcance 25 pies)\n__Daño__  2d8 + 17 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Puño"
    desc: "+31 (ágil, alcance 20 pies, sin armas)\n__Daño__  3d8 + 17 Con"

  - name: "Conjuros arcanos innatos"
    desc: "CD 35, ataque +27; __8ro __  _[[Conjuros/Hechizar|Hechizar]]_, _[[Conjuros/Sugerencia|Sugerencia]]_; __7ro __  _[[Conjuros/Volar|Volar (constante)]]_; __6ro __  _[[Conjuros/Dominar|Dominar (x3)]]_, _[[Conjuros/Visión verdadera|Visión verdadera]]_; __5ro __  _[[Conjuros/Recado|Recado]]_; __4ro __  _[[Conjuros/Hechizar|Hechizar (a voluntad)]]_, _[[Conjuros/Sugerencia|Sugerencia (a voluntad)]]_"

  - name: "Comandar gigantes"
    desc: "  Cuando un gigante rúnico lanza un conjuro mental contra otro gigante, la CD es 39 en lugar de 35."

  - name: "Exigencia"
    desc: " (arcane,mental) Cuando un gigante rúnico lanza su conjuro innato [[Conjuros/Recado|Recado]], también puede lanzar [[Conjuros/Sugerencia|Sugerencia]] sobre el objetivo."

  - name: "Runas brillantes"
    desc: " (arcane,light) **Desencadenante** El gigante rúnico utiliza una aptitud arcana o lanza un conjuro arcano\n* * *\n\n**Efecto** Las runas del cuerpo del gigante destellan con energía mágica. Cada criatura en una emanación de 10 pies (3 m) debe hacer una salvación de `CD 35 Fortaleza`.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada.\n\n**Éxito** La criatura queda [[Estados/Deslumbrado|Deslumbrada]] durante 1 asalto.\n\n**Fallo** La criatura queda [[Estados/Cegado|Cegada]] durante 1 asalto."

  - name: "Invocar runa"
    desc: "`pf2:1` (arcane,concentrar,electricity) El gigante rúnico invoca una de las runas de su cuerpo, haciendo que dispare un cono de 30 pies (9 m) de chispas que inflige 6d12 daño por electricidad a todas las criaturas del cono (salvación `CD 37 Reflejos`).\n\nEl gigante no puede usar de nuevo Invocar runa durante 1d4 asaltos.\n\nUna copia brillante de la runa invocada aparece en una sola arma empuñada por el gigante, concediendo a la misma un efecto de los indicados a continuación a elección del propio gigante. El efecto sobre el arma dura 1 minuto. Si el gigante coloca una nueva runa sobre un arma, cualquier runa previamente colocada desaparece de inmediato, acabando su efecto.\n\n*   **Runa de destrucción** El arma obtiene el rasgo letal con tres dados de daño de arma del mismo tamaño de dado que el arma base, y una criatura impactada queda [[Estados/Drenado|Drenada 1]] hasta que tiene éxito en una salvación de `CD 35 Fortaleza`.\n*   **Runa de llamas** El arma inflige 3d6 daño por fuego adicional en todos los ataques.\n*   **Runa de castigo** Cuando el arma impacta, el gigante puede Empujar al objetivo hacia atrás 10 pies (3 m), o 20 pies (6 m) con un impacto crítico.\n*   **Runa de espacio** Durante el turno del gigante rúnico, el alcance del arma se incrementa a 60 pies (18 m)."

  - name: "Barrido ancho"
    desc: "`pf2:1`  El gigante rúnico da un solo Golpe de mandoble y compara el resultado de la tirada de ataque con la CA de hasta dos enemigos dentro de su alcance. Esto cuenta como dos ataques para el penalizador al ataque múltiple del gigante."
 
```



Los gigantes rúnicos son tiranos entre su propia especie, y se les ha dado el poder de dar órdenes y controlar mágicamente a otros gigantes. Antiguamente servían a unos amos aún más poderosos (unos poderosos magos conocidos como señores de las runas) y al hacerlo, dirigían ejércitos enteros de gigantes al servicio de los imperios de los señores de las runas.

En las eras transcurridas desde el colapso de dichos imperios, los gigantes rúnicos han persistido, aunque para el mundo exterior son poco más que horrores de leyenda. Suelen habitar en las cordilleras montañosas más remotas, altas y escarpadas, pero también se les puede hallar en inmensas ruinas en lo alto de islas perdidas, valles glaciares o regiones incluso más remotas o mágicas.

Docenas de runas decoran la impactante carne color carbón de un gigante rúnico. Son criaturas colosales , que miden de promedio 40 pies (12 m) de altura y pesan 25 000 libras (11 250 kg).

* * *

Los gigantes son enormes criaturas humanoides que viven en regiones remotas de todo el mundo. Varían ampliamente, pero les une su apetito, que requiere sustento de su propio elemento, junto con los festines que cabría esperar de tan enorme humanoide. Aunque es un asunto sencillo para algunos gigantes, los tipos más esotéricos encuentran que esta necesidad es una dura realidad. Mientras que un enorme puñado de hielo o nieve junto a su comida satisfará a un gigante de la escarcha, los gigantes de la sombra ansían las sombras coaguladas del Inframundo.
