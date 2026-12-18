---
title: "Sarglagon"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.O1I7hMRpk6E53cIy" 
tags:
  - pf2e/creature/type/amphibious
  - pf2e/creature/type/devil
  - pf2e/creature/type/fiend
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/8
  - remaster
statblock: inline
name: "Sarglagon"
level: 8
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fiendish/devil/sarglagon.webp| ]]
source: "Monstruos Remaster"
name: "Sarglagon"
level: "Criatura 8"

alignment: ""
size: "Grande"
trait_01: [[Anfibio]]
trait_02: [[devil]]
trait_03: [[fiend]]
trait_04: [[unholy]]
modifier: 18
perception:
  - name: "**Percepción**"
    desc: "+18; Visión en la oscuridad mayor, Ver invisibilidad"
languages:
  - name: "**Idiomas**"
    desc:  "Diabolic, Empyrean; telepatía 100 pies (30 m)"
skills:
  - name: "**Habilidades**"
    desc: "Arcanos: +14, Atletismo: +18, Engaño: +15, Diplomacia: +15, Intimidación: +17, Sigilo: +15"
abilityMods: [6, 3, 4, 2, 4, 3]
sourcebook: "_PF2e_"
speed: 25 pies, fly 25 pies, swim 30 pies
ac: 27
armorclass:
  - name: CA
    desc: "27; <br> <br> __Fort__ +18, <br> __Ref__ +13, <br> __Vol__ +16; +1 por estatus a todas las salvaciones contra magia"
hp: 120
health:
  - name: ""
  - name: PG
    desc: "120; __Inmunidades__  fuego; __Debilidades__ sagrado 5; __Resistencias__ físico 5 (excepto plata), veneno 10"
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
  - name: "Aura pesada"
    desc: " (aura,divine,incapacitation) 10 pies (3 m)\n\nUna criatura que entre en el aura pesada debe hacer una salvación de `CD 23 Voluntad`. Después queda temporalmente inmune durante 10 minutos.\n* * *\n\n**Éxito** La criatura no resulta afectada.\n\n**Fallo** La criatura queda impedida mientras permanece en el aura. Si ya estaba impedida, queda [[Estados/Inmovilizado|Inmovilizada]] mientras permanece en el aura.\n\n**Fallo crítico** Igual que fallo, pero el efecto persiste 3 asaltos después de abandonar el aura."

  - name: "Guardían estigio"
    desc: "`pf2:r`  **Desencadenante** Una criatura u objeto al alcance del sarglagon es designado como objetivo por un ataque\n* * *\n\n**Efecto** El sarglagon se interpone, concediendo a la criatura u objeto [[Otros efectos/Efecto_ Cobertura|Cobertura estándar]] contra el ataque (bonificador +2 por circunstancia a la CA), o [[Otros efectos/Efecto_ Cobertura|Cobertura mayor]] (bonificador +4 por circunstancia a la CA) si estaba ya proporcionándole cobertura menor."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Colmillos"
    desc: "+20 (mágico, sacrílego)\n__Daño__  2d12 + 9 Per"

  - name: "**Cuerpo a cuerpo** `pf2:1` Brazo tentaculado"
    desc: "+20 (ágil, mágico, sacrílego)\n__Daño__  2d8 + 9 Con plus *sarglagon-venom*"

  - name: "Conjuros divinos innatos"
    desc: "CD 23, ataque +18; __5ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio]]_, _[[Conjuros/Controlar las aguas|Controlar las aguas]]_; __4ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio (a voluntad)]]_, _[[Conjuros/Movimiento sin restricciones|Movimiento sin restricciones]]_, _[[Conjuros/Torrente hidráulico|Torrente hidráulico]]_; __2ro __  _[[Conjuros/Ver lo invisible|Ver lo invisible (constante)]]_"

  - name: "Rituals"
    desc: "_Pacto infernal_"

  - name: "Ahogar"
    desc: "`pf2:2` (divine,incapacitation) El sarglagon conjura agua turbia, que llena los pulmones de una criatura que no puede respirar agua y que está a 30 pies (9 m) o menos de él. El objetivo debe hacer una salvación de `CD 26 Fortaleza`.\n* * *\n\n**Éxito crítico** El objetivo no resulta afectado.\n\n**Éxito** El objetivo expulsa el agua y queda [[Estados/Indispuesto|Indispuesto 1]].\n\n**Fallo** El objetivo está conteniendo el aliento. La única acción que puede llevar a cabo es una salvación de Fortaleza contra Ahogar para expulsar el agua, lo que constituye una acción individual.\n\n**Fallo crítico** El objetivo queda [[Estados/Inconsciente|Inconsciente]] y empieza a ahogarse. Si tiene éxito en su Tirada de Salvación de Fortaleza mientras se está ahogando, expulsa el agua y puede respirar de nuevo."

  - name: "Veneno de sarglagón"
    desc: " (veneno) **Tirada de salvación** `CD 26 Fortaleza`\n* * *\n\n**Duración máxima** 6 asaltos\n\n**Etapa 1** 2d6 daño por veneno y [[Estados/Torpe|Torpe 1]] (1 asalto)\n\n**Etapa 2** 3d6 daño por veneno y [[Estados/Torpe|Torpe 2]] (1 asalto)"
 
```



Los sarglagones habitan en los miles de cursos de agua, lagos y océanos del Infierno. Son los guardianes de la Academia de las Mentiras, el depósito de secretos que hay en Estigia, la quinta capa del Infierno. Los sarglagones respiran agua y aire con igual facilidad, y pueden atravesar tierra, agua e incluso aire con una rapidez asombrosa. Pocos infernales recorren las vías acuáticas del multiverso pero, donde un río cruza los Planos, existe una buena posibilidad de que los sarglagones hayan viajado hasta allí para promover sus infernales maquinaciones. El único curso de agua que evitan es el río Estigia, puesto que aún no han desarrollado defensa alguna contra las aptitudes de absorción de la memoria del mismo. A veces, los lanzadores de conjuros mortales vinculan a sarglagones como guardianes de secretos o tesoros preciados, particularmente en áreas acuáticas. Lo más extraño es que de vez en cuando actúan como cuidadores inquietantes de mortales que no tienen idea alguna de qué han hecho para merecer la atención de sus indeseados protectores. La vigilancia constante y no invitada de dichos diablos es a menudo inquietante y agobiante para los custodiados.

* * *

Maestros de la corrupción y arquitectos de la conquista, los diablos ansían dos cosas: tentar a los mortales para que se unan a su ansia de llevar a cabo todo tipo de actos profanos y esparcir la tiranía por todos los mundos. Las tentaciones que ofrecen a los mortales van desde grandes poderes concedidos mediante la firma de un contrato infernal, hasta favores retorcidos después de susurrar un juramento a un patrón diabólico o cualquier cantidad de intercambios aún más sutiles. Quienes sucumben a dichas tentaciones se ven consignados a pasar la otra vida sometidos a tormentos inacabables en los fosos del Infierno, donde la única esperanza de huida está en la posibilidad de ser ascendido para convertirse en un diablo de las filas infernales.

Cada diablo tiene un papel específico que interpretar en la implacable maquinaria burocrática que es el Infierno, desde los soldados y los eruditos hasta los inquisidores, abogados, jueces y verdugos. Los humildes orts llevan a cabo trabajos serviles para los diablos más poderosos y especializados, como los diablos de infantería y de los contratos, mientras que los más grandes de los nessaris están al mando de ejércitos infernales enteros.

Asmodeo está en el ápice de la estructura que creó, pero las capas que tiene por debajo están marcadas por una lucha constante por la posición. La mayoría de planes diabólicos sirven tan solo para mejorar el lugar en la jerarquía de quien los traza.
