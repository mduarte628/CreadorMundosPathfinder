---
title: "Retornado"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.ErPsE9WraOjpMThI" 
tags:
  - pf2e/creature/type/undead
  - pf2eMonster
  - pf2e/creature/level/6
  - remaster
statblock: inline
name: "Retornado"
level: 6
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/undead/revenant.webp| ]]
source: "Monstruos Remaster"
name: "Retornado"
level: "Criatura 6"

alignment: ""
size: "Mediano"
trait_01: [[undead]]
modifier: 14
perception:
  - name: "**Percepción**"
    desc: "+14; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "cualquiera hablado en vida por su asesino (típicamente común)"
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +15, Intimidación: +14"
abilityMods: [5, 3, 4, 0, 3, 2]
sourcebook: "_PF2e_"
speed: 25 pies
ac: 23
armorclass:
  - name: CA
    desc: "23; <br> <br> __Fort__ +14, <br> __Ref__ +13, <br> __Vol__ +17"
hp: 115
health:
  - name: ""
  - name: PG
    desc: "115, curación del vacío; __Inmunidades__  efectos de muerte,  enfermedad,  paralizado,  veneno,  Sueño; __Resistencias__ físico 5 (excepto cortante)"
abilities_top:
  - name: ""

  - name: "Sentir a su asesino"
    desc: " (occult,scrying) Un retornado conoce la dirección en la que se encuentra su asesino (mientras ambos están en el mismo Plano), pero no la distancia."

abilities_mid:
  - name: ""
  - name: "Autodesprecio"
    desc: " (emoción,mental,visual) Si un retornado ve su propio reflejo o cualquier objeto que le fue importante en vida, debe hacer una salvación de `CD 25 Voluntad`.\n* * *\n\n**Éxito crítico** El retornado no resulta afectado y ya no puede verse afectado de esta forma por dicho reflejo u objeto.\n\n**Éxito** El retornado se distrae con su autodesprecio y queda [[Estados/Lentificado|Lentificado 1]] durante un asalto.\n\n**Fallo** El retornado queda [[Estados/Fascinado|Fascinado]] por lo que desencadenó su autodesprecio y hace todo lo que puede por destruirlo hasta el final de su siguiente turno.\n\n**Fallo crítico** El retornado queda [[Estados/Inmovilizado|Inmovilizado]] mientras el origen de su autodesprecio permanece visible, hasta que es atacado o hasta que ve a su asesino."

  - name: "Vendetta inmortal"
    desc: " (emoción,occult) Si el asesino del retornado muere, este queda automáticamente destruido. Un retornado que no puede sentir a su asesino debe hacer una prueba `CD 11 Básico` una vez cada 24 horas para evitar quedar [[Estados/Inmovilizado|Inmovilizado]] y [[Estados/Tumbado|Tumbado]]; se alza de nuevo de inmediato una vez puede sentir a su asesino. Un asesino que se convierte en muerto viviente no desencadena la destrucción del retornado hasta que el asesino es finalmente destruido. El retornado obtiene un bonificador +2 por estatus a las pruebas y a las CD contra su asesino."

  - name: "[[Bestiario - Glosario de habilidades/Curación del vacío|Curación del vacío]]"
    desc: "  Una criatura con curación del vacío extrae salud de la energía del vacío en lugar de la energía de vitalidad. Resulta dañado por la energía de vitalidad y no es curado por los efectos curativos de vitalidad. No sufre daño por vacío y resulta curada por los efectos de vacío que curan a los muertos viviente."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+17 (ágil, sin armas)\n__Daño__  2d8 + 5 Cortante plus *Agarrón *"

  - name: "Alarido funesto"
    desc: "`pf2:2` (auditivo,emoción,fear,incapacitation,mental) El retornado emite un horrible gemido. Todas las criaturas en una explosión de 60 pies (18 m) deben hacer una salvación de `CD 23 Voluntad`. Sea cual sea el resultado de su tirada de salvación, las criaturas afligidas quedan a continuación inmunes a Alarido funesto durante 1 hora. El asesino del retornado nunca mejora su grado de éxito debido al rasgo de incapacitación de esta aptitud.\n\nEl retornado no puede utilizar Alarido funesto de nuevo durante 1d4 asaltos.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada.\n\n**Éxito** La criatura queda [[Estados/Asustado|Asustada 2]].\n\n**Fallo** La criatura queda asustada 2 y [[Estados/Paralizado|Paralizada]] durante 1 asalto.\n\n**Fallo crítico** La criatura queda [[Estados/Asustado|Asustada 3]] y paralizada durante 1d4 asaltos."

  - name: "[[Bestiario - Glosario de habilidades/Constreñir|Constreñir]]"
    desc: "`pf2:1`  2d6+5 contundente, `CD 24 Fortaleza`\n* * *\n\nEl monstruo inflige la cantidad indicada de daño a cualquier número de criaturas [[Estados/Agarrado|Agarradas]] o [[Estados/Neutralizado|Neutralizadas]] por él. Cada una de dichas criaturas puede hacer una salvación básica de Fortaleza con la CD indicada."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Los retornados son acosadores muertos vivientes obsesionados, que surgen de sus propios asesinatos y que solo están motivados por una cosa: la venganza contra quienes los mataron. Dice la sabiduría popular que solo se alzan a partir de individuos que han sido traicionados por completo o abandonados para sufrir una muerte penosa, pero incluso entonces semejantes víctimas podrían no levantarse de sus tumbas. En otros casos, pueden alzarse de lo que se podría considerar legítimamente como un accidente si la víctima no entiende las circunstancias completas de su fallecimiento. En dichos casos, no importa que el «asesino» no haya tenido intención de matar, puesto que no entienden la compasión y no son capaces de perdonar. Los retornados tienen pocos recuerdos de su vida más allá de cualquier cosa que pudieran necesitar para conseguir su objetivo de venganza.
