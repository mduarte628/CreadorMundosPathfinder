---
title: "Morrigna"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.UpaojJeozgBSiZE7" 
tags:
  - pf2e/creature/type/monitor
  - pf2e/creature/type/psychopomp
  - pf2eMonster
  - pf2e/creature/level/15
  - remaster
statblock: inline
name: "Morrigna"
level: 15
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/monitor/psychopomp/morrigna.webp| ]]
source: "Monstruos Remaster"
name: "Morrigna"
level: "Criatura 15"

alignment: ""
size: "Mediano"
trait_01: [[monitor]]
trait_02: [[psychopomp]]
modifier: 28
perception:
  - name: "**Percepción**"
    desc: "+28; Visión en la oscuridad, Sentido de la vida  60 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Chthonian, Diabolic, Empyrean, Necril, Requian; hablar con los animales, habla verdadera"
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +27, Diplomacia: +27, Intimidación: +29, Religión: +29, Sociedad: +24, Sigilo: +27, Saber (Osario): +28"
abilityMods: [8, 4, 4, 3, 6, 4]
sourcebook: "_PF2e_"
speed: 30 pies, climb 30 pies
ac: 38
armorclass:
  - name: CA
    desc: "38; <br> <br> __Fort__ +25, <br> __Ref__ +27, <br> __Vol__ +29; +1 por estatus a todas las salvaciones contra la magia"
hp: 240
health:
  - name: ""
  - name: PG
    desc: "240, regeneración 20 (desactivada por ácido o fuego); __Inmunidades__  efectos de muerte,  enfermedad; __Resistencias__ vacío 15, veneno 15"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Bastón Bo|Bastón Bo]]"
  - name: "[[Bestiario - Glosario de habilidades/Sentir vida|Sentido de la vida 60 pies (18 m)]]"
    desc: "  El sentido de la vida permite a un monstruo percibir la esencia vital de las criaturas vivas y muertas vivientes en el alcance indicado. El sentido puede distinguir entre la energía de vitalidad que anima a las criaturas vivas y la energía del vacío que anima a las criaturas muertas vivientes, de parecida forma a como la vista distingue entre los colores."

  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Regeneración|Regeneración 20 (desactivada por ácido o fuego)]]"
    desc: "  Un monstruo con esta aptitud recupera la cantidad indicada de Puntos de Golpe cada asalto al inicio de su turno. Su estado [[Estados/Moribundo|Moribundo]] nunca se incrementa más allá de moribundo 3 mientras la regeneración permanece activa. Sin embargo, si sufre daño de un tipo indicado en la entrada de regeneración, esta se desactiva hasta el final de su siguiente turno. Desactiva la regeneración antes de aplicar cualquier daño de un tipo indicado, puesto que dicho daño podría matar al monstruo llevándolo a moribundo 4."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Bastón bo"
    desc: "+31 (mágico, parada, alcance 10 pies, derribo)\n__Daño__  2d8 + 14 Con plus *spirit-touch*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Hebras de telaraña"
    desc: "+29 (mágico, alcance 10 pies)\n__Daño__  3d12 + 14 Con plus *grab,spirit-touch*"

  - name: "Conjuros divinos espontáneos"
    desc: "CD 35, ataque +30; __6ro __ (4 slots) _[[Conjuros/Campo de vida|Campo de vida]]_, _[[Conjuros/Curar|Curar]]_, _[[Conjuros/Explosión espiritual|Explosión espiritual]]_; __5ro __ (4 slots) _[[Conjuros/Disipar magia|Disipar magia]]_, _[[Conjuros/Ojo explorador|Ojo explorador]]_, _[[Conjuros/Recado|Recado]]_; __4ro __ (4 slots) _[[Conjuros/Globo disipador|Globo disipador]]_, _[[Conjuros/Leer augurios|Leer augurios]]_, _[[Conjuros/Movimiento sin restricciones|Movimiento sin restricciones]]_; __3ro __ (4 slots) _[[Conjuros/Ceguera|Ceguera]]_, _[[Conjuros/Crisis de fe|Crisis de fe]]_, _[[Conjuros/Mensaje onírico|Mensaje onírico]]_; __2ro __ (4 slots) _[[Conjuros/Calmar|Calmar]]_, _[[Conjuros/Silencio|Silencio]]_, _[[Conjuros/Ver lo invisible|Ver lo invisible]]_; __1ro __ (4 slots) _[[Conjuros/Azote|Azote]]_, _[[Conjuros/Bendición|Bendición]]_, _[[Conjuros/Debilitar|Debilitar]]_\n__Cantrips__  __(8ro)__ _[[Conjuros/Azote de vitalidad|Azote de vitalidad]]_, _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Distorsión del vacío|Distorsión del vacío]]_, _[[Conjuros/Estabilizar|Estabilizar]]_, _[[Conjuros/Leer el aura|Leer el aura]]_"

  - name: "Conjuros divinos innatos"
    desc: "CD 37, ataque +29; __5ro __  _[[Conjuros/Habla verdadera|Habla verdadera (constante)]]_; __4ro __  _[[Conjuros/Cadáver parlante|Cadáver parlante]]_; __2ro __  _[[Conjuros/Hablar con los animales|Hablar con los animales (constante)]]_"

  - name: "Rituals"
    desc: "_Llamar a un espíritu_"

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (concentrar,polymorph) Un morrigna puede adoptar la apariencia de cualquier animal o humanoide Pequeño o Mediano (pág. 358). Esto no cambia su Velocidad ni sus modificadores al ataque y al daño con sus Golpes, pero podría cambiar el tipo de daño que infligen sus Golpes. A menos que manifieste sus hebras de telaraña en su nueva forma, no podrá dar Golpes de hebras de telaraña.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Toque del pastor"
    desc: "  Los Golpes de un morrigna tienen el beneficio de una runa de propiedad _[[Equipamiento/Toque fantasmal|Toque fantasmal]]_ e infligen 4d6 daño por vacío adicional a las criaturas vivas o 4d6 daño por vitalidad a los muertos vivientes."

  - name: "Esbirros arácnidos"
    desc: "`pf2:3` (divine,summon) El morrigna convoca a una [[Manual de monstruos/Tarántula gigante|Tarántula gigante]] o a una [[Manual de monstruos/Plaga de arañas|Plaga de arañas]]. Estas arañas tienen el rasgo convocado y permanecen 10 minutos o hasta que quedan reducidas a 0 Puntos de Golpe, lo que primero sucede. El morrigna no tiene que Mantener el conjuro para dirigir a estas criaturas convocadas, y puede tener en funcionamiento cualquier cantidad de arañas convocadas a la vez. El morrigna puede ver a través de los ojos de cualquiera de sus arañas convocadas en cualquier momento."

  - name: "Azote con hebras"
    desc: "`pf2:r`  **Desencadenante** Una criatura al alcance de las hebras de telaraña de la morrigna usa una acción para dar un Golpe o hacer una prueba de habilidad\n* * *\n\n**Efecto** El morrigna da un Golpe de hebras de telaraña contra la criatura desencadenante. Si resulta en un impacto crítico, la acción desencadenante queda perturbada."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Investigadores y cazarrecompensas, los morrignas persiguen a las criaturas que burlan a la muerte o interfieren con el flujo natural de las almas. Se visten con seda fluida de araña y llevan máscaras que recuerdan a las telarañas, puesto que consideran que las pacientes y vigilantes arañas son sus parientes espirituales.

* * *

Los psicopompos son los guardianes y los guías de los difuntos en el Osario, el enorme Plano de las sepulturas donde las almas mortales son juzgadas y enviadas a su recompensa eterna o a su condenación eterna. Los psicopompos se aseguran de que los muertos aceptan su transición de la mortalidad y de que son correctamente clasificados para acceder a la otra vida que les corresponde. También protegen a las almas de los depredadores sobrenaturales. Casi todos llevan máscara, especialmente cuando es probable que interaccionen con los mortales, aunque los tipos de máscara que lucen son tan variados como los propios psicopompos. En los tribunales del Osario se emplea el requiano, un idioma sombrío pero melódico, que se habla lentamente con diversas variaciones tonales.

Muchos psicopompos están íntimamente implicados con la enorme burocracia del Osario. Pocos persiguen la misericordia, la justicia o las ganancias personales; sus deberes para con Farasma y con el Osario son lo que predomina. Sin embargo, hay psicopompos individuales que interpretan su deber de forma diferente, lo que podría enfrentarles a los mortales o incluso entre sí.
