---
title: "Vilderavn"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.9dulCiYxMFQfZb6y" 
tags:
  - pf2e/creature/type/fey
  - pf2eMonster
  - pf2e/creature/level/16
  - remaster
statblock: inline
name: "Vilderavn"
level: 16
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fey/vilderavn.webp| ]]
source: "Monstruos Remaster"
name: "Vilderavn"
level: "Criatura 16"
rare_03: [[Raro]]
alignment: ""
size: "Mediano"
trait_01: [[fey]]
modifier: 28
perception:
  - name: "**Percepción**"
    desc: "+28; Visión en la oscuridad mayor, Visión verdadera"
languages:
  - name: "**Idiomas**"
    desc:  "Aklo, Común, Diabolic, Fey; habla verdadera"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +30, Atletismo: +32, Engaño: +29, Sociedad: +24, Sigilo: +32, Saber (heráldica): +26, Saber (guerra): +26"
abilityMods: [8, 6, 5, 4, 4, 7]
sourcebook: "_PF2e_"
speed: 40 pies, fly 120 pies
ac: 40
armorclass:
  - name: CA
    desc: "40; <br> <br> __Fort__ +25, <br> __Ref__ +30, <br> __Vol__ +28"
hp: 300
health:
  - name: ""
  - name: PG
    desc: "300; __Inmunidades__  maldición,  efectos de muerte,  drenado,  efectos del miedo; __Debilidades__ hierro frio 10"
abilities_top:
  - name: ""

  - name: "[[Bestiario - Glosario de habilidades/Visión en la oscuridad mayor|Visión en la oscuridad mayor]]"
    desc: "  Un monstruo con visión en la oscuridad mayor puede ver perfectamente en áreas de oscuridad y de luz tenue, aunque dicha visión es solo en blanco y negro. Un monstruo con Visión en la oscuridad mayor puede ver incluso a través de estas formas de oscuridad mágica."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Presencia temible|Aura de inquietud]]"
    desc: " (aura,emoción,fear,mental) 30 pies (9 m). `CD 35 Voluntad`\n\nComo [[Bestiario - Glosario de habilidades/Presencia temible|Presencia aterradora]] y además una criatura asustada por el aura se vuelve suspicaz; no cuenta a ninguna otra criatura como su aliada y no puede [[Acciones/Prestar ayuda|Prestar ayuda]] ni flanquear. Con un fallo crítico, la criatura tampoco puede ser objetivo voluntario para la magia inofensiva o beneficiosa.\n\n[[Efectos de Bestiario/Efecto_ Aura de inquietud|Efecto: Aura de inquietud]]\n* * *\n\nUna criatura que entre por primera vez en el área debe hacer una salvación de Voluntad.\n\nSin importar el resultado de la tirada, la criatura queda temporalmente inmune a la Presencia aterradora de dicho monstruo durante 1 minuto.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada por la presencia.\n\n**Éxito** La criatura queda [[Estados/Asustado|Asustada 1]].\n\n**Fallo** La criatura queda [[Estados/Asustado|Asustada 2]].\n\n**Fallo crítico** La criatura queda [[Estados/Asustado|Asustada 4]]."

  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Ataque de oportunidad]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandoble"
    desc: "+34 (mágico, versátil per)\n__Daño__  3d12 + 16 Cortante plus *bloodbird*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+32 (mágico, sin armas)\n__Daño__  3d8 + 16 Per plus *bloodbird*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Zarpa"
    desc: "+32 (ágil, mágico, sin armas)\n__Daño__  3d8 + 16 Cortante plus *bloodbird*"

  - name: "Conjuros ocultistas innatos"
    desc: "CD 37, ataque +29; __8ro __  _[[Conjuros/Sugerencia|Sugerencia]]_; __6ro __  _[[Conjuros/Habla verdadera|Habla verdadera (constante)]]_, _[[Conjuros/Visión verdadera|Visión verdadera (constante)]]_; __5ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio]]_, _[[Conjuros/Maldición del paria|Maldición del paria (a voluntad)]]_, _[[Conjuros/Ola de desesperación|Ola de desesperación (a voluntad)]]_, _[[Conjuros/Reescribir recuerdo|Reescribir recuerdo]]_, _[[Conjuros/Sugerencia|Sugerencia (a voluntad)]]_"

  - name: "Pájaro de sangre"
    desc: " (curse,occult) Una criatura impactada por un ataque cuerpo a cuerpo del vilderavn queda maldita. Sufre 2d6 daño persistente por sangrado que es difícil de restañar.\n\nLa CD para detener el sangrado utilizando [[Acciones/Primeros auxilios|Primeros auxilios]] es 35 y curar la criatura hasta sus PG completos no acaba automáticamente con el sangrado.\n\nQuitar la maldición acaba con el sangrado."

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,occult,polymorph) El vilderavn adopta la apariencia de un humanoide, lobo, lobo terrible o híbrido con partes de cuerpo de cuervo y de lobo de tamaño Pequeño o Mediano. Solo puede usar su ataque de mandíbulas cuando está en una forma con cabeza de lobo y su ataque de zarpa con una forma con características de cuervo. En su lugar puede adoptar su forma de caballero cuervo: un humanoide Mediano revestido de una armadura completa de color negro y empuñando un mandoble. Puede utilizar sus Golpes de mandíbulas o de zarpa solo en una forma que dispone de dicha parte corporal y su mandoble tan solo en forma de caballero.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Devorador de almas"
    desc: " (occult) Si el vilderavn mata a un humanoide con un impacto crítico utilizando su Golpe de mandíbulas, arranca y devora el corazón del objetivo y su alma como parte del ataque.\n\nMientras el objetivo está muerto, el vilderavn puede cambiar de forma adoptando la del objetivo, obteniendo un bonificador +4 por estatus a las pruebas de Engaño para hacerse pasar por el mismo.\n\nSi se resucita a la criatura mediante la magia, el lanzador debe tener éxito en una prueba de contrarrestar CD 34 para extraer el alma del objetivo del vilderavn; de lo contrario, el conjuro falla."
 
```



En su forma verdadera, un vilderavn es un gran cuervo con una envergadura de entre 6 y 8 pies (1,80 a 2,40 m). Un cambiaformas muy adaptable, puede alternar entre las formas de combate de un lobo rugiente, un híbrido de lobo y cuervo y un humanoide alto con armadura negra y un enorme mandoble. Más siniestra es su aptitud para adoptar un disfraz humanoide adaptado a insinuarse en el séquito de un gobernante mortal jactancioso. Mediante su conocimiento histórico y sus inteligentes rumores, incita a los orgullosos a disputas, agravios y finalmente guerras. El vilderavn permanece al lado del gobernante hasta que la victoria está al alcance de la mano, o la guerra a punto de ganarse, y después asesta el cruel mazazo de la traición. Su magia vuelve a los mortales unos contra otros y la espada del vilderavn cae rápidamente.
