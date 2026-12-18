---
title: "Gylou"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.3Ix5wbaquooZCMo7" 
tags:
  - pf2e/creature/type/devil
  - pf2e/creature/type/fiend
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/14
  - remaster
statblock: inline
name: "Gylou"
level: 14
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fiendish/devil/gylou.webp| ]]
source: "Monstruos Remaster"
name: "Gylou"
level: "Criatura 14"

alignment: ""
size: "Mediano"
trait_01: [[devil]]
trait_02: [[fiend]]
trait_03: [[unholy]]
modifier: 28
perception:
  - name: "**Percepción**"
    desc: "+28; Visión en la oscuridad mayor, Visión verdadera"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Diabolic, Draconic, Empyrean; telepatía 100 pies (30 m)"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +28, Arcanos: +25, Atletismo: +28, Engaño: +30, Diplomacia: +28, Religión: +26, Sigilo: +28"
abilityMods: [4, 8, 4, 5, 6, 8]
sourcebook: "_PF2e_"
speed: 35 pies, climb 35 pies
ac: 36
armorclass:
  - name: CA
    desc: "36; <br> <br> __Fort__ +22, <br> __Ref__ +25, <br> __Vol__ +28; +1 por estatus a todas las salvaciones contra la magia"
hp: 240
health:
  - name: ""
  - name: PG
    desc: "240; __Inmunidades__  fuego; __Debilidades__ sagrado 10; __Resistencias__ físico 10 (excepto plata), veneno 10"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Visión en la oscuridad mayor|Visión en la oscuridad mayor]]"
    desc: "  Un monstruo con visión en la oscuridad mayor puede ver perfectamente en áreas de oscuridad y de luz tenue, aunque dicha visión es solo en blanco y negro. Un monstruo con Visión en la oscuridad mayor puede ver incluso a través de estas formas de oscuridad mágica."

  - name: "[[Bestiario - Glosario de habilidades/Telepatía|Telepatía 100 pies (30 m)]]"
    desc: " (aura,magical,mental) Un monstruo con telepatía puede comunicarse mentalmente con cualquier criatura en el radio indicado, si comparten un idioma. Esto no le concede ningún acceso especial a sus pensamientos, ni comunica más información de lo que haría el habla normal."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "Agarrón reflexivo"
    desc: "`pf2:r`  **Desencadenante** Una criatura abandona una casilla al alcance del gylou utilizando una acción de movimiento o da un Golpe cuerpo a cuerpo contra él\n* * *\n\n**Efecto** El gylou replica con un tentáculo, intentando [[Acciones/Presa|Apresar]] a la criatura desencadenante. Si el Golpe dsencadenante era con un arma cuerpo a cuerpo, la criatura atacante puede Soltarla para hacer que el gylou falle automáticamente la prueba de Atletismo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+30 (ágil, sutil, mágico, sin armas, sacrílego)\n__Daño__  3d8 + 12 Cortante"

  - name: "**Cuerpo a cuerpo** `pf2:1` Tentáculo"
    desc: "+30 (sutil, mágico, alcance 10 pies, sin armas, sacrílego)\n__Daño__  3d12 + 12 Con plus *Agarrón *"

  - name: "Conjuros divinos innatos"
    desc: "CD 36, ataque +28; __7ro __  _[[Conjuros/Disipar magia|Disipar magia]]_, _[[Conjuros/Dominar|Dominar]]_, _[[Conjuros/Visión verdadera|Visión verdadera (constante)]]_; __5ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio]]_, _[[Conjuros/Culebrear|Culebrear]]_, _[[Conjuros/Objeto ilusorio|Objeto ilusorio (a voluntad)]]_; __4ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio (a voluntad)]]_, _[[Conjuros/Cautivar|Cautivar (a voluntad)]]_, _[[Conjuros/Hechizar|Hechizar (x3)]]_"

  - name: "Rituals"
    desc: "_Pacto infernal_"

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,divine,polymorph) El monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Enjaular con los tentáculos"
    desc: "`pf2:1` (attack) **Requisitos** El gylou tiene a una criatura Mediana o más pequeña [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** El gylou transfiere la criatura agarrada a la red de tentáculos en forma de jaula de la parte inferior de su cuerpo, liberando sus extremidades y sus tentáculos superiores para dar Golpes. Esto tiene los mismos efectos que [[Bestiario - Glosario de habilidades/Engullir|Engullir]] (Mediano, 2d12+12 contundente, Liberarse 30), excepto que la criatura enjaulada no corre riesgo de ahogarse y que el gylou puede llevarse consigo a la criatura cuando lanza [[Conjuros/Cambiar de sitio|Cambiar de sitio]]. Un gylou solo puede tener a una criatura enjaulada a la vez."

  - name: "Experiencia indispensable"
    desc: "`pf2:r`  **Frecuencia** una vez al día\n\n**Desencadenante** El gylou va a hacer una prueba de habilidad pero aún no ha tirado los dados\n* * *\n\n**Efecto** El gylou demuestra tener una capacidad sobrenatural para la tarea que lleva a cabo. Utiliza su modificador al Engaño para la prueba desencadenante y a continuación para todas las pruebas de habilidad que utilizan la misma habilidad hasta la siguiente vez en que utiliza esta aptitud o después de haber pasado 24 horas, lo que sucede primero."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Aunque los gylous están profundamente arraigados en las vastas y complejas maquinaciones del Infierno, son agentes muy hábiles, capaces de una diplomacia plagada de matices, un engaño magistral, una gran delicadeza física y casi cualquier otra tarea a la que se dedican. Esta versatilidad ha permitido que se extiendan por todas las capas del Infierno, lo que les permite filtrar información clave para sus amos sobre los complots y los planes de otros diablos. Su lealtad no es ningún secreto, pero su habilidad es tal que, pese a ello, los diablos poderosos emplean a uno o más gylous. Si bien la mayoría tiene forma femenina, algunos presentan otro género y casi todos adoptan ilusiones cuidadosamente cultivadas para adaptarse mejor a los papeles que desempeñan. En la mayoría de los casos, los gylous surgen cuando algún diablo inferior que ha demostrado una utilidad excepcional y habilidades muy valiosas es elevado a una nueva forma, aunque en raras ocasiones surgen de las almas de los mortales malignos que demostraron una habilidad sin parangón en las actividades burocráticas.

* * *

Maestros de la corrupción y arquitectos de la conquista, los diablos ansían dos cosas: tentar a los mortales para que se unan a su ansia de llevar a cabo todo tipo de actos profanos y esparcir la tiranía por todos los mundos. Las tentaciones que ofrecen a los mortales van desde grandes poderes concedidos mediante la firma de un contrato infernal, hasta favores retorcidos después de susurrar un juramento a un patrón diabólico o cualquier cantidad de intercambios aún más sutiles. Quienes sucumben a dichas tentaciones se ven consignados a pasar la otra vida sometidos a tormentos inacabables en los fosos del Infierno, donde la única esperanza de huida está en la posibilidad de ser ascendido para convertirse en un diablo de las filas infernales.

Cada diablo tiene un papel específico que interpretar en la implacable maquinaria burocrática que es el Infierno, desde los soldados y los eruditos hasta los inquisidores, abogados, jueces y verdugos. Los humildes orts llevan a cabo trabajos serviles para los diablos más poderosos y especializados, como los diablos de infantería y de los contratos, mientras que los más grandes de los nessaris están al mando de ejércitos infernales enteros.

Asmodeo está en el ápice de la estructura que creó, pero las capas que tiene por debajo están marcadas por una lucha constante por la posición. La mayoría de planes diabólicos sirven tan solo para mejorar el lugar en la jerarquía de quien los traza.
