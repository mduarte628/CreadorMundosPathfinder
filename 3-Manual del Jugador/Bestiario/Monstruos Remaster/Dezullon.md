---
title: "Dezullon"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.wXFbD7irgMmG6E8S" 
tags:
  - pf2e/creature/type/plant
  - pf2eMonster
  - pf2e/creature/level/10
  - remaster
statblock: inline
name: "Dezullon"
level: 10
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/plant/dezullon.webp| ]]
source: "Monstruos Remaster"
name: "Dezullon"
level: "Criatura 10"

alignment: ""
size: "Mediano"
trait_01: [[Planta]]
modifier: 18
perception:
  - name: "**Percepción**"
    desc: "+18; Visión en la penumbra"
languages:
  - name: "**Idiomas**"
    desc:  ""
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +21, Atletismo: +19, Sigilo: +21"
abilityMods: [5, 7, 3, -4, 2, -1]
sourcebook: "_PF2e_"
speed: 25 pies, climb 30 pies
ac: 30
armorclass:
  - name: CA
    desc: "30; <br> <br> __Fort__ +17, <br> __Ref__ +21, <br> __Vol__ +16"
hp: 130
health:
  - name: ""
  - name: PG
    desc: "130, regeneración 15 (desactivada por fuego); __Resistencias__ ácido 20"
abilities_top:
  - name: ""

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Regeneración|Regeneración 15 (desactivada por fuego)]]"
    desc: "  Un monstruo con esta aptitud recupera la cantidad indicada de Puntos de Golpe cada asalto al inicio de su turno. Su estado [[Estados/Moribundo|Moribundo]] nunca se incrementa más allá de moribundo 3 mientras la regeneración permanece activa. Sin embargo, si sufre daño de un tipo indicado en la entrada de regeneración, esta se desactiva hasta el final de su siguiente turno. Desactiva la regeneración antes de aplicar cualquier daño de un tipo indicado, puesto que dicho daño podría matar al monstruo llevándolo a moribundo 4."

  - name: "[[Bestiario - Glosario de habilidades/Hedor|Hedor]]"
    desc: " (aura,olfactory) 30 pies (9 m), `CD 27 Fortaleza`\n* * *\n\nUna criatura que entra en el aura o inicia su turno en la misma ha de tener éxito en una salvación de Fortaleza o quedar [[Estados/Indispuesto|Indispuesta 1]] (más [[Estados/Lentificado|Lentificada 1]] mientras esté indispuesta con un fallo crítico). Una criatura que tiene éxito en la salvación o se recupera de estar indispuesta queda temporalmente inmune a todas las auras de hedor durante 1 minuto."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Liana"
    desc: "+21 (ácido, ágil)\n__Daño__  3d6 + 8 Con plus *Agarrón * 3d6 acid plus *Agarrón *"

  - name: "**A distancia** `pf2:1` Acid Glob"
    desc: "+23 (ácido)\n__Daño__  4d8 acid plus *amnesia-venom*"

  - name: "Veneno de amnesia"
    desc: " (mental,veneno) **Tirada de Salvación** `CD 29 Fortaleza`\n\n**Duración máxima** 6 asaltos\n\n**Etapa 1** [[Estados/Desprevenido|Desprevenido]] (1 asalto)\n\n**Etapa 2** desprevenido y [[Estados/Torpe|Torpe 1]] (1 asalto)\n\n**Etapa 3** [[Estados/Confundido|Confundido]], desprevenido y [[Estados/Torpe|Torpe 2]] (1 asalto)\n\n**Etapa 4** como la Etapa 3 y olvida permanentemente la última hora (1 asalto)"

  - name: "[[Bestiario - Glosario de habilidades/Constreñir|Constreñir]]"
    desc: "`pf2:1`  2d6+2 contundente, `CD 29 Fortaleza`\n* * *\n\nEl monstruo inflige la cantidad indicada de daño a cualquier número de criaturas [[Estados/Agarrado|Agarradas]] o [[Estados/Neutralizado|Neutralizadas]] por él. Cada una de dichas criaturas puede hacer una salvación básica de Fortaleza con la CD indicada."

  - name: "Enraizarse"
    desc: "`pf2:1` (concentrar) Hasta la siguiente vez en que actúa, el dezullon aparenta ser una planta insectívora normal. Obtiene un resultado automático de 41 (44 en bosques o pantanos) en las tiradas de Engaño y en las CD para hacerse pasar por una planta que no es una criatura."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Los dezullones son peligrosas plantas carnívoras móviles, que habitan en regiones boscosas con espesas canopeas o en la profundidad de los pantanos donde pocas otras plantas pueden crecer. Se alimentan de la carne que cazan por el sotobosque, cuando no están tomando el sol en las ramas. Son lo bastante inteligentes como para darse cuenta de que algunas criaturas se ven atraídas por los objetos brillantes, y a veces utilizan semejantes objetos para tender emboscadas. Suponer que los movimientos del dezullon son lentos simplemente porque la criatura tiene una estructura de raíces es un error tonto; muchos aventureros han sido aplastados hasta morir por esta planta, sorprendentemente ágil. Además, los dezullones trepan de forma experta, lo que hace aún más difícil escapar de ellos en un bosque.

Un dezullon hambriento mantiene desequilibrada a su presa derramando sus jugos digestivos, pútridos y psicoactivos, desde su corola. Además de ser extremadamente ácidas, las enzimas del tracto digestivo de un dezullon, una vez expelidas, inducen potentes alucinaciones y amnesia. Este efecto secundario hace que los dezullones estén muy buscados en algunos círculos, incluyendo adictos a las drogas, médicos experimentales y delincuentes especializados en venenos.

Por lo general, los intentos de cultivar dezullones acaban en desastre, aunque los druidas y las hadas que pueden comunicarse con las plantas han obtenido éxitos moderados. Mientras tanto, los dragones astados en busca de avances en su investigación o grupos de gigantes de las marismas que buscan visiones procedentes de sus esotéricos dioses, confían en su poder para perseguir y abrumar a las plantas.

Existen muchas variedades de dezullon incluyendo enormes gigantes de tamaño increíble, dezullones con colas en forma de copa que proliferan a lo largo de hiedras trepadoras, como si fueran las ventosas de los tentáculos de un calamar y una variante con centenares de hojas de color rojo sangre y afiladas como navajas que sobresalen del interior de sus corolas como los dientes de una sanguijuela. Esta última variedad es especialmente peligrosa, porque las hojas pueden prácticamente destripar a las criaturas que han quedado atrapadas dentro de las corolas.
