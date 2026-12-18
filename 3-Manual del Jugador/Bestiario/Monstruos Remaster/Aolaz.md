---
title: "Aolaz"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.z47z4wSzXAgHzUMa" 
tags:
  - pf2e/creature/type/construct
  - pf2eMonster
  - pf2e/creature/level/18
  - remaster
statblock: inline
name: "Aolaz"
level: 18
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/constructed/mechanical/aolaz.webp| ]]
source: "Monstruos Remaster"
name: "Aolaz"
level: "Criatura 18"
rare_03: [[Raro]]
alignment: ""
size: "Gargantuesco"
trait_01: [[construct]]
modifier: 33
perception:
  - name: "**Percepción**"
    desc: "+33; Visión en la penumbra"
languages:
  - name: "**Idiomas**"
    desc:  ""
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +35"
abilityMods: [9, 4, 8, -4, 6, 3]
sourcebook: "_PF2e_"
speed: 50 pies, fly 50 pies
ac: 42
armorclass:
  - name: CA
    desc: "42; <br> <br> __Fort__ +35, <br> __Ref__ +27, <br> __Vol__ +31"
hp: 255
health:
  - name: ""
  - name: PG
    desc: "255; __Inmunidades__  sónico,  sangrado,  efectos de muerte,  enfermedad,  condenado,  drenado,  fatigado,  curación,  ataques no letales,  paralizado,  veneno,  indispuesto,  espiritual,  inconsciente,  vitalidad,  vacío; __Resistencias__ físico 15 (excepto adamantita)"
abilities_top:
  - name: ""

  - name: "Oído perfecto"
    desc: "  Un aolaz tiene un sentido del oído increíble. Puede oír cualquier sonido a 1000 pies (300 m) o menos como si estuviera tan solo a 5 pies (1,5 m) del origen del mismo, y cualquier sonido a una milla (1,6 km) o menos como si tan solo estuviera a 30 pies (9 m) de su origen. El oído de un aolaz es un sentido preciso."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Trompa"
    desc: "+35 (mágico, alcance 20 pies, barrido, derribo)\n__Daño__  5d10 + 17 Con plus *Agarrón *"

  - name: "**Cuerpo a cuerpo** `pf2:1` Pata"
    desc: "+33 (mágico, alcance 10 pies, sin armas)\n__Daño__  5d8 + 15 Con"

  - name: "Conjuros arcanos innatos"
    desc: "CD 40, ataque +30; __9ro __  _[[Conjuros/Caminar sobre las aguas|Caminar sobre las aguas (constante)]]_, _[[Conjuros/Volar|Volar (constante)]]_"

  - name: "Rodar"
    desc: "`pf2:1`  El aolaz encoge la cabeza y rueda hasta convertirse en una esfera acorazada. Cuando Rueda, tiene CA 44, Fort +37, Ref +29, Vol +33 y una Velocidad de 100 pies (30 m) pero no puede utilizar sus Golpes de trompa ni su Explosión ultrasónica. Puede dar Golpes de pata mientras rueda, pero tan solo como parte de un Pisoteo. El aolaz puede utilizar esta acción de nuevo para desenroscarse y recuperar su forma normal."

  - name: "[[Bestiario - Glosario de habilidades/Pisotear|Pisotear]]"
    desc: "`pf2:3`  Enorme o más pequeño, pata, `CD 40 Reflejos`\n* * *\n\nEl monstruo da una Zancada hasta el doble de su Velocidad y puede atravesar el espacio de las criaturas del tamaño indicado, Pisoteando a cualquier criatura en cuyo espacio entra. El monstruo tan solo puede Pisotear a la misma criatura una vez en un solo uso de Pisotear. El monstruo inflige el daño del Golpe indicado, pero las criaturas pisoteadas pueden hacer una salvación básica de Reflejos con la CD indicada (sin daño con un éxito crítico, mitad de daño con un éxito y doble daño con un fallo crítico)."

  - name: "Explosión ultrasónica"
    desc: "`pf2:1` (arcane,sonic) El aolaz libera una tremenda explosión de energía sónica a partir de su trompa en una línea de 150 pies (45 m), infligiendo 12d10 daño sónico. La Frecuencia de este sonido es tal que es completamente imperceptible para los humanoides, pero el daño que causa es por demás evidente. Todas las criaturas en el área deben llevar a cabo una salvación de `CD 40 Fortaleza`.\n\nEl aolaz no puede utilizar de nuevo Explosión ultrasónica durante 1d4 asaltos.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada.\n\n**Éxito** La criatura sufre mitad de daño y queda [[Estados/Aturdido|Aturdida 1]].\n\n**Fallo** La criatura sufre daño completo y queda [[Estados/Aturdido|Aturdida 2]].\n\n**Fallo crítico** La criatura sufre doble daño y queda [[Estados/Aturdido|Aturdida 3]]."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Los aolazes son grandes bestias talladas en piedra y metal e imbuidos mágicamente con la esencia de la vida. Llevan largo tiempo perdidos, y son tan raros que los eruditos han tenido muy pocas oportunidades de estudiar especímenes activos. Los aolazes más conocidos son piezas de museo o reliquias de campos de batalla destruidas o desactivadas hace siglos, aunque algunos archivos fragmentados sugieren que se construyeron muchos más que podrían existir aún, sin haber sido desenterrados.

La mayor parte de los aolazes han sido construidos en forma de grandes bestias terrestres, como por ejemplo elefantes, rinocerontes o dinosaurios. Sea cual sea la criatura específica a la que un aolaz ha sido construido para parecerse, no está limitado a recorrer la tierra como su inspiración; ha sido imbuido con la aptitud mágica de perseguir a través del agua e incluso a través del aire. Pocos pueden escapar a la ira de un aolaz una vez ha sido despertada.
