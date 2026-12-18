---
MyContainer: "[[2-Mundo/Ciudades/Puerto Blanco.md|Puerto Blanco]]"
MyCategory:
image: Oarus Masthew.webp
tags:
  - Category/People
obsidianUIMode: preview
aliases:
  - characters other name
NoteStatus: ❓
char_status: Alive
char_race: Human
char_gender: Male
char_items:
char_age: Adult
parents: []
children: []
enemies: []
allies: []
siblings: []
partner: []
Connected_Quests:
  - "[[2-Mundo/Misiones/Una buena mina.md|Una buena mina]]"
Connected_Groups: []
Connected_Place:
  - "[[2-Mundo/Ubicaciones/Complejo de Minas.md|Complejo de Minas]]"
---





> [!NOTE|div-m] Parent Location: `INPUT[inlineListSuggester(optionQuery(#Category/Hub),optionQuery(#Category/Region),optionQuery(#Category/Place),optionQuery(#Category/PointofInterest)):MyContainer]`
%% DISPLAYS NOTES THAT MATCH THE TAGS ABOVE %% 

> [!column|Left no-t]
>> [!div-m|no-title]
>> ![[Oarus Masthew.webp|center]]
>
>
>> [!div-m|no-title] Place Name
>> ~~~meta-bind
>> INPUT[select(
>> option(1, ℹ️General),
>> option(2, 📒Estadisticas),
>> option(3, 📝Mis Notas),
>> class(tabbed)
>> )]
>> ~~~
>>>[!tabbed-box-maxh]
>>> >[!div-m|no-title]
>>> > ![[#General|no-h clean]]
>>>
>>> > [!div-m|no-title]
>>> > ![[#Estadísticas|no-h clean]]
>>> 
>>> > [!div-m|no-title]
>>> > ![[#Mis Notas|no-h clean]]
>>> 

# General

Nombre: `= this.file.name`

---

Descripcion del NPC 

# Estadísticas

```statblock
columns: 1
forcecolumns: true
layout: Basic Pathfinder 2e Layout
monster: Aldeano
```

# Inventario


# Conexiones

Este NPC esta relacionado a las siguientes misiones: 
Misiones: `INPUT[inlineListSuggester(optionQuery(#Category/Quest)):Connected_Quests]`

Pertenece a las siguientes Facciones:
Facciones: `INPUT[inlineListSuggester(optionQuery(#Category/Group)):Connected_Groups]`

# Mis Notas
