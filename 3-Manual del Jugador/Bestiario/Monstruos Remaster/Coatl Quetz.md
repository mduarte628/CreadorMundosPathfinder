---
title: "Coatl Quetz"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.ckaKmLykPUacIDlz" 
tags:
  - pf2e/creature/type/beast
  - pf2e/creature/type/couatl
  - pf2e/creature/type/holy
  - pf2eMonster
  - pf2e/creature/level/10
  - remaster
statblock: inline
name: "Coatl Quetz"
level: 10
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/bestial/mythological/quetz-couatl.webp| ]]
source: "Monstruos Remaster"
name: "Coatl Quetz"
level: "Criatura 10"
rare_03: [[Poco Común]]
alignment: ""
size: "Grande"
trait_01: [[Bestia]]
trait_02: [[couatl]]
trait_03: [[Sagrado]]
modifier: 21
perception:
  - name: "**Percepción**"
    desc: "+21; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Empyrean, Sussuran, Utopian; telepatía 100 pies (30 m)"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +16, Arcanos: +19, Atletismo: +19, Diplomacia: +22, Naturaleza: +22, Ocultismo: +19, Religión: +22, Supervivencia: +16"
abilityMods: [7, 3, 5, 6, 5, 5]
sourcebook: "_PF2e_"
speed: 15 pies, fly 50 pies
ac: 30
armorclass:
  - name: CA
    desc: "30; <br> <br> __Fort__ +19, <br> __Ref__ +19, <br> __Vol__ +21"
hp: 175
health:
  - name: ""
  - name: PG
    desc: "175"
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
    desc: "+23 (sagrado, mágico, sin armas)\n__Daño__  2d10 + 13 Per plus *grab,quetz-couatl-venom*"

  - name: "Conjuros divinos innatos"
    desc: "CD 29, ataque +21; __7ro __  _[[Conjuros/Teletransporte interplanario|Teletransporte interplanario (solo a sí mismo)]]_; __5ro __  _[[Conjuros/Aliento vital|Aliento vital]]_, _[[Conjuros/Ira divina|Ira divina]]_, _[[Conjuros/Limpiar aflicción|Limpiar aflicción]]_; __4ro __  _[[Conjuros/Forma de vapor|Forma de vapor]]_, _[[Conjuros/Hechizar|Hechizar]]_; __3ro __  _[[Conjuros/Leer la mente|Leer la mente (a voluntad)]]_\n__Cantrips__  __(5ro)__ _[[Conjuros/Azote de vitalidad|Azote de vitalidad]]_, _[[Conjuros/Luz|Luz]]_, _[[Conjuros/Mano telecinética|Mano telecinética]]_"

  - name: "[[Bestiario - Glosario de habilidades/Constreñir mayor|Constreñir mayor]]"
    desc: "`pf2:1`  2d10+7 contundente, `CD 29 Fortaleza`\n* * *\n\nEl monstruo inflige la cantidad indicada de daño a cualquier número de criaturas [[Estados/Agarrado|Agarradas]] o [[Estados/Neutralizado|Neutralizadas]] por él. Cada una de dichas criaturas puede hacer una salvación básica de Fortaleza con la CD indicada. Una criatura que falla esta salvación queda [[Estados/Inconsciente|Inconsciente]] y la que tiene éxito queda a continuación temporalmente inmune a quedar inconsciente debido a Constreñir mayor durante 1 minuto."

  - name: "Veneno de coatl quetz"
    desc: " (holy,veneno) Para las criaturas sacrílegas, esto es una maldición en lugar de un veneno que inflige daño espiritual en lugar de daño por veneno\n* * *\n\n**Tirada de salvación** `CD 29 Fortaleza`\n\n**Duración máxima** 6 asaltos\n\n**Etapa 1** 2d6 daño por veneno y [[Estados/Debilitado|Debilitado 1]] (1 asalto)\n\n**Etapa 2** 2d8 daño por veneno, debilitado 1 y [[Estados/Desprevenido|Desprevenido]] (1 asalto)\n\n**Etapa 3** 2d10 daño por veneno, [[Estados/Debilitado|Debilitado 2]] y desprevenido (1 asalto)"

  - name: "Alas radiantes"
    desc: "`pf2:2` (divine,incapacitation,light,mental,visual) El coatl quetz extiende sus alas multicolor y su plumaje radiante. Cada enemigo en una emanación de 30 pies (9 m) tiene que hacer una salvación de `CD 29 Voluntad`.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada y queda temporalmente inmune a Alas radiantes durante 24 horas.\n\n**Éxito** La criatura queda [[Estados/Deslumbrado|Deslumbrada]] durante 1 asalto.\n\n**Fallo** La criatura queda deslumbrada durante 1 minuto.\n\n**Fallo crítico** Como fallo y además, si la criatura es sacrílega, queda también [[Estados/Aturdido|Aturdida 3]]."

  - name: "Envolver en espirales"
    desc: "`pf2:1`  **Requisitos** El coatl quetz tiene [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]] en sus mandíbulas a una criatura Mediana o menor\n* * *\n\n**Efecto** El coatl quetz mueve la criatura a sus espirales, liberando sus colmillos para llevar a cabo ataques, y después utiliza [[Bestiario - Glosario de habilidades/Constreñir mayor|Constreñir mayor]] contra la criatura. Podrá albergar tantas criaturas en sus espirales como quepan en su espacio."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Estas serpientes emplumadas sagradas sirven incansablemente a los poderes del saber y de la justicia Algunas funcionan directamente como mensajeras e intermediarias de los dioses, mientras que otras lo hacen de forma independiente ayudando a la causa de la justicia. De una o de otra manera, vigilan a los mortales y tratan de influenciarlos y de ayudarlos desde las sombras, cambiando de un Plano a otro para extender la sabiduría y la curación donde más se necesita. Algunos coatl quetz son adorados como divinidades en las sociedades remotas aisladas, y si bien no animan semejante veneración, utilizan la confianza depositada en ellos para promover la paz y la cooperación con los demás.

Los coatl quetz miden típicamente entre 10 y 20 pies (3 y 6 m) de longitud y pesan casi una tonelada, con escamas iridiscentes azules y verdes. Sus gloriosas alas emplumadas con los colores del arco iris tienen una envergadura de 15 pies (4,5 m). Son carnívoros, alimentándose de pájaros, mamíferos y ocasionalmente algún que otro humanoide malicioso.
