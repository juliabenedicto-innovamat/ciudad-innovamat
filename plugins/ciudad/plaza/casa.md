# Tu casa: cómo es la carpeta de cada persona

La crea `/ciudad:mudanza`. Todo son archivos de texto (Markdown). Nada sale de tu ordenador salvo lo que tú decidas.

```
<tu carpeta>/
├── CLAUDE.md          ← quién eres en la ciudad: rol, país, edificio(s), equipos, proyectos, reglas (lo lee Claude siempre)
├── bandeja.md         ← lo que apuntas y lo que sale de reuniones, ya clasificado y etiquetado
├── compromisos.md     ← lo que debo y lo que me deben, con fecha y fuente
├── personas/
│   └── <nombre>.md    ← con quién trabajo: idioma, cómo prefiere que le escriba, temas pendientes
├── proyectos/
│   └── <proyecto>/
│       └── estado.md  ← hecho · pendiente · siguiente paso · decisiones (máx. ~30 líneas)
├── diario/            ← un archivo por día con el parte y el cierre
├── casa/              ← la casa visual: casa.html + img/ (de la plantilla) y datos.js (se rehace solo)
└── archivo/           ← proyectos cerrados (se mueven aquí solo con tu «sí»)
```

**Si ya tenías tu sistema (modo convivencia)**, en vez de todo esto hay un solo archivo, `ciudad.md`, en la raíz.
Ese mapa **manda**: dice dónde está cada pieza (tu bandeja puede ser una hoja de Google, tus estados tus propias
notas…) y qué skills tuyas sustituyen a las de `ciudad`. Todas las skills lo leen antes de escribir nada.

## Formatos

### bandeja.md
Una línea por cosa, la más nueva arriba:
```
- [ ] 2026-12-18 · <proyecto o «sin proyecto»> · <tipo> · <cabeza>/<dónde>/<tiempo> · <qué> · (fuente: <de dónde>)
```
Tipos: `tarea` · `idea` · `decisión` · `debo` · `me deben` · `pregunta`. Al hacerla: `- [x]`.

### compromisos.md
```
## Debo
- [ ] <qué> · a <quién> · para <fecha> · (fuente)
## Me deben
- [ ] <qué> · de <quién> · desde <fecha> · (fuente)
```

### proyectos/<proyecto>/estado.md
```
# <Nombre del proyecto>
- Edificio: <id> · Estado: activo | en pausa | futuro
## Hecho
## Pendiente
## Siguiente paso
## Decisiones (fecha · qué · fuente)
```

### personas/<nombre>.md
```
# <Nombre> · <rol o equipo>
- Idioma conmigo: <castellano | catalán | inglés | …> · (fuente)
- Cómo prefiere que le escriba: <Slack, correo, corto…>
## Temas pendientes
- [ ] <qué> · <debo yo | me debe> · <proyecto> · (fuente: reunión <título> <fecha>)
## Historial (una línea por reunión)
- <fecha> · <reunión> · <lo importante en una línea>
```
Solo lo de trabajo. Nunca evaluaciones, salud, salarios ni lo que te contaron en privado.

### casa/datos.js (la casa visual)
La página `casa/casa.html` lee `datos.js`. **Los `.md` son la fuente de verdad**: `datos.js` se rehace entero a
partir de ellos cada vez que una skill cambia algo (parte, apuntar, después de reunión, cierre). Nunca al revés.
Ejemplo completo y que funciona (personas inventadas): `plantilla/datos.js`. Ábrelo con `plantilla/casa.html`.

```
window.CASA={
 idioma:'es',                       // ca · es · eu · it · en · pt · es-419 (textos de la página en ese idioma)
 actualizado:'2026-12-18T07:58',    // AAAA-MM-DDTHH:MM, hora local. Arriba sale «Actualizado 7:58»,
                                    // o «Actualizado 17/12 23:45» en rojo si no es de hoy
 modo:'piloto',                     // solo en casas montadas a mano (sin plugin): arriba «Montada el 18/12» sin rojo
                                    // y la agenda vacía dice que llegará con el primer parte. El parte lo QUITA.
 persona:{nombre:'Nombre Apellido', rol:'Customer Success Manager', avatar:'avatar-3',   // o avatar-<id> si tiene uno propio
          edificios:['cs'], equipos:['producto','learning'],                             // ids de plaza/ciudad.md
          vista:'isla'},                                     // 'isla' (por defecto) o 'sobria' (sin mapa); el botón de arriba la cambia
 parte:{fecha:'AAAA-MM-DD', puntos:[                 // «Lo importante»: máx. 5, lo más urgente arriba, ≤ 90 caracteres
   {ic:'🫵', t:'Antes de las 12: manda el plan de formación', id:'t1'},   // 🫵 = te toca a ti · ⏳ = esperas a otro
   {ic:'⏳', t:'Learning te debe el material desde hace 4 días', id:'t5'}]},
   // id = la tarea a la que lleva al tocarlo (selecciona la casa y la pestaña, baja a la tarjeta y la resalta).
   // La página añade sola lo de «debo» (vence hoy o atrasado) y «me deben» (≥ 3 días) de personas[] hasta llegar a 5,
   // sin repetir lo que ya está en el parte. Cuando marcas una tarea como hecha, su punto se esconde.
 calendarios:[{id:'trabajo', n:'Trabajo', color:'#2f7fd6'}],
 agenda:[{fecha:'AAAA-MM-DD', ini:'09:00', fin:'09:30', t:'Título', cal:'trabajo',   // solo hoy (o mañana si ya acabó el día)
   link:'https://www.google.com/calendar/event?eid=…',   // htmlLink del evento: el título lo abre en Google Calendar
   meet:'https://meet.google.com/…',                     // 🎥 si tiene videollamada
   notas:'https://docs.google.com/…',                    // 📝 si hay notas en Drive (adjunto del evento o Doc de notas)
   personas:['marc-soler']}],                            // ids de personas[]: etiquetas que abren su ficha
 equipos:[{id:'producto', n:'Producto', casa:'equipo-producto', color:'#e8590c'}],   // edificios del mapa (2–5)
 proyectos:[{id:'montseny', n:'Escuela Montseny', casa:'casa-escuela', color:'#e8590c',
   estado:'activo'|'obras', sig:'Siguiente paso en una frase'}],
 tareas:[{id:'t1', p:'<id proyecto>', tipo:'decidir'|'hacer'|'ok'|'marcha'|'hecho', t:'Verbo + qué',
   equipo:'learning',                  // opcional: sale también al tocar ese equipo en el mapa
   det:'detalle corto', donde:'movil'|'ordenador'|'coche', cabeza:'rapida'|'pensar', tiempo:'2 min'|'15 min'|'1 h+',
   fecha:'jueves', quien:'Nombre', enlace:'https://…', donde_abrir:'Doc'|'Gmail'|'Hoja'…,
   opciones:['…','…']}],               // en «decidir»: cada opción es un botón; al tocarla queda apuntada y la próxima ronda la hace
 slack:'innovamatespacio',             // subdominio de Slack para los enlaces a personas
 personas:[{id:'nombre-apellido', n:'Nombre Apellido', rol:'…', equipo:'learning',   // equipo: texto o lista
   ficha:'personas/<id>.md', prefiere:'slack'|'mail'|'wa'|'tel',
   slack:'U…', mail:'…', wa:'+34…', tel:'…',                  // solo los que haya, con fuente; nunca inventados
   debes:[{t:'qué', fecha:'AAAA-MM-DD', tarea:'t7'}],         // de compromisos.md; tarea = id de su tarjeta si la hay
   teDebe:[{t:'qué', fecha:'AAAA-MM-DD', tarea:'t6'}]}],
 diario:[{dia:'Jueves 18-dic', resumen:'…'}], archivo:['…']
};
```
- **Textos** en el idioma de su ciudad, cortos, en segunda persona y con verbo («Revisa…», «Decide…»).
- **Tipos de tarea:** `decidir` (lleva `opciones` 1-2-3; si se puede reducir a elegir, déjala en móvil · 2 min),
  `hacer`, `ok` (Claude ya lo tiene hecho; falta su visto bueno), `marcha` (en curso o esperando a otros),
  `hecho` (últimos 3 días).
- **El mapa** se dibuja solo: su casa en el centro, los proyectos en un anillo y los equipos más fuera, en los huecos
  entre proyectos, todo unido por caminos. Bolita roja = tareas que esperan algo de la persona (sin bolita si es 0).
- **Casas de proyecto** (`plantilla/img/*.webp`, fondo transparente): `casa-tienda` (producto, tienda, catálogo) ·
  `casa-imprenta` (materiales, producción) · `casa-ayuntamiento` (dirección, iniciativas transversales) ·
  `casa-estudio` (diseño, ilustración, marca) · `casa-escuela` (escuelas, formación, aula) · `casa-oficina` (por
  defecto) · `casa-taller` (tech, herramientas) · `casa-almacen` (supply, logística) · `casa-laboratorio` (data,
  research) · `casa-obras` (planificado, aún sin empezar).
- **Edificios de equipo** (los mismos para todo el mundo): `equipo-<id>` con el id de `plaza/ciudad.md`
  (`equipo-producto`, `equipo-learning`, `equipo-tech`, `equipo-cs`…). Si falta alguno, `casa-oficina`.
  Planificación de supply usa `equipo-planificacion` (o `equipo-supply` si su gente lo llama «Supply»).
- **Avatares:** `avatar-1` … `avatar-9`. Uno propio (dibujado aparte) va solo en su casa, nunca en la plantilla.
- **Colores:** uno por proyecto y siempre el mismo. El rojo se reserva para avisos.

### Nombres
Carpetas sin espacios ni tildes, en minúsculas con guiones: `escuela-sant-jordi`, `campana-vuelta-al-cole`, `bloque-fracciones-9y`.

### La página de la casa en Claude (una por persona)
La casa se ve en una **página de Claude** (artifact) solo suya: se abre en el ordenador y en el móvil.
Los `.md` siguen siendo la fuente de verdad; la página solo los enseña.
- **Crear (mudanza):** con el conector de artifacts, publica `casa/casa.html` como `index.html`, `casa/datos.js`
  e `img/<nombre>.webp` (solo el avatar, `fondo-isla`, `casa-home`, `casa-obras`, `casa-oficina` y las casas y edificios que use).
  Título: «La ciudad de <nombre>», icono `home`, contrato `0.2.111`. Después, declara la base de datos:
  `capabilities: {db: {rules: [{path: "acciones", read: "admin", write: "admin"}]}}`.
  Apunta en `CLAUDE.md` (o `ciudad.md`): `Página de la casa: <url> · slug <slug> · versión <ciudad-version>`.
- **Actualizar (ronda, parte, apuntar, después de reunión, cierre):** antes, lee la colección `acciones` de la página
  (`db_list`) y pasa a la bandeja lo que la persona marcó (hecho, mañana, no hace falta; lo `elegida`, como dice
  `/ciudad:ronda`). Luego rehaz `casa/datos.js`, mira la versión con
  `get_artifact` y vuelve a publicar `datos.js` (el resto se queda). Da el enlace a la persona.
- **Mejoras para todo el mundo (se ponen solas):** la plantilla lleva `<meta name="ciudad-version" content="X.Y.Z">`.
  Cada vez que actualices la página, compara esa línea de `plantilla/casa.html` (la del plugin, que se actualiza
  solo) con la de `casa/casa.html`. Si la del plugin es más nueva: copia `plantilla/casa.html` a `casa/` y vuelve a
  publicar `index.html` + `datos.js` + las imágenes que use (las de la plantilla pueden haber cambiado). Apunta la
  versión nueva en `CLAUDE.md` y di en una línea «Tu casa se ha puesto al día (versión X.Y.Z)». Nunca toques el
  `datos.js` de otra persona ni copies datos entre casas.
- **Botones de la página** (Hecho, Mañana, No hace falta) se guardan en la colección `acciones` de la página:
  un documento por tarea `{estado: hecho|manana|descartada|elegida, cuando, opcion?}`. Las opciones de «Te toca
  decidir» son botones: al tocar una, se guarda `elegida` con su `opcion` y la tarjeta pasa a «En marcha» («Claude
  lo hace en tu próxima ronda»). Los recoge la **ronda** (`/ciudad:ronda`) o, si no hay rondas, el parte o el cierre.
- **WhatsApp:** si una persona tiene `wa:'+34…'` (su móvil de empresa), sale el logo de WhatsApp y, en lo que te
  debe, «Recuérdaselo» con el mensaje ya escrito (`wa.me`): la persona pulsa enviar. Claude nunca envía WhatsApp.
- Los popups se cierran al tocar fuera (o con Esc).
- Nunca la compartas con nadie: es privada. Si no hay conector de artifacts, abre `casa/casa.html` en local.
