---
title: Inundación repentina peligrosa
obsidianUIMode: preview
noteType: pf2eHazard
tags:
  - environmental
  - pf2eHazard
  - complex
source: Guía de dirección del juego
aliases:
  - "Actor.X1hr6y2XPuWO4WLd" 
level: 10
license: OGL
statblock: inline
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
source: "_GM_"
name: "Inundación repentina peligrosa"
level: "Peligro 10"

trait_06: "Complex"
trait_01: [[environmental]]
modifier: 22
sourcebook: "_Guía de dirección del juego_"
perception:
  - name: ""
  - name: "Sigilo CD 22" 
    desc: "(experto)"
abilities_top:
  - name: ""
  - name: "Descripción"
    desc: "Ya sea compuesta por agua que corre por las calles y arrastra escombros peligrosos a lo largo del camino o por una sustancia menos natural que se libera de su recipiente, esta implacable inundación azota todo a su paso."
abilities_mid:
  - name: ""
  - name: "Desarmar"
    desc: "Tres `CD 35 Atletismo` , `CD 35 Crafting check` o `CD 35 Survival check` controles para mover o construir barricadas lo suficientemente fuertes como para crear un refugio contra la inundación. Si bien esto crea un lugar seguro para permanecer, las criaturas fuera del área barricada aún pueden estar en peligro dependiendo de la naturaleza y el origen de la inundación."
attacks:
  - name: ""

  - name: "Libre de ráfagas"
    desc: "`pf2:r` **Desencadenante** Una criatura o efecto rompe la contención de la inundación.\n* * *\n\n**Efecto** El peligro tira la iniciativa a medida que avanza la inundación."

  - name: "Fiebre de la inmundicia"
    desc: "passive (enfermedad) Los enfermos y [[Estados/Inconsciente|Inconsciente]] condiciones de fiebre inmunda no mejoran por sí solos hasta que la enfermedad se cura.\n\n**Tiro de salvación** `CD 20 Fortaleza`\n\n**Etapa 1** portador sin efectos nocivos (1d4 horas)\n\n**Etapa 2** [[Estados/Indispuesto|Indispuesto 1]] (1 día)\n\n**Etapa 3** enfermo 1 y[[Estados/Lentificado|Lentificado 1]] mientras permanezca enfermo (1 día)\n\n**Etapa 4** inconsciente (1 día)\n\n**Etapa 5** muerto"

  - name: "Routine"
    desc: "(1 acción) La inundación avanza 60 pies, chocando contra todas las criaturas dentro de su área. Cada criatura debe intentar una salvación `CD 30 Fortaleza` mientras las aguas las golpean y las arrastran río abajo. La cantidad y el tipo de daño causado se basan en la naturaleza de la inundación, y ciertos tipos de inundaciones imponen efectos adicionales. Las aguas turbulentas significan que las criaturas dentro del área de la inundación deben intentar una prueba `CD 20 Atletismo` de Nadar para poder moverse, y aquellas que no tienen éxito en unamarque Nadar en cada ronda puede ahogarse.\n* * *\n\n**Éxito crítico** La criatura no recibe daño.\n\n**Éxito** La criatura sufre la mitad del daño.\n\n**Fallo** La criatura sufre todo el daño y se mueve 10 pies junto con el agua.\n\n**Fallo crítico** La criatura sufre el doble de daño y se mueve 20pies junto con el agua.\n* * *\n\n*   **Escorrentía ácida** Esta inundación cáustica disuelve la carne a medida que se mueve, causando 1d12 Con damage and 1d12+8 acid damage . Además, causa 2d6 persistent acid daño a las criaturas que fallan críticamente en sus salvaciones de Fortaleza.\n*   **Olas azotadoras** Esta inundación de agua corriendo causa 2d12+10 Con de daño.\n*   **Rechazo repulsivo** Esta inundación ha recogido objetos contaminados o plagados de enfermedades, como escorrentías de alcantarillado o comida podrida. Inflige 2d12+8 Con de daño. Cada criatura expuesta a la inundación debe intentar una salvación `CD 29 Fortaleza`, convirtiéndose en [[Estados/Indispuesto|Indispuesto 1]] en caso de fallo o [[Estados/Indispuesto|Indispuesto 2]] en caso de fallo crítico. Además, las criaturas que entran en contacto con las aguas de la inundación están expuestas a la fiebre de la inmundicia ( `CD 20 Fortaleza` ).\n*   **Escombros afilados** Las aguas han recogido diversos objetos, algunos de ellos especialmente punzantes. La inundación causa 1d12 Con de daño y 1d12+12 Per de daño.\n*   **Sticky Goo** La sustancia es particularmente pegajosa. Inflige 2d12+6 Con de daño. Además, cada criatura en la inundación debe intentar una salvación `CD 29 Reflejos` al comienzo de su turno en cada ronda. En un tiro de salvación fallido, reciben una penalización de circunstancia de -10 pies a todos susVelocidades para 1 ronda. En caso de fallo crítico, son [[Estados/Inmovilizado|Inmovilizado]] durante 1 ronda."

```

