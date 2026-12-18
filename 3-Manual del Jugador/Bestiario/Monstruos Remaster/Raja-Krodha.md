---
title: "Raja-Krodha"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.cZCyavvMSCBpfGOB" 
tags:
  - pf2e/creature/type/rakshasa
  - pf2e/creature/type/spirit
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/10
  - remaster
statblock: inline
name: "Raja-Krodha"
level: 10
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fiendish/raja-rakshasa.webp| ]]
source: "Monstruos Remaster"
name: "Raja-Krodha"
level: "Criatura 10"

alignment: ""
size: "Mediano"
trait_01: [[rakshasa]]
trait_02: [[spirit]]
trait_03: [[unholy]]
modifier: 18
perception:
  - name: "**Percepción**"
    desc: "+18; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Diabolic, Sakvroth, Chthonian, Empyrean"
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +19, Engaño: +21, Diplomacia: +21, Intimidación: +21, Interpretacion: +19, Religión: +18, Sigilo: +23"
abilityMods: [6, 6, 4, 2, 2, 5]
sourcebook: "_PF2e_"
speed: 35 pies
ac: 30
armorclass:
  - name: CA
    desc: "30; <br> <br> __Fort__ +18, <br> __Ref__ +20, <br> __Vol__ +18; +2 por estatus a todas las salvaciones contra la magia"
hp: 180
health:
  - name: ""
  - name: PG
    desc: "180; __Inmunidades__  efectos del miedo,  efectos de fortuna,  efectos de desventura; __Debilidades__ sagrado 10"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Cimitarra|Taravari]]"
abilities_mid:
  - name: ""
  - name: "Conocimiento del engaño"
    desc: "  Una criatura que falla una prueba de Recordar conocimiento o de Percepción para [[Acciones/Averiguar intenciones|Averiguar intenciones]] sobre un rakshasa queda [[Estados/Desprevenido|Desprevenida]] hasta el final de su siguiente turno."

  - name: "Reafirmar el destino"
    desc: "`pf2:r` (divine) **Desencadenante** Una criatura a 30 pies (9 m) o menos utiliza un efecto de fortuna o de desventura\n* * *\n\n**Efecto** El raja-krodha reafirma el flujo y el reflujo del destino, instilando un profundo temor en quienes tratan de hacer trampa en el papel que tienen escrito. Perturba el efecto desencadenante y la criatura desencadenante queda [[Estados/Asustado|Asustada 2]] y [[Estados/Desprevenido|Desprevenida]] ante el raja-krodha hasta el final de su siguiente turno."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Colmillos"
    desc: "+20 (ágil, mágico, sacrílego)\n__Daño__  2d12 + 10 Per plus *Agarrón *"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+22 (ágil, sutil, mágico, sin armas, sacrílego)\n__Daño__  2d8 + 10 Cortante"

  - name: "**Cuerpo a cuerpo** `pf2:1` Taravari"
    desc: "+22 (vigorosa, mágico, barrido)\n__Daño__  3d6 + 7 Cortante"

  - name: "Conjuros divinos innatos"
    desc: "CD 29, ataque +21; __5ro __  _[[Conjuros/Alucinación|Alucinación]]_, _[[Conjuros/Crisis de fe|Crisis de fe]]_, _[[Conjuros/Invocar espíritus|Invocar espíritus]]_; __4ro __  _[[Conjuros/Clarividencia|Clarividencia]]_, _[[Conjuros/Festín vampírico|Festín vampírico]]_, _[[Conjuros/Movimiento sin restricciones|Movimiento sin restricciones]]_; __3ro __  _[[Conjuros/Acelerar|Acelerar]]_, _[[Conjuros/Clariaudiencia|Clariaudiencia]]_; __2ro __  _[[Conjuros/Invisibilidad|Invisibilidad]]_\n__Cantrips__  __(5ro)__ _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Lanza divina|Lanza divina]]_"

  - name: "Conjuros de dominio de clérigo"
    desc: "2 Focus Points, CD 29, ataque +21; __5ro __  _[[Conjuros/Encender ambición|Encender ambición]]_, _[[Conjuros/Saborear el aguijón|Saborear el aguijón]]_"

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,polymorph) El raja-krodha adopta la apariencia de cualquier criatura Mediana (pág. 358). Esto no cambia su Velocidad o sus modificadores al ataque y al daño con sus Golpes, pero podría cambiar el tipo de daño que sus Golpes infligen (típicamente a contundente). Pierde su Golpe de colmillos si la forma humanoide no tiene colmillos o un ataque sin armas similar.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Majestad cruel"
    desc: "`pf2:1` (emoción,mental,visual) **Requisitos** El rakshasa no está en su forma verdadera\n* * *\n\n**Efecto** El rakshasa Cambia de forma a su forma verdadera en una exhibición a partes iguales terrorífica y majestuosa. Las criaturas a 30 pies (9 m) o menos del rakshasa deben tener éxito en una salvación de `CD 29 Voluntad` o quedar [[Estados/Desprevenido|Desprevenidas]] ante el mismo hasta el inicio del siguiente turno del rakshasa, por estar embobadas."

  - name: "Ataque furtivo"
    desc: "  El raja-krodha inflige 2d6 daño de precisión adicional a las criaturas [[Estados/Desprevenido|desprevenidas]]."

  - name: "[[Bestiario - Glosario de habilidades/Engullir|Engullir]]"
    desc: "`pf2:1` (attack) Mediana, 2d12+6 contundente, Liberarse 15\n* * *\n\nEl monstruo trata de engullir a una criatura del tamaño indicado o inferior, que tiene agarrada o neutralizada en sus mandíbulas o en su boca. Si una criatura engullida es del tamaño máximo indicado, el monstruo no puede usar de nuevo Engullir. Si la criatura es más pequeña que el máximo, el monstruo suele poder engullir más criaturas; el DJ es quien determina el máximo. El monstruo hace una prueba de Atletismo enfrentada a la CD de Reflejos del objetivo. Si tiene éxito, engulle a la criatura. Ni la boca ni las mandíbulas del monstruo aferran ya a una criatura a la que ha engullido, por lo que el monstruo es libre de nuevo de usarlas para dar un Golpe o un Agarrón. El monstruo no puede atacar a las criaturas a las que ha engullido.\n\nUna criatura engullida queda [[Estados/Agarrado|Agarrada]], [[Estados/Lentificado|Lentificada 1]] y tiene que contener la respiración o empieza a asfixiarse. Sufre la cantidad indicada de daño al ser engullida y al final de cada uno de los turnos en los que sigue estándolo. Si la víctima [[Acciones/Huir|Huye]] del estado agarrado de esta aptitud, sale por la boca del monstruo. Esto libera a cualquier otra criatura capturada que está en la boca o en las mandíbulas de la criatura. Una criatura engullida puede atacar al monstruo que la ha engullido, pero solo con ataques sin armas o con armas de Impedimenta ligera o menor. La criatura que engulle está [[Estados/Desprevenido|Desprevenida]] contra el ataque. Si el monstruo sufre daño perforante o cortante igual o mayor que el valor de Liberarse indicado, infligido por un solo ataque o conjuro, la criatura engullida se libera. Una criatura que se libera Huyendo o infligiendo daño puede respirar de inmediato y abandona el espacio del monstruo que la había engullido.\n\n[[Efectos de Bestiario/Efecto_ Envolver y Engullir|Efecto: Envolver y Engullir]]\n\nSi el monstruo muere, una criatura engullida puede ser liberada por otras criaturas adyacentes al cadáver si invierten un total de tres acciones combinadas abriendo el vientre del monstruo con un arma o un ataque sin armas que inflige daño perforante o cortante."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Los más icónicos de los rakshasas, los raja-krodhas son cazadores de seres humanos con cabeza de tigre. Son encarnaciones de toda la malicia que la gente intenta negar en sí misma y en su lugar adjudica equivocadamente a los depredadores letales de las tierras salvajes. Su poder y su habilidad inspiran el miedo, pero también el asombro y no es desconocido que algunos pueblos traten como guardianes a semejantes rakshasas, si bien con extrema precaución.

A pesar de su naturaleza como brutales devoradores de carne, los raja-krodhas son extremadamente elocuentes y filosóficos cuando les place. Esta es simplemente otra forma de camuflaje, que les permite introducirse en las ciudades, de la misma forma en que sus rayas les permiten camuflarse en la jungla, y a menudo arrulla a los eruditos y a los intelectuales en un falso sentido de seguridad. Si bien no está en la naturaleza de un raja-krodha ser un maquinador social o una mente maestra, le complace que otros se autoengañen pensando que lo es.

* * *

Los rakshasas son seres primordiales y divinos que sirven como encarnaciones de todo lo que es asqueroso en la creación, nacidos en el momento en el que se concibieron los conceptos del bien y del mal. Su propósito divino es ejemplificar lo profano: asesinando a los de su propia especie, devorando la carne de los seres inteligentes y llevando a cabo miles de otras atrocidades, definen dichos actos como obscenos y tabúes, para que los mortales sepan que dichos actos son crímenes a los ojos de lo que es sagrado. Es un papel que deben interpretar, de la misma forma en la que un drama debe tener un actor que hace de villano, un papel que condenó a todos los rakshasas desde el momento de su génesis.

La mayoría de ellos disfrutan de su papel, de la misma forma en que un actor disfruta de hacer una interpretación magistral, pero hay un elemento de tragedia en su existencia. Su destino es ser tan solo antagonistas de otros, corromper a los indignos y caer ante los héroes, sin ser jamás libres para forjar su propio camino. Han sido condenados a llevar a cabo las acciones más atroces, incluso si eso irrita su sensibilidad y su conciencia. Hacer otra cosa sería desafiar a su naturaleza y a su propósito: el mayor pecado que un rakshasa puede cometer.
