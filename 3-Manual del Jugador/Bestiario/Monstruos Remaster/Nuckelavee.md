---
title: "Nuckelavee"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.rEBOxUMPfwSRKZ67" 
tags:
  - pf2e/creature/type/amphibious
  - pf2e/creature/type/fey
  - pf2eMonster
  - pf2e/creature/level/9
  - remaster
statblock: inline
name: "Nuckelavee"
level: 9
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fey/nuckelavee.webp| ]]
source: "Monstruos Remaster"
name: "Nuckelavee"
level: "Criatura 9"

alignment: ""
size: "Grande"
trait_01: [[Anfibio]]
trait_02: [[fey]]
modifier: 16
perception:
  - name: "**Percepción**"
    desc: "+16; Visión en la penumbra"
languages:
  - name: "**Idiomas**"
    desc:  "Aklo, Común, Fey"
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +19, Intimidación: +19, Naturaleza: +16, Sigilo: +18, Supervivencia: +16"
abilityMods: [6, 3, 4, 1, 3, 4]
sourcebook: "_PF2e_"
speed: 40 pies, swim 40 pies
ac: 28
armorclass:
  - name: CA
    desc: "28; <br> <br> __Fort__ +19, <br> __Ref__ +16, <br> __Vol__ +20"
hp: 190
health:
  - name: ""
  - name: PG
    desc: "190; __Inmunidades__  enfermedad,  veneno; __Debilidades__ hierro frio 10"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Espada bastarda|+1 De golpe Espada bastarda]]"
abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Presencia temible|Presencia temible]]"
    desc: " (aura,emoción,fear,mental) 30 pies (9 m) `CD 25 Voluntad`\n* * *\n\nUna criatura que entre por primera vez en el área debe hacer una salvación de Voluntad.\n\nSin importar el resultado de la tirada, la criatura queda temporalmente inmune a la Presencia aterradora de dicho monstruo durante 1 minuto.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada por la presencia.\n\n**Éxito** La criatura queda [[Estados/Asustado|Asustada 1]].\n\n**Fallo** La criatura queda [[Estados/Asustado|Asustada 2]].\n\n**Fallo crítico** La criatura queda [[Estados/Asustado|Asustada 4]]."

  - name: "Vulnerabilidad a la pureza"
    desc: "  El agua potable no contaminada quema a un nuckelavee como si fuera ácido, infligiéndole @Damage[1d6[acid]{1d6 daño} y haciendo que quede [[Estados/Indispuesto|Indispuesto 2]].\n\nUn nuckelavee no se puede curar el daño cuando está en una zona no contaminada (sujeto a la discreción del DJ)."

  - name: "[[Bestiario - Glosario de habilidades/Ataque de oportunidad|Ataque de oportunidad]]"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance del monstruo usa una acción de manipular o de movimiento, hace un ataque a distancia o abandona una casilla durante una acción de movimiento que está utilizando.\n* * *\n\n**Efecto** El monstruo da un Golpe cuerpo a cuerpo contra la criatura desencadenante. Si el ataque resulta en un impacto crítico y el desencadenante era una acción de manipular, el monstruo perturba dicha acción. Este Golpe no cuenta contra el penalizador por ataque múltiple del monstruo, y el penalizador no se aplica al mismo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Espada bastarda"
    desc: "+21 (mágico, alcance 10 pies, a 2 manos d12)\n__Daño__  2d8 + 12 Cortante plus *mortasheen* 1d6 veneno plus *mortasheen*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+20 (ágil, sin armas)\n__Daño__  2d8 + 12 Per plus *mortasheen* 1d6 veneno plus *mortasheen*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Pezuña"
    desc: "+20 ()\n__Daño__  2d6 + 12 Con plus *mortasheen*"

  - name: "Conjuros primigenios innatos"
    desc: "CD 28, ataque +20; __5ro __  _[[Conjuros/Controlar las aguas|Controlar las aguas]]_; __3ro __  _[[Conjuros/Orbe acuoso|Orbe acuoso]]_"

  - name: "Rituals"
    desc: "_Asolar_"

  - name: "Aliento asolador"
    desc: "`pf2:2` (disease,veneno,primal) El nuckelavee exhala un cono de 30 pies (9 m) de inmundicia, que inflige 8d6 daño por vacío a las criaturas vivas en el área, con una salvación `CD 28 Fortaleza`. Una criatura que falla sufre también 2d6 daño persistente por sangrado.\n\nEl nuckelavee no puede utilizar Aliento asolador de nuevo durante 1d4 asaltos."

  - name: "Lustre mortal"
    desc: " (disease) El objetivo no puede recuperarse del estado fatigado que causa el lustre mortal hasta que la enfermedad se cura. El lustre mortal obtiene el rasgo virulento contra animales y plantas\n\n**Tirada de Salvación** `CD 28 Fortaleza`\n* * *\n\n**Etapa 1** portador, sin efectos nocivos (1 día);\n\n**Etapa 2** [[Estados/Drenado|Drenado 1]] y [[Estados/Fatigado|Fatigado]] (1 día)\n\n**Etapa 3** [[Estados/Drenado|Drenado 2]] y fatigado (1 día)\n\n**Etapa 4** muerto"

  - name: "[[Bestiario - Glosario de habilidades/Pisotear|Pisotear]]"
    desc: "`pf2:3`  Mediano o más pequeño, pezuña, `CD 28 Reflejos`\n* * *\n\nEl monstruo da una Zancada hasta el doble de su Velocidad y puede atravesar el espacio de las criaturas del tamaño indicado, Pisoteando a cualquier criatura en cuyo espacio entra. El monstruo tan solo puede Pisotear a la misma criatura una vez en un solo uso de Pisotear. El monstruo inflige el daño del Golpe indicado, pero las criaturas pisoteadas pueden hacer una salvación básica de Reflejos con la CD indicada (sin daño con un éxito crítico, mitad de daño con un éxito y doble daño con un fallo crítico)."
 
```



Cuando la contaminación echa a perder una vía de agua natural, atrae a la misma desde el Primer Mundo al temible nuckelavee. Este espíritu de la ira es un espectáculo macabro: una monstruosidad en forma de caballo, cuya parte superior es el cuerpo nudoso de un humanoide que crece directamente en su lomo. Para aumentar el horror, en la forma híbrida y deforme no hay ni un retazo de piel, como si hubiera sobrevivido a su desollamiento.

Cuando un nuckelavee sale de sus dominios deja un rastro de destrucción en las tierras que rodean su trayectoria. Se considera que los nuckelavees son de las hadas más crueles y monstruosas, vistas por algunos como un justo castigo contra quienes ensucian las aguas de sus hogares. Sin embargo, no discriminan entre quienes polucionan y quienes simplemente tienen la mala suerte de estar en el lugar equivocado en el momento equivocado.

A pesar de su vil reputación entre los humanoides, los nuckelavees suelen ser respetuosos con sus contrapartidas feéricas. Una vez la polución ha sido eliminada y las hadas acuáticas como las náyades han vuelto a una masa acuática, los nuckelavees se retiran pacíficamente.
