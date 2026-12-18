---
title: "Jaathoom"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.U52Tn4O10VYZqkLI" 
tags:
  - pf2e/creature/type/air
  - pf2e/creature/type/elemental
  - pf2e/creature/type/genie
  - pf2eMonster
  - pf2e/creature/level/5
  - remaster
statblock: inline
name: "Jaathoom"
level: 5
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/elemental/genie/djinni.webp| ]]
source: "Monstruos Remaster"
name: "Jaathoom"
level: "Criatura 5"

alignment: ""
size: "Grande"
trait_01: [[air]]
trait_02: [[elemental]]
trait_03: [[genie]]
modifier: 15
perception:
  - name: "**Percepción**"
    desc: "+15; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Común, Sussuran; (no puede hablar ningún idioma); nube de visiones"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +14, Arcanos: +11, Atletismo: +11, Artesanía: +9, Engaño: +11, Diplomacia: +13, Sociedad: +9, Sigilo: +12"
abilityMods: [4, 5, 2, 2, 2, 4]
sourcebook: "_PF2e_"
speed: 25 pies, fly 40 pies
ac: 22
armorclass:
  - name: CA
    desc: "22; <br> <br> __Fort__ +9, <br> __Ref__ +14, <br> __Vol__ +11"
hp: 55
health:
  - name: ""
  - name: PG
    desc: "55"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Cimitarra|Cimitarra]]"
  - name: "Nube de visiones"
    desc: " (arcane,aura,mental) 60 pies (18 m).\n\nUn jaathoom tiene [[Bestiario - Glosario de habilidades/Telepatía|Telepatía 60 pies (18 m)]] pero solo puede mostrar imágenes, no hablar."

abilities_mid:
  - name: ""
  - name: "Naturalmente invisible"
    desc: "  El jaathoom es [[Estados/Invisible|Invisible]] en todo momento, aunque cuando lleva a cabo una acción hostil de cualquier tipo, en su lugar está [[Estados/Escondido|Escondido]] en lugar de no detectado hasta el inicio de su siguiente turno, puesto que el vago perfil de su forma es débilmente visible durante un corto período de tiempo."

  - name: "Cielos turbulentos"
    desc: " (air,arcane,aura) 20 pies (6 m).\n\nTodas las casillas de la emanación son terreno difícil para las criaturas que dan Zancadas y Vuelan. Las criaturas con el rasgo aire son inmunes.\n\nEl jaathoom puede activar o desactivar este aura como una acción individual con el rasgo concentrar."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Cimitarra"
    desc: "+15 (vigorosa, alcance 10 pies, barrido)\n__Daño__  1d6 + 10 Cortante"

  - name: "**Cuerpo a cuerpo** `pf2:1` Puño"
    desc: "+16 (ágil, sutil, mágico, no letal, alcance 10 pies, sin armas)\n__Daño__  1d4 + 10 Con"

  - name: "**A distancia** `pf2:1` Crashing Wind"
    desc: "+16 (aire, arcana)\n__Daño__  1d8 + 8 Con"

  - name: "Conjuros arcanos innatos"
    desc: "CD 21, ataque +13; __7ro __  _[[Conjuros/Teletransporte interplanario|Teletransporte interplanario (solo al Plano Astral, los Planos Elementales o el Universo)]]_; __4ro __  _[[Conjuros/Forma de vapor|Forma de vapor]]_, _[[Conjuros/Pesadilla|Pesadilla]]_; __3ro __  _[[Conjuros/Criatura ilusoria|Criatura ilusoria]]_, _[[Conjuros/Dormir|Dormir]]_, _[[Conjuros/Mal fario|Mal fario]]_, _[[Conjuros/Objeto ilusorio|Objeto ilusorio]]_\n__Cantrips__  __(3ro)__ _[[Conjuros/Detectar magia|Detectar magia]]_"

  - name: "[[Bestiario - Glosario de habilidades/Cambiar de forma|Cambiar de forma]]"
    desc: "`pf2:1` (arcane,concentrar,polymorph) El jaathom se transforma en un elemental de aire o animal aéreo Pequeño o Mediano, como por ejemplo una lechuza. Esto no afecta a sus estadísticas, pero podría cambiar el tipo de daño de sus Golpes.\n* * *\n\nEl monstruo cambia indefinidamente de forma. Puede usar esta acción ora vez para recuperar su forma natural o para adoptar una nueva forma. Si no se indica lo contrario, un monstruo no puede usar cambiar de forma para hacerse pasar por un individuo específico. Cambiar de forma cuenta como crear un disfraz a la hora de usar [[Acciones/Imitar|Imitar]] o Engaño. La transformación del monstruo supera automáticamente la CD de Percepción para determinar si el monstruo es miembro de la ascendencia o tipo de criatura en la que se ha transformado y obtiene un bonificador +4 por estatus a su CD de Engaño para evitar que otros descubran su disfraz. Las aptitudes de cambiar de forma especifican qué formas puede adoptar el monstruo. El monstruo no obtiene aptitudes especiales al cambiar, sólo una forma física distinta. Sí que podrían cambiar, por ejemplo, sus velocidades y sus Golpes normales y quizá también su tamaño o sus sentidos. Cualquier cambio se indica en su bloque de estadísticas."

  - name: "Explosión de huracán"
    desc: "`pf2:1` (air,arcane) **Frecuencia** una vez por asalto\n* * *\n\n**Efecto** El jaathoom aleja de si 20 pies (6 m) en línea recta, en sentido horario o antihorario, a todas las criaturas que carecen del rasgo aire y que están dentro de su aura Cielos turbulentos. Una criatura evita ser movida si tiene éxito en una salvación de `CD 21 Fortaleza`."

  - name: "Sueños ominosos"
    desc: "`pf2:2` (mental,prediction) El jaathoom envía un sueño profético a una criatura dormida a 10 pies (3 m) o menos. Una criatura involuntaria evita la visión si tiene éxito en una salvación de `CD 23 Voluntad`.\n\nEl jaathoom elige la temática del sueño, pero no lo que sucede exactamente en él. El objetivo tiene una previsión de su futuro relacionada con dicha temática, con los efectos de [[Conjuros/Augurio|Augurio]]. Si el resultado es malo o mixto, la criatura queda [[Estados/Asustado|Asustada 2]] y no puede recuperarse de dicho estado hasta que se despierta."
 
```



Con toda la sutileza y la elegancia del propio aire, los jaathooms del Plano del Aire operan con los sueños, las pesadillas y el tiempo.

* * *

Antes de la historia de los mortales, los genios fueron de las primeras creaciones del cosmos en tener libre albedrío. Formados de materia elemental, atravesaban el Universo y los seis Planos Elementales de agua, aire, fuego, madera, metal y tierra. Los genios que permanecieron en cada Plano elemental vieron que su materia era reemplazada por dichos elementos. Los genios de metal y de madera aparecen en Rage of Elements.

## Genios senex

Los genios más ancianos, sabios y poderosos tienen un poder mayor y se les adora con el título de senex (ajustado típicamente a “jequesa” en caso femenino o “jeque” en caso masculino). Generalmente unos 5 niveles por encima de un ejemplar típico de su especie, un senex obtiene conjuros adicionales. Lo más básico de los senex aparece aquí en barras laterales y se detalla más en Rage of Elements. El más maravilloso de sus poderes es su aptitud de conceder deseos tres veces al año.

Esta no es una aptitud innata, sino una práctica ritual transmitida a lo largo del tiempo en un intento de replicar las aptitudes de concesión de deseos de los janns.
