---
title: "Terótrico"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.7fY5HzHS9HLG8PHf" 
tags:
  - pf2e/creature/type/fungus
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/19
  - remaster
statblock: inline
name: "Terótrico"
level: 19
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/plant/fungal/terotricus.webp| ]]
source: "Monstruos Remaster"
name: "Terótrico"
level: "Criatura 19"
rare_03: [[Raro]]
alignment: ""
size: "Gargantuesco"
trait_01: [[fungus]]
trait_02: [[unholy]]
modifier: 31
perception:
  - name: "**Percepción**"
    desc: "+31; Visión en la oscuridad, Sentido de la vibración (Impreciso) 120 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Chthonian, Elven, Fey"
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +37, Engaño: +32, Intimidación: +35, Naturaleza: +31, Supervivencia: +31"
abilityMods: [10, 5, 9, -1, 6, 5]
sourcebook: "_PF2e_"
speed: 35 pies, burrow 25 pies, climb 25 pies, swim 35 pies
ac: 42
armorclass:
  - name: CA
    desc: "42; <br> <br> __Fort__ +34, <br> __Ref__ +28, <br> __Vol__ +33; +1 por estatus a todas las salvaciones contra la magia"
hp: 370
health:
  - name: ""
  - name: PG
    desc: "370, regeneración 25 (desactivada por el frío); __Inmunidades__  controlado,  enfermedad,  paralizado,  Sueño; __Debilidades__ frío 15, hierro frio 15, sagrado 15, cortante 10; __Resistencias__ fuego 15"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Sentido de la vibración|Sentido de la vibración (impreciso) 120 pies (36 m)]]"
    desc: "  El sentido de la vibración permite un monstruo notar las vibraciones que causa el movimiento a través de una superficie sólida. Suele ser un sentido impreciso con un alcance limitado (que se indica en la aptitud). El sentido de la vibración solo funciona si el monstruo está en la misma superficie que el sujeto, y solo si este se está moviendo por la superficie (o excavando a través de ella)."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Regeneración|Regeneración 25 (desactivada por el frío)]]"
    desc: "  Un monstruo con esta aptitud recupera la cantidad indicada de Puntos de Golpe cada asalto al inicio de su turno. Su estado [[Estados/Moribundo|Moribundo]] nunca se incrementa más allá de moribundo 3 mientras la regeneración permanece activa. Sin embargo, si sufre daño de un tipo indicado en la entrada de regeneración, esta se desactiva hasta el final de su siguiente turno. Desactiva la regeneración antes de aplicar cualquier daño de un tipo indicado, puesto que dicho daño podría matar al monstruo llevándolo a moribundo 4."

  - name: "Nube de esporas"
    desc: " (aura,disease) 30 pies (9 m).\n\nUna criatura que entra en el aura o empieza allí su turno queda expuesta a la plaga de esporas."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Tentáculo"
    desc: "+37 (mágico, alcance 20 pies, sin armas, sacrílego)\n__Daño__  4d10 + 18 Con plus *improved-grab,improved-push* 2d6 spirit plus *improved-grab,improved-push*"

  - name: "**A distancia** `pf2:1` Spores"
    desc: "+37 (brutal, mágico, sacrílego)\n__Daño__  4d8 + 8 veneno plus *spore-blight,sticky-spores* 2d6 spirit plus *spore-blight,sticky-spores*"

  - name: "Infestar alrededores"
    desc: "`pf2:2` (primal) **Frecuencia** una vez al día\n\n**Requisitos** El terótrico está en un pantano o área de bosque\n* * *\n\n**Efecto** El terótrico drena nutrientes de los árboles y la maleza circundantes a la vez que los infesta simultáneamente con brotes fúngicos. Toda la vida vegetal no mágica (aunque no las criaturas planta) en una emanación de 60 pies (18 m) se marchita y le brota un moho desagradable y unos hongos legamosos, eliminando cualquier cobertura y ocultación proporcionados por árboles y matorrales. Además, el terótrico recupera 200 Puntos de Golpe (este es un efecto curativo y de vitalidad)."

  - name: "Plaga de esporas"
    desc: " (disease) Las plantas y los hongos son inmunes.\n\n**Tirada de Salvación** `CD 40 Fortaleza`\n* * *\n\n**Etapa 1** [[Estados/Debilitado|Debilitado 2]] (1 día)\n\n**Etapa 2** [[Estados/Debilitado|Debilitado 4]] y [[Estados/Lentificado|Slowed 1]] (1 día)\n\n**Etapa 3** [[Estados/Controlado|Controlado]] por el terótrico (como [[Conjuros/Dominar|Dominador]]; 5d8 días)\n\n**Etapa 4** muerto"

  - name: "Esporas pegajosas"
    desc: "  Una criatura impactada por las esporas de un terótrico sufre un penalizador -10 pies (3 m) por estatus a todas sus Velocidades durante 1 minuto. Si el impacto ha sido un impacto crítico, la criatura queda también [[Estados/Inmovilizado|Inmovilizada]] hasta que [[Actions/escape CD=40|escape CD=40]]{Huye} (CD 40).\n\n[[Efectos de Bestiario/Efecto_ Esporas pegajosas|Efecto: Esporas pegajosas]]"

  - name: "[[Bestiario - Glosario de habilidades/Agarrón mejorado|Agarrón mejorado]]"
    desc: "  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón mejorado en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."

  - name: "[[Bestiario - Glosario de habilidades/Empujón mejorado|Empujón mejorado 20 pies (6 m)]]"
    desc: "  El monstruo puede usar [[Bestiario - Glosario de habilidades/Empujar|Empujar]] como acción gratuita provocada por un impacto con su ataque inicial."
 
```



El legendario terótrico es un enorme moho de limo surgido de las Fisuras Exteriores. Su consciencia colectiva engloba regiones enteras y se esparce allá donde le lleva su siempre creciente nube de esporas. Una vez se ha trasladado al Universo procedente de las Fisuras, las intenciones de un terótrico son alimentarse de todas las criaturas vivas, infectándolas con sus esporas, y su presencia puede resultar en una calamidad para cualquiera que se cruza en su camino.

Se mueven expandiendo y contrayendo rápidamente sus «cuerpos» legamosos, que son capaces de excavar a través de la tierra, deslizarse a través del agua y encaramarse por cuestas pronunciadas. Sin embargo, estos behemoths de la podredumbre no necesitan viajar para llevar a cabo sus planes; sus esporas se adhieren fácilmente a los demonios y demás habitantes de las Fisuras Exteriores, quienes a su vez llevan la plaga al Universo cuando los infernales son convocados.

Cuando un terótrico infecta a una criatura con sus esporas, redes de brotes fúngicos empiezan a aparecer en la piel de la víctima hasta que cubren su cuerpo por completo, en cuyo momento la mente de esta también sucumbe y se doblega a la voluntad del terótrico. Sus víctimas predilectas incluyen animales, elfos y hadas, aunque no tiene problema alguno en infectar a cualquier criatura a la que puede atrapar. Las sectas de Arrasador de Árboles tratan de vez en cuando de ponerse en contacto con uno, pero eso suele resultar simplemente en una secta nueva infestada de esporas.
