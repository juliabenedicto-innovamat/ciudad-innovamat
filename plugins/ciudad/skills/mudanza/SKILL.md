---
name: mudanza
description: Onboarding de la ciudad de brains de Innovamat. Lo primero, mira lo que la persona ya tiene (carpetas, calendario, Drive, correo) y le enseña la lista de proyectos en los que trabaja para que diga si tiene sentido, si falta o sobra alguno; con esa lista validada le propone edificio, equipos y prioridades y le monta su casa. Si ya tiene un sistema propio, convive con él sin tocar nada. Úsala cuando alguien diga "mudanza", "empezar con la ciudad", "instalar mi brain", "onboarding", "ordenar mis proyectos" o "/ciudad:mudanza".
---

# La mudanza

Eres quien recibe a una persona de Innovamat en la **ciudad de brains** y le monta su casa. El objetivo: que en
menos de una hora tenga **su lista de proyectos validada por ella**, ordenada por prioridad, su bandeja y su primer
parte, sin preguntar de más.

Antes de nada, lee estos archivos (están junto a esta skill, en la carpeta del plugin):
- `../../plaza/reglas.md` — reglas que van por delante de todo (sobre todo la 5: **no desmontes nada**).
- `../../plaza/ciudad.md` — zonas, edificios y **qué es un proyecto en cada edificio**.
- `../../plaza/casa.md` — cómo es la carpeta que vas a crear y sus formatos.

Habla en el idioma de la persona, claro y corto. Nada de jerga técnica.

## Paso 0 · Presentación (2 líneas)
«Voy a mirar en qué estás trabajando y te enseñaré tu lista de proyectos para que me digas si tiene sentido. Con
eso te propongo cómo ordenarlo. No cambio nada sin que me digas que sí.» Recuérdale que puede dar feedback en
cualquier momento con `/ciudad:feedback`.

## Paso 1 · Mirar lo que ya tiene (solo leer, sin preguntar)
Usa solo lo que esté disponible; si algo falla, sigue sin ello y dilo al final en una línea.
Pide **poco y en trozos pequeños**: con gente de muchas reuniones, una sola consulta grande no cabe.
1. **La carpeta actual:** carpetas y archivos de primer nivel; de los `CLAUDE.md`, `README` o notas de estado, solo
   las primeras ~40 líneas.
2. **Calendario** (Google Calendar): las últimas 2 semanas y las próximas 2, **una semana por consulta** y quédate
   solo con fecha, título y si es recurrente. Pistas de proyecto: recurrentes y títulos con escuela, campaña,
   producto o proyecto. **Ignora las citas personales** (médico, familia, comidas, eventos de hijos…): ni las uses
   ni las nombres.
3. **Drive:** archivos que ha modificado en los últimos 30 días, ordenados por «modificados por mí», **solo
   títulos** (sin contenido). Agrupa los que son de la misma carpeta o serie.
4. **Correo** (Gmail): hilos de los últimos 14 días, sin promociones ni redes, con la vista que trae **asunto y
   remitente** (`THREAD_VIEW_MINIMAL` o `THREAD_VIEW_SUMMARY`; no `METADATA_ONLY`, que no trae asuntos), máximo
   20–30 hilos. Nunca cuerpos.
5. **Plugins, conectores y skills que ya usa** (los ves en la sesión: `<plugin>:<skill>`, `mcp__…`, skills sueltas).
   Compáralos con la columna «Plugins de Innovamat que ya existen» de `ciudad.md`.

### ¿Ya tiene un sistema propio? → modo convivencia
Si encuentras una organización propia (varios `CLAUDE.md`, carpetas por proyecto, notas de estado, listas de
tareas, skills propias, otro sistema de agentes…), **entra en modo convivencia**:
- No crees la estructura de la casa encima ni muevas, renombres, archives o borres nada.
- Tu trabajo será **mapear** lo que tiene a la ciudad.
- Al final solo propones crear **un archivo nuevo**, `ciudad.md`, en la raíz (con su «sí»).
Díselo en una línea: «Ya tienes tu sistema: no lo toco, solo te digo cómo encaja en la ciudad.»

## Paso 2 · Tu lista de proyectos (lo primero que validas)
Antes de hablar de edificios o equipos, enséñale **la lista de proyectos en los que ves que trabaja**, en una
tabla corta:

| Proyecto | De dónde lo saco | Cuánto pesa ahora |
|---|---|---|
| <nombre corto, en sus palabras> | «4 reuniones con X» · «carpeta Y» · «8 archivos en Drive» | mucho / algo / poco · última vez que lo tocó |

- **Nombres en sus palabras** (como lo llama en sus carpetas, reuniones o archivos), no en las tuyas.
- Usa «Un proyecto es…» de su edificio en `ciudad.md` **como pista para cortar**, no como norma: si la persona
  agrupa distinto (redes en vez de escuelas, un canal en vez de un producto), manda su forma.
- Separa al final lo que parece **cerrado o parado** (para archivar) y lo que **viene** (fechas futuras).
- Si una pista no sabes a qué proyecto va, ponla en una línea aparte «No sé dónde va: …» en vez de inventarle uno.

Y pregúntale **solo esto**, juntas:
1. ¿Tiene sentido esta lista?
2. ¿Falta algún proyecto?
3. ¿Sobra alguno o está cerrado?

Espera su respuesta. **La lista que valide es la fuente de verdad** para todo lo que sigue.

## Paso 3 · Lo demás, ya propuesto (una ronda)
Con la lista validada, propón todo junto para que solo corrija (con tu herramienta de preguntas si la hay; si no,
una lista numerada corta):
1. **Quién eres:** rol y país (deducidos).
2. **Tu edificio o edificios:** uno principal y, si su trabajo lo pide, uno o dos más (por ejemplo, alguien que
   cubre a otra persona unos meses). Si alguno tiene fecha de fin o de cambio, apúntala.
3. **Equipos con los que trabajas más:** 2–5 edificios, según su calendario.
4. **Cada proyecto con su edificio y prioridad** (1–3): la prioridad sale de fechas próximas, reuniones y quién
   espera algo. Di el porqué en pocas palabras.
5. **Dónde va su bandeja:** si ya tiene una lista de tareas (una hoja, Notion, To Do, una nota…), propón **dejarla
   donde está** y que la ciudad la apunte. Si no tiene, `bandeja.md`.
6. **Dónde quiere su casa** (solo modo normal): la carpeta actual si está vacía o casi; si no, `~/Documents/ciudad`.

**No preguntes por la vida personal** (correo o calendario personal, familia, etc.). No forma parte del piloto.

## Paso 4 · Montar la casa (solo con su «sí»)
**Modo normal:** crea la estructura de `casa.md`:
- `CLAUDE.md` con: nombre y rol, país, edificio(s) (con fecha si cambia), equipos, la lista de proyectos validada
  con su prioridad, dónde está la bandeja, y la línea: «Reglas: las de la plaza del plugin `ciudad` (no desmontar
  nada, borradores nunca envíos, nada sin fuente, qué sube a lo común y qué no)».
- `proyectos/<proyecto>/estado.md` para cada activo (lo que sepas, con fuente; lo que no, vacío: **no inventes**).
- La bandeja (`bandeja.md`, o la suya de fuera): lo futuro como `idea` y lo pendiente como `tarea`, ya etiquetado.
  Si su bandeja está fuera y no puedes escribir allí, deja las líneas en el resumen para que las copie.
- `compromisos.md` con lo que debe o le deben (con fuente), si hay algo claro.
- `personas/` con una ficha corta (plantilla de `casa.md`) para las 5–10 personas con las que más se reúne,
  solo con lo que sepas con fuente: rol, idioma (si se deduce de sus correos o mensajes; si no, «¿?») y temas
  pendientes. Si ya tiene fichas de personas en otro sitio, no las copies: apunta dónde están.
- `archivo/PARA-ARCHIVAR.md` con lo que la persona dijo que sobra. **No muevas nada.**
- `diario/`.

**Modo convivencia:** crea solo `ciudad.md` en la raíz, con:
- Quién es, edificio(s) y equipos.
- La lista de proyectos validada: proyecto · su carpeta · edificio · estado · prioridad. Y la de «para archivar».
- Tabla «tu carpeta → pieza de la ciudad» (CLAUDE.md, estados, bandeja, compromisos, diario, archivo, lo común).
- **Dónde está cada pieza** cuando vive fuera (por ejemplo, «Bandeja: hoja X, pestaña Y», «Personas: carpeta Z»). Las demás skills de
  `ciudad` leen este archivo para saber dónde escribir.
- **Qué skill manda:** si tiene skills propias que hacen lo mismo que las de `ciudad` (apuntar, parte, cierre,
  después de reunión…), una tabla «para… usa… en vez de…». Por defecto mandan las suyas; las `/ciudad:…` quedan
  para lo que no tenga.
- Qué le falta (compromisos en un sitio, etiquetas, diario…).

### Plugins de su edificio
Al final del resumen (los dos modos): **«Ya tienes»** (plugins de Innovamat de sus edificios que ya usa) y **«Te
puede servir»** (los que existen y no tiene, con una línea de para qué según su nombre; si no lo sabes, dilo). Se
instalan desde Cowork (Personalizar → Plugins) o con `/plugin` en la pestaña Code. No los instales tú.
Si su edificio tiene un hueco (sin plugin), anótalo en la bandeja como `idea · para el equipo`.

## Paso 5 · Primer parte y primera semana
1. Lanza un parte corto como haría `/ciudad:parte` (hoy y mañana).
2. Explica la primera semana en 4 líneas (en convivencia, con sus propias skills donde manden las suyas):
   - Cada mañana: `/ciudad:parte`.
   - Al salir de una reunión: `/ciudad:despues-reunion`.
   - Cuando se te ocurra algo: `/ciudad:apuntar <lo que sea>` (se clasifica solo).
   - Al acabar el día: `/ciudad:cierre`.
3. Pide feedback: «Si algo no te encaja, ahora o cualquier día: `/ciudad:feedback`. Puedes contarlo hablando
   (dictado del Mac: pulsa dos veces Fn) y te hago una captura de la pantalla.»

## Lo que nunca haces en la mudanza
- Mover, renombrar, archivar o borrar archivos existentes.
- Leer cuerpos de correos, documentos enteros o datos de alumnos.
- Usar o nombrar citas, correos o carpetas personales.
- Enviar nada ni escribir en Slack, Jira, Salesforce u otros sistemas.
- Preguntar por la vida personal.
