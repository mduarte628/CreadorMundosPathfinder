---
title: "Robacráneos"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.MTkQzev1vFhgq8qb" 
tags:
  - pf2e/creature/type/undead
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/18
  - remaster
statblock: inline
name: "Robacráneos"
level: 18
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/undead/skulltaker.webp| ]]
source: "Monstruos Remaster"
name: "Robacráneos"
level: "Criatura 18"
rare_03: [[Poco Común]]
alignment: ""
size: "Enorme"
trait_01: [[undead]]
trait_02: [[unholy]]
modifier: 33
perception:
  - name: "**Percepción**"
    desc: "+33; Visión en la oscuridad, Visión verdadera"
languages:
  - name: "**Idiomas**"
    desc:  "Necril; idiomas de Saber (esqueletos)"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +34, Intimidación: +35, Religión: +30, Sigilo: +32, Saber (esqueletos): +30"
abilityMods: [8, 6, 6, 2, 8, 7]
sourcebook: "_PF2e_"
speed: 30 pies, fly 60 pies
ac: 42
armorclass:
  - name: CA
    desc: "42; <br> <br> __Fort__ +31, <br> __Ref__ +33, <br> __Vol__ +35; +1 por estatus a todas las salvaciones contra vitalidad"
hp: 300
health:
  - name: ""
  - name: PG
    desc: "300, curación del vacío; __Inmunidades__  frío,  efectos de muerte,  enfermedad,  paralizado,  veneno,  inconsciente,  sangrado; __Resistencias__ perforante 15, cortante 15"
abilities_top:
  - name: ""

  - name: "Saber (esqueletos)"
    desc: " (divine) Un robacráneos accede a los recuerdos de las criaturas cuyos huesos componen su cuerpo. Esto le proporciona la habilidad Saber (esqueletos) que puede usar para Recordar conocimiento de cualquier tipo. Además, puede hablar y entender todos los idiomas conocidos por las criaturas cuyos huesos componen su cuerpo (típicamente incluyendo el común y el idioma regional de la región natal del robacráneos).\n\nEl robacráneos puede utilizar Saber (esqueletos) como prueba principal de habilidad para el ritual [[Conjuros/Recuerdos colectivos|Recuerdos colectivos]], que puede lanzar sin necesidad de lanzadores secundarios."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "Tormenta de esquirlas"
    desc: " (air,aura,divine) 10 pies (3 m).\n\nUna nube de esquirlas de hueso rodea al robacráneos. Cuando una criatura entra en el aura o empieza su turno en ella, la tormenta le inflige 4d6 daño cortante y 4d6 daño por vacío, con una salvación `CD 40 Reflejos`.\n\nSi la criatura tiene resistencia o inmunidad al daño por vacío, o un efecto que la protege contra los efectos de muerte, o un efecto que la protege contra los estados condenado o drenado, debe primero tener éxito en una salvación de `CD 40 Voluntad` o todos esos beneficios quedan suprimidos durante 1 minuto."

  - name: "[[Bestiario - Glosario de habilidades/Curación del vacío|Curación del vacío]]"
    desc: "  Una criatura con curación del vacío extrae salud de la energía del vacío en lugar de la energía de vitalidad. Resulta dañado por la energía de vitalidad y no es curado por los efectos curativos de vitalidad. No sufre daño por vacío y resulta curada por los efectos de vacío que curan a los muertos viviente."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+35 (letal 2d12, mágico, alcance 10 pies, sin armas)\n__Daño__  3d10 + 14 Per plus *energy-drain* 3d6 void plus *energy-drain*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+35 (ágil, letal 2d12, mágico, alcance 15 pies, sin armas)\n__Daño__  3d6 + 14 Cortante plus *energy-drain* 3d6 void plus *energy-drain*"

  - name: "**A distancia** `pf2:1` Jabalina de hueso"
    desc: "+33 (mágico, arrojadiza 100 pies.)\n__Daño__  3d8 + 6 Per 3d6 void"

  - name: "Conjuros divinos innatos"
    desc: "CD 40, ataque +32; __8ro __  _[[Conjuros/Desecar|Desecar (x2)]]_, _[[Conjuros/Ejecutar|Ejecutar (x2)]]_, _[[Conjuros/Vientos castigadores|Vientos castigadores (x2)]]_; __6ro __  _[[Conjuros/Visión verdadera|Visión verdadera (constante)]]_"

  - name: "Rituals"
    desc: "_Recuerdos colectivos_"

  - name: "Robahuesos"
    desc: " (divine) Siempre que una criatura muere a 60 pies (18 m) de un robacráneos, este atrae parte de los huesos de la misma a su tormenta de esquirlas.\n\nLa criatura debe tener éxito en una salvación de `CD 40 Voluntad` o alzarse como un [[Manual de monstruos/Campeón esquelético|Campeón esquelético]] en 1d4 asaltos. Estos campeones esqueléticos están bajo el control del robacráneos."

  - name: "Suelo astillado"
    desc: "`pf2:1`  El robacráneos hace que surjan huesos astillados de todas las superficies sólidas en una emanación de 100 pies (30 m), excepto de las de roca pulida. Una criatura que se mueva atravesando los huesos sufrirá 10 daño perforante y 10 daño por vacío por cada 5 pies (1,5 m) de movimiento.\n\nLa primera vez cada asalto que una criatura sufre daño perforante debido a esos huesos astillados debe tener éxito en una salvación de `CD 40 Reflejos` o sufrir un penalizador -10 pies (3 m) por circunstancia a todas sus Velocidades durante 10 minutos, o bien un penalizador por circunstancia -15 pies (4,5 m) durante 24 horas si el fallo es crítico.\n\nLos huesos permanecen en su lugar hasta que el robacráneos utiliza de nuevo esta acción o los huesos son retirados manualmente, lo que requiere 10 minutos por cada casilla de 5 pies (1,5 m) de lado.\n\n[[Efectos de Bestiario/Efecto_ Suelo astillado|Efecto: Suelo astillado]]\n\n[[Efectos de Bestiario/Efecto_ Suelo astillado (fallo crítico)|Efecto: Suelo astillado (fallo crítico)]]"

  - name: "Drenaje de vitalidad"
    desc: " (divine) Cuando un robacráneos acierta con un Golpe cuerpo a cuerpo, el objetivo debe tener éxito en una salvación de `CD 40 Fortaleza` o queda [[Estados/Drenado|Drenado 2]] y [[Estados/Condenado|Condenado 1]]."
 
```



Descendiendo desde picos neblinosos y a través de ululantes pasos de montaña como un viento aciago, el vórtice de huesos conocido como robacráneos es una terrible manifestación del delirio y de la agonía experimentados por los escaladores condenados y los pioneros perdidos justo antes de que les llegue el final. En algunos lugares, a los robacráneos se les conoce también como saxra.
