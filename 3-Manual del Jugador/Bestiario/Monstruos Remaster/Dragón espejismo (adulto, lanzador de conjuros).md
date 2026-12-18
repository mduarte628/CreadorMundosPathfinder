---
title: "Dragón espejismo (adulto, lanzador de conjuros)"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.f6BkPWqW7EqNlxvn" 
tags:
  - pf2e/creature/type/arcane
  - pf2e/creature/type/dragon
  - pf2eMonster
  - pf2e/creature/level/13
  - remaster
statblock: inline
name: "Dragón espejismo (adulto, lanzador de conjuros)"
level: 13
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/dragon-mirage-adult.webp| ]]
source: "Monstruos Remaster"
name: "Dragón espejismo (adulto, lanzador de conjuros)"
level: "Criatura 13"

alignment: ""
size: "Enorme"
trait_01: [[arcane]]
trait_02: [[dragon]]
modifier: 25
perception:
  - name: "**Percepción**"
    desc: "+25; Visión en la oscuridad, Olfato (Impreciso) 60 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Draconic, Fey"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +25, Arcanos: +24, Atletismo: +25, Artesanía: +24, Engaño: +29, Diplomacia: +27, Interpretacion: +27, Sigilo: +27, Latrocinio: +25, Saber (ilusiones): +26"
abilityMods: [6, 6, 5, 5, 6, 8]
sourcebook: "_PF2e_"
speed: 50 pies, climb 30 pies, fly 150 pies
ac: 33
armorclass:
  - name: CA
    desc: "33; <br> <br> __Fort__ +22, <br> __Ref__ +23, <br> __Vol__ +25; +2 por estatus a todas las salvaciones contra arcano"
hp: 235
health:
  - name: ""
  - name: PG
    desc: "235; __Inmunidades__  fascinado,  paralizado,  Sueño"
abilities_top:
  - name: ""

  - name: "Camuflaje"
    desc: "  El dragón se puede Esconder en entornos naturales incluso si carece de cobertura."

  - name: "Sentido de la ilusión"
    desc: "  Cuando el dragón se mueve a 30 pies (9 m) o menos de una ilusión que puede ser descreida, hace automáticamente una prueba secreta para descreerla, incluso sin haber gastado una acción para Interactuar con ella."

abilities_mid:
  - name: ""
  - name: "Defensa brillante"
    desc: "`pf2:r` (visual) **Desencadenante** El dragón es designado como objetivo de un ataque\n* * *\n\n**Efecto** El dragón hace brillar sus escamas iridiscentes frente a la criatura atacante para desviar el ataque. El dragón obtiene [[Estados/Oculto|Ocultación]] contra el ataque desencadenante."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+25 (mágico, alcance 15 pies, sin armas)\n__Daño__  3d10 + 12 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garras"
    desc: "+25 (ágil, mágico, alcance 10 pies)\n__Daño__  3d6 + 12 Cortante"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+23 (mágico, alcance 20 pies)\n__Daño__  3d8 + 12 Con"

  - name: "Conjuros arcanos preparados"
    desc: "CD 35, ataque +27; __6ro __  _[[Conjuros/Calamidad fantasmal|Calamidad fantasmal]]_, _[[Conjuros/Doble engañoso|Doble engañoso]]_; __5ro __  _[[Conjuros/Carga telecinética|Carga telecinética]]_, _[[Conjuros/Falsa visión|Falsa visión]]_, _[[Conjuros/Recado|Recado]]_; __4ro __  _[[Conjuros/Confusión|Confusión]]_, _[[Conjuros/Forma de vapor|Forma de vapor]]_, _[[Conjuros/Visión de la muerte|Visión de la muerte]]_; __3ro __  _[[Conjuros/Cautivar|Cautivar]]_, _[[Conjuros/Hipnotizar|Hipnotizar]]_; __2ro __  _[[Conjuros/Incrustar mensaje|Incrustar mensaje]]_, _[[Conjuros/Luz reveladora|Luz reveladora]]_, _[[Conjuros/Ver lo invisible|Ver lo invisible]]_; __1ro __  _[[Conjuros/Disfrazar magia|Disfrazar magia]]_, _[[Conjuros/Esbirro fantasmal|Esbirro fantasmal]]_, _[[Conjuros/Fachada de objeto|Fachada de objeto]]_, _[[Conjuros/Ventriloquía|Ventriloquía]]_\n__Cantrips__  __(6ro)__ _[[Conjuros/Atontar|Atontar]]_, _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Leer el aura|Leer el aura]]_, _[[Conjuros/Luz|Luz]]_, _[[Conjuros/Prestidigitación|Prestidigitación]]_"

  - name: "Conjuros arcanos innatos"
    desc: "CD 35, ataque +27; __6ro __  _[[Conjuros/Criatura ilusoria|Criatura ilusoria]]_, _[[Conjuros/Escena ilusoria|Escena ilusoria]]_, _[[Conjuros/Espejismo|Espejismo]]_, _[[Conjuros/Esquema vibrante|Esquema vibrante]]_; __4ro __  _[[Conjuros/Invisibilidad|Invisibilidad]]_, _[[Conjuros/Objeto ilusorio|Objeto ilusorio (a voluntad)]]_; __2ro __  _[[Conjuros/Invisibilidad|Invisibilidad (a voluntad)]]_\n__Cantrips__  __(7ro)__ _[[Conjuros/Fantasía|Fantasía]]_, _[[Conjuros/Mensaje|Mensaje]]_"

  - name: "Exhibición cautivadora"
    desc: "`pf2:1` (arcane,visual) **Frecuencia** una vez cada 10 minutos\n* * *\n\n**Efecto** El dragón abre las aletas de su cabeza, creando una exhibición radiante de colores fascinantes. Cada criatura en una emanación de 30 pies (9 m) ha de tener éxito en una salvación de `CD 33 Voluntad` o quedar [[Estados/Deslumbrado|Deslumbrada]] y [[Estados/Lentificado|Lentificada 1]] (o [[Estados/Lentificado|Lentificada 2]] con un fallo crítico) durante 1 asalto. Sea cual sea el resultado, la criatura queda a continuación temporalmente inmune a Exhibición cautivadora durante 1 minuto."

  - name: "Aliento alucinatorio"
    desc: "`pf2:2` (arcane,emoción,mental) El dragón exhala una nube que asalta los sentidos e inflige 12d6 daño mental en un cono de 40 pies (12 m) (salvación de `CD 33 Voluntad`). Una criatura que falla su salvación queda [[Estados/Confundido|Confundida]] durante 1 asalto (1 minuto con un fallo crítico) y a continuación queda inmune temporalmente a quedar confundida debido a Aliento alucinatorio durante 1 hora.\n\nEl dragón no puede usar de nuevo Aliento alucinatorio durante 1d4 asaltos."

  - name: "Mordisco en embestida"
    desc: "`pf2:2`  El dragón embiste con la cabeza, dando un Golpe de mandíbulas con un alcance extendido de 25 pies (8 m)."

  - name: "Ataque furtivo"
    desc: "  Los Golpes del dragón infligen 2d6 daño de precisión adicional a los objetivos [[Estados/Desprevenido|Desprevenidos]]."
 
```



Los dragones espejismo son maestros de la magia de ilusión, que utilizan sus poderes para engañar a otros y promover sus propios planes. Además de su pericia con la magia, disponen de cierta cantidad de rasgos adicionales que les ayudan a cazar o a confundir a sus atacantes, como por ejemplo sus escamas de camuflaje y un aliento alucinatorio que puede confundir a la vez a múltiples enemigos. Los dragones espejismo son figuras vanas y egoístas. En definitiva, se preocupan más de sí mismos que de otros.

* * *

Los dragones adoptan miles de formas, y muchos de ellos tienen aptitudes mágicas o conexiones con la magia. Algunos extraen un poder mayor de la magia que otros, lo que les permite manifestar aptitudes o alterar su físico mediante una exposición prolongada a la magia. Estos se hacen más poderosos con la edad y refuerzan sus conexiones con sus orígenes mágicos. Los eruditos discuten la clasificación de estos dragones, con algunos prefiriendo el nombre de dragones mágicos y otros llamándoles dragones tradicionales debido a su conexión con tradiciones mágicas específicas. Sea cual sea su nombre, dichos dragones comparten cierto número de características: su aptitud para extraer energía mágica, un poder y una astucia intensificados conforme envejecen y una inclinación a amasar enormes cantidades de tesoros y de riquezas.

## Dragones lanzadores de conjuros

Cada dragón dispone de una barra lateral sobre los dragones lanzadores de conjuros de dicho tipo. Para crear un dragón lanzador de conjuros, quita las aptitudes Frenesí dracónico e Impulso dracónico y dale los conjuros indicados en su barra lateral. Puedes intercambiar cualquier cantidad de dichos conjuros por otros, mientras mantengas la misma cantidad para cada rango. También podrías querer incrementar en 1 o en 2 el modificador por Inteligencia, Sabiduría o Carisma para reflejar su dominio de la magia.
