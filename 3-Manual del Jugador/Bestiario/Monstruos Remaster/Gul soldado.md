---
title: "Gul soldado"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.DfJ9AESnPB8jQ5ev" 
tags:
  - pf2e/creature/type/ghoul
  - pf2e/creature/type/undead
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/2
  - remaster
statblock: inline
name: "Gul soldado"
level: 2
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/ghoul-soldier.webp| ]]
source: "Monstruos Remaster"
name: "Gul soldado"
level: "Criatura 2"

alignment: ""
size: "Mediano"
trait_01: [[ghoul]]
trait_02: [[undead]]
trait_03: [[unholy]]
modifier: 8
perception:
  - name: "**Percepción**"
    desc: "+8; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Necril"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +8, Atletismo: +9, Sigilo: +8, Supervivencia: +6"
abilityMods: [3, 2, 2, 1, 2, 3]
sourcebook: "_PF2e_"
speed: 25 pies, burrow 5 pies
ac: 17
armorclass:
  - name: CA
    desc: "17; <br> <br> __Fort__ +8, <br> __Ref__ +8, <br> __Vol__ +6"
hp: 28
health:
  - name: ""
  - name: PG
    desc: "28, curación del vacío; __Inmunidades__  efectos de muerte,  enfermedad,  paralizado,  veneno,  inconsciente,  sangrado"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Espada bastarda|Espada bastarda]], [[Equipamiento/Coraza|Coraza]]"
abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Ataque de oportunidad]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

  - name: "[[Bestiario - Glosario de habilidades/Hedor|Hedor]]"
    desc: " (aura,olfactory) 10 pies (3 m), `CD 15 Fortaleza`\n* * *\n\nUna criatura que entra en el aura o inicia su turno en la misma ha de tener éxito en una salvación de Fortaleza o quedar [[Estados/Indispuesto|Indispuesta 1]] (más [[Estados/Lentificado|Lentificada 1]] mientras esté indispuesta con un fallo crítico). Una criatura que tiene éxito en la salvación o se recupera de estar indispuesta queda temporalmente inmune a todas las auras de hedor durante 1 minuto."

  - name: "[[Bestiario - Glosario de habilidades/Curación del vacío|Curación del vacío]]"
    desc: "  Una criatura con curación del vacío extrae salud de la energía del vacío en lugar de la energía de vitalidad. Resulta dañado por la energía de vitalidad y no es curado por los efectos curativos de vitalidad. No sufre daño por vacío y resulta curada por los efectos de vacío que curan a los muertos viviente."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+11 (sutil, sin armas)\n__Daño__  1d10 + 3 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+11 (ágil, sutil, sin armas)\n__Daño__  1d8 + 3 Cortante plus *Agarrón *"

  - name: "**Cuerpo a cuerpo** `pf2:1` Espada bastarda"
    desc: "+11 (a 2 manos d12)\n__Daño__  1d8 + 3 Cortante"

  - name: "[[Glosario - Habilidades de familiares/(Gul) Consumir carne|Consumir carne]]"
    desc: "`pf2:1` (manipulate) **Requisitos** El gul está adyacente al cadáver de una criatura que ha muerto hace 1 hora o menos\n* * *\n\n**Efecto** El gul devora un trozo de cadáver y recupera 1d6 Puntos de Golpe más 1d6 por cada 2 niveles del gul.\n\nSolo puede recuperar una vez Puntos de Golpe de un cadáver en concreto."

  - name: "[[Glosario - Habilidades de familiares/(Ghoul) Ghoul Whispers|Susurros de gul]]"
    desc: "`pf2:1` (auditivo,linguistic,occult) **Requisitos** Hay una criatura [[Estados/Agarrado|Agarrada]], [[Estados/Paralizado|Paralizada]], [[Estados/Neutralizado|Neutralizada]] o [[Estados/Inconsciente|Inconsciente]] al alcance del gul\n* * *\n\n**Efecto** El gul susurra pensamientos oscuros y ansias malignas a los oídos de la criatura. La criatura debe salvar contra la maldición Ansias prohibidas.\n\n**Ansias prohibidas** (maldición) Una criatura sigue pudiendo comer y beber mientras está afectada por esta maldición.\n\n**Tirada de Salvación** `CD 17 Voluntad`\n\n**Etapa 1** portador sin efectos nocivos (un día)\n\n**Etapa 2** 2d6 daño por vacío y el objetivo queda [[Estados/Indispuesto|Indispuesto 1]] hasta que consume carne cruda (1 día)\n\n**Etapa 3** como la etapa 2\n\n**Etapa 4** como la etapa 2 a menos que el objetivo haya consumido carne cruda en las últimas 24 horas, en cuyo caso sufre 4d6 daño por vacío y queda [[Estados/Indispuesto|Indispuesto 2]] hasta que consume carne cruda\n\n**Etapa 5** si el objetivo ha comido carne cruda en las últimas 24 horas muere y se alza como un gul, si no, vuelve a la etapa 4"

  - name: "[[Glosario - Habilidades de familiares/(Ghoul) Grave Knowledge|Conocimiento de la sepultura]]"
    desc: " (occult) modificador +8 a la habilidad\n* * *\n\n**Frecuencia** una vez por hora\n\n**Efecto** El gul recurre a un conocimiento que retiene de una criatura a la que ha consumido en los últimos 7 días. El gul hace una prueba de habilidad utilizando una en la que la criatura consumida tenía el rango (por lo menos) entrenado (si no está claro si lo tenía, el DJ es quien decide). Al gul se le considera entrenado y utiliza el modificador por habilidad alto para su nivel. Esto requiere la misma cantidad de acciones o de tiempo habituales para la prueba.\n\nEn su lugar, el gul puede averiguar automáticamente algo específico conocido por una criatura a la que ha consumido en los últimos 7 días, como la ubicación de un tesoro [[Estados/Escondido|Escondido]] o el nombre de un ser querido. El gul solo puede hacer esto para una criatura en concreto, sin importar qué cantidad de su carne ha consumido."

  - name: "[[Glosario - Habilidades de familiares/(Gul) Salto veloz|Salto veloz]]"
    desc: "`pf2:1` (move) El gul salta hasta la mitad de su velocidad. Este movimiento no desencadena reacciones."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Reteniendo sus habilidades marciales, estos poderosos guls no tienen miedo de enfrentarse a sus enemigos a campo abierto, consumiendo la carne de sus oponentes caídos para aprender sus aptitudes de combate.

* * *

Pocas criaturas son más ubicuas en los lugares siniestros como los cementerios solitarios y las criptas en ruinas que los muertos vivientes devoradores de carne conocidos como guls.
