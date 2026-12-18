---
title: "Rekhep"
obsidianUIMode: preview
noteType: pf2eMonster
cssClasses:
  - pf2e
aliases:
  - "Actor.2wLMQ3G20DjNUjyP" 
tags:
  - pf2e/creature/type/arconte
  - pf2e/creature/type/celestial
  - pf2e/creature/type/holy
  - pf2eMonster
  - pf2e/creature/level/10
  - remaster
statblock: inline
name: "Rekhep"
level: 10
license: ORC
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
token: [[modules/pf2e-tokens-monster-core/assets/portraits/arconte-rekhep.webp| ]]
source: "Monstruos Remaster"
name: "Rekhep"
level: "Criatura 10"

alignment: ""
size: "Grande"
trait_01: [[arconte]]
trait_02: [[celestial]]
trait_03: [[Sagrado]]
modifier: 19
perception:
  - name: "**Percepción**"
    desc: "+19; Visión en la oscuridad"
languages:
  - name: "**Idiomas**"
    desc:  "Diabolic, Draconic, Empyrean, Utopian; habla verdadera"
skills:
  - name: "**Habilidades**"
    desc: "Atletismo: +21, Diplomacia: +19, Intimidación: +19, Religión: +19, Supervivencia: +17"
abilityMods: [5, 1, 7, 2, 3, 3]
sourcebook: "_PF2e_"
speed: 30 pies, fly 60 pies
ac: 31
armorclass:
  - name: CA
    desc: "31 visión periférica total; <br> <br> __Fort__ +23, <br> __Ref__ +15, <br> __Vol__ +19; +1 por estatus a todas las salvaciones contra la magia."
hp: 150
health:
  - name: ""
  - name: PG
    desc: "150; __Inmunidades__  efectos del miedo; __Debilidades__ sacrílego 10"
abilities_top:
  - name: ""
  - name: "**Equipo**"
    desc: "[[Equipamiento/Lanza|+1 De golpe Lanza]]"
  - name: "[[Bestiario - Glosario de habilidades/Conjuros constantes|Conjuros constantes]]"
    desc: "  Un conjuro constante afecta al monstruo sin que el monstruo necesite lanzarlo, y su duración es ilimitada. Si se contrarresta un conjuro constante, el monstruo puede reactivarlo gastando las acciones normales de lanzamiento de conjuros que requiere el conjuro."

abilities_mid:
  - name: ""
  - name: "[[Bestiario - Glosario de habilidades/Visión periférica total|Visión periférica total]]"
    desc: "  Este monstruo puede ver en todas direcciones de forma simultánea, y por lo tanto no puede ser flanqueado."

  - name: "Protección del arconte"
    desc: "`pf2:r`  **Desencadenante** Un enemigo daña a un aliado del arconte y ambos están a 15 pies (4,5 m) de este\n* * *\n\n**Efecto** El aliado obtiene resistencia 3 contra el daño desencadenante y el arconte puede dar un Golpe contra el enemigo."

attacks:
  - name: ""

  - name: "**Cuerpo a cuerpo** `pf2:1` Lanza sagrada"
    desc: "+22 (letal d8, divina, sagrado, justa d6, alcance 10 pies)\n__Daño__  2d8 + 11 Per 1d4 spirit"

  - name: "Conjuros divinos innatos"
    desc: "CD 27, ataque +19; __5ro __  _[[Conjuros/Habla verdadera|Habla verdadera (constante)]]_; __4ro __  _[[Conjuros/Cambiar de sitio|Cambiar de sitio (a voluntad)]]_; __2ro __  _[[Conjuros/Compartir vida|Compartir vida (x3)]]_; __1ro __  _[[Conjuros/Golpe seguro|Golpe seguro (x3)]]_\n__Cantrips__  __(5ro)__ _[[Conjuros/Lanza divina|Lanza divina]]_, _[[Conjuros/Mensaje|Mensaje]]_"

  - name: "[[Actor.oTw6wAZmGiL3oGWR.Item.MwMQRd6zWTqreigg|Persecución del arconte]]"
    desc: "`pf2:2`  **Frecuencia** una vez al día\n\n**Requisitos** El rekep ha visto a otra criatura teletransportarse en el último asalto y le queda por lo menos un conjuro de [[Conjuros/Cambiar de sitio|Cambiar de sitio]]\n* * *\n\n**Efecto** El rekep lanza uno de sus conjuros de _cambiar de sitio_, potenciado a 5.º rango, que hace que llegue a un espacio no ocupado a su elección a 30 pies (9 m) o menos de la criatura a la que persigue. Si la criatura está demasiado lejos, el qarna llega lo más cerca posible."

  - name: "Intercambio valeroso"
    desc: "  Cuando un rekhep utiliza su conjuro innato [[Conjuros/Cambiar de sitio|Cambiar de sitio]], puede elegir moverse al espacio de un aliado voluntario al que puede ver y que está dentro de su rango de distancia. Si lo hace, el aliado intercambia su posición con el arconte, apareciendo en el espacio que este acaba de dejar libre, como si él también hubiera lanzado _cambiar de sitio_."

  - name: "Armamento sagrado"
    desc: " (divine,holy) Cualquier arma obtiene la runa _[[Equipamiento/Sagrada|Sagrada]]_ mientras el rekhep la empuña."

  - name: "Escudo viviente"
    desc: "`pf2:1`  El rekhep concede a un aliado adyacente un bonificador +2 por circunstancia a la CA hasta que dejan de estar adyacentes o hasta el inicio del siguiente turno del arconte, lo que primero sucede. Cuando el rekhep utiliza Protección del arconte contra un ataque hecho a un aliado escudado, es el rekhep quien obtiene la resistencia y sufre el daño en lugar del aliado.\n* * *\n\n[[Efectos de Bestiario/Efecto_ Escudo viviente|Efecto: Escudo viviente]]"

  - name: "Impacto terrorífico"
    desc: "`pf2:2` (emoción,fear,mental) El rekhep da un Golpe contra un enemigo que tiene a su alcance a uno de sus aliados. Con un impacto, el objetivo sufre 2d8 daño mental adicional y queda [[Estados/Asustado|Asustado 2]]. El daño adicional y el valor de asustado se doblan en un impacto crítico."
 
```



Los rekheps son los escudos vivientes que defienden el Cielo contra las incursiones de los infernales. Se escalonan juntos en enormes formaciones capaces de resistir cualquier asalto. Dada su tremenda fuerza y su imponente estatura, los arcontes escudo son guardianes ideales para los mansos y a veces son convocados al Universo mortal para repeler ataques de gran cantidad de maleantes.

* * *

Los arcontes son los guardianes del Cielo, y son enemigos de la corrupción. Antes de que los dioses y sus servidores aparecieran en los Planos celestiales, los arcontes ya residían en el Cielo, y son los habitantes originales de dicho reino. Al encontrarse, los arcontes y los ángeles divinos descubrieron rápidamente que unos y otros eran uno y lo mismo, y albergaban en sus corazones la justicia y la rectitud. Se formó una alianza, y ahora los arcontes son firmes aliados de todos los celestiales y mortales a los que consideran dignos. Si bien los primeros arcontes surgieron de la inmensa montaña de siete niveles del Cielo, luego eligieron almas voluntarias y dignas de dicho lugar para engrosar sus filas. Dichos mortales oyen y responden la llamada de una voz misteriosa, que se manifiesta en el Jardín del pico de la montaña. Allí juran servir para siempre la causa de la justicia y se transforman en sus nuevas formas de arconte.

Aunque profundamente ocupados por la defensa de la vida mortal y dispuestos a sacrificarse en combate contra los infernales, a los demás los arcontes a menudo les parecen repetitivos e inescrutables, y sus formas pueden bordear lo espantoso y lo extraño. Por esta razón, a menudo tienen problemas para interactuar con los mortales, o con los azatas, de espíritu libre. A pesar de ello, extraen una gran fuerza de los demás, especialmente de quienes ejemplifican la virtud.

Más allá de sus aliados celestiales, los arcontes también mantienen lazos ancestrales con los eones. Las inescrutables facciones pueden ser vistas trabajando juntas para defender secretos largo tiempo olvidados y para que se cumplan reglas anteriores a la vida mortal. Los arcontes explican dichas misiones si es necesario sin más comentarios, dejando incluso a sus aliados angélicos frustrados por su obstinación.
