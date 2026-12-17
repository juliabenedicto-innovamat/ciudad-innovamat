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
```
window.CASA={
 idioma:'es',                                  // ca, es, eu, it, en, pt, es-419…
 actualizado:'18-dic 07:58',
 persona:{nombre,rol,avatar:'avatar-3',edificios:[…],equipos:[…]},
 parte:{tipo:'manana'|'cierre',fecha:'AAAA-MM-DD',hora:'07:58',puntos:[{t:'máx. 90 caracteres',p:'<id proyecto>'}]},  // máx. 6, lo más urgente arriba
 calendarios:[{id,n,color}],
 agenda:[{fecha:'AAAA-MM-DD',ini:'09:00',fin:'09:30',t:'título',cal:'<id calendario>'}],     // solo hoy
 proyectos:[{id,n,casa:'casa-tienda',color:'#f08c00',estado:'activo'|'obras',sig:'siguiente paso'}],
 tareas:[{id,p:'<id proyecto>',tipo:'decidir'|'hacer'|'ok'|'marcha'|'hecho',t:'verbo + qué',det,donde:'movil'|'ordenador'|'coche',
          cabeza:'rapida'|'pensar',tiempo:'2 min'|'15 min'|'1 h+',fecha,quien,enlace:'https://…',donde_abrir:'Gmail'|'Doc'…,opciones:['…']}],
 slack:'<subdominio de Slack>',
 personas:[{id:'<nombre-apellido>',n:'Nombre Apellido',rol,ficha:'personas/<id>.md',
   prefiere:'slack'|'mail'|'wa'|'tel', slack:'U…', mail, wa:'+34…', tel,   // solo los que haya
   debes:[{t,fecha:'AAAA-MM-DD'}], teDebe:[{t,fecha}]}],              // de compromisos.md
 diario:[{dia,resumen}], archivo:['…']
// En la agenda, una reunión con personas lleva personas:['<id>'] y la casa enseña el botón
// para abrirle la ficha y «Preparar reunión con Claude». El idioma NO va en la casa: está en la ficha.
// Arriba solo sale lo de debo/me deben con fecha de hoy o atrasado; el resto vive en las tarjetas.
};
```
- **Textos** en el idioma de su ciudad, cortos, en segunda persona y con verbo («Revisa…», «Decide…»).
- **Tipos de tarea:** `decidir` (lleva `opciones` 1-2-3; si se puede reducir a elegir, déjala en móvil · 2 min),
  `hacer`, `ok` (Claude ya lo tiene hecho; falta su visto bueno), `marcha` (en curso o esperando a otros),
  `hecho` (últimos 3 días).
- **Casas** (`plantilla/img/`): `casa-tienda` (producto, tienda, catálogo) · `casa-imprenta` (materiales,
  producción) · `casa-ayuntamiento` (dirección, iniciativas transversales) · `casa-estudio` (diseño, ilustración,
  marca) · `casa-escuela` (escuelas, formación, aula) · `casa-oficina` (por defecto) · `casa-taller` (tech,
  herramientas) · `casa-almacen` (supply, logística) · `casa-laboratorio` (data, research) · `casa-obras` (planificado,
  aún sin empezar).
- **Colores:** uno por proyecto y siempre el mismo. El rojo se reserva para avisos.

### Nombres
Carpetas sin espacios ni tildes, en minúsculas con guiones: `escuela-sant-jordi`, `campana-vuelta-al-cole`, `bloque-fracciones-9y`.

### La página de la casa en Claude (una por persona)
La casa se ve en una **página de Claude** (artifact) solo suya: se abre en el ordenador y en el móvil.
Los `.md` siguen siendo la fuente de verdad; la página solo los enseña.
- **Crear (mudanza):** con el conector de artifacts, publica `casa/casa.html` como `index.html`, `casa/datos.js`
  e `img/*.jpg` (solo el avatar y las casas que use). Título: «La ciudad de <nombre>», icono `home`.
  Después, declara la base de datos: `capabilities: {db: {rules: [{path: "acciones", read: "admin", write: "admin"}]}}`.
  Apunta en `CLAUDE.md` (o `ciudad.md`): `Página de la casa: <url> · slug <slug>`.
- **Actualizar (parte, apuntar, después de reunión, cierre):** rehaz `casa/datos.js`, mira la versión con
  `get_artifact` y vuelve a publicar **solo** `datos.js` (el resto se queda). Da el enlace a la persona.
- **Botones de la página** (Hecho, Mañana, No hace falta) se guardan en la colección `acciones` de la página:
  un documento por tarea `{estado: hecho|manana|descartada, cuando}`. Los recoge el cierre.
- Nunca la compartas con nadie: es privada. Si no hay conector de artifacts, abre `casa/casa.html` en local.

