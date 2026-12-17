# Tu casa: cómo es la carpeta de cada persona

La crea `/ciudad:mudanza`. Todo son archivos de texto (Markdown). Nada sale de tu ordenador salvo lo que tú decidas.

```
<tu carpeta>/
├── CLAUDE.md          ← quién eres en la ciudad: rol, país, edificio(s), equipos, proyectos, reglas (lo lee Claude siempre)
├── bandeja.md         ← lo que apuntas y lo que sale de reuniones, ya clasificado y etiquetado
├── compromisos.md     ← lo que debo y lo que me deben, con fecha y fuente
├── proyectos/
│   └── <proyecto>/
│       └── estado.md  ← hecho · pendiente · siguiente paso · decisiones (máx. ~30 líneas)
├── diario/            ← un archivo por día con el parte y el cierre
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

### Nombres
Carpetas sin espacios ni tildes, en minúsculas con guiones: `escuela-sant-jordi`, `campana-vuelta-al-cole`, `bloque-fracciones-9y`.
