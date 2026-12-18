---
title: "Profeta de los huesos"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.WFVI7jft9kxrIX4G" 
tags:
  - pf2e/creature/type/humanoid
  - pf2e/creature/type/serpentfolk
  - pf2eMonster
  - pf2e/creature/level/8
  - remaster
statblock: inline
name: "Profeta de los huesos"
level: 8
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/humanoid/darklands/bone-prophet.webp| ]]
source: "Monstruos Remaster"
name: "Profeta de los huesos"
level: "Criatura 8"
rare_03: [[Poco Común]]
alignment: ""
size: "Mediano"
trait_01: [[Humanoide]]
trait_02: [[Hombre Serpiente]]
modifier: 15
perception:
  - name: "**Percepción**"
    desc: "+15; Visión en la oscuridad, Olfato (Impreciso) 30 pies"
languages:
  - name: "**Idiomas**"
    desc:  "Aklo, Común, Necril, Sakvroth; telepatía 100 pies (30 m)"
skills:
  - name: "**Habilidades**"
    desc: "Arcanos: +15, Engaño: +18, Intimidación: +16, Ocultismo: +17, Religión: +19, Sociedad: +15, Sigilo: +13"
abilityMods: [3, 3, 2, 5, 5, 6]
sourcebook: "_PF2e_"
speed: 25 pies
ac: 27
armorclass:
  - name: CA
    desc: "27; <br> <br> __Fort__ +14, <br> __Ref__ +15, <br> __Vol__ +19; +4 por estatus contra mental, +1 por estatus a todas las salvaciones contra la magia"
hp: 115
health:
  - name: ""
  - name: PG
    desc: "115; __Resistencias__ veneno 10"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Bastón|+1 De golpe Bastón]], [[Equipamiento/Símbolo religioso (Plata)|Símbolo religioso de Ydersius]], [[Equipamiento/Poción de invisibilidad|Poción de invisibilidad]]"
  - name: "[[Bestiario - Glosario de habilidades/Telepatía|Telepatía 100 pies (30 m)]]"
    desc: " (aura,magical,mental) Un monstruo con telepatía puede comunicarse mentalmente con cualquier criatura en el radio indicado, si comparten un idioma. Esto no le concede ningún acceso especial a sus pensamientos, ni comunica más información de lo que haría el habla normal."

abilities_mid:
  - name: ""
  - name: "De sangre débil"
    desc: "  Los profetas de los huesos se recuperan lentamente de las heridas. Cuando sufren daño físico debido a un impacto crítico, sufren además 1d4 daño persistente por sangrado. Sufren un penalizador -2 por circunstancia a las pruebas planas para recuperarse del daño persistente y a las tiradas de salvación contra las aflicciones."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Bastón"
    desc: "+18 (mágico, a dos manos d8)\n__Daño__  2d4 + 9 Con"

  - name: "**Cuerpo a cuerpo** `pf2:1` Colmillos"
    desc: "+17 (sutil)\n__Daño__  2d6 + 9 Per plus *serpentfolk-venom*"

  - name: "Conjuros divinos espontáneos"
    desc: "CD 28, ataque +20; __4ro __ (3 slots) _[[Conjuros/Cadáver parlante|Cadáver parlante]]_, _[[Conjuros/Dañar|Dañar]]_, _[[Conjuros/Leer augurios|Leer augurios]]_, _[[Conjuros/Volar|Volar]]_; __3ro __ (4 slots) _[[Conjuros/Atar muertos vivientes|Atar muertos vivientes]]_, _[[Conjuros/Ceguera|Ceguera]]_, _[[Conjuros/Festín vampírico|Festín vampírico]]_, _[[Conjuros/Oscuridad congeladora|Oscuridad congeladora]]_; __2ro __ (4 slots) _[[Conjuros/Oscuridad|Oscuridad]]_, _[[Conjuros/Resistir energía|Resistir energía]]_, _[[Conjuros/Vendetta de sangre|Vendetta de sangre]]_, _[[Conjuros/Ver lo invisible|Ver lo invisible]]_; __1ro __ (4 slots) _[[Conjuros/Azote|Azote]]_, _[[Conjuros/Miedo|Miedo]]_, _[[Conjuros/Orden|Orden]]_, _[[Conjuros/Ventriloquía|Ventriloquía]]_\n__Cantrips__  __(4ro)__ _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Distorsión del vacío|Distorsión del vacío]]_, _[[Conjuros/Leer el aura|Leer el aura]]_, _[[Conjuros/Luz|Luz]]_, _[[Conjuros/Orientación|Orientación]]_"

  - name: "Conjuros ocultistas innatos"
    desc: "CD 28, ataque +20; __6ro __  _[[Conjuros/Dominar|Dominar]]_; __5ro __  _[[Conjuros/Escena ilusoria|Escena ilusoria]]_, _[[Conjuros/Sugerencia|Sugerencia]]_; __3ro __  _[[Conjuros/Disfraz ilusorio|Disfraz ilusorio (a voluntad)]]_; __2ro __  _[[Conjuros/Contorno borroso|Contorno borroso (solo a sí mismo; a voluntad)]]_; __1ro __  _[[Conjuros/Ventriloquía|Ventriloquia (a voluntad)]]_"

  - name: "Rituals"
    desc: "_Crear muertos vivientes_"

  - name: "Revivir serpiente"
    desc: "`pf2:3` (divine) **Frecuencia** una vez al día\n* * *\n\n**Efecto** El profeta de los huesos anima cadáveres de serpientes, hombres serpiente o criaturas serpentinas similares en una emanación de 30 pies (9 m). Cualquier carne que permanece en los cuerpos se desprende, y se alzan como esqueletos. El profeta de los huesos puede alzar una criatura Grande como un [[Manual de monstruos/Gigante esquelético|Gigante esquelético]] o hasta tres criaturas Medianas como [[Manual de monstruos/Campeón esquelético|Campeones esqueléticos]]; el equipo y los ataques podrían ser diferentes dependiendo de las posesiones de los cadáveres. Dichos esqueletos tienen el rasgo esbirro y están bajo el control del profeta de los huesos, que puede dar a todos ellos la misma orden con una acción individual que tiene el rasgo concentrar. Todo esbirro esquelético que permanezca en pie al cabo de 10 minutos se convertirá en polvo."

  - name: "Veneno de los hombres serpiente"
    desc: " (veneno) **Tirada de Salvación** `CD 26 Fortaleza`\n* * *\n\n**Duración máxima** 6 asaltos\n\n**Etapa 1** 1d4 daño por veneno y [[Estados/Debilitado|Debilitado 1]] (1 asalto)\n\n**Etapa 2** 2d4 daño por veneno y debilitado 1 (1 asalto)"
 
```



Los portavoces de los muertos conocidos como profetas de los huesos ocupan un lugar de honor como la voz de su decapitado dios. Los ritos funerarios, los rituales nigrománticos y las declaraciones crípticas que supuestamente les susurra Ydersius, todo ello entra en el dominio de estos sacerdotes.

* * *

Antes de que su antiguo choque con la humanidad devastara su civilización, los hombres serpiente eran los dueños de un extenso imperio subterráneo. Su poder quedó destruido y su dios, Ydersius, decapitado (aunque no muerto del todo). La astucia, la inteligencia y las aptitudes mágicas de los hombres serpiente han disminuido desde su antiguo cenit y la mayoría nacen sin dichos dones. Este es en parte el resultado de crueles manipulaciones genéticas entre los hombres serpiente; aunque la clase gobernante, que son los zyss, nacen con una aptitud innata de lanzamiento de conjuros, su sangre es débil, lo que les hace susceptibles a sufrir heridas. El resultado más desastroso de los experimentos de los hombres serpiente son los aapophs, que son fuertes pero propensos a las mutaciones y carentes de lanzamiento de conjuros innatos.

Hoy en día, el reino central de las Tierras Oscuras aún se denomina como el imperio de los hombres serpiente que antaño dominó esta región: Sekamina. Este nombre también es el origen del nombre en aklo de los hombres serpiente, sekmin, como a menudo se les denomina en los antiguos textos. El dominio de los hombres serpiente ha declinado frente a los guls, gugs, gnomos sombríos y otras fuerzas. Y sin embargo, aventuras recientes les han devuelto a un lugar más preeminente en las Tierras Oscuras. Muchos hombres serpiente que dormían aletargados en bóvedas recónditas han despertado.

Los hombres serpiente zyss tienden a la megalomanía y sueñan con volver a su posición de dominio. Muchos de sus planes giran alrededor de resucitar a Ydersius, su decapitado dios. Su cuerpo acéfalo sigue retorciéndose, descerebrado, en las Tierras Oscuras, esperando reunirse con su perdido cráneo. Los números de los hombres serpiente son tan pequeños que reclamar sus dominios parece un sueño distante, especialmente puesto que su reproducción es lenta. Aunque un progenitor puede gestar hasta una docena de crías a la vez, el periodo de gestación dura casi una década, y la probabilidad de que siquiera uno sea un zyss es muy baja. No hay forma de saber si una cría será un zyss o un aapoph, sean cuales sean sus progenitores. Es igual de probable que surja un zyss de padres aapophs que de dos zyss, y toda colonia de hombres serpiente tiene alguien encargado de clasificar a las crías, identificando en ellas los signos de magia más precoces.
