---
title: "Dragón conspirador (adulto, lanzador de conjuros)"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.XeCRn8OosklA03RM" 
tags:
  - pf2e/creature/type/dragon
  - pf2e/creature/type/occult
  - pf2eMonster
  - pf2e/creature/level/12
  - remaster
statblock: inline
name: "Dragón conspirador (adulto, lanzador de conjuros)"
level: 12
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/dragon-conspirator-adult.webp| ]]
source: "Monstruos Remaster"
name: "Dragón conspirador (adulto, lanzador de conjuros)"
level: "Criatura 12"

alignment: ""
size: "Grande"
trait_01: [[dragon]]
trait_02: [[occult]]
modifier: 23
perception:
  - name: "**Percepción**"
    desc: "+23; Visión en la oscuridad, Olfato (Impreciso) 60 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Draconic, Shadowtongue, Sussuran; telepatía 100 pies (30 m)"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +21, Atletismo: +23, Engaño: +25, Diplomacia: +25, Intimidación: +23, Ocultismo: +23, Interpretacion: +25, Sociedad: +23, Sigilo: +21, Saber (una región o asentamiento cualquiera): +25"
abilityMods: [5, 3, 4, 5, 5, 7]
sourcebook: "_PF2e_"
speed: 40 pies, climb 40 pies, fly 140 pies
ac: 33
armorclass:
  - name: CA
    desc: "33; <br> <br> __Fort__ +20, <br> __Ref__ +21, <br> __Vol__ +25; +2 por estatus a todas las salvaciones contra ocultismo"
hp: 215
health:
  - name: ""
  - name: PG
    desc: "215; __Inmunidades__  controlado,  paralizado,  Sueño"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Telepatía|Telepatía 100 pies (30 m)]]"
    desc: " (aura,magical,mental) Un monstruo con telepatía puede comunicarse mentalmente con cualquier criatura en el radio indicado, si comparten un idioma. Esto no le concede ningún acceso especial a sus pensamientos, ni comunica más información de lo que haría el habla normal."

abilities_mid:
  - name: ""
  - name: "Retraer cuerpo"
    desc: "`pf2:r`  **Desencadenante** El dragón sufre un impacto o un impacto crítico debido a un ataque hecho por una criatura a la que el dragón puede ver\n* * *\n\n**Efecto** El dragón retrae la parte del cuerpo designada como objetivo o serpentea para evitar el ataque, obteniendo un bonificador +2 por circunstancia a la CA contra el ataque desencadenante."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+25 (mágico, alcance 10 pies, sin armas)\n__Daño__  3d8 + 11 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+25 (ágil, mágico, sin armas)\n__Daño__  3d6 + 11 Cortante"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+23 (mágico, alcance 15 pies)\n__Daño__  2d10 + 11 Con"

  - name: "**A distancia** `pf2:1` Mental Blast"
    desc: "+25 (mental)\n__Daño__  3d6 + 6 mental"

  - name: "Conjuros ocultistas preparados"
    desc: "CD 33, ataque +25; __5ro __  _[[Conjuros/Habla verdadera|Habla verdadera]]_, _[[Conjuros/Ojo explorador|Ojo explorador]]_, _[[Conjuros/Pulso sináptico|Pulso sináptico]]_; __4ro __  _[[Conjuros/Clarividencia|Clarividencia]]_, _[[Conjuros/Palabras almibaradas|Palabras almibaradas]]_, _[[Conjuros/Sugerencia|Sugerencia]]_; __3ro __  _[[Conjuros/Clariaudiencia|Clariaudiencia]]_, _[[Conjuros/Paralizar|Paralizar]]_, _[[Conjuros/Velo de privacidad|Velo de privacidad]]_; __2ro __  _[[Conjuros/Calmar|Calmar]]_, _[[Conjuros/Invisibilidad|Invisibilidad]]_, _[[Conjuros/Paranoia|Paranoia]]_; __1ro __  _[[Conjuros/Azote|Azote]]_, _[[Conjuros/Dolor fantasmal|Dolor fantasmal]]_, _[[Conjuros/Miedo|Miedo]]_\n__Cantrips__  __(5ro)__ _[[Conjuros/Atontar|Atontar]]_, _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Fantasía|Fantasía]]_, _[[Conjuros/Mensaje|Mensaje]]_, _[[Conjuros/Proyectil telecinético|Proyectil telecinético]]_"

  - name: "Conjuros ocultistas innatos"
    desc: "CD 32, ataque +24; __6ro __  _[[Conjuros/Hechizar|Hechizar]]_, _[[Conjuros/Leer la mente|Leer la mente (a voluntad)]]_, _[[Conjuros/Reescribir recuerdo|Reescribir recuerdo]]_, _[[Conjuros/Sonda mental|Sonda mental]]_; __1ro __  _[[Conjuros/Hechizar|Hechizar (a voluntad)]]_"

  - name: "Conjurar disfraz"
    desc: " (manipulate,occult,polymorph) **Frecuencia** una vez al día\n* * *\n\n**Efecto** El dragón conjura una réplica (que es un traje de piel perfecto) de un humanoide al que ha visto, de su tamaño o más pequeño, y se comprime en su interior, además de generar ropa apropiada para dicho humanoide. Este proceso tarda 1 minuto en completarse, durante el cual el dragón permanece [[Estados/Desprevenido|Desprevenido]]. Si se detiene o se le interrumpe en dicho proceso, el disfraz queda destruido. Una vez el proceso se completa, el dragón puede permanecer en su disfraz de forma indefinida.\n\nLa transformación tiene los mismos efectos que [[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]], excepto que el disfraz no es activamente mágico por naturaleza y no aparece como mágico ante detectar magia y efectos similares. El dragón pierde Retraer cuerpo mientras está transformado.\n\nSi sufre un impacto crítico mientras lleva puesto el disfraz, este queda destruido y explota de inmediato. Esto tiene los efectos de Detonar disfraz, excepto que las criaturas afectadas utilizan un desenlace con un grado mejor de éxito que el obtenido en su tirada."

  - name: "Detonar disfraz"
    desc: "`pf2:2` (occult) **Requisitos** El dragón lleva puesto su disfraz conjurado\n* * *\n\n**Efecto** El dragón surge del disfraz, destruyéndolo. La explosiva revelación inflige 13d6 daño contundente a todas las criaturas en una emanación de 5 pies (1,5 m), con una salvación `CD 31 Reflejos`. Una criatura que falla su salvación queda [[Estados/Deslumbrado|Deslumbrada]] durante 1 asalto, al quedar cubierta de jirones del disfraz.\n\nCualquier criatura que comparte un espacio con el dragón después de la erupción es empujada al espacio vacío más próximo."

  - name: "Transformación apresurada"
    desc: "`pf2:3` (concentrar,manipulate,occult,polymorph) **Frecuencia** una vez por hora\n* * *\n\n**Efecto** Utilizando la ayuda de la magia y una cantidad de esfuerzo agotadora, el dragón reforma rápidamente su cuerpo hasta adoptar una figura humanoide genérica. Esto tiene los efectos de [[Conjuros/Forma humanoide|Forma humanoide]] excepto que dura tan solo 1 minuto y el dragón no obtiene el bonificador +4 por estatus al Engaño puesto que la transformación utiliza el cuerpo del dragón para imitar toscamente una forma humanoide. El dragón puede Disipar el efecto.\n\nCuando el efecto se acaba, el dragón deja tras de sí jirones de carne mágicamente conjurada, que podrían delatar su presencia."

  - name: "Aliento de humo"
    desc: "`pf2:2` (occult,veneno) El dragón desata una nube tóxica de humo que inflige 10d6 daño por veneno en un cono de 50 pies (15 m) (salvación `CD 33 Fortaleza`). El humo permanece durante 1 minuto. Esto tiene los mismos efectos que [[Conjuros/Niebla|Neblina]], excepto que llena el área del cono.\n\nEl dragón no puede utilizar de nuevo Aliento de humo durante 1d4 asaltos."

  - name: "Ataque furtivo"
    desc: "  Los Golpes del dragón infligen 2d6 daño de precisión adicional a los objetivos [[Estados/Desprevenido|Desprevenidos]]."
 
```



Los dragones conspiradores se esconden entre las sombras y en las capas superiores de la sociedad. Son intrigantes, siempre buscando manipular y controlar a los demás, ya sea en busca de ventajas personales o simplemente por la emoción de ver cómo sus maquinaciones surten efecto. Se ven a sí mismos por encima de los demás y típicamente utilizan al hablar tonos y palabras infantilizantes. Sin embargo, como quiera que la mayoría se reúnen con otros estando disfrazados, hacen todo lo que pueden para mantener su disfraz.

* * *

Los dragones adoptan miles de formas, y muchos de ellos tienen aptitudes mágicas o conexiones con la magia. Algunos extraen un poder mayor de la magia que otros, lo que les permite manifestar aptitudes o alterar su físico mediante una exposición prolongada a la magia. Estos se hacen más poderosos con la edad y refuerzan sus conexiones con sus orígenes mágicos. Los eruditos discuten la clasificación de estos dragones, con algunos prefiriendo el nombre de dragones mágicos y otros llamándoles dragones tradicionales debido a su conexión con tradiciones mágicas específicas. Sea cual sea su nombre, dichos dragones comparten cierto número de características: su aptitud para extraer energía mágica, un poder y una astucia intensificados conforme envejecen y una inclinación a amasar enormes cantidades de tesoros y de riquezas.

## Dragones lanzadores de conjuros

Cada dragón dispone de una barra lateral sobre los dragones lanzadores de conjuros de dicho tipo. Para crear un dragón lanzador de conjuros, quita las aptitudes Frenesí dracónico e Impulso dracónico y dale los conjuros indicados en su barra lateral. Puedes intercambiar cualquier cantidad de dichos conjuros por otros, mientras mantengas la misma cantidad para cada rango. También podrías querer incrementar en 1 o en 2 el modificador por Inteligencia, Sabiduría o Carisma para reflejar su dominio de la magia.
