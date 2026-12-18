---
title: ""
cssclasses:
  - pf2e
tags:
  - Category/Player
name: ""
level: 1
hp: 15
maxhp: 15
ac: 15
modifier: 5
PercepcionPasiva: 15
char_class: ""
Jugador: ""
raza: ""
image: Template_Player_Placeholder.png
---

<%*
let title = tp.file.title;
if (title.startsWith("NuevoJugador") || title.startsWith("NewPlayer")) {
  const input = await tp.system.prompt("Nombre del Personaje");
  if (!input) {
    new Notice("No se ingresó nombre.");
    return;
  }
  title = input;
  await tp.file.rename(title);
}

setTimeout(() => {
  const file = tp.file.find_tfile(tp.file.path(true));
  if (!file) return;
  app.fileManager.processFrontMatter(file, fm => {
    fm["title"] = title;
    fm["name"] = title;
  });
}, 100);

tR += [
  "```statblock",
  "columns: 1",
  "forcecolumns: true",
  "layout: Basic Pathfinder 2e Layout",
  `name: "${title}"`,
  'level: "Nivel 1"',
  "rare_03: [[Mediano]]",
  'alignment: ""',
  "trait_01: [[Humano]]",
  "trait_02: [[Humanoide]]",
  "modifier: 5",
  "perception:",
  '  - name: "**PERCEPCIÓN**"',
  '    desc: "+5"',
  "skills:",
  '  - name: "**CARACTERÍSTICAS**"',
  '    desc: ""',
  "abilityMods: [0, 0, 0, 0, 0, 0]",
  "speed: 25 pies",
  "ac: 15",
  "armorclass:",
  '  - name: "**CA🛡️**"',
  '    desc: "15 <br> <br> __Fort__ +0, <br> __Ref__ +0, <br> __Vol__ +0"',
  "maxhp: 15",
  "hp: 15",
  "health:",
  '  - name: ""',
  '  - name: "**PG❤️**"',
  '    desc: "15"',
  "attacks:",
  '  - name: ""',
  '  - name: "**CUERPO A CUERPO** `pf2:1` Arma"',
  '    desc: "**+0** ()\\n__DAÑO__  1d6 Con"',
  "```"
].join("\n");
%>

# Habilidades

| Habilidad     | Comp | Mod |
| ------------- | :--: | :-: |
| Acrobacias    |      | +0  |
| Arcanos       |      | +0  |
| Artesanía     |      | +0  |
| Atletismo     |      | +0  |
| Diplomacia    |      | +0  |
| Engaño        |      | +0  |
| Interpretación|      | +0  |
| Intimidación  |      | +0  |
| Latrocinio    |      | +0  |
| Medicina      |      | +0  |
| Naturaleza    |      | +0  |
| Ocultismo     |      | +0  |
| Religión      |      | +0  |
| Sigilo        |      | +0  |
| Sociedad      |      | +0  |
| Supervivencia |      | +0  |
|               |      |     |
| Saber ()      |      | +0  |

<div class="saltopagina"></div>

# Conjuros

|                   |       |               |       |
| ----------------- | ----- | ------------- | ----- |
| Ataque de Conjuro | **—** | CD de conjuro | **—** |

## Trucos

## Conjuros de Nivel 1

- [ ] 

<div class="saltopagina"></div>

# Dotes

# Inventario

# Descripción

Esta es la descripción del personaje.

# Notas GM

Acá van mis notas para este personaje.
