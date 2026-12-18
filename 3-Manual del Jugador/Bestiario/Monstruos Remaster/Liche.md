---
title: "Liche"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.15JRvNfJ1gTdqdXD" 
tags:
  - pf2e/creature/type/undead
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/12
  - remaster
statblock: inline
name: "Liche"
level: 12
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/undead/skeletal/lich.webp| ]]
source: "Monstruos Remaster"
name: "Liche"
level: "Criatura 12"
rare_03: [[Raro]]
alignment: ""
size: "Mediano"
trait_01: [[undead]]
trait_02: [[unholy]]
modifier: 20
perception:
  - name: "**Percepción**"
    desc: "+20; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Aklo, Chthonian, Común, Diabolic, Draconic, Elven, Necril, Sakvroth"
skills:
  - name: "**Habilidades**"
    desc: "Arcanos: +28, Artesanía: +24, Engaño: +17, Diplomacia: +19, Religión: +22, Sigilo: +20"
abilityMods: [0, 4, 0, 6, 4, 3]
sourcebook: "_PF2e_"
speed: 25 pies
ac: 31
armorclass:
  - name: CA
    desc: "31; <br> <br> __Fort__ +17, <br> __Ref__ +21, <br> __Vol__ +23; +1 por estatus a todas las salvaciones contra vitalidad"
hp: 190
health:
  - name: ""
  - name: PG
    desc: "190, curación del vacío, rejuvenecimiento; __Inmunidades__  efectos de muerte,  enfermedad,  paralizado,  veneno,  inconsciente,  sangrado; __Resistencias__ frío 10, físico 10 (excepto contundente magico)"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Bastón de fuego (mayor)|Bastón de fuego (mayor)]], [[Equipamiento/Poción de invisibilidad|Poción de invisibilidad]], [[Equipamiento/Pergamino Mágico: Conjuro de 6º Rango|Pergamino de teletransporte (6.º rango)]]"
abilities_mid:
  - name: ""
  - name: "Contraconjuro"
    desc: "`pf2:r`  **Desencadenante** Una criatura lanza un conjuro que el liche tiene preparado.\n* * *\n\n**Efecto** El liche gasta uno de sus conjuros preparados para contrarrestar el lanzamiento de ese mismo conjuro por parte de la criatura desencadenante. El liche pierde dicho espacio de conjuro como si hubiera lanzado el conjuro desencadenante. A continuación el liche hace una prueba de contrarrestar el conjuro desencadenante."

  - name: "[[Bestiario - Glosario de habilidades/Presencia temible|Presencia temible]]"
    desc: " (aura,emoción,fear,mental) 60 pies (18 m) `CD 29 Voluntad`\n* * *\n\nUna criatura que entre por primera vez en el área debe hacer una salvación de Voluntad.\n\nSin importar el resultado de la tirada, la criatura queda temporalmente inmune a la Presencia aterradora de dicho monstruo durante 1 minuto.\n* * *\n\n**Éxito crítico** La criatura no resulta afectada por la presencia.\n\n**Éxito** La criatura queda [[Estados/Asustado|Asustada 1]].\n\n**Fallo** La criatura queda [[Estados/Asustado|Asustada 2]].\n\n**Fallo crítico** La criatura queda [[Estados/Asustado|Asustada 4]]."

  - name: "[[Glosario - Habilidades de familiares/(Lich) Rejuvenecimiento|Rejuvenecimiento]]"
    desc: " (arcane) Cuando un liche es destruido, su alma se transfiere de inmediato a su _[[Equipamiento/Jaula del alma de liche|Jaula del alma]]_. Solo se puede destruir de forma permanente a un liche si se encuentra su _Jaula del alma_ y se destruye también."

  - name: "[[Bestiario - Glosario de habilidades/Curación del vacío|Curación del vacío]]"
    desc: "  Una criatura con curación del vacío extrae salud de la energía del vacío en lugar de la energía de vitalidad. Resulta dañado por la energía de vitalidad y no es curado por los efectos curativos de vitalidad. No sufre daño por vacío y resulta curada por los efectos de vacío que curan a los muertos viviente."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mano"
    desc: "+24 (sutil, mágico)\n__Daño__  4d8 void plus *lich-siphon-life*"

  - name: "Conjuros arcanos preparados"
    desc: "CD 36, ataque +26; __6ro __  _[[Conjuros/Cadena de relámpagos|Cadena de relámpagos]]_, _[[Conjuros/Desangramiento vampírico|Desangramiento vampírico]]_, _[[Conjuros/Dominar|Dominar]]_; __5ro __  _[[Conjuros/Muro de hielo|Muro de hielo]]_, _[[Conjuros/Nube tóxica|Nube tóxica]]_, _[[Conjuros/Ventisca aullante|Ventisca aullante]]_; __4ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio]]_, _[[Conjuros/Escudo de fuego|Escudo de fuego]]_, _[[Conjuros/Volar|Volar]]_; __3ro __  _[[Conjuros/Ceguera|Ceguera]]_, _[[Conjuros/Festín vampírico|Festín vampírico]]_, _[[Conjuros/Localizar|Localizar]]_; __2ro __  _[[Conjuros/Contorno borroso|Contorno borroso]]_, _[[Conjuros/Disipar magia|Disipar magia]]_, _[[Conjuros/Falsa vitalidad|Falsa vitalidad]]_, _[[Conjuros/Resistir energía|Resistir energía]]_, _[[Conjuros/Ver lo invisible|Ver lo invisible]]_; __1ro __  _[[Conjuros/Debilitar|Debilitar]]_, _[[Conjuros/Descarga de fuerza|Descarga de fuerza]]_, _[[Conjuros/Golpe seguro|Golpe seguro]]_, _[[Conjuros/Pies ágiles|Pies ágiles]]_\n__Cantrips__  __(6ro)__ _[[Conjuros/Congelación|Congelación]]_, _[[Conjuros/Detectar magia|Detectar magia]]_, _[[Conjuros/Escudo|Escudo]]_, _[[Conjuros/Mano telecinética|Mano telecinética]]_, _[[Conjuros/Mensaje|Mensaje]]_"

  - name: "[[Glosario - Habilidades de familiares/(Lich) Drenar la jaula del alma|Drenar jaula del alma]]"
    desc: "  6.º rango\n* * *\n\n**Frecuencia** una vez al día\n* * *\n\n**Efecto** El liche recurre al poder de su _[[Equipamiento/Jaula del alma|Jaula del alma]]_ para lanzar cualquier conjuro arcano, hasta el de mayor rango que puede lanzar, incluso si no es uno de sus conjuros preparados. La jaula del alma de liche no tiene por qué estar presente para que este pueda usar la aptitud."

  - name: "[[Glosario - Habilidades de familiares/(Lich) Extraer vida|Absorber vida]]"
    desc: "  La forma de un liche extrae la vida de quienes entran en contacto con ella. Cuando daña a una criatura viva con un ataque sin armas, obtiene 5 Puntos de Golpe temporales y la criatura debe tener éxito en una salvación de `CD 34 Fortaleza` o quedar [[Estados/Drenado|Drenada 1]].\n\nSi el liche está [[Estados/Agarrado|Agarrado]] o [[Estados/Neutralizado|Neutralizado]] al inicio de su turno, cada criatura que le agarra o le neutraliza debe tener éxito en una salvación de Fortaleza o queda drenada 1. Si el liche absorbe de nuevo la vida de una criatura, el valor de drenado se incrementa en 1, hasta un máximo de [[Estados/Drenado|Drenada 4]]."

  - name: "Lanzamiento de conjuros firme"
    desc: "  Si una reacción perturbaría una acción de lanzamiento de conjuros de un liche, este hace una prueba `CD 15 Básico`. Con un éxito, la acción no queda perturbada."
 
```



Un mago cuyo insaciable deseo de poder arcano ha eclipsado su vida mortal, el liche es un lanzador de conjuros auténticamente artero y versátil.

Para tener más tiempo en el que completar sus objetivos, algunos lanzadores de conjuros desesperados persiguen la inmortalidad abrazando la muerte en vida. Después de largos años de investigación y de la creación de un recipiente especial llamado jaula del alma, un lanzador de conjuros da el paso final tomándose un brebaje letal o lanzando un terrible encantamiento que le transforma en un liche. Si bien la mayoría recurre a tan drástico plan para continuar su labor o culminar algún plan a largo plazo, otros se convierten en liches debido a su miedo a la muerte o para completar algún propósito maligno, como por ejemplo una venganza de duración especialmente larga. Sea cual sea el motivo, el resultado es permanente y lleva consigo el potencial de alterar la historia; tanto para aquellos que se transforman, como por los incontables mortales que van a sufrir de forma inevitable como resultado del nuevo poder de un liche.

Después de su metamorfosis, a menudo un liche busca un lugar tranquilo donde habitar, típicamente protegido por una amplia variedad de guardianes y de trampas, por dos motivos principales. El primero es que un liche requiere soledad para planificar sus elaborados complots y el segundo es que pocos mortales (si es que hay alguno) se dignan a interactuar con estos nigromantes, legendariamente corruptos. Un motivo a veces genera el otro, puesto que el aislamiento autoimpuesto de un liche a menudo le empuja hacia el desapego y el desdén hacia la vida mortal, solidificando así aún más su distanciamiento de la civilización. Cuanto más vive un liche, más meticulosos se vuelven sus planes, ocultándose en el interior de un laberinto de rompecabezas mortales, engaños y monstruos. Los sirvientes y los guardianes de un liche le son absolutamente leales, bien debido a su naturaleza (como por ejemplo constructos u otros muertos vivientes), bien como resultado de la compulsión procedente de una magia poderosa. Muchos liches se hunden en su propia y distorsionada visión del mundo; la naturaleza de la guarida de un liche es un buen indicador de su actitud hacia la propia vida.

A pesar de todas las protecciones que dispone a su alrededor, un liche hará todo lo posible por proteger su jaula del alma, ya que sabe que la destrucción de este contenedor mágico supone su perdición. Es muy difícil negociar con un liche, aunque la amenaza de dañar su jaula del alma es una forma segura de obtener ventaja en una negociación.
