---
title: "Hidra"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.7Xuvw2kOTeNIIqrF" 
tags:
  - pf2e/creature/type/beast
  - pf2eMonster
  - pf2e/creature/level/6
  - remaster
statblock: inline
name: "Hidra"
level: 6
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/bestial/reptilian/hydra.webp| ]]
source: "Monstruos Remaster"
name: "Hidra"
level: "Criatura 6"

alignment: ""
size: "Enorme"
trait_01: [[Bestia]]
modifier: 17
perception:
  - name: "**Percepción**"
    desc: "+17; Visión en la penumbra, Olfato (Impreciso) 30 pies"
languages:
  - name: "**Idiomas**"
    desc:  ""
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +17, Sigilo: +12"
abilityMods: [7, 4, 5, -3, 2, -1]
sourcebook: "_PF2e_"
speed: 25 pies, swim 25 pies
ac: 23
armorclass:
  - name: CA
    desc: "23 visión periférica total; <br> <br> __Fort__ +15, <br> __Ref__ +12, <br> __Vol__ +10"
hp: 90
health:
  - name: ""
  - name: PG
    desc: "90, regeneración de hidra "
abilities_top:
  - name: ""

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Visión periférica total|Visión periférica total]]"
    desc: "  Este monstruo puede ver en todas direcciones de forma simultánea, y por lo tanto no puede ser flanqueado."

  - name: "[[Bestiario - Glosario de habilidades/Regeneración|Regeneración de hidra]]"
    desc: "  La hidra tiene tanta regeneración como 3 × el número de cabezas de que dispone. Si al cuerpo de una hidra le falta alguna cabeza y los muñones restantes no han sido cauterizados, hace una salvación de `CD 25 Fortaleza` después de recuperar Puntos de Golpe debido a la regeneración. Con un éxito, en un muñón no cauterizado crecen dos cabezas; con un éxito crítico, en cada uno de dos muñones no cauterizados crecen dos cabezas. La hidra nunca puede hacer crecer más del doble de cabezas que tiene ordinariamente. La regeneración de la hidra solo se desactiva por completo si todas sus cabezas son cercenadas y todos sus muñones, cauterizados, en cuyo momento muere.\n* * *\n\nUn monstruo con esta aptitud recupera la cantidad indicada de Puntos de Golpe cada asalto al inicio de su turno. Su estado [[Estados/Moribundo|Moribundo]] nunca se incrementa más allá de moribundo 3 mientras la regeneración permanece activa. Sin embargo, si sufre daño de un tipo indicado en la entrada de regeneración, esta se desactiva hasta el final de su siguiente turno. Desactiva la regeneración antes de aplicar cualquier daño de un tipo indicado, puesto que dicho daño podría matar al monstruo llevándolo a moribundo 4."

  - name: "Crecer cabezas"
    desc: "  Por lo general una hidra tiene cinco cabezas. Una criatura puede tratar de cortar una de las cabezas de la hidra designándola específicamente como objetivo e infligiendo tanto daño como los Puntos de Golpe de la misma. Una cabeza que no queda completamente cortada vuelve a sus Puntos de Golpe completos al final del turno de cualquier criatura.\n\nUna hidra puede hacer crecer de nuevo una cabeza cortada utilizando regeneración de hidra. Se puede evitar infligiendo daño por ácido o por fuego al muñón, cauterizándolo. Los efectos de ácido o de fuego con un solo objetivo tienen que designar como tal a un muñón específico, pero los que infligen daño por salpicadura o afectan áreas que cubren todo el espacio de la hidra, cauterizan todos los muñones si infligen daño por ácido o por fuego. Si el ataque que corta la cabeza inflige daño por ácido o por fuego, el muñón queda cauterizado instantáneamente. Si se cauterizan las cinco cabezas, la hidra muere\n* * *\n\n**Cabeza de hidra**\n\n*   **Puntos de Golpe** 15\n*   **Immunidades** daño de área\n*   **Debilidades** cortante 5\n\n[[Efectos de Bestiario/Efecto_ Cabezas de Hidra|Efecto: Cabezas de Hidra]]"

  - name: "Cabezas reactivas"
    desc: "  Una hidra obtiene una reacción adicional por asalto por cada una de sus cabezas más allá de la primera, que tan solo puede usar para dar Golpes reactivos. No puede usar más de una reacción contra la misma acción desencadenante, incluso si una criatura abandona varias casillas dentro de su alcance, y tiene que utilizar una cabeza diferente para cada Golpe reactivo. Siempre que una de las cabezas de la hidra es cercenada, pierde 1 de sus reacciones adicionales por asalto."

  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Golpe reactivo (ver Cabezas reactivas)]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Colmillos"
    desc: "+16 (alcance 10 pies)\n__Daño__  2d6 + 7 Per"

  - name: "Asalto concentrado"
    desc: "`pf2:2`  La hidra ataca a un solo objetivo con sus cabezas, abrumando a su enemigo con ataques múltiples y apenas dejándole sitio para esquivar. La hidra da Golpes de colmillo. Con un ataque certero, la hidra inflige daño al objetivo con sus Golpes de colmillo y 1d6 daño adicional por cada cabeza más allá de la primera. Con un fallo (pero no un fallo crítico), la hidra inflige el daño de un Golpe de colmillos a la criatura objetivo. Este Golpe cuenta como tantos ataques como el número de cabezas de la hidra para su penalizador al ataque múltiple."

  - name: "Tormenta de mandíbulas"
    desc: "`pf2:2`  La hidra da un número de Golpes igual a su número de cabezas, cada uno contra un objetivo diferente. Dichos ataques cuentan para el penalizador al ataque múltiple de la hidra, pero este no se incrementa hasta después de que ha hecho todos sus ataques."
 
```



Las islas son bestias serpentinas de múltiples cabezas, mal genio y un apetito voraz, muy temidas por su aptitudes regenerativas.
