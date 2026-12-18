---
tags:
  - Category/Quest
MyContainer:
  - "[[Nueva Temisira]]"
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

- [ ] Encontrar el cuerpo de un mediano trampero en **Puerto Blanco**.
- [ ] Encontrar el cuerpo de un humano carpintero en **Targos**.
- [ ] Encontrar el cuerpo del amigo de **Heldam**.
- [ ] Relacionar a los asesinados con temas religiosos.
- [ ] Relacionaron los asesinatos con la caravana de **Torga Vetaférrica**.
- [ ] Encontrar el cuerpo de un elfo escondido en la caravana. 
- [ ] Descubrir a **Sephek Kaltro**.

# Historia

Asesinatos por todo Nueva Temisira, de una u otra forma los jugadores se enteran de una serie de asesinatos, al principio parecen asesinatos al azar, y ellos creerán que tiene que ver con los Goblins (los cuales dejaron atrás las dagas de Hielo hace mucho tiempo).

Los asesinatos llevan a los jugadores a una serie de investigaciones, que terminan en la caravana de **Torga Vetaférrica** , quien parece la principal sospechosa de los asesinatos, pero su caravana está compuesta por varios hombres de honor cuestionable, una tirada de Sociedad, o Bajos Fondos, podría hacerle saber a los jugadores que son mercenarios o ladrones, al investigar entre las pertenencias de Torga, los jugadores pueden encontrar los restos de un humano con las mismas heridas que las victimas anteriores.

Al investigar y seguir la caravana, comienzan a notar que a Torga la protege todo el tiempo un hombre [[Sephek Kaltro]], su guarda espaldas.

Si los jugadores logran interrogar a Torga, ella confiesa haber encontrado el cuerpo y robado todo lo que tenia encima para venderlo en las próximas ciudades. Pero nada tiene que ver con los asesinatos, parece ser todo una casualidad. 

Si lo jugadores matan a Torga, al poco tiempo descubren que los asesinatos no cesan.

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

Descripción de las ideas de los jugadores.
