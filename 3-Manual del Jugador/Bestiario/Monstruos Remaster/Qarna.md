---
title: "Qarna"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.oWnuaLYqkYE8ppJ9" 
tags:
  - pf2e/creature/type/arconte
  - pf2e/creature/type/celestial
  - pf2e/creature/type/holy
  - pf2eMonster
  - pf2e/creature/level/4
  - remaster
statblock: inline
name: "Qarna"
level: 4
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/arconte-qarna.webp| ]]
source: "Monstruos Remaster"
name: "Qarna"
level: "Criatura 4"

alignment: ""
size: "Mediano"
trait_01: [[arconte]]
trait_02: [[celestial]]
trait_03: [[Sagrado]]
modifier: 11
perception:
  - name: "**Percepción**"
    desc: "+11; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Diabolic, Draconic, Empyrean, Utopian; habla verdadera"
skills:
  - name: "**Habilidades**"
    desc: "Acrobacias: +12, Atletismo: +11, Intimidación: +11, Naturaleza: +11, Religión: +9, Sigilo: +10, Supervivencia: +11"
abilityMods: [3, 4, 3, 1, 3, 1]
sourcebook: "_PF2e_"
speed: 35 pies
ac: 22
armorclass:
  - name: CA
    desc: "22 visión periférica total ; <br> <br> __Fort__ +11, <br> __Ref__ +10, <br> __Vol__ +11; +1 por estatus a todas las salvaciones contra la magia."
hp: 65
health:
  - name: ""
  - name: PG
    desc: "65; __Inmunidades__  efectos del miedo; __Debilidades__ sacrílego 5"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Arco largo compuesto|Arco largo compuesto]], 20x [[Equipamiento/Flechas|Flechas]]"
  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Visión periférica total|Visión periférica total]]"
    desc: "  Este monstruo puede ver en todas direcciones de forma simultánea, y por lo tanto no puede ser flanqueado."

  - name: "Protección del arconte"
    desc: "`pf2:r`  **Desencadenante** Un enemigo daña a un aliado del arconte y ambos están a 15 pies (4,5 m) de este\n* * *\n\n**Efecto** El aliado obtiene resistencia 5 contra el daño desencadenante y el arconte puede dar un Golpe contra el enemigo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Cuerno"
    desc: "+13 (sagrado, mágico, sin armas)\n__Daño__  1d8 + 9 Per plus *Empujar*"

  - name: "**A distancia** `pf2:1` Composite Longbow"
    desc: "+14 (letal d10, sagrado, mágico, propulsión, volea 30 pies.)\n__Daño__  1d8 + 7 Per"

  - name: "Conjuros divinos innatos"
    desc: "CD 21, ataque +13; __5ro __  _[[Conjuros/Habla verdadera|Habla verdadera (constante)]]_; __4ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio (x3)]]_; __2ro __  _[[Conjuros/Mensajero animal|Mensajero animal (x3)]]_; __1ro __  _[[Conjuros/Golpe seguro|Golpe seguro (x3)]]_, _[[Conjuros/Hechizar|Hechizar (solo animales) (x3)]]_\n__Cantrips__  __(2ro)__ _[[Conjuros/Luz|Luz]]_"

  - name: "Persecución del arconte"
    desc: "`pf2:2`  **Frecuencia** una vez al día\n\n**Requisitos** El qarna ha visto a otra criatura teletransportarse en el último asalto y le queda por lo menos un conjuro de [[Conjuros/Cambiar de sitio|Cambiar de sitio]]\n* * *\n\n**Efecto** El qarna lanza uno de sus conjuros de _cambiar de sitio_, potenciado a 5.º rango, que hace que llegue a un espacio no ocupado a su elección a 30 pies (9 m) o menos de la criatura a la que persigue. Si la criatura está demasiado lejos, el qarna llega lo más cerca posible."

  - name: "Flecha distractora"
    desc: "`pf2:1` (divine,mental) El qarna da un Golpe con su arco largo compuesto. Si acierta, la flecha se clava en el objetivo y los sentidos de dicha criatura se centran en el arconte, dejando borroso todo lo demás. La criatura sufre un penalizador -2 por estatus a las tiradas de ataque y a las pruebas de Percepción contra cualquier objetivo distinto al qarna. La criatura puede Interactuar para quitarse la flecha, lo que acaba el efecto."

  - name: "Toque de caridad"
    desc: "`pf2:1` (divine,healing,manipulate,vitality) El qarna toca a una criatura viva voluntaria para asumir sus heridas. El qarna transfiere hasta 30 de sus propios PG a la criatura tocada. (no puede transferir más PG de los que tiene en ese momento)."

  - name: "[[Bestiario - Glosario de habilidades/Empujar|Empujar]]"
    desc: "`pf2:1`  **Requisitos** La última acción del monstruo ha sido dar un Golpe con éxito que indica Empujar en su entrada de daño\n* * *\n\n**Efecto** El monstruo trata de [[Acciones/Empujar|Empujar]] a la criatura. Esto ni se aplica ni cuenta contra el penalizador por ataque múltiple de la criatura. Si Empujar indica una distancia, cambia la distancia indicada en un éxito por dicha distancia."
 
```



Los qarnas son centinelas y batidores secretistas e incansables, que patrullan las tierras indómitas de las Esferas Exteriores en busca de males a los que eliminar a la vez que protegen a las pequeñas comunidades de los demonios, los diablos y cosas aún peores. Parecen creaciones de estatuaria adornadas con cuatro cabezas de venado y cuernos de oro. Cuando así se lo piden sus aliados, especialmente el dios Erastil, viajan al Universo y patrullan áreas fronterizas peligrosas, llevando a cabo en secreto actos de bondad como por ejemplo conducir a los cazadores hacia donde hay comida, ayudar a niños perdidos y expulsar criaturas malignas.

* * *

Los arcontes son los guardianes del Cielo, y son enemigos de la corrupción. Antes de que los dioses y sus servidores aparecieran en los Planos celestiales, los arcontes ya residían en el Cielo, y son los habitantes originales de dicho reino. Al encontrarse, los arcontes y los ángeles divinos descubrieron rápidamente que unos y otros eran uno y lo mismo, y albergaban en sus corazones la justicia y la rectitud. Se formó una alianza, y ahora los arcontes son firmes aliados de todos los celestiales y mortales a los que consideran dignos. Si bien los primeros arcontes surgieron de la inmensa montaña de siete niveles del Cielo, luego eligieron almas voluntarias y dignas de dicho lugar para engrosar sus filas. Dichos mortales oyen y responden la llamada de una voz misteriosa, que se manifiesta en el Jardín del pico de la montaña. Allí juran servir para siempre la causa de la justicia y se transforman en sus nuevas formas de arconte.

Aunque profundamente ocupados por la defensa de la vida mortal y dispuestos a sacrificarse en combate contra los infernales, a los demás los arcontes a menudo les parecen repetitivos e inescrutables, y sus formas pueden bordear lo espantoso y lo extraño. Por esta razón, a menudo tienen problemas para interactuar con los mortales, o con los azatas, de espíritu libre. A pesar de ello, extraen una gran fuerza de los demás, especialmente de quienes ejemplifican la virtud.

Más allá de sus aliados celestiales, los arcontes también mantienen lazos ancestrales con los eones. Las inescrutables facciones pueden ser vistas trabajando juntas para defender secretos largo tiempo olvidados y para que se cumplan reglas anteriores a la vida mortal. Los arcontes explican dichas misiones si es necesario sin más comentarios, dejando incluso a sus aliados angélicos frustrados por su obstinación.
