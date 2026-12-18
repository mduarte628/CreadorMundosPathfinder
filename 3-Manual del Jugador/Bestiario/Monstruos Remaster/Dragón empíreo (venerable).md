---
title: "Dragón empíreo (venerable)"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.OAzRRLlwc5fGv48o" 
tags:
  - pf2e/creature/type/divine
  - pf2e/creature/type/dragon
  - pf2e/creature/type/holy
  - pf2eMonster
  - pf2e/creature/level/19
  - remaster
statblock: inline
name: "Dragón empíreo (venerable)"
level: 19
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/dragon-empyreal-adult.webp| ]]
source: "Monstruos Remaster"
name: "Dragón empíreo (venerable)"
level: "Criatura 19"
rare_03: [[Poco Común]]
alignment: ""
size: "Gargantuesco"
trait_01: [[divine]]
trait_02: [[dragon]]
trait_03: [[Sagrado]]
modifier: 35
perception:
  - name: "**Percepción**"
    desc: "+35; Visión en la oscuridad, Sentido de la vida  (Impreciso) 30 pies, Olfato (Impreciso) 60 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Chthonian, Común, Diabolic, Draconic, Empyrean, Fey, Necril; habla verdadera"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +31, Atletismo: +35, Diplomacia: +31, Intimidación: +31, Medicina: +35, Religión: +32, Sociedad: +30, Saber (Cielo): +32"
abilityMods: [8, 4, 6, 4, 7, 5]
sourcebook: "_PF2e_"
speed: 80 pies, fly 200 pies
ac: 43
armorclass:
  - name: CA
    desc: "43; <br> <br> __Fort__ +31, <br> __Ref__ +31, <br> __Vol__ +35; +2 por estatus a todas las salvaciones contra divino"
hp: 350
health:
  - name: ""
  - name: PG
    desc: "350; __Inmunidades__  efectos del miedo,  paralizado,  Sueño; __Debilidades__ sacrílego 15"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Sentir vida|Sentido de la vida (impreciso) 30 pies (9 m)]]"
    desc: "  El sentido de la vida permite a un monstruo percibir la esencia vital de las criaturas vivas y muertas vivientes en el alcance indicado. El sentido puede distinguir entre la energía de vitalidad que anima a las criaturas vivas y la energía del vacío que anima a las criaturas muertas vivientes, de parecida forma a como la vista distingue entre los colores."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "Desvío divino"
    desc: "`pf2:r`  **Desencadenante** El dragón sufre un impacto crítico debido a un ataque\n* * *\n\n**Efecto** El poder divino intercede, previniendo parte del daño. El dragón obtiene resistencia 10 a todo tipo de daño contra el ataque desencadenante."

  - name: "Presencia inspiradora"
    desc: " (aura,emoción,mental) 60 pies (18 m).\n\nLa mera visión de un dragón empíreo motiva a otras criaturas. Las criaturas en el interior del aura obtienen un bonificador +1 por estatus a las tiradas de salvación y a las pruebas de habilidad. El dragón empíreo no puede obtener el beneficio de su propia aura o de otras acciones que la utilizan, y puede excluir a cualquier criatura de cualquier beneficio del aura o acción que la utiliza."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+35 (sagrado, mágico, alcance 20 pies, sin armas)\n__Daño__  1d8 spirit 4d10 + 16 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garras"
    desc: "+35 (ágil, sagrado, mágico, alcance 15 pies)\n__Daño__  4d8 + 16 Cortante 1d8 spirit"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+33 (sagrado, mágico, alcance 25 pies)\n__Daño__  1d8 spirit 4d10 + 16 Con"

  - name: "**Cuerpo a cuerpo** `pf2:1` Ala"
    desc: "+26 (ágil, sagrado, alcance 20 pies)\n__Daño__  1d8 spirit 3d10 + 16 Cortante"

  - name: "Conjuros divinos innatos"
    desc: "CD 41, ataque +33; __9ro __  _[[Conjuros/Curar|Curar]]_; __7ro __  _[[Conjuros/Luz sagrada|Luz sagrada (a voluntad)]]_, _[[Conjuros/Teletransporte interplanario|Teletransporte interplanario (a voluntad, solo a sí mismo)]]_; __5ro __  _[[Conjuros/Habla verdadera|Habla verdadera (constante)]]_"

  - name: "Halo directo"
    desc: "`pf2:1` (concentrar,divine,manipulate) El dragón lanza su halo a una casilla a 90 pies (27 m) o menos. Mientras el halo se despliega de esta forma, el dragón pierde su aura de presencia inspiradora y en su lugar el aura emana del halo con el mismo radio de emanación. El dragón puede Mantener para recuperar el halo desde cualquier distancia. Este halo está hecho de pura luz, no ocupa espacio y no puede ser designado como objetivo ni destruido en modo alguno."

  - name: "Frenesí dracónico"
    desc: "`pf2:2`  El dragón da dos Golpes de garra y un Golpe de cola en cualquier orden."

  - name: "Impulso dracónico"
    desc: "  El dragón recarga su Aliento espiritual siempre que asesta un impacto crítico con un Golpe."

  - name: "Pulso de halo"
    desc: "`pf2:2` (concentrar,divine) El dragón elige un efecto para imponer sobre las criaturas que se encuentran en su aura de presencia inspiradora.\n\nNo puede usar de nuevo Pulso de halo durante 1d4 asaltos.\n\n*   **Rechazo** Cada criatura ha de tener éxito en una salvación de `CD 41 Fortaleza` o ser empujada hasta salir del aura.\n*   **Restablecimiento** (curación, vitalidad) Cada criatura recupera 9d8 Puntos de Golpe.\n*   **Restricción** (incapacitación, mental) Una criatura debe tener éxito en una salvación de `CD 41 Voluntad` o quedar [[Estados/Lentificado|Lentificada 1]] ([[Estados/Lentificado|Lentificada 2]] con un fallo crítico) mientras permanece en el interior del aura. Sea cual sea el resultado, a continuación la criatura queda temporalmente inmune a restricción durante 1 minuto."

  - name: "Aliento espiritual"
    desc: "`pf2:2` (divine,holy,spirit) El dragón desata una explosión de fuego sagrado que inflige 16d8 daño espiritual en un cono de 50 pies (15 m) (salvación `CD 41 Reflejos`).\n\nNo puede usar de nuevo Aliento espiritual durante 1d4 asaltos."
 
```



Los tres planos celestiales principales (el Cielo, el Nirvana y el Elíseo) tienen cada uno dragones propios y respectivos. Los dragones empíreos tienen una conexión directa con el Cielo. Utilizando sus bendiciones, protegen a los demás e interceden contra el mal. Son sabios, considerados y compasivos. Cuando hablan con los demás, son pacientes y comprensivos.

* * *

Los dragones adoptan miles de formas, y muchos de ellos tienen aptitudes mágicas o conexiones con la magia. Algunos extraen un poder mayor de la magia que otros, lo que les permite manifestar aptitudes o alterar su físico mediante una exposición prolongada a la magia. Estos se hacen más poderosos con la edad y refuerzan sus conexiones con sus orígenes mágicos. Los eruditos discuten la clasificación de estos dragones, con algunos prefiriendo el nombre de dragones mágicos y otros llamándoles dragones tradicionales debido a su conexión con tradiciones mágicas específicas. Sea cual sea su nombre, dichos dragones comparten cierto número de características: su aptitud para extraer energía mágica, un poder y una astucia intensificados conforme envejecen y una inclinación a amasar enormes cantidades de tesoros y de riquezas.
