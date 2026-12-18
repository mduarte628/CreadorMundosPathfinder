---
tags:
  - Category/Quest
MyContainer: "[[2-Mundo/Regiones/Nueva Temisira.md|Nueva Temisira]]"
MyCategory:
image: Template_Quest_Placeholder.png
obsidianUIMode: preview
questObtained:
questStatus: Not Started
questGiver: "[[2-Mundo/NPCs/Hruna.md|Hruna]]"
questLocationObtained: "[[2-Mundo/Ciudades/Puerto Blanco.md|Puerto Blanco]]"
questSessionObtained: "[[1-Diario de la campaña/Sesión 1.md|Sesión 1]]"
questNotes:
questLootAvail:
questLookEarned:
NoteIcon: quest
---

# Detalles

**Región / Ubicación:** `INPUT[inlineListSuggester(optionQuery(#Category/Region),optionQuery(#Category/Hub),optionQuery(#Category/Place),optionQuery(#Category/PointofInterest)):MyContainer]`
**Fecha de Encargo:** `INPUT[datePicker:questObtained]`
**Estado:** `INPUT[inlineSelect(option(Not Started), option(In Progress), option(Complete)):questStatus]`
**NPC que da la misión:** `INPUT[suggester(optionQuery(#Category/People)):questGiver]`
**Ciudad donde se obtiene:** `INPUT[suggester(optionQuery(#Category/Hub)):questLocationObtained]`
**Nº de Sesión en que la obtienen:** `INPUT[suggester(optionQuery(#Category/Journal)):questSessionObtained]`
**Recompensa:** `INPUT[suggester(optionQuery(#item)):questLootAvail]`

# Objetivos

- [ ] Obtener la misión
- [ ] Comenzar el viaje
- [ ] Encontrar el carro
- [ ] Recuperar el carro
- [ ] Completar la misión

# Historia

Los tres enanos trabajan en una mina situada en el valle en la base de [[Omashu]]. Esta mina es propiedad y operada por [[Clan Martillo Negro]], y proporciona minerales de todo tipo a las herrerías grandes y fuertes en Diez Ciudades. Los enanos usan ropa para climas fríos. Llevan picos (1d4 daño perforante). Cada enano se describe brevemente a continuación:

- **Hruna** habla por el grupo con una voz hecha áspera por años de fumar. Ha perdido la oreja derecha y dos dedos.
- **Korux** mira en silencio y no habla mucho. Tiene un golpe reciente en la nariz.
- **Storn** tiene un miedo terrible a los dragones blancos y eso que nunca ha visto uno, mira nerviosamente al cielo como si estuviera esperando que uno sobrevuele en cualquier momento.

Hruna:
	"Somos los supervivientes de un grupo de enanos encargados de entregar un carro de lingotes de hierro a Bryn Shander. Un grupo de Goblins nos sorprendió e intentamos hacerles frente, el primero en caer fue Obok y el resto de nosotros huimos cuando una especie de Goblin peludo y mucho mas grande que parecía dar las ordenes arrancó los brazos del cuerpo de Obok aun con vida, aun puedo escucharlo gritar. Esos Goblins no buscaban hierro, parecían hambrientos, fueron sin dudarlo sobre nuestros caballos, y el carro donde llevabamos nuestras pertenencias, así que el carro con hierro debería seguir ahí, nosotros tuvimos que alejarnos lo mas posible e intentar curar nuestras heridas. Ahora necesitamos a alguien que vuelva a buscar el carro por nosotros, antes que esos salvajes lo encuentren, llevamos todo el día pidiendo ayuda y nadie nos hace puto caso. La guardia de la ciudad dice que no es problema suyo, dicen que los Goblins no existen."

Ella no aceptará que los niños vayan en un principio,  pero al ver que a nadie mas le importa, recurrirá a los niños que seguramente ya tengan decidido ir...
Ella lo acepta y les ofrece una daga, y su chaleco de cuero "Por favor tengan cuidado, si parece peligroso solo regresen"  van a necesitar un caballo de carga, puedo alquilarles uno, por favor cuídenlo. Si lo traen de vuelta junto a la mercancía, les prometo una cena, con unas cervezas, y 15 monedas de cobre.
Korux le dice: "Que sean 20, si logramos cobrar la entrega les doy mi palabra que volveré con algo mas que unas monedas de cobre"

El carro debería estar a unas 3 horas viajando a pie hacia el Este, pasando las viejas minas.
Cuando los personajes lleven una hora viajando va a ser necesario rodear las viejas minas de **Termanaine**  este conjunto de cavernas, ahora cerradas con madera, era el principal atractivo de estas tierras, una piedra preciosa de color Rosa llamada Termalaine, fue la razón de que los mineros llenaron estas montañas de túneles. La ambición por esta piedra los hizo llegar tan lejos, que abriera camino a las Tierras Oscuras, criaturas que no deberían ver la luz del sol, cazaron y mataron numerosas expediciones de mineros y soldados.  y por decisión del concejo de Portavoces, las minas fueron cerradas para siempre. 

Sobre una de las entradas puede verse un cartel, escrito en letras desconocidas

>Solo Kobols
>{ .Dwarvish }

y de la madera que tapaba la entrada solo quedan los rastros. 


Luego de unas 3 horas caminando, a unos 600 pies (2 cuadras aprox) de distancia, ya pueden ver el sendero, pero lo que les llama la atención es una cortina de humo. Los jugadores tiene una posicion elevada desde la que pueden ver un campamento improvisado una fogata en medio, y mucho movimiento, pero tambien pueden ver el pasaje entre 2 colinas del que hablaron los Enanos.

Mientras mas se acercan pueden ver que en el camino aun queda un carro.

- El carro esta despedazado, se pueden ver los lingotes bajo una lona de tela levantada a medias, algunos lingotes tirados por el suelo. unas tiras de cuero sostienen la mercancía sobre el carro.  todo los bordes de madera del carro fueron arrancados, el mástil para colocarle el carro a un caballo


_Goblin 1:_ "¿Por qué nosotros venir a buscar madera mientras "Dedos Frios" ya está comiendo? Nos trata como mierda"

_Goblin 2:_ "Porque tú ser feo y los feos son tratados como mierda,  basta de lloros y  ayuda a cortar, estos caballos aun tiene la lengua. Podemos comerla primero y después llevar la madera."

_Goblin 1:_ "y que hacemos con este idiota, ni siquiera tiene su propio rajaperros"

_Goblin 3:_ "Ahh chupen mi culo verde, mugrosos! Seguro puedo con los 2 usando esta cosa." -

```encounter
name: Goblins en el carro
party:  Niños
creatures:
  - 2:Goblin combatiente
  - [[Goblin combatiente, Goblin Sarten],5,10,2,25]  
```

---
> [!tip]+ Tesoro
> *Tesoro: 60 Lingotes de Hierro.*

# Encuentros

`BUTTON[button_encounter]`

# NPCs Involucrados

`BUTTON[button_person]` Las siguientes personas están asociadas a la misión.

```base
properties:
  file.name:
    displayName: Nombre
views:
  - type: cards
    name: NPC - Cards
    filters:
      and:
        - file.folder == "2-Mundo/NPCs"
        - list(Connected_Quests).contains(this)
    order:
      - file.name
    image: note.image
  - type: table
    name: NPC - Table
    filters:
      and:
        - file.folder == "2-Mundo/NPCs"
        - list(Connected_Quests).contains(this)
    order:
      - file.name
    sort:
      - property: file.name
    columnSize:
      file.name: 182
```

# Mis Notas

## **Goblins Combatientes**

	Rajaperros +2
		Daño 1d4 Cortante

	Carne de Caballo +1
		Daño 1 Contundente
Critico ([[Cegado]])

## **Goblins Sarten** [[Asustado]] 

	Sarten 0
		Daño 1 Contundente

	Carne de Caballo +1
		Daño 1 Contundente
Critico ([[Cegado]])

Goblin 1: Gork (Resentido, quejon. Se distrae facilmente)
Goblin 2: Zut (Se cree un guerrero de Elite)

Goblin 3: Pik (Asustadizo pero oportunista)

### Lo que los Goblins saben

- Actualmente son unos 20 Goblins, pero en la Guarida quedaron otros 10. Se hacen llamar  **Boca de Lobo**
- Su líder es un Osgo llamado Klarg.
- Su guardia se encuentra a unas 20 millas a pie al Noreste, dentro de un bosque, en las ruinas de un edificio.
