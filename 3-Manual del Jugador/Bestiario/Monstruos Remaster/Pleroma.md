---
title: "Pleroma"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.F48quCufkXEFheix" 
tags:
  - pf2e/creature/type/aeon
  - pf2e/creature/type/monitor
  - pf2eMonster
  - pf2e/creature/level/20
  - remaster
statblock: inline
name: "Pleroma"
level: 20
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/monitor/aeon/pleroma.webp| ]]
source: "Monstruos Remaster"
name: "Pleroma"
level: "Criatura 20"

alignment: ""
size: "Grande"
trait_01: [[aeon]]
trait_02: [[monitor]]
modifier: 37
perception:
  - name: "**Percepción**"
    desc: "+37; Visión en la oscuridad, Sentido de la vida  (Impreciso) 120 pies, Visión verdadera"
languages:
  - name: "**Idiomas**"
    desc:  "visualizado"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +33, Arcanos: +38, Engaño: +34, Diplomacia: +34, Ocultismo: +38, Religión: +39, Sigilo: +35"
abilityMods: [6, 7, 6, 8, 9, 6]
sourcebook: "_PF2e_"
speed: 5 pies, fly 40 pies
ac: 45
armorclass:
  - name: CA
    desc: "45; <br> <br> __Fort__ +32, <br> __Ref__ +31, <br> __Vol__ +37; +1 por estatus a todas las salvaciones contra la magia"
hp: 335
health:
  - name: ""
  - name: PG
    desc: "335, regeneración 20 (desactivada por espíritu); __Inmunidades__  vitalidad,  vacío; __Debilidades__ espiritual 20"
abilities_top:
  - name: ""

  - name: "[[Manual de monstruos/Akhana/Visualizado|Visualizado]]"
    desc: " (aura,divine,mental) 100 pies\n* * *\n\nUn pleroma puede comunicarse mentalmente con cualquier criatura en el interior del aura utilizando proyecciones psíquicas sin palabras. No hace falta que compartan un idioma, aunque el significado del eón para quienes no son eones puede ser vago y a menudo misterioso. Un eón puede utilizar esta aptitud para comunicarse sin error alguno con cualquier otro eón que está en el mismo Plano que él."

  - name: "[[Bestiario - Glosario de habilidades/Sentir vida|Sentido de la vida 120 pies (36 m)]]"
    desc: "  El sentido de la vida permite a un monstruo percibir la esencia vital de las criaturas vivas y muertas vivientes en el alcance indicado. El sentido puede distinguir entre la energía de vitalidad que anima a las criaturas vivas y la energía del vacío que anima a las criaturas muertas vivientes, de parecida forma a como la vista distingue entre los colores."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros a voluntad|Conjuros a voluntad]]"
    desc: "  El monstruo puede lanzar sus conjuros a voluntad cualquier número de veces sin gastar espacios de conjuro."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Regeneración|Regeneración 20 (desactivada por espíritu)]]"
    desc: "  Un monstruo con esta aptitud recupera la cantidad indicada de Puntos de Golpe cada asalto al inicio de su turno. Su estado [[Estados/Moribundo|Moribundo]] nunca se incrementa más allá de moribundo 3 mientras la regeneración permanece activa. Sin embargo, si sufre daño de un tipo indicado en la entrada de regeneración, esta se desactiva hasta el final de su siguiente turno. Desactiva la regeneración antes de aplicar cualquier daño de un tipo indicado, puesto que dicho daño podría matar al monstruo llevándolo a moribundo 4."

  - name: "Distorsión de la realidad"
    desc: "`pf2:r`  **Desencadenante** el pleroma sufre un fallo crítico en una tirada de salvación\n* * *\n\n**Efecto** El fallo crítico se convierte en un fallo normal."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Toque de creación"
    desc: "+36 (ágil, mágico, vitalidad)\n__Daño__  5d8 + 16 vitality"

  - name: "**Cuerpo a cuerpo** `pf2:1` Toque de destrucción"
    desc: "+36 (ágil, mágico, vacío)\n__Daño__  5d8 + 16 void"

  - name: "Conjuros divinos innatos"
    desc: "CD 47, ataque +39; __10ro __  _[[Conjuros/Manifestación|Manifestación]]_; __9ro __  _[[Conjuros/Destierro|Destierro]]_, _[[Conjuros/Detonar magia|Detonar magia]]_, _[[Conjuros/Límite bendito|Límite bendito]]_, _[[Conjuros/Presencia abrumadora|Presencia abrumadora]]_; __8ro __  _[[Conjuros/Desintegrar|Desintegrar (x2)]]_, _[[Conjuros/Observación implacable|Observación implacable]]_, _[[Conjuros/Visión verdadera|Visión verdadera (constante)]]_; __7ro __  _[[Conjuros/Retrocognición|Retrocognición]]_, _[[Conjuros/Teletransporte interplanario|Teletransporte interplanario]]_; __5ro __  _[[Conjuros/Creación|Creación (a voluntad)]]_; __4ro __  _[[Conjuros/Crear comida|Crear comida (a voluntad)]]_, _[[Conjuros/Moldear la piedra|Moldear la piedra (a voluntad)]]_, _[[Conjuros/Movimiento sin restricciones|Movimiento sin restricciones (constante)]]_; __3ro __  _[[Conjuros/Hipercognición|Hipercognición (a voluntad)]]_; __2ro __  _[[Conjuros/Moldear la madera|Moldear la madera (a voluntad)]]_; __1ro __  _[[Conjuros/Crear agua |Crear agua (a voluntad)]]_\n__Cantrips__  __(10ro)__ _[[Conjuros/Azote de vitalidad|Azote de vitalidad]]_, _[[Conjuros/Distorsión del vacío|Distorsión del vacío]]_"

  - name: "Generar esfera"
    desc: "`pf2:2` (concentrar,divine) El pleroma manifiesta una esfera de energía de 2 pies (60 cm) de diámetro, o bien una esfera blanca de creación que flota sobre su mano izquierda o bien una esfera negra de olvido sobre su mano derecha. Esta acción tiene el rasgo vitalidad para una esfera de creación o el rasgo vacío para una esfera de olvido. La esfera se desvanece al cabo de 1 minuto, cuando está a más de 300 pies (90 m) del pleroma o cuando este vuelve a generar una esfera de dicho tipo. Una esfera de olvido desaparece de la existencia cuando se desvanece, pero una de creación explota en una luz cegadora; toda criatura en una emanación de 30 pies (9 m) debe tener éxito en una salvación de `CD 43 Fortaleza` si no quiere quedar [[Estados/Cegado|Cegada]] permanentemente. Este es un efecto de luz."

  - name: "Esfera propulsora"
    desc: "`pf2:1` (concentrar,divine) **Requisitos** El pleroma tiene activa una esfera de creación o de olvido\n* * *\n\n**Efecto** El pleroma hace que una de sus esferas se mueva volando 10 pies (3 m) en cualquier dirección, ignorando el terreno difícil y el terreno difícil mayor. Una esfera de creación crea materia nueva a su paso, que el pleroma puede hacer que se manifieste como terreno normal, terreno difícil, terreno difícil mayor o un cubo de materia sólida (como por ejemplo arcilla, madera o piedra). Una esfera de olvido destruye los objetos no atendidos a los que toca, aunque los objetos mayores se destruyen a un ritmo de un cubo de 10 pies (3 m) de lado por asalto de contacto. La esfera puede entrar en el espacio de una criatura; cuando lo hace, esta sufre 20d6 daño con una salvación de `CD 43 Fortaleza`.\n\nEste es un efecto de incapacitación.\n\n**Éxito** La criatura no sufre daño y es empujada al exterior de la esfera hasta el espacio abierto más cercano a la elección del DJ.\n\n**Fallo** La criatura sufre daño completo; para una esfera de creación es daño de vitalidad y para una esfera de olvido es daño de vacío, pero puede dañar a cualquier tipo de criatura independientemente de sus inmunidades normales. A continuación la criatura es empujada al exterior de la esfera como en el caso de un éxito. Una criatura reducida a 0 PG resulta muerta en lugar de ser empujada al exterior y, o bien se fusiona con la nueva materia en una esfera de creación, o bien se destruye por completo en una de olvido; a la criatura solo se la puede restablecer mediante un ritual de [[Conjuros/Deseo|Deseo]] u otro efecto similarmente poderoso. Este es un efecto de muerte.\n\n**Fallo crítico** Igual que fallo, pero la criatura sufre doble daño."
 
```



Entre los más poderosos de los eones verdaderos se encuentran los pleromas, manifestaciones de la dualidad de la creación y la destrucción. Su manifestación física es un estado constante de flujo entre esos dos extremos; su forma está envuelta en un manto con capucha negro y cambiante de color negro como la noche en el que galaxias y otros objetos celestiales aparecen y desaparecen a cada momento, como si mostraran el ciclo constante de vida, muerte y renacimiento de un universo en miniatura y autocontenido.

Los pleromas ven el universo a la vez como eterno y cíclico, condenado y maleable, cuyo final solo llegará si alguna vez dichos ciclos se desequilibran. Creen que la actual Convergencia es necesaria para obtener este equilibrio esencial y actúan para asegurarse de que el gran plan de la Mónada se cumpla hasta el más mínimo detalle.

* * *

Los eones siempre han sido los cuidadores de la realidad y los defensores del orden natural del equilibrio. Cada tipo de eón adopta algún tipo de dualidad en su manifestación y trabaja, o bien para dar forma de alguna manera al multiverso según los aspectos de dicha dualidad, o para corregir los desequilibrios en el orden perfecto de la existencia. Las maquinaciones de los eones pueden alzar una nación, arrasarla o restaurarla de las ruinas. Tienen sus propios motivos y raramente los comparten; a través de su extraño modo de comunicación visualizador, se limitan a crear los resultados que insisten que son necesarios para mantener el equilibrio del multiverso.

Como resultado de recientes cambios en la realidad, los eones han empezado a reafirmar su presencia en la ciudad planaria perfecta del Eje. Para los eones, esto es simplemente lo último de un ciclo recurrente, si bien uno que los mortales aún no habían presenciado. Incluso tienen un nombre para este retorno cíclico, en el que dan la bienvenida de vuelta al redil a sus industriosos camaradas los axiomitas: la Convergencia. Al inicio de la Convergencia, apareció un concejo de eones pleroma en la Ciudad Eterna del Eje, donde revelaron que los axiomitas eran eones descarriados, escindidos hace mucho tiempo en busca del acto de la creación. Con el último ciclo de cambio, era el momento de que los axiomitas (junto con sus creaciones mortales y sus parientes) se reincorporaran a la causa de los eones. Si bien la mayoría de los axiomitas accedieron, quizá dándose cuenta a un nivel fundamental de realidad de que los eones decían la verdad, algunos se negaron a aceptar la llamada y se prepararon para la ira de estos. Pero dicha ira aún no se ha manifestado Los eones, que son de naturaleza dual, han respondido de forma confusa a quienes declinaron. Con algunos dialogan e incluso negocian, mientras que han destruido a un puñado de otros y unos pocos han sido exterminados por los demás axiomitas. Pero a la mayoría de estos insurgentes callados los dejan en paz, permitiéndoles que continúen creando a su aire. Cómo acabará esta Convergencia (si es que acaba) es algo tan poco entendido como los propios eones.
