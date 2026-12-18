---
title: "Norna"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.eSGivHAEFw7Bapzj" 
tags:
  - pf2e/creature/type/fey
  - pf2eMonster
  - pf2e/creature/level/20
  - remaster
statblock: inline
name: "Norna"
level: 20
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fey/norn.webp| ]]
source: "Monstruos Remaster"
name: "Norna"
level: "Criatura 20"
rare_03: [[Raro]]
alignment: ""
size: "Grande"
trait_01: [[fey]]
modifier: 41
perception:
  - name: "**Percepción**"
    desc: "+41; Visión en la oscuridad mayor, Sentido de la vida  120 pies, Visión verdadera"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Fey, Jotun; Habla verdadera"
skills:
  - name: "**Habilidades**"
    desc: "Artesanía: +36, Engaño: +35, Intimidación: +37, Medicina: +38, Ocultismo: +34, Interpretacion: +31, Religión: +34, Saber (todos): +28"
abilityMods: [7, 6, 6, 6, 10, 7]
sourcebook: "_PF2e_"
speed: 35 pies, fly 35 pies
ac: 46
armorclass:
  - name: CA
    desc: "46; <br> <br> __Fort__ +34, <br> __Ref__ +30, <br> __Vol__ +38; +1 por estatus a todas las salvaciones contra la magia"
hp: 375
health:
  - name: ""
  - name: PG
    desc: "375, regeneración 20 (desactivada por hierro frío); __Inmunidades__  desprevenido,  vacío; __Debilidades__ hierro frio 20"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Tijeras|Tijeras]]"
  - name: "[[Bestiario - Glosario de habilidades/Visión en la oscuridad mayor|Visión en la oscuridad mayor]]"
    desc: "  Un monstruo con visión en la oscuridad mayor puede ver perfectamente en áreas de oscuridad y de luz tenue, aunque dicha visión es solo en blanco y negro. Un monstruo con Visión en la oscuridad mayor puede ver incluso a través de estas formas de oscuridad mágica."

  - name: "[[Bestiario - Glosario de habilidades/Sentir vida|Sentido de la vida 120 pies (36 m)]]"
    desc: "  El sentido de la vida permite a un monstruo percibir la esencia vital de las criaturas vivas y muertas vivientes en el alcance indicado. El sentido puede distinguir entre la energía de vitalidad que anima a las criaturas vivas y la energía del vacío que anima a las criaturas muertas vivientes, de parecida forma a como la vista distingue entre los colores."

  - name: "Sentir el destino"
    desc: " (fortune) Una norna saca automáticamente un 20 cuando tira iniciativa."

  - name: "Triunvirato"
    desc: "  Esto funciona como la aptitud [[Bestiario - Glosario de habilidades/Aquelarre|Aquelarre]], excepto que solo las nornas pueden componer un triunvirato, y solo funciona mientras hay exactamente tres nornas formando parte del mismo. Un triunvirato concede los siguientes conjuros: [[Conjuros/Cataclismo|Cataclismo]], [[Conjuros/Manifestación|Manifestación]] (una vez al día), [[Conjuros/Presciencia|Presciencia]], [[Conjuros/Resurgimiento|Resurgimiento]] y [[Conjuros/Ubicar|Ubicar]]."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Regeneración|Regeneración 20 (desactivada por hierro frío)]]"
    desc: "  Un monstruo con esta aptitud recupera la cantidad indicada de Puntos de Golpe cada asalto al inicio de su turno. Su estado [[Estados/Moribundo|Moribundo]] nunca se incrementa más allá de moribundo 3 mientras la regeneración permanece activa. Sin embargo, si sufre daño de un tipo indicado en la entrada de regeneración, esta se desactiva hasta el final de su siguiente turno. Desactiva la regeneración antes de aplicar cualquier daño de un tipo indicado, puesto que dicho daño podría matar al monstruo llevándolo a moribundo 4."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Tijeras de podar"
    desc: "+38 (letal 2d8, mágico, alcance 10 pies, versátil per)\n__Daño__  4d4 + 15 Cortante plus *sever-fate* 6d6 void plus *sever-fate*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Mano del destino"
    desc: "+38 (ágil, mágico, alcance 10 pies)\n__Daño__  4d10 + 15 void plus *sever-fate*"

  - name: "Conjuros ocultistas innatos"
    desc: "CD 42, ataque +34; __10ro __  _[[Conjuros/Congelar el tiempo|Congelar el tiempo]]_, _[[Conjuros/Habla verdadera|Habla verdadera (constante)]]_, _[[Conjuros/Ocultar la mente|Ocultar la mente (constante)]]_, _[[Conjuros/Visión verdadera|Visión verdadera (constante)]]_; __9ro __  _[[Conjuros/Ejecutar|Ejecutar]]_, _[[Conjuros/Fantasmagoría|Fantasmagoría]]_, _[[Conjuros/Retrocognición|Retrocognición]]_; __8ro __  _[[Conjuros/Dilema|Dilema]]_, _[[Conjuros/Migración|Migración]]_; __7ro __  _[[Conjuros/Arruinaconjuros|Arruinaconjuros]]_, _[[Conjuros/Disipar magia|Disipar magia]]_, _[[Conjuros/Leer augurios|Leer augurios]]_\n__Cantrips__  __(10ro)__ _[[Conjuros/Detectar magia|Detectar magia (constante)]]_"

  - name: "Conjuros de triunvirato"
    desc: "CD 42, ataque +34; __10ro __  _[[Conjuros/Cataclismo|Cataclismo]]_, _[[Conjuros/Manifestación|Manifestación]]_, _[[Conjuros/Resurgimiento|Resurgimiento]]_; __9ro __  _[[Conjuros/Presciencia|Presciencia]]_; __8ro __  _[[Conjuros/Metamorfosis maldita|Metamorfosis maldita]]_, _[[Conjuros/Ubicar|Ubicar]]_; __5ro __  _[[Conjuros/Augurio|Augurio]]_, _[[Conjuros/Cadáver parlante|Cadáver parlante]]_, _[[Conjuros/Clariaudiencia|Clariaudiencia]]_, _[[Conjuros/Clarividencia|Clarividencia]]_, _[[Conjuros/Disfraz ilusorio|Disfraz ilusorio]]_, _[[Conjuros/Escena ilusoria|Escena ilusoria]]_, _[[Conjuros/Hechizar|Hechizar]]_, _[[Conjuros/Mensaje onírico|Mensaje onírico]]_, _[[Conjuros/Ojo explorador|Ojo explorador]]_"

  - name: "Rituals"
    desc: "_Controlar el clima_, _Geas_, _Recuerdos colectivos_"

  - name: "Predestinado"
    desc: " (fortune,misfortune) Cuando una criatura se ve sujeta a un efecto de fortuna procedente de una norna y a un efecto de desventura de cualquier fuente diferente a una norna (o viceversa), el de la norna contrarresta automáticamente el otro y después tiene lugar normalmente, en lugar de que ambos se anulen mutuamente. Si uno y otro efecto proceden de una norna, ambos se cancelan mutuamente de la forma habitual. A discreción del DJ, seres poderosos relacionados con el destino o la suerte, como por ejemplo Desna, Magdh o Farasma, no podrían ver sus efectos negados por esta aptitud."

  - name: "Cortar el destino"
    desc: " (occult) Cuando una norna inflige daño por vacío con un Golpe, recupera 10 Puntos de Golpe. El objetivo debe tener éxito en una salvación de `CD 39 Fortaleza` o quedar [[Estados/Drenado|Drenado 1]] ([[Estados/Drenado|Drenado 2]] con un fallo crítico).\n\nMás daño por vacío infligido por la norna incrementa en 1 el valor del estado drenado con una salvación fallida (o en 2 con un fallo crítico), hasta un máximo de [[Estados/Drenado|Drenado 4]]."

  - name: "Cambiar el destino"
    desc: "`pf2:r` (occult) **Desencadenante** Una criatura a 120 pies (36 m) o menos hace una tirada de salvación\n* * *\n\n**Efecto** La criatura hace dos tiradas y la norna elige qué resultado se aplica. Si la norna elige la tirada más baja, es un efecto de desventura; si elige la más alta, es un efecto de fortuna; si son la misma tirada, ella es quien decide qué rasgo aplicar."

  - name: "Cortar el hilo"
    desc: "`pf2:2` (death,manipulate,occult) **Frecuencia** tres veces al día\n* * *\n\n**Efecto** La norna extrae una hebra de oro vinculada al destino de una criatura a 100 pies (30 m) o menos de ella y después lo corta con sus tijeras de podar. El objetivo sufre 100 daño por vacío (salvación `CD 42 Fortaleza`). Si queda reducido a 0 Puntos de Golpe debido a este daño, el hilo se corta por completo y la criatura muere de inmediato.\n\nUna criatura muerta por Cortar el hilo no puede ser devuelta la vida excepto mediante un ritual de [[Conjuros/Deseo|Deseo]] o magia similarmente poderosa, o por una intervención divina. Sea cual sea el desenlace de su tirada de salvación, una criatura designada como objetivo por Cortar el hilo queda a continuación temporalmente inmune durante 24 horas.\n\nLa norna no puede utilizar Cortar el hilo de nuevo durante 1d4 asaltos."
 
```



Más antiguas de lo imaginable, las nornas son poderosas mujeres feéricas que sostienen en las manos la manifestación física del destino en forma de una rueca de hilo de oro. Vigilan todas las vidas, interviniendo reticentemente si se las llama, o con muchas ganas cuando las hebras del destino son retorcidas por seres inferiores o estos abusan de ellas. Son figuras imponentes, que miden 14 pies (4,20 m) de altura y pesan 800 libras (360 kg).

La relación de las nornas con los Primogénitos del Primer Mundo es compleja. Muchas de ellas sirven a Magdh las Tres, el triuno Primogénito, de quien algunas nornas creen que fue el primer triunvirato de nornas fusionado en un solo ser, puesto que Magdh tiene tres cuerpos: una Doncella, una Madre y una Matriarca. Magdh afirma vigilar las hebras del destino en busca de algún ominoso y profetizado cataclismo y, además de que la ayuden en sus adivinaciones, espera que las nornas que le sirven sigan sus crípticas órdenes para ayudarla a alejar el futuro del borde del abismo. Sin embargo, las nornas son seres poderosos por derecho propio, capaces por sí mismas de conceder poderes divinos, y muchas rehúsan servir al enigmático semidiós. Estas encuentran que los demás Primogénitos son aún más alienígenas y desafiantes, puesto que creen que si bien los Primogénitos disponen de grandes poderes, ni siquiera a seres tan poderosos les debería estar permitido inmiscuirse en el destino a su entera voluntad.

Si bien hasta el más débil de los Primogénitos podría destruir con facilidad a una norna no afiliada, tienden a obedecer las proclamaciones y los juicios de las nornas cuando son pronunciados. Por su parte, dichas nornas utilizan juiciosamente su aparente neutralidad. Saben que no deben plantear demasiadas exigencias a los Primogénitos, no sea que los caprichosos semidioses se frustren. Y así el equilibrio del poder sigue siendo tenue entre las nornas no afiliadas y los Primogénitos, como lleva siendo desde hace eras. Las nornas saben que es simplemente cuestión de tiempo que los Primogénitos pierdan su respeto por esta tradición y empiecen a actuar por completo a su capricho, a pesar de los mejores esfuerzos de aquellas para refrenar sus acciones más perturbadoras.

## Seguidores del Destino

En el Universo mortal, algunos mortales adoran a las nornas como si fueran dioses, mientras que otros, especialmente los brujos y los bardos, las admiran como patronas o musas. Quienes las consideran diosas son conocidos como Seguidores del Destino. Ellas ni desalientan esta veneración ni se esfuerzan en apoyarla. Los clérigos que veneran a las nornas podrían adorar a una o a un triunvirato en concreto, o a todas en conjunto, pero obtienen los mismos beneficios sea cual sea su elección. El símbolo religioso de los Seguidores del Destino son unas tijeras de podar que cortan una hebra dorada, y sus áreas de interés son el destino, el sino y el proceso de envejecimiento.
