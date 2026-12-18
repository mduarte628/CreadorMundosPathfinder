---
title: "Seraptis"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.MRtxbUXxRd21Z0vM" 
tags:
  - pf2e/creature/type/demon
  - pf2e/creature/type/fiend
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/15
  - remaster
statblock: inline
name: "Seraptis"
level: 15
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/demon-seraptis.webp| ]]
source: "Monstruos Remaster"
name: "Seraptis"
level: "Criatura 15"

alignment: ""
size: "Mediano"
trait_01: [[demon]]
trait_02: [[fiend]]
trait_03: [[unholy]]
modifier: 25
perception:
  - name: "**Percepción**"
    desc: "+25; Visión en la oscuridad, Visión verdadera"
languages:
  - name: "**Idiomas**"
    desc:  "Chthonian, Draconic, Empyrean; telepatía 100 pies (30 m), habla verdadera"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +30, Atletismo: +31, Engaño: +29, Religión: +27, Sigilo: +28"
abilityMods: [8, 7, 6, 3, 4, 6]
sourcebook: "_PF2e_"
speed: 40 pies, fly 40 pies
ac: 37
armorclass:
  - name: CA
    desc: "37; <br> <br> __Fort__ +27, <br> __Ref__ +28, <br> __Vol__ +25; +1 por estatus a todas las salvaciones contra la magia"
hp: 340
health:
  - name: ""
  - name: PG
    desc: "340, curación por la sangre; __Debilidades__ hierro frio 15, sagrado 15"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "2x [[Equipamiento/Cimitarra|+1 De golpe Hiriente Cimitarra]]"
  - name: "[[Bestiario - Glosario de habilidades/Telepatía|Telepatía 100 pies (30 m)]]"
    desc: " (aura,magical,mental) Un monstruo con telepatía puede comunicarse mentalmente con cualquier criatura en el radio indicado, si comparten un idioma. Esto no le concede ningún acceso especial a sus pensamientos, ni comunica más información de lo que haría el habla normal."

abilities_mid:
  - name: ""
  - name: "Curación por la sangre"
    desc: " (aura,healing,vitality) 30 pies (9 m).\n\nSiempre que un humanoide dentro del aura sufre daño por sangrado, la sangre fluye por los aires a las bocas del seraptis, que se cura la misma cantidad."

  - name: "Vulnerabilidad a la recuperación"
    desc: "  Cuando una criatura en el interior del aura de Curación por la sangre del seraptis se recupera del daño persistente, este sufre 3d6 daño mental."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Cimitarra hiriente"
    desc: "+32 (vigorosa, mágico, barrido, sacrílego)\n__Daño__  1d6 bleed 2d6 + 16 Cortante 2d6 mental"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+31 (ágil, mágico, sin armas, sacrílego)\n__Daño__  2d4 + 16 Cortante plus *Agarrón * 2d6 mental plus *Agarrón *"

  - name: "**Cuerpo a cuerpo** `pf2:1` Sangre cáustica"
    desc: "+30 (ácido, mágico, sacrílego)\n__Daño__  7d6 acid"

  - name: "Conjuros divinos innatos"
    desc: "CD 35, ataque +27; __8ro __  _[[Conjuros/Dominar|Dominar]]_, _[[Conjuros/Habla verdadera|Habla verdadera (constante)]]_, _[[Conjuros/Visión verdadera|Visión verdadera (constante)]]_; __6ro __  _[[Conjuros/Calamidad fantasmal|Calamidad fantasmal]]_, _[[Conjuros/Ola de desesperación|Ola de desesperación]]_; __5ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio]]_; __4ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio (a voluntad)]]_; __3ro __  _[[Conjuros/Disfraz ilusorio|Disfraz ilusorio (a voluntad)]]_"

  - name: "Rituals"
    desc: "_Pacto demoníaco_"

  - name: "Danza sangrienta"
    desc: "`pf2:2`  El seraptis da un Golpe con hasta cuatro brazos, cada uno contra un objetivo diferente, utilizando una garra o cimitarra según corresponde. Dichos ataques cuentan para su penalizador al ataque múltiple, pero el penalizador no se incrementa hasta después de todos los ataques. El seraptis puede utilizar Agarrón después de esta actividad, intentando por separado [[Acciones/Presa|Apresar]] a cada criatura acertada por una garra."

  - name: "Brazos mordedores"
    desc: "`pf2:1` (unholy) **Requisitos** El seraptis tiene por lo menos a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Las bocas de los brazos del seraptis muerden a dichas criaturas, infligiendo cada una 2d6+8 daño perforante con una salvación `CD 37 Fortaleza`. Las criaturas que fallan la salvación sufren también 2d6 daño persistente por sangrado."

  - name: "Palabras aislantes"
    desc: "`pf2:1` (curse,linguistic,mental) El seraptis explica telepáticamente un secreto plausible a una criatura a 30 pies (9 m) o menos. Dicha criatura ha de tener éxito en una salvación de `CD 37 Voluntad` o quedar mentalmente aislada de quienes la rodean durante 1 minuto (o permanentemente con un fallo crítico). La criatura afectada no trata a nadie como aliado y cualquier conversación que oye queda distorsionada, animando el conflicto y negando cualquier aptitud lingüística de las criaturas que no son sacrílegas.\n\nSean cuales sean los resultados de la tirada de salvación, la criatura queda inmune a Palabras aislantes durante 24 horas."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Los demonios seraptis, que tienen cuatro brazos, son en el fondo radicalmente nihilistas, despreciando a otras criaturas por un amargo privilegio y riéndose de forma histérica cuando otros mueren o sufren. Surgen de las almas que llevaban a cabo campañas dedicadas de miseria, conduciendo a sus víctimas a la desesperación y al suicidio. Tras su despertar como seraptis, las bocas hambrientas talladas en sus brazos devoran el sufrimiento de los demás, otorgando a la fría piel del demonio un tono vivaz.

Estos demonios buscan arrastrar a su nivel a los mortales, atrayendo a sus peones a un resentimiento muy arraigado. Alimentando a sus objetivos con una corriente interminable de medias verdades y de propaganda, a menudo les empujan a ventilar su rabia en forma de hechos imperdonables contra los inocentes. Aunque excitados por la miseria que infligen sus peones mortales, la auténtica satisfacción de estos demonios es cosechar las almas de dichos peones para engrosar sus filas.

* * *

Cuando el alma mortal de un pecador es juzgada y enviada a las Fisuras Exteriores, se puede convertir en un mortífero infernal: un demonio. Los demonios son encarnaciones vivas del pecado, ya se trate de los pecados clásicos como la ira o la gula, o de depravaciones más “especializadas” como la obsesión por la tortura o los actos de traición. Una vez formado, los objetivos de un demonio son dobles: amasar poder personal y corromper almas mortales para que queden mancilladas por el pecado. De esta forma, los demonios se aseguran un suministro inacabable de nuevos demonios para reforzar sus siempre crecientes filas en las Fisuras Exteriores.

Los demonios son criaturas egoístas y egocéntricas, y la mayoría cree firmemente que los mortales simplemente aparentan ser más virtuosos que los infernales. Les divierte tentar a los mortales para que se condenen porque satisface su ego a la vez que engrosa sus ejércitos. Como muchos otros infernales, una de las grandes recompensas de esta manipulación es satisfacer su hambre de almas. A sus ojos, el uso principal de dichas almas es engendrar nuevos demonios, que pueden servir como soldados, esclavos, peones o incluso moneda para sus amos, que son más poderosos.
