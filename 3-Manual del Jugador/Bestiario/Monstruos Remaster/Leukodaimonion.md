---
title: "Leukodaimonion"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.TfTybT3KmHiBB8J8" 
tags:
  - pf2e/creature/type/daemon
  - pf2e/creature/type/fiend
  - pf2e/creature/type/unholy
  - pf2eMonster
  - pf2e/creature/level/9
  - remaster
statblock: inline
name: "Leukodaimonion"
level: 9
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/fiendish/daemon/leukodaemon.webp| ]]
source: "Monstruos Remaster"
name: "Leukodaimonion"
level: "Criatura 9"

alignment: ""
size: "Grande"
trait_01: [[daemon]]
trait_02: [[fiend]]
trait_03: [[unholy]]
modifier: 20
perception:
  - name: "**Percepción**"
    desc: "+20; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Daemonic; telepatía 100 pies (30 m)"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +18, Intimidación: +18, Medicina: +20, Religión: +20, Sigilo: +18, Supervivencia: +16"
abilityMods: [6, 5, 1, 3, 5, 3]
sourcebook: "_PF2e_"
speed: 25 pies, fly 40 pies
ac: 28
armorclass:
  - name: CA
    desc: "28; <br> <br> __Fort__ +15, <br> __Ref__ +21, <br> __Vol__ +19; +1 por estatus a todas las salvaciones contra la magia"
hp: 155
health:
  - name: ""
  - name: PG
    desc: "155; __Inmunidades__  efectos de muerte,  enfermedad; __Debilidades__ sagrado 10"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Arco largo compuesto|+1 De golpe Arco largo compuesto]], 50x [[Equipamiento/Flechas|Flechas]]"
  - name: "[[Bestiario - Glosario de habilidades/Telepatía|Telepatía 100 pies (30 m)]]"
    desc: " (aura,magical,mental) Un monstruo con telepatía puede comunicarse mentalmente con cualquier criatura en el radio indicado, si comparten un idioma. Esto no le concede ningún acceso especial a sus pensamientos, ni comunica más información de lo que haría el habla normal."

  - name: "Sentido de la plaga (impreciso) 60 pies (18 m"
    desc: "  Un leukodaimonion siente a cualquier criatura con una enfermedad y conoce el tipo y etapa actual de todas enfermedades portadas por cualquier criatura dentro del alcance."

abilities_mid:
  - name: ""
  - name: "Aura infecciosa"
    desc: " (aura,disease) 30 pies (9 m).\n\nLos leukodaimonions irradian infecciones. Todas las criaturas a 30 pies (9 m) o menos de uno de ellos sufren un penalizador -2 por estatus a las salvaciones contra la enfermedad. Si una criatura dentro del alcance contrae una enfermedad o progresa en ella, todas las criaturas adyacentes están expuestas a la misma enfermedad, con la misma CD.\n\n[[Efectos de Bestiario/Efecto_ Aura Infecciosa|Efecto: Aura infecciosa]]"

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Mandíbulas"
    desc: "+21 (enfermedad, mágico, alcance 10 pies, sin armas, sacrílego)\n__Daño__  2d12 + 9 Per plus *daemonic-pestilence*"

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+21 (ágil, enfermedad, mágico, alcance 10 pies, sin armas, sacrílego)\n__Daño__  2d8 + 9 Cortante plus *daemonic-pestilence*"

  - name: "**A distancia** `pf2:1` Composite Longbow"
    desc: "+21 (letal d10, enfermedad, mágico, propulsión, recarga 0, sacrílego, volea 30 pies.)\n__Daño__  2d8 + 9 Per plus *daemonic-pestilence*"

  - name: "Conjuros divinos innatos"
    desc: "CD 26, ataque +18; __5ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio]]_; __4ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio (a voluntad)]]_, _[[Conjuros/Disipar magia|Disipar magia (x2)]]_"

  - name: "Pestilencia daimónica"
    desc: " (disease) El leukodaimonion puede comunicarse telepáticamente con la criatura afligida a cualquier distancia en el mismo Plano\n\n**Tirada de Salvación** `CD 28 Fortaleza`\n* * *\n\n**Etapa 1** portador (1 día)\n\n**Etapa 2** [[Estados/Drenado|Drenado 1]] (1 día)\n\n**Etapa 3** [[Estados/Drenado|Drenado 2]] (1 día)\n\n**Etapa 4** Drenado 2 (1 día)\n\n**Etapa 5** [[Estados/Drenado|Drenado 3]] (1 semana)\n\n**Etapa 6** muerto"

  - name: "Aliento de plaga"
    desc: "`pf2:2` (divine,unholy) El leukodaimonion exhala una nube de moscas negras mordedoras, abotargadas como un cadáver, en un cono de 20 pies (6 m). Las criaturas en el interior del cono sufren 4d8 daño perforante (salvación `CD 28 Reflejos`). Una criatura que falla su salvación queda [[Estados/Indispuesto|Indispuesta 1]] (o [[Estados/Indispuesto|Iindispuesta 2]] con un fallo crítico)."

  - name: "Acelerar pestilencia"
    desc: "`pf2:1` (divine,manipulate) El leukodaimonion persuade a una enfermedad para que se desarrolle antes. Elige un objetivo en su aura de pestilencia actualmente afectado por una enfermedad. La criatura debe hacer una salvación de Fortaleza contra la enfermedad como si el intervalo de la etapa actual de la misma hubiera transcurrido."
 
```



Estos daimonions con cabeza de calavera y alas de buitre son heraldos de la pestilencia y servidores de su Jinete del Apocalipsis patrón, Apolion. Manifestaciones de las almas malignas que perecieron a causa de alguna enfermedad, trabajan incansablemente y cooperan entre sí para extender las enfermedades por todos los mundos del multiverso.

* * *

Habitantes del frío y desolado plano de Abaddon, a los daimonions les concede su forma la destrucción de la vida en todos sus aspectos, y es a ello a lo que se dedican. Buscan la muerte de todo ser mortal de la forma más dolorosa y horrible, al servicio de los Jinetes del Apocalipsis. Cada tipo de daimonion representa una forma diferente de morir, y sus poderes casi siempre están dirigidos a extender esa forma de muerte en particular. Mediante el uso de dichos poderes, pretenden arrastrar a toda la existencia a un pozo de angustia y desesperación y abocar todas las almas al olvido.

Mientras que los mortales que convocan daimonions suelen pretender el uso de los poderes destructivos y corruptores de dichas criaturas para sus propios fines, dichas criaturas siempre buscan formas de sembrar el miedo, la duda y la desesperación dondequiera que van. A menudo, disfrazan sus tramas como si fueran obra de otros infernales, sabiendo que dicha confusión multiplica el miedo de los mortales y les impide utilizar las armas más efectivas. Como resultado, los mortales instruidos se refieren a veces a los daimonions como “jinetes” en referencia a sus líderes o como “vendedores de almas” en referencia a la más próspera de sus industrias.

Mientras que muchos infernales pretenden tentar a los mortales para que vivan de forma maligna y nihilista a fin de incrementar su propio número y poder en sus Planos nativos, a los daimonions les empuja un hambre sobrenatural de almas mortales, y utilizan una gran variedad de métodos (entre ellos las gemas del alma de los cacodaimonions) para atraparlas. En Abaddon y en otros lugares inhóspitos del multiverso, las almas son simultáneamente una delicatessen, una mercancía y una fuente de poder mágico, y los daimonions se cuentan entre los mayores glotones, mercaderes y abusadores de este “recurso” espiritual.
