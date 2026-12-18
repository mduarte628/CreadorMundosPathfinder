---
title: Galería de dardos envenenados
obsidianUIMode: preview
noteType: pf2eHazard
tags:
  - mechanical
  - trap
  - pf2eHazard
  - complex
  - remaster
source: Manual de dirección
aliases:
  - "Actor.KO6sCMR00a49WFCX" 
level: 8
license: ORC
statblock: inline
---

```statblock
columns: 2
forcecolumns: true
layout: Basic Pathfinder 2e Layout
source: "Manual de dirección"
name: "Galería de dardos envenenados"
level: "Peligro 8"

trait_06: "Complex"
trait_01: [[mechanical]]
trait_02: [[trap]]
modifier: 16
sourcebook: "_Manual de dirección_"
ac: 27
armorclass:
  - name: CA
    desc: "27; <br> <br> __Fort__ +13, <br> __Ref__ +17, "
hp: 56
health:
  - name: ""
  - name: "PG"
    desc: "56, destruir el panel de control e inutilizar la trampa; __Hardness__ 14; __Inmunidades__  inmunidades de objeto,  precisión,  golpes críticos"
perception:
  - name: ""
  - name: "Sigilo CD 16" 
    desc: "(experto) o `CD 31 Perception check` (maestro) para descubrir el panel de control"
abilities_top:
  - name: ""
  - name: "Descripción"
    desc: "Innumerables agujeros que lanzan dardos envenenados desde un largo pasillo, con un panel de control oculto en el otro extremo."
abilities_mid:
  - name: ""
  - name: "Desarmar"
    desc: "`CD 21 Latrocinio` (experto) en el panel de control inutiliza la trampa."
attacks:
  - name: ""

  - name: "Andanada de dardos"
    desc: "`pf2:r` (attack) **Desencadenante** Una criatura entra en el pasillo o termina su turno en el mismo\n* * *\n\n**Efecto** La trampa asesta un Golpe de dardo envenenado contra la criatura desencadenante, luego tira iniciativa."
  - name: "Melee"
    desc: "Dardo envenenado +21 () "

  - name: "Descarga continua"
    desc: "`pf2:0` **Desencadenante** Una criatura dentro de la galería activa termina una acción\n* * *\n\n**Efecto** La trampa lanza un dardo envenenado contra la criatura desencadenante."

  - name: "Veneno de flesset"
    desc: "passive (veneno) **Tirada de salvación** `CD 22 Fortaleza`\n\n**Duración máxima** 6 asaltos\n\n**Etapa 1** 1d6 daño por veneno y [[Estados/Torpe|Torpe 1]] (1 asalto)\n\n**Etapa 2** 2d6 daño por veneno y [[Estados/Torpe|Torpe 2]] (1 asalto)\n\n**Etapa 3** 3d6 daño por veneno y [[Estados/Torpe|Torpe 3]] (1 asalto)"

  - name: "Sin PAM"
    desc: "passive Sin penalizador por ataque múltiple."

  - name: "Routine"
    desc: "(1 acción) La trampa lanza un dardo contra cada criatura de la galería como 1 acción. Como lanza dardos continuamente, la trampa también puede usar la acción gratuita Descarga continua (ver más abajo) para lanzar dardos contra cada criatura durante el turno de esa criatura."
  - name: "Reset"
    desc: "La trampa se desactiva y rearma al cabo de 1 minuto."
```

