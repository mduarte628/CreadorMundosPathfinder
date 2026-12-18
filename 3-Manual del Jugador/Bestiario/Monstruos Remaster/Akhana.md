---
title: "Akhana"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.ECFUQBg9ZGieLipB" 
tags:
  - pf2e/creature/type/aeon
  - pf2e/creature/type/monitor
  - pf2eMonster
  - pf2e/creature/level/12
  - remaster
statblock: inline
name: "Akhana"
level: 12
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/aeon-akhana.webp| ]]
source: "Monstruos Remaster"
name: "Akhana"
level: "Criatura 12"

alignment: ""
size: "Mediano"
trait_01: [[aeon]]
trait_02: [[monitor]]
modifier: 27
perception:
  - name: "**Percepción**"
    desc: "+27; Visión en la oscuridad, Sentido de la vida  120 pies"
languages:
  - name: "**Idiomas**"
    desc:  "visualizado"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +25, Atletismo: +24, Medicina: +23, Ocultismo: +21, Religión: +23, Saber (Eje): +23"
abilityMods: [6, 6, 7, 3, 5, 4]
sourcebook: "_PF2e_"
speed: 5 pies, fly 60 pies
ac: 32
armorclass:
  - name: CA
    desc: "32; <br> <br> __Fort__ +23, <br> __Ref__ +22, <br> __Vol__ +23; +1 por estatus a todas las salvaciones contra la magia"
hp: 225
health:
  - name: ""
  - name: PG
    desc: "225; __Inmunidades__  vitalidad,  vacío; __Debilidades__ espiritual 10"
abilities_top:
  - name: ""

  - name: "Visualizado"
    desc: " (aura,divine,mental) 100 pies\n* * *\n\nUn akhana puede comunicarse mentalmente con cualquier criatura en el interior del aura utilizando proyecciones psíquicas sin palabras. No hace falta que compartan un idioma, aunque el significado del eón para quienes no son eones puede ser vago y a menudo misterioso. Un eón puede utilizar esta aptitud para comunicarse sin error alguno con cualquier otro eón que está en el mismo Plano que él."

  - name: "[[Bestiario - Glosario de habilidades/Sentir vida|Sentido de la vida 120 pies (36 m)]]"
    desc: "  El sentido de la vida permite a un monstruo percibir la esencia vital de las criaturas vivas y muertas vivientes en el alcance indicado. El sentido puede distinguir entre la energía de vitalidad que anima a las criaturas vivas y la energía del vacío que anima a las criaturas muertas vivientes, de parecida forma a como la vista distingue entre los colores."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros a voluntad|Conjuros a voluntad]]"
    desc: "  El monstruo puede lanzar sus conjuros a voluntad cualquier número de veces sin gastar espacios de conjuro."

abilities_mid:
  - name: ""
  - name: "Equilibrar la vida"
    desc: "`pf2:r` (divine) **Desencadenante** Una criatura a 100 pies o menos está a punto de hacer una prueba de recuperación.\n* * *\n\n**Efecto** El akhana elige que el resultado sea un éxito o un fallo (pero no un éxito crítico o un fallo crítico). Este efecto obtiene el rasgo fortuna si el akhana elige éxito o desventura si elige fallo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Cola"
    desc: "+24 (mágico, vacío)\n__Daño__  5d10 void plus *Agarrón *"

  - name: "**Cuerpo a cuerpo** `pf2:1` Puño"
    desc: "+24 (ágil, mágico, sin armas)\n__Daño__  3d6 + 12 Con"

  - name: "Conjuros divinos innatos"
    desc: "CD 32, ataque +24; __4ro __  _[[Conjuros/Curar|Curar (a voluntad)]]_, _[[Conjuros/Dañar|Dañar (a voluntad)]]_; __2ro __  _[[Conjuros/Tranquilo descanso|Tranquilo descanso]]_\n__Cantrips__  __(6ro)__ _[[Conjuros/Azote de vitalidad|Azote de vitalidad]]_, _[[Conjuros/Distorsión del vacío|Distorsión del vacío]]_, _[[Conjuros/Estabilizar|Estabilizar]]_"

  - name: "Puños voladores"
    desc: "`pf2:2`  El akhana Vuela y asesta hasta cuatro golpes contra objetivos diferentes en cualquier punto de su movimiento. Los ataques se cuentan de la forma normal contra su penalizador por ataque múltiple, pero el penalizador no se incrementa hasta después de haberse completado Puños voladores."

  - name: "Reclamar vida"
    desc: "`pf2:1` (divine,void) **Requisitos** El akhana tiene a una criatura [[Estados/Agarrado|agarrada]] o [[Estados/Neutralizado|neutralizada]] con su cola.\n* * *\n\n**Efecto** La criatura sufre 4d10 daño por vacío con una salvación de `CD 32 Fortaleza`. Si falla la salvación, queda también [[Estados/Condenado|Condenada 1]]. Si la criatura muere mientras está condenada y sujeta en la cola del akhana, su alma queda atrapada por él (como en [[Conjuros/Apoderarse del alma|Apoderarse del alma]] y sus restos quedan preservados como en tranquilo descanso. El alma vuelve al cuerpo con un 1 Punto de Golpe si el akhana [[Acciones/Disipar|Disipa]] el efecto, si resulta muerto o si un ritual de [[Conjuros/Deseo|Deseo]] o magia similarmente poderosa la libera."

  - name: "Brote de vida"
    desc: "`pf2:2` (concentrar,divine,plant,vitality) Una explosión de 5 pies a 100 pies o menos se llena de una vida sencilla apropiada al entorno. Los animales recién forjados muerden a quienes están en el interior del área infligiendo 7d6 daño perforante con una salvación de `CD 32 Reflejos`. El akhana también puede hacer que hongos o plantas atiborren el área, incluso haciéndolos flotar en el cielo, creando un terreno difícil. La vida creada vive o muere de forma normal tras su creación.."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Los akhanas son ojos enormes formados de materia cósmica que controlan el equilibrio del nacimiento y de la muerte. Entienden la profunda influencia que los seres vivos tienen sobre el cosmos y llevan a cabo en silencio sus deberes de apoyar y podar la vida. Los akhanas parecen completamente despreocupados acerca del destino de las almas después de la muerte, dejando a menudo en su estela muertos vivientes o atrayendo a carroñeros daimónicos. Los psicopompos a menudo desesperan de las crípticas acciones de los akhanas, al verse obligados a procesar de repente montones de almas acumuladas o incluso a combatir directamente a los eones. Su «cola» es una columna retorcida de energía cósmica que puede drenar la vitalidad de las criaturas y sellar su destino.

* * *

Los eones siempre han sido los cuidadores de la realidad y los defensores del orden natural del equilibrio. Cada tipo de eón adopta algún tipo de dualidad en su manifestación y trabaja, o bien para dar forma de alguna manera al multiverso según los aspectos de dicha dualidad, o para corregir los desequilibrios en el orden perfecto de la existencia. Las maquinaciones de los eones pueden alzar una nación, arrasarla o restaurarla de las ruinas. Tienen sus propios motivos y raramente los comparten; a través de su extraño modo de comunicación visualizador, se limitan a crear los resultados que insisten que son necesarios para mantener el equilibrio del multiverso.

Como resultado de recientes cambios en la realidad, los eones han empezado a reafirmar su presencia en la ciudad planaria perfecta del Eje. Para los eones, esto es simplemente lo último de un ciclo recurrente, si bien uno que los mortales aún no habían presenciado. Incluso tienen un nombre para este retorno cíclico, en el que dan la bienvenida de vuelta al redil a sus industriosos camaradas los axiomitas: la Convergencia. Al inicio de la Convergencia, apareció un concejo de eones pleroma en la Ciudad Eterna del Eje, donde revelaron que los axiomitas eran eones descarriados, escindidos hace mucho tiempo en busca del acto de la creación. Con el último ciclo de cambio, era el momento de que los axiomitas (junto con sus creaciones mortales y sus parientes) se reincorporaran a la causa de los eones. Si bien la mayoría de los axiomitas accedieron, quizá dándose cuenta a un nivel fundamental de realidad de que los eones decían la verdad, algunos se negaron a aceptar la llamada y se prepararon para la ira de estos. Pero dicha ira aún no se ha manifestado Los eones, que son de naturaleza dual, han respondido de forma confusa a quienes declinaron. Con algunos dialogan e incluso negocian, mientras que han destruido a un puñado de otros y unos pocos han sido exterminados por los demás axiomitas. Pero a la mayoría de estos insurgentes callados los dejan en paz, permitiéndoles que continúen creando a su aire. Cómo acabará esta Convergencia (si es que acaba) es algo tan poco entendido como los propios eones.
