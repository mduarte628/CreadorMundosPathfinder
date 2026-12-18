---
title: "Dragón de la fortuna (venerable, lanzador de conjuros)"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.ZCtZtp4xHCMxNzXB" 
tags:
  - pf2e/creature/type/arcane
  - pf2e/creature/type/dragon
  - pf2eMonster
  - pf2e/creature/level/19
  - remaster
statblock: inline
name: "Dragón de la fortuna (venerable, lanzador de conjuros)"
level: 19
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/dragon-fortune-adult.webp| ]]
source: "Monstruos Remaster"
name: "Dragón de la fortuna (venerable, lanzador de conjuros)"
level: "Criatura 19"
rare_03: [[Poco Común]]
alignment: ""
size: "Gargantuesco"
trait_01: [[arcane]]
trait_02: [[dragon]]
modifier: 30
perception:
  - name: "**Percepción**"
    desc: "+30; Visión en la oscuridad, Olfato (Impreciso) 60 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Draconic, Dwarven, Petran"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +36, Arcanos: +37, Atletismo: +34, Artesanía: +37, Diplomacia: +32, Latrocinio: +36, Saber (contabilidad): +37, Saber (mercantil): +37"
abilityMods: [9, 9, 8, 10, 5, 5]
sourcebook: "_PF2e_"
speed: 80 pies, fly 180 pies
ac: 43
armorclass:
  - name: CA
    desc: "43; <br> <br> __Fort__ +31, <br> __Ref__ +34, <br> __Vol__ +32; +2 por estatus a todas las salvaciones contra arcano"
hp: 300
health:
  - name: ""
  - name: PG
    desc: "300; __Inmunidades__  drenado,  paralizado,  Sueño"
abilities_top:
  - name: ""

abilities_mid:
  - name: ""
  - name: "Aura de disrupción"
    desc: " (arcane,aura) 120 pies (36 m).\n\nEl dragón irradia energías disruptoras que le permiten alimentarse de la magia. Cuando un conjuro es contrarrestado o perturbado en el interior del aura, el dragón recupera un espacio de conjuro espontáneo gastado y obtiene 35 Puntos de Golpe temporales que duran 1 minuto."

  - name: "Capturar conjuro"
    desc: "`pf2:r` (arcane) **Desencadenante** El dragón tiene éxito o tiene un éxito crítico en una tirada de salvación contra un conjuro\n* * *\n\n**Efecto** El dragón trata de capturar una parte de la magia del conjuro para alimentarse. Intenta contrarrestar el conjuro (rango de contrarrestar 5, modificador a contrarrestar +37). Si tiene éxito, no resulta afectado por el conjuro y recupera un espacio de conjuro espontáneo gastado; los demás sujetos se ven afectados normalmente por el conjuro."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+34 (mágico, alcance 20 pies, sin armas)\n__Daño__  4d10 + 15 Per 1d6 force"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+34 (ágil, mágico, alcance 15 pies, sin armas)\n__Daño__  1d6 force 4d6 + 15 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+32 (mágico, alcance 25 pies)\n__Daño__  1d6 force 4d10 + 15 Con"

  - name: "Conjuros arcanos preparados"
    desc: "CD 45, ataque +37; __9ro __  _[[Conjuros/Caída de estrellas|Caída de estrellas]]_, _[[Conjuros/Detonar magia|Detonar magia]]_, _[[Conjuros/Fantasmagoría|Fantasmagoría]]_; __8ro __  _[[Conjuros/Danza incontrolable|Danza incontrolable]]_, _[[Conjuros/Desaparición|Desaparición]]_, _[[Conjuros/Grieta ártica|Grieta ártica]]_; __7ro __  _[[Conjuros/Contingencia|Contingencia]]_, _[[Conjuros/Égida de energía|Égida de energía]]_, _[[Conjuros/Palacio planario|Palacio planario]]_; __6ro __  _[[Conjuros/Metamorfosis maldita|Metamorfosis maldita]]_, _[[Conjuros/Muro de fuerza|Muro de fuerza]]_, _[[Conjuros/Teletransporte|Teletransporte]]_; __5ro __  _[[Conjuros/Nube tóxica|Nube tóxica]]_, _[[Conjuros/Ojo explorador|Ojo explorador]]_, _[[Conjuros/Ventisca aullante|Ventisca aullante]]_; __4ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio]]_, _[[Conjuros/Parpadeo|Parpadeo]]_, _[[Conjuros/Visión de la muerte|Visión de la muerte]]_; __3ro __  _[[Conjuros/Acelerar|Acelerar]]_, _[[Conjuros/Orbe acuoso|Orbe acuoso]]_; __2ro __  _[[Conjuros/Invisibilidad|Invisibilidad]]_, _[[Conjuros/Niebla|Niebla]]_, _[[Conjuros/Telaraña|Telaraña]]_; __1ro __  _[[Conjuros/Esbirro fantasmal|Esbirro fantasmal]]_, _[[Conjuros/Fachada de objeto|Fachada de objeto]]_, _[[Conjuros/Grasa|Grasa]]_, _[[Conjuros/Ráfaga de viento|Ráfaga de viento]]_\n__Cantrips__  __(10ro)__ _[[Conjuros/Arco eléctrico|Arco eléctrico]]_, _[[Conjuros/Escudo|Escudo]]_, _[[Conjuros/Fantasía|Fantasía]]_, _[[Conjuros/Mano telecinética|Mano telecinética]]_, _[[Conjuros/Prestidigitación|Prestidigitación]]_"

  - name: "Conjuros arcanos espontáneos"
    desc: "CD 45, ataque +37; __10ro __ (3 slots) _[[Conjuros/Bola de fuego|Bola de fuego]]_, _[[Conjuros/Cadena de relámpagos|Cadena de relámpagos]]_, _[[Conjuros/Culebrear|Culebrear]]_, _[[Conjuros/Descarga de fuerza|Descarga de fuerza]]_, _[[Conjuros/Dilema|Dilema]]_, _[[Conjuros/Distorsionar la mente|Distorsionar la mente]]_, _[[Conjuros/Implosión|Implosión]]_, _[[Conjuros/Movimiento sin restricciones|Movimiento sin restricciones]]_\n__Cantrips__  __(10ro)__ _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Leer el aura|Leer el aura]]_"

  - name: "Aliento disruptivo"
    desc: "`pf2:2` (arcane,force) El dragón desata una rociada de energías disruptivas para la magia que inflige 18d6 daño por fuerza en un cono de 60 pies (18 m) (salvación `CD 45 Reflejos`). Las criaturas que fallan quedan [[Estados/Anonadado|Anonadadas 1]] ([[Estados/Anonadado|Anonadadas 2]] con un fallo crítico) durante 1 minuto.\n\nEl dragón no puede usar de nuevo Aliento disruptivo durante 1d4 asaltos."

  - name: "Drenar tesoros"
    desc: "`pf2:1`  **Requisitos** El dragón se encuentra hasta a 60 pies (18 m) de su tesoro\n\n**Frecuencia** una vez al día\n* * *\n\n**Efecto** El dragón extrae el poder de los objetos mágicos de su tesoro, recuperando todos los espacios de conjuros espontáneos gastados."

  - name: "Compartir la riqueza"
    desc: "`pf2:2`  **Requisitos** El cuerpo del dragón está recubierto de riquezas (este es típicamente al caso cuando se encuentra al dragón por vez primera)\n\n**Efecto** El dragón agita su cuerpo agresivamente, haciendo volar monedas y otras riquezas en todas direcciones, lo que inflige 18d10 daño contundente con una salvación `CD 40 Reflejos` a todas las criaturas en una emanación de 50 pies (15 m). A partir de allí, el cuerpo del dragón ya no está recubierto de riquezas."

  - name: "Zambullirse en el tesoro"
    desc: "`pf2:2`  **Requisitos** El cuerpo del dragón no está recubierto de riquezas pero él está adyacente a su botín\n* * *\n\n**Efecto** El dragón da una Zancada o Excava a través de su botín utilizando su Velocidad terrestre, con lo que se recubre de monedas, objetos mágicos y otros tesoros. Este contacto con los objetos mágicos revitaliza al dragón, haciendo que recupere un espacio de conjuro espontáneo gastado.\n\nCuando se mueve de esta forma, el dragón puede atravesar el espacio de otras criaturas. Las criaturas en el camino del dragón, o por encima si el dragón está Excavando, han de tener éxito en una salvación de `CD 38 Reflejos` o ser empujadas 10 pies (3 m) (o empujadas 20 pies [6 m] y quedar [[Estados/Tumbado|Tumbadas]] con un fallo crítico)."
 
```



Los dragones de la fortuna tienen la aptitud innata de atraer sobre si las energías mágicas en bruto que les rodean. Utilizan constantemente dichas energías para potenciar sus aptitudes mágicas e incluso su cuerpo, puesto que la energía puede curar heridas. Un dragón de la fortuna tiene la constitución típica de un dragón arcano, pero su cuerpo tiene un rasgo distintivo: su tesoro. La naturaleza del dragón (que atrae la magia), hace que las monedas, las gemas y, lo que es más notable, los objetos mágicos, se adhieran a su cuerpo como el hierro es atraído por los imanes. El dragón extrae constantemente energía mágica de los objetos fijados a su cuerpo y la utiliza para lanzar conjuros. Las energías mágicas que fluyen a través de un dragón de la fortuna, también fluyen a través de sus objetos, que en muchos casos se funden debido al calor generado por este proceso. Los dragones de la fortuna son buscadores de experiencias novedosas. Este deseo de originalidad los lleva a acercarse con curiosidad a los visitantes de otras ascendencias, aunque este interés inicial se desvanece rápidamente si un visitante carece de cualidades excitantes.

* * *

Los dragones adoptan miles de formas, y muchos de ellos tienen aptitudes mágicas o conexiones con la magia. Algunos extraen un poder mayor de la magia que otros, lo que les permite manifestar aptitudes o alterar su físico mediante una exposición prolongada a la magia. Estos se hacen más poderosos con la edad y refuerzan sus conexiones con sus orígenes mágicos. Los eruditos discuten la clasificación de estos dragones, con algunos prefiriendo el nombre de dragones mágicos y otros llamándoles dragones tradicionales debido a su conexión con tradiciones mágicas específicas. Sea cual sea su nombre, dichos dragones comparten cierto número de características: su aptitud para extraer energía mágica, un poder y una astucia intensificados conforme envejecen y una inclinación a amasar enormes cantidades de tesoros y de riquezas.

## Dragones lanzadores de conjuros

Cada dragón dispone de una barra lateral sobre los dragones lanzadores de conjuros de dicho tipo. Para crear un dragón lanzador de conjuros, quita las aptitudes Frenesí dracónico e Impulso dracónico y dale los conjuros indicados en su barra lateral. Puedes intercambiar cualquier cantidad de dichos conjuros por otros, mientras mantengas la misma cantidad para cada rango. También podrías querer incrementar en 1 o en 2 el modificador por Inteligencia, Sabiduría o Carisma para reflejar su dominio de la magia.
