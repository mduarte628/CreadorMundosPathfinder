---
title: "Fistófiles"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.ndQMq1TQJs1tCKCx" 
tags:
  - pf2e/creature/type/devil
  - pf2e/creature/type/fiend
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/10
  - remaster
statblock: inline
name: "Fistófiles"
level: 10
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fiendish/devil/phistophilus.webp| ]]
source: "Monstruos Remaster"
name: "Fistófiles"
level: "Criatura 10"

alignment: ""
size: "Mediano"
trait_01: [[devil]]
trait_02: [[fiend]]
trait_03: [[unholy]]
modifier: 21
perception:
  - name: "**Percepción**"
    desc: "+21; Visión en la oscuridad mayor"
languages:
  - name: "**Idiomas**"
    desc:  "Aklo, Chthonian, Común, Diabolic, Draconic, Empyrean, Sakvroth; telepatía 100 pies (30 m), habla verdadera"
skills:
  - name: "**Habilidades**"
    desc: "Arcanos: +19, Atletismo: +19, Engaño: +23, Diplomacia: +21, Intimidación: +21, Religión: +19, Sociedad: +19, Sigilo: +18, Saber (legal): +25"
abilityMods: [3, 4, 4, 7, 5, 5]
sourcebook: "_PF2e_"
speed: 25 pies
ac: 30
armorclass:
  - name: CA
    desc: "30; <br> <br> __Fort__ +18, <br> __Ref__ +18, <br> __Vol__ +23; +1 por estatus a todas las salvaciones contra la magia"
hp: 150
health:
  - name: ""
  - name: PG
    desc: "150; __Inmunidades__  fuego,  Custodiar contrato; __Debilidades__ sagrado 10; __Resistencias__ físico 10 (excepto plata), veneno 10"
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
  - name: "Custodiar contrato"
    desc: "  Un contrato firmado en manos de un diablo de los contratos vivo (incluyendo los que lleva enroscados en los cuernos) es inmune al daño de todas las criaturas excepto de dicho diablo de los contratos. Un diablo de los contratos es inmune a los efectos mentales que le obligarían a destruir, anular o alterar un contrato."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Contrato vinculante"
    desc: "+23 (ágil, desarme, mágico, alcance 10 pies, derribo, sacrílego)\n__Daño__  3d6 + 11 Cortante plus *grab,infernal-wound*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Cuerno"
    desc: "+21 (mágico, sin armas)\n__Daño__  3d10 + 11 Per plus *infernal-wound*"

  - name: "Conjuros divinos innatos"
    desc: "CD 31, ataque +23; __10ro __  _[[Conjuros/Escudriñamiento|Escudriñamiento (a voluntad, ver Inversión infernal)]]_; __7ro __  _[[Conjuros/Teletransporte interplanario|Teletransporte interplanario]]_; __5ro __  _[[Conjuros/Bola de fuego|Bola de fuego]]_, _[[Conjuros/Cambiar de sitio|Cambiar de sitio]]_, _[[Conjuros/Escena ilusoria|Escena ilusoria]]_, _[[Conjuros/Habla verdadera|Habla verdadera (constante)]]_, _[[Conjuros/Localizar|Localizar (a voluntad)]]_, _[[Conjuros/Recado|Recado (a voluntad)]]_, _[[Conjuros/Relámpago|Relámpago]]_, _[[Conjuros/Sonda mental|Sonda mental]]_; __4ro __  _[[Conjuros/Burbuja tranquila|Burbuja tranquila]]_, _[[Conjuros/Cambiar de sitio|Cambiar de sitio (a voluntad)]]_, _[[Conjuros/Silencio|Silencio]]_; __3ro __  _[[Conjuros/Leer la mente|Leer la mente (a voluntad)]]_\n__Cantrips__  __(7ro)__ _[[Conjuros/Detectar magia|Detectar magia]]_"

  - name: "Rituals"
    desc: "_Pacto infernal_"

  - name: "Redactar contrato"
    desc: "`pf2:3` (divine,manipulate) El diablo de los contratos redacta un contrato infernal para un único mortal vivo, que puede conceder una amplia variedad de aptitudes y efectos, similares al poder de un ritual de [[Conjuros/Deseo|Deseo]] pero a cumplir al pie de la letra por el diablo de los contratos. Para obtener cualquiera de dichos beneficios, el mortal debe firmar voluntariamente su nombre verdadero en el contrato. En ese momento, su alma queda vinculada al diablo de los contratos y al Infierno.\n\nMientras el contrato está en vigor, la víctima no puede ser devuelta la vida excepto mediante _deseo_ o magia similar. Si es devuelta a la vida por dichos medios, el diablo de los contratos sabe de quién se trata y puede localizar a la criatura o criaturas que le restablecieron durante 1 año, obteniendo los efectos de un conjuro de [[Conjuros/Localizar|Localizar]] de alcance ilimitado. Evitar los términos de un contrato infernal es difícil y a menudo peligroso."

  - name: "Inversión infernal"
    desc: "  Un diablo de los contratos puede lanzar a voluntad un conjuro innato de [[Conjuros/Escudriñamiento|Escudriñamiento]] de 10.º rango, pero solo puede designar como objetivo a una criatura con la que tiene un contrato.\n\nEl objetivo falla críticamente su salvación de forma automática."

  - name: "Herida infernal"
    desc: " (divine) Las heridas de los Golpes de un diablo de los contratos se resisten a la curación.\n\nPara usar magia curativa sobre una criatura que sufre una herida infernal, el lanzador de conjuros o el objeto han de contrarrestar antes dicha aptitud (CD 29). Si no se contrarresta, la curación no surte efecto."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Los diablos de los contratos son los administrativos, escribas y burócratas del Infierno. Raramente se les encuentra fuera de los tribunales infernales y, cuando eso sucede, casi siempre es en busca de contratos potenciales, tentando a los mortales para vender su alma a cambio de obtener sus deseos mundanos. Si un objetivo es lo suficientemente deseable, un fistófiles puede ofrecer un contrato por un precio aparentemente menor que el alma, aunque en ese caso, el diablo manipula cuidadosamente el precio para conducir igualmente al firmante hacia las fuerzas del Infierno. Los diablos de los contratos son criaturas altas con tonos de piel que van de bronce a carmesí y grandes cuernos curvos que se extienden desde su cuerpo, sobre los cuales a menudo despliegan contratos favorables o importantes.

* * *

Maestros de la corrupción y arquitectos de la conquista, los diablos ansían dos cosas: tentar a los mortales para que se unan a su ansia de llevar a cabo todo tipo de actos profanos y esparcir la tiranía por todos los mundos. Las tentaciones que ofrecen a los mortales van desde grandes poderes concedidos mediante la firma de un contrato infernal, hasta favores retorcidos después de susurrar un juramento a un patrón diabólico o cualquier cantidad de intercambios aún más sutiles. Quienes sucumben a dichas tentaciones se ven consignados a pasar la otra vida sometidos a tormentos inacabables en los fosos del Infierno, donde la única esperanza de huida está en la posibilidad de ser ascendido para convertirse en un diablo de las filas infernales.

Cada diablo tiene un papel específico que interpretar en la implacable maquinaria burocrática que es el Infierno, desde los soldados y los eruditos hasta los inquisidores, abogados, jueces y verdugos. Los humildes orts llevan a cabo trabajos serviles para los diablos más poderosos y especializados, como los diablos de infantería y de los contratos, mientras que los más grandes de los nessaris están al mando de ejércitos infernales enteros.

Asmodeo está en el ápice de la estructura que creó, pero las capas que tiene por debajo están marcadas por una lucha constante por la posición. La mayoría de planes diabólicos sirven tan solo para mejorar el lugar en la jerarquía de quien los traza.
