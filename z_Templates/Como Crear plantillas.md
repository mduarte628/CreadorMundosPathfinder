Puedes crear una nueva plantilla de la siguiente manera:

### Crear una nueva plantilla
1. Crea una copia de una plantilla existente. Haz clic derecho > Crear una copia.
2. Modifica las propiedades de la plantilla para que cumplan con los requisitos de la nueva plantilla.
3. Ajusta el cuerpo de la plantilla para que cumpla con los requisitos de la nueva plantilla.
4. Actualiza el código del generador de plantillas.

```
<%*  
const hasTitle = !tp.file.title.startsWith("NuevoConjuro");  
let title;  
if (!hasTitle) {  
title = await tp.system.prompt("Nombre del conjuro");  
await tp.file.rename(title);  
} else {  
title = tp.file.title;  
}  
_%>
```

En este ejemplo, se debe modificar lo siguiente:

- `startsWith("NewGroup")` Esto indica que se debe encontrar una nota con ese nombre y, al encontrarla, solicitar al usuario que lo cambie. Por lo tanto, es necesario cambiar `NewGroup` por un nombre único.
- `tp.system.prompt("Group Name")` Este es el texto que aparece en el cuadro de mensaje que solicita al usuario que ingrese el nombre. Cambie `Group Name`por un texto adecuado para que el usuario sepa qué escribir en el cuadro.

### Crear un nuevo botón

Estas plantillas se activan mediante botones. Esto se hace para que el nombre de la plantilla se defina cada vez, lo que activa la solicitud al usuario para que cambie el nombre. Los botones están definidos actualmente en [[DM Board]], pero puede colocarlos en cualquier nota. 

Para crear un nuevo botón:

Haga clic con el botón derecho en una nota > Meta Bind > Button > Complete el asistente.

También puedes definir el botón con código en tu nota, como se muestra aquí (consulta esta nota en modo código fuente).

```meta-bind-button
label: New NPC
hidden: false
id: newNPC
style: primary
actions:
  - type: templaterCreateNote
    templateFile: z_Templates/TemplateNPC.md
    fileName: NewNPC
    folderPath: 3-Mechanics/NPCs
icon: user-pen
tooltip: Click here to create a new NPC
```

Para crear un nuevo botón, copia esta sección de código en una nota y realiza los siguientes cambios:

1. `label: New Guild or Group` Esta es la etiqueta del botón. Cámbiala según tus necesidades.
2. `hidden: false` Déjalo como falso.
3. `style: primary` Esto cambia la apariencia de los botones. Prueba a cambiarlo a `default`, `primary`, `destructive` o `plain`. 
4. `templateFile: "z_Templates/TemplateGroup.md"` Esto indica al botón qué plantilla debe activarse al pulsarlo. Modifícalo para que coincida con la ubicación/nombre de tu nueva plantilla.
5. `fileName: NewGroup` Esto indica al botón cómo llamar a tu nueva nota. Es importante que el nombre DEBA COINCIDIR con el nombre utilizado en el código de Templater dentro de tu nota. Por ejemplo: `!tp.file.title.startsWith("NewGroup")`

Eso es todo. Ahora tendrás un botón de MetaBind que, al pulsarlo, activa la plantilla con el plugin Templater. MetaBind guardará la plantilla en la carpeta definida y luego le asignará el nombre establecido a la nota, lo que activará el código de Templater para solicitar al usuario que la renombre.
