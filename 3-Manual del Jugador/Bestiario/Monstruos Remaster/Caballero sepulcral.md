---
title: "Caballero sepulcral"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.rpjUtJsKgOUebojA" 
tags:
  - pf2e/creature/type/graveknight
  - pf2e/creature/type/undead
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/10
  - remaster
statblock: inline
name: "Caballero sepulcral"
level: 10
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/undead/skeletal/graveknight.webp| ]]
source: "Monstruos Remaster"
name: "Caballero sepulcral"
level: "Criatura 10"

alignment: ""
size: "Mediano"
trait_01: [[graveknight]]
trait_02: [[undead]]
trait_03: [[unholy]]
modifier: 19
perception:
  - name: "**Percepción**"
    desc: "+19; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Necril"
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +23, Intimidación: +22, Religión: +19, Saber (guerra): +20"
abilityMods: [7, 4, 4, 2, 3, 5]
sourcebook: "_PF2e_"
speed: 25 pies
ac: 31
armorclass:
  - name: CA
    desc: "31; <br> <br> __Fort__ +21, <br> __Ref__ +19, <br> __Vol__ +18"
hp: 175
health:
  - name: ""
  - name: PG
    desc: "175, rejuvenecimiento, curación del vacío; __Inmunidades__  frío,  efectos de muerte,  enfermedad,  paralizado,  veneno,  inconsciente,  sangrado"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Arco largo compuesto|Arco largo compuesto]], [[Equipamiento/Mandoble|Mandoble]], [[Equipamiento/Armadura completa|+1 Resiliente Armadura completa]], 20x [[Equipamiento/Flechas|Flechas]]"
abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Ataque de oportunidad]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

  - name: "[[Glosario - Habilidades de familiares/(Caballero sepulcral) Rejuvenecimiento|Rejuvenecimiento]]"
    desc: " (divine) Cuando un caballero sepulcral es destruido, su armadura reconstruye su cuerpo a lo largo de 1d10 días, o más rápidamente si la armadura la lleva un anfitrión vivo. Si el cuerpo es destruido antes, el proceso vuelve a empezar.\n\nUn caballero sepulcral solo puede ser destruido permanentemente eliminando su armadura (por ejemplo, con [[Conjuros/Desintegrar|Desintegrar]]), transportándola a la Forja de la Creación o arrojándola al corazón de un volcán."

  - name: "[[Glosario - Habilidades de familiares/(Caballero sepulcral) Aura sacrílega|Aura sacrílega]]"
    desc: " (aura,divine,void) 30 pies (9 m).\n\nCuando una criatura en el interior del aura usa un conjuro o aptitud de vitalidad, el caballero sepulcral la intenta contrarrestar automáticamente, con un modificador a contrarrestar de +17."

  - name: "[[Bestiario - Glosario de habilidades/Curación del vacío|Curación del vacío]]"
    desc: "  Una criatura con curación del vacío extrae salud de la energía del vacío en lugar de la energía de vitalidad. Resulta dañado por la energía de vitalidad y no es curado por los efectos curativos de vitalidad. No sufre daño por vacío y resulta curada por los efectos de vacío que curan a los muertos viviente."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandoble gélido"
    desc: "+24 (frío, mágico, versátil per)\n__Daño__  2d12 + 10 Cortante 1d6 cold"

  - name: "**Cuerpo a cuerpo** `pf2:1` Puño de escarcha"
    desc: "+24 (ágil, frío, mágico)\n__Daño__  2d6 + 10 Con 1d6 cold"

  - name: "**A distancia** `pf2:1` Frost Composite Longbow"
    desc: "+21 (frío, letal d10, mágico, propulsión, recarga 0, volea 30 pies.)\n__Daño__  2d8 + 6 Per 1d6 cold"

  - name: "[[Glosario - Habilidades de familiares/(Caballero sepulcral) Explosión devastadora|Explosión devastadora]]"
    desc: "`pf2:2` (arcane,cold) El caballero sepulcral desata un cono de energía de 30 pies (9 m). Todas las criaturas en el área sufren 11d6 daño de frio con una salvación `CD 29 Reflejos`.\n\nEl caballero sepulcral puede usar esta aptitud tan solo una vez cada 1d4 asaltos."

  - name: "[[Glosario - Habilidades de familiares/(Caballero sepulcral) Maldición del caballero sepulcral|Maldición del caballero sepulcral]]"
    desc: " (arcane,curse) Esta maldición afecta a cualquiera que lleva puesta una armadura de caballero sepulcral por lo menos 1 hora\n\n**Tirada de Salvación** `CD 33 Voluntad`\n\n**Período de activación** 1 hora\n\n**Etapa 1** [[Estados/Condenado|Condenado 1]] y no puede quitarse la armadura (1 día)\n\n**Etapa 2** [[Estados/Condenado|Condenado 2]], penalizador -10 pies (3 m) a sus velocidades y no puede quitarse la armadura (1 día)\n\n**Etapa 3** muere y se transforma en el caballero sepulcral de la armadura."

  - name: "[[Glosario - Habilidades de familiares/(Caballero sepulcral) Montura fantasmal|Montura fantasmal]]"
    desc: "`pf2:3` (arcane,summon) PG 58; CA 27, Fort +17, Ref +15, Vol +14\n* * *\n\nEl caballero sepulcral convoca a una montura sobrenatural, como [[Conjuros/Montura maravillosa|Montura maravillosa]], potenciado a un rango igual a la mitad del nivel del caballero sepulcral. A diferencia de _montura maravillosa_, la CA y los bonificadores a las tiradas de salvación del corcel son todos ellos inferiores en 4 a los del caballero sepulcral, y el corcel tiene una tercera parte de los Puntos de Golpe del caballero sepulcral (redondeados hacia abajo).\n\nSi el corcel queda destruido, el caballero sepulcral debe esperar 1 hora antes de utilizar esta aptitud de nuevo."

  - name: "[[Glosario - Habilidades de familiares/(Caballero sepulcral) Maestro de armas|Maestro de armas]]"
    desc: "  El caballero sepulcral tiene acceso a los efectos de especialización crítica de cualquier arma que empuña."
 
```



Los caballeros sepulcrales son combatientes a quienes una armadura maldita les ha concedido la muerte en vida.
