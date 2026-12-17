---
name: despues-reunion
description: Al salir de una reunión de Innovamat, busca la nota más reciente (Wispr, Gemini u otra IA que toma notas, o lo que cuente la persona), pone al día la ficha de cada persona que estaba (idioma y temas pendientes), saca lo que debe cada uno, propone calendarizar lo que tiene fecha y deja en el proyecto el contexto que importa y las acciones nuevas. Úsala cuando diga "acabo de salir de una reunión", "apunta la reunión", "después de la reunión", "després de la reunió", "/ciudad:despues-reunion".
---

# Después de una reunión

Lee `../../plaza/reglas.md`, `../../plaza/casa.md` y el `CLAUDE.md` (o `ciudad.md`) de la carpeta. En modo
convivencia, `ciudad.md` dice dónde están sus fichas de personas, su bandeja y sus estados: escribe ahí.

## 1 · La nota más reciente (sin preguntar)
Busca, en este orden, la nota de la reunión que **acaba de terminar** (la última del calendario que ya ha acabado,
o la que diga la persona):
1. Lo que la persona pegue o cuente (puede ser dictado).
2. **Wispr Flow**, si tiene el conector: la nota más reciente.
3. **Notas de Gemini** u otra IA que toma notas, en Drive o en el correo: el documento de esa reunión de hoy.
Dile en una línea qué nota has cogido («Cojo la nota de Wispr de "Visita a la escuela Montseny", 11:00–11:45»). Si hay
dudas entre dos, pregunta cuál.
Antes de seguir, comprueba que la reunión no esté ya apuntada (busca `(fuente: reunión <título> <fecha>)` en la
bandeja, los estados y las fichas). Si ya está, dilo y para.

## 2 · Las personas que estaban
Para cada asistente (del calendario o de la nota), menos ella misma:
- Abre su ficha en `personas/<nombre>.md` (o donde diga `ciudad.md`). Si no existe, prepárala con la plantilla
  de `casa.md`.
- Mira **en qué idioma le habla** (si la ficha no lo dice, dedúcelo de la reunión o de sus mensajes y márcalo
  con «¿?») y **qué temas tenían pendientes**: así sabes si en la reunión se cerró alguno.

## 3 · Sacar lo importante
De la nota, solo esto (nunca copies la transcripción; lo dudoso, con «¿?»):
- **Decisiones**, con su porqué.
- **Lo que debe ella** y **lo que le tienen que entregar**, por persona y con fecha si se dijo.
- **Qué tiene fecha** y convendría poner en el calendario (entregas, siguiente reunión, un hueco para pensar).
- **Contexto que sigue importando** para el proyecto (1–3 frases: qué cambió, por qué, qué queda abierto).
- **Acciones nuevas** que salen de todo lo anterior, ya etiquetadas (cabeza/dónde/tiempo).

## 4 · Enseñarlo y guardar con su «sí»
Muestra, corto y en este orden:
1. Una tabla: qué · tipo · quién · proyecto · etiquetas · fecha.
2. **Fichas:** qué añades o cierras en la ficha de cada persona (temas pendientes y una línea de historial).
3. **¿Al calendario?:** lo que propones calendarizar, con día y hora concretos tras mirar sus huecos.
4. **Contexto para el proyecto:** las frases que irán a su `estado.md`.
Pregunta una sola vez: «¿Lo guardo todo así? Puedes quitar o cambiar lo que quieras.» Con su «sí»:
- Decisiones y contexto → `proyectos/<proyecto>/estado.md` (Decisiones y Siguiente paso), con
  `(fuente: reunión <título> <fecha>)`.
- Debo / me deben → `compromisos.md` y en la ficha de cada persona.
- Acciones e ideas → la bandeja.
- Calendario → crea los eventos **solo los que haya aceptado** (conector Google Calendar), sin invitar a nadie
  si no lo pide.
- Si la reunión es de un proyecto que no existe y parece nuevo, propón crearlo.

## 5 · Cierre
- Si sale un correo o mensaje de seguimiento, ofrece un **borrador** en el **idioma de cada persona** (nunca
  enviar).
- Si sale un aprendizaje útil para su equipo (proceso, criterio, plantilla), proponlo en una línea como «mejora
  para tu edificio», tras comprobar la lista «qué sube y qué no» de `reglas.md`. En el piloto se guarda en la
  bandeja como `idea · para el equipo`.
- Termina con una línea: qué has guardado y dónde.

## La casa visual
Si la casa tiene página en Claude (o `casa/datos.js`), rehaz `datos.js` al final y actualiza la página como
dice «La página de la casa en Claude» en `../../plaza/casa.md`. Escribe siempre en el idioma de su ciudad.
