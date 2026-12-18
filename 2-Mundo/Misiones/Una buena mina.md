---
tags:
  - Category/Quest
MyContainer: "[[2-Mundo/Regiones/Nueva Temisira.md|Nueva Temisira]]"
MyCategory:
image: Template_Quest_Placeholder.png
obsidianUIMode: preview
questObtained:
questStatus: Not Started
questGiver:
questLocationObtained:
questSessionObtained:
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
- [ ] Comenzar la misión
- [ ] Expulsar a los Kobolds
- [ ] Asesinar a la Araña de sueño
- [ ] Completar la misión
- [ ] Recibir la recompensa

# Historia

Los personajes van a ser interrumpidos por un niño, conocido en el pueblo por ser quien da las noticias y novedades en la plaza de Puerto Blanco. 
Este niño les informa que [[Oarus Masthew]] escucho sobre sus historias, y que la gente habla muy bien de este grupo de muchachos, Oarus tiene un encargo para ellos, pero necesita suma discreción. Quiere que lo encuentren en la entrada a la mina de hierro, el enano sabe llegar.

Oarus explicará que en la ultima excavación desaparecieron 2 mineros, se dio por suspendida la operación, los buscamos por todas partes y no hay rastros de ellos. Hace ya varios días, di con una de las cuevas de Termalaine que debían estar cerradas,  pero encontré una que fue abierta, Quizás las historias sobre monstruos en las minas es real. Envió una petición a Lance para que envié a la milicia a rescatar a sus mineros, pero se negaron y me prohibieron acercarme a las minas de Termalaine. Es por eso que no solo les pido ayuda, si no también, discreción! El portavoz nos ha abandonado.

>El hierro que minamos es contado y controlado por personal del portavoz, la paga es cada vez menor, se me dice que no se puede competir con el hierro de los Martillo Negro, pero a nuestros herreros le venden hierro Martillo Negro. A donde va a parar nuestro hierro?

### Madriguera de Ratas
El suelo en el extremo este de esta cueva polvorienta es cinco pies más alto que en el extremo oeste, con una cresta rocosa que separa las dos áreas excepto las laderas a cada lado. Las picos y palas se apoyan contra la cresta. Pequeños depósitos de gemas en la cresta y las paredes de la cueva brillan seductoramente.

```encounter
name: Madriguera de Ratas
party: Grupo
creatures:
  - 3:Rata gigante
```

### Puente

El agua de la cascada ahoga el ruido hecho por dos Kobolds del Viento Helado (ver Apéndice C) que se aferran a la parte inferior de la pasarela. Estos kobolds, llamados Scorp y Thwip, están usando sierras para debilitar los puntales de madera de modo que la pasarela se derrumbe si una criatura que pese más de dos kobolds intenta moverse sobre ella. Los kobolds necesitan aún de otro día para completar su sabotaje; hasta entonces, la pasarela será segura.

```encounter
name: Puente
party: Grupo
creatures:
  - [[Kobold combatiente, Scorp]] 
  - [[Kobold combatiente, Thwip]]   
```

Se ha construido un sistema de poleas de madera alrededor de un gran agujero en el suelo. UnA cestao lo suficientemente grande como para sostener a un humanoide cuelga de una gruesa cuerda. Tres nichos junto al ascensor contienen tablas de madera y equipos de minería.
Puede ir de aquí a la zona M7, 15 pies por debajo y otra vez de nuevo hacia arriba. La cesta tarda 1 minuto en bajarse o elevarse.


```encounter
name: Ascensor
party: Grupo
creatures:
  - [[Kobold combatiente, Grek]] 
  - [[Kobold combatiente, Smol]]   
```

Una mesa y sillas se establecen en esta área para crear un espacio para que los mineros tomen descansos. En la parte superior de la mesa, dos kobolds están asomando una rata gigante con sus jabalinas para asegurarse de que está muerta. Los kobolds chillan fuerte cuando te notan.
Dos kobolds del Viento Helado (ver Apéndice C) llamados Grek y Smol se apresurarán a atacar cuando los personajes entren en la cueva. Si alguno de los dos resulta herido, inmediatamente perderán el valor y huirán a través del túnel hacia el norte que conduce al nivel 3.

```encounter
name: Batalla con Jefe
party: Grupo
creatures:
  - [[Kobold combatiente, Vott]] 
  - [[Kobold batidor, Zurk]]  
  - [[Kobold batidor, Lider Trex]]  
```

La pendiente descendente del túnel termina donde se abre sobre la chimenéa central. Una pasarela de madera se extiende desde esta abertura y luego corre hacia el oeste hasta otro túnel en la roca. Frente a vosotros, una cesta de madera igual de grande como la que visteis antes cuelga de una cuerda tensa que se extiende hacia el sur a través del eje y está conectada a otra plataforma de madera a 15 pies de distancia.

Los kobols huyen de la araña, los jugadores necesitan unirse a los Kobols si no la batalla es muuuy difícil Si la araña logra vencen en el primer encuentro se llevará a un jugador a su verdadera cueva. 

>[!tip] Tesoro
> El cadáver de un Esqueleto, contiene un pico y una espada de Piedra Negra.
> una bolsa con trozos de esta piedra.

>[!tip] Tesoro
>Detrás de la cueva de la araña se encuentra el Termalaine, con una una tirada de arcanos los jugadores podrían averiguar que cada cristal de Termalaine esta unido mágicamente a los demás y forman una capa de calor, es por esto que la araña eligio esta zona como su cueva.


```encounter
name: Batalla con Araña
party: Grupo
creatures:
  - Araña de los sueños Elite, 25, 18, 8
```

Si ayudan [[Oarus Masthew]] a recuperar la mina, el entrará a confirmar que la limpiaron, si la araña sigue en la cueva podría matar a Oarus, 

>[!flavor] Secreto
>En la parte mas baja de la cueva, en la parte mas alejada de la catarata, si los jugadores prestan atención al sonido podrían escuchar el sonido de picos, Heldan podria relacionarlo con picos. (En las minas paralelas parece haber trabajo minero), si los jugadores observan hacia abajo en el agujero, se ven luces saliendo de grietas en las cuevas.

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

Plan de los jugadores respecto a la misión.
