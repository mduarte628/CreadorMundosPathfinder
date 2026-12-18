---
MyContainer:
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

<%*

// 1) Prompt for Person's Name and rename file
const personName = await tp.system.prompt("Enter Person’s Name", tp.file.title);
if (!personName) return;
await tp.file.rename(personName);

// 2) Gather all potential residence notes
const allFiles = tp.app.vault.getMarkdownFiles();
const locationFiles = allFiles.filter(f =>
  f.path.startsWith("2-Mundo/Ciudades/") ||
  f.path.startsWith("2-Mundo/Puntos de Interes/") ||
  f.path.startsWith("2-Mundo/Regiones/") ||
  f.path.startsWith("2-Mundo/Ubicaciones/")
);

// Add placeholder option
const placeholderLabel = "🌀 No Residence Selected";
const placeholderPath = "__placeholder__";

const locationChoices = [placeholderLabel, ...locationFiles.map(f => f.basename)];
const locationValues  = [placeholderPath, ...locationFiles.map(f => f.path)];

const chosenPath = await tp.system.suggester(locationChoices, locationValues, true);
if (!chosenPath) return;

// 3) Build wiki-link
let locationLink = null;
if (chosenPath !== placeholderPath) {
  const alias = chosenPath.split("/").pop().replace(/\.md$/, "");
  locationLink = `[[${chosenPath}|${alias}]]`;
}

// 4) Insert into front-matter as MyContainer
setTimeout(() => {
  const file = tp.file.find_tfile(tp.file.path(true));
  if (!file) return;
  app.fileManager.processFrontMatter(file, fm => {
    fm["MyContainer"] = locationLink ?? "None";
  });
}, 100);

%>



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



