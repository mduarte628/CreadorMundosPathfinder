---
MyContainer: "[[2-Mundo/Ubicaciones/Posada del Orco Tuerto.md|Posada del Orco Tuerto]]"
MyCategory:
image: Template_Person_Placeholder.png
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
Connected_Quests: []
Connected_Groups: []
---





> [!NOTE|div-m] Parent Location: `INPUT[inlineListSuggester(optionQuery(#Category/Hub),optionQuery(#Category/Region),optionQuery(#Category/Place),optionQuery(#Category/PointofInterest)):MyContainer]`
%% DISPLAYS NOTES THAT MATCH THE TAGS ABOVE %% 

> [!column|Left no-t]
>> [!div-m|no-title]
>> ![[Template_Person_Placeholder.png|center]]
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

Orco amigable que se la pasa limpiando un baso y habla muy Lento, tiene muchisimos hermanos pero no se conocen entre sí
La particularidad de este Orco es que le falta ambos dedos Meñiques.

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
