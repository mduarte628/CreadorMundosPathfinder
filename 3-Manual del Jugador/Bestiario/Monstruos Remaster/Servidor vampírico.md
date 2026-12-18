---
title: "Servidor vampírico"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.5LQVismTt0QOWMpf" 
tags:
  - pf2e/creature/type/undead
  - pf2e/creature/type/unholy
  - pf2e/creature/type/vampire
  - pf2eMonster
  - pf2e/creature/level/4
  - remaster
statblock: inline
name: "Servidor vampírico"
level: 4
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-bestiaries/portraits/undead/vampiric/vampire-spawn-rogue.webp| ]]
source: "Monstruos Remaster"
name: "Servidor vampírico"
level: "Criatura 4"

alignment: ""
size: "Mediano"
trait_01: [[undead]]
trait_02: [[unholy]]
trait_03: [[vampire]]
modifier: 12
perception:
  - name: "**Percepción**"
    desc: "+12; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Común; más un idioma regional"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +11, Atletismo: +9, Intimidación: +8, Sociedad: +5, Sigilo: +12"
abilityMods: [3, 5, 1, -1, 3, 2]
sourcebook: "_PF2e_"
speed: 25 pies, climb 25 pies
ac: 22
armorclass:
  - name: CA
    desc: "22; <br> <br> __Fort__ +9, <br> __Ref__ +13, <br> __Vol__ +11"
hp: 40
health:
  - name: ""
  - name: PG
    desc: "40, curación del vacío, curación rápida 5, recuperación en ataúd; __Inmunidades__  efectos de muerte,  enfermedad,  paralizado,  veneno,  Sueño; __Resistencias__ físico 5 (excepto plata)"
abilities_top:
  - name: ""

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Curación rápida|Curación rápida 5]]"
    desc: "  Un monstruo con esta aptitud recupera la cantidad indicada de Puntos de Golpe cada asalto al inicio de su turno."

  - name: "[[Glosario - Habilidades de familiares/(Vampiro, básico) Recuperación en ataúd |Recuperación en ataúd]]"
    desc: " (divine,void) A diferencia de otros muertos vivientes, un vampiro no queda destruido a 0 PG y en su lugar, queda [[Estados/Inconsciente|Inconsciente]]. Si su cuerpo descansa en su ataúd durante 1 hora, el vampiro recupera 1 PG, a partir de lo cual su curación rápida empieza a funcionar normalmente."

  - name: "[[Glosario - Habilidades de familiares/(Vampiro, básico) Vulnerabilidades vampíricas|Vulnerabilidades vampíricas]]"
    desc: "  Todos los vampiros poseen las siguientes vulnerabilidades.\n\n*   **Compulsiones** Los vampiros son criaturas con compulsiones extrañas e indescifrables. Un vampiro típico no puede cruzar voluntariamente agua corriente si no es transportado mientras se oculta en su ataúd, ni entrar en un domicilio privado si no le invita alguien con la autoridad suficiente para hacerlo. A discreción tuya, los vampiros pueden tener compulsiones diferentes: un vampiro pirata podría no ser capaz de poner el pie en tierra firme sin ser invitado, por ejemplo. Se puede obligar a un vampiro a hacer estas cosas, y podría ser capaz de sobreponerse a su compulsión igual que se sobrepone a su revulsión.\n*   **Revulsion** Un vampiro no puede acercarse voluntariamente a menos de 10 pies (3 m) a los ajos si alguien los empuña o a un símbolo religioso empuñado de un dios con una opción de santificación sagrada. Para empuñar ajo o un símbolo religioso, una criatura tiene que Interactuar, y permanece empuñado durante 1 asalto (de forma parecida a Alzar un escudo). Si el vampiro se acerca involuntariamente a 10 pies (3 m) o menos de un objeto de su revulsión, sufre el estado [[Estados/Huyendo|Huyendo]], corriendo para alejarse del objeto de su repulsión hasta acabar una acción más allá de 10 pies (3 m). Al cabo de 1 asalto de verse expuesto al motivo de su revulsión, un vampiro puede hacer una salvación de `CD 25 Voluntad` como una acción individual, que tiene el rasgo concentrar. Con un éxito, supera su revulsión durante 1d6 asaltos (o 1 hora con un éxito crítico).\n*   **Estaca** Una estaca de madera clavada en el corazón de un vampiro lo reduce a 0 PG y evita que se cure por encima de 0, incluso en su ataúd. Clavarle una estaca requiere 3 acciones y solo funciona si está [[Estados/Inconsciente|Inconsciente]]. Si se le quita, el vampiro puede curarse de nuevo por encima de 0 PG y, si está en su ataúd, el período de descanso de 1 hora empieza una vez se le quita. Si la cabeza del vampiro se cercena y se unge con agua bendita mientras la estaca está clavada, el vampiro queda destruido.\n*   **Luz solar** Si se expone a la luz solar directa, un vampiro queda inmediatamente [[Estados/Lentificado|Lentificado 1]]. El valor de lentificado se incrementa en 1 cada vez que acaba su turno expuesto a la luz solar y el estado se acaba cuando ya no lo está. Si el vampiro pierde de esta forma todas sus acciones, queda destruido. Debido a su aversión sobrenatural a la luz, los vampiros no proyectan sombras ni se reflejan en los espejos."

  - name: "[[Bestiario - Glosario de habilidades/Curación del vacío|Curación del vacío]]"
    desc: "  Una criatura con curación del vacío extrae salud de la energía del vacío en lugar de la energía de vitalidad. Resulta dañado por la energía de vitalidad y no es curado por los efectos curativos de vitalidad. No sufre daño por vacío y resulta curada por los efectos de vacío que curan a los muertos viviente."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Garra"
    desc: "+14 (ágil, sin armas)\n__Daño__  1d8 + 6 Cortante plus *Agarrón *"

  - name: "[[Glosario - Habilidades de familiares/(Vampiro, básico) Beber sangre|Beber sangre]]"
    desc: "`pf2:1` (divine) **Requisitos** Hay una criatura [[Estados/Agarrado|Agarrada]], [[Estados/Inconsciente|Inconsciente]], [[Estados/Neutralizado|Neutralizada]], [[Estados/Paralizado|Paralizada]] o voluntaria al alcance del vampiro\n* * *\n\n**Efecto** El vampiro clava sus colmillos en dicha criatura para beber su sangre. Esto requiere una prueba de `Atletismo` contra la CD de Fortaleza de la víctima si está agarrada, pero es automático para cualquiera de los demás estados.\n\nLa víctima queda [[Estados/Drenado|Drenada 1]] y el vampiro recupera 5 Puntos de Golpe, obteniendo cualquier exceso como PG temporales. Beber sangre de una criatura que ya ha sido drenada no restablece ningún PG al vampiro, pero incrementa en 1 el valor de drenado de la víctima, matándola cuando llega a drenado 5. Para obtener sustento, un vampiro puede también consumir sangre que ha sido vertida en un recipiente, pero no recupera PG por hacerlo.\n\nEl estado drenado de una víctima se reduce en 1 por semana. Una transfusión de sangre, que requiere una prueba de `CD 20 Medicine check` y suficiente sangre o un donante de sangre, reduce en 1 el drenaje al cabo de 10 minutos."

  - name: "Ataque furtivo"
    desc: "  El servidor inflige 1d6 daño de precisión adicional a las criaturas [[Estados/Desprevenido|Desprevenidas]]."

  - name: "[[Bestiario - Glosario de habilidades/Agarrón|Agarrón]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Agarrón en su entrada de daño, o el monstruo tiene a una criatura [[Estados/Agarrado|Agarrada]] o [[Estados/Neutralizado|Neutralizada]]\n* * *\n\n**Efecto** Si se usa después de un Golpe, el monstruo trata de [[Actions/grapple|grapple]]{Apresar} utilizando la parte corporal con la que la ha atacado. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura.\n\nEn su lugar, el monstruo puede usar Agarrón y elegir a una criatura a la que está agarrando o neutralizando con un apéndice que dispone de Agarrón para prolongar automáticamente dicho estado hasta el final del siguiente turno del monstruo."
 
```



Los vampiros utilizan a sus servidores como peones para la infiltración y el reconocimiento.

* * *

Los vampiros son criaturas muertas vivientes que se alimentan de la sangre de los vivos.
