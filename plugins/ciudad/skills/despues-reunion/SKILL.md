---
name: despues-reunion
description: Al salir de una reunión de Innovamat, coge las notas (Gemini en Drive, Wispr, o lo que cuente la persona hablando) y reparte decisiones, compromisos y tareas en los proyectos que toca, ya etiquetadas. Úsala cuando diga "acabo de salir de una reunión", "apunta la reunión", "después de la reunión", "després de la reunió", "/ciudad:despues-reunion".
---

# Después de una reunión

Lee `../../plaza/reglas.md`, `../../plaza/casa.md` y el `CLAUDE.md` (o `ciudad.md`) de la carpeta.

## 1 · Encontrar las notas (en este orden)
1. Lo que la persona pegue o cuente (puede ser dictado).
2. **Notas de Gemini** en Drive: busca un documento de «Notas de Gemini» / «Notes by Gemini» con el título de la
   reunión de hoy (o la última del calendario).
3. **Wispr Flow**, si tiene el conector: la nota de esa reunión.
Si hay dudas de qué reunión es, mira el calendario y propón la última que ha terminado.
Antes de seguir, comprueba en la bandeja y en los `estado.md` que esa reunión no esté ya apuntada (busca
`(fuente: reunión <título> <fecha>)`). Si ya está, dilo y para.

## 2 · Sacar solo lo importante
- **Decisiones** (qué se decidió y por qué).
- **Compromisos:** lo que **debe** la persona y lo que le **deben** otros, con fecha si se dijo.
- **Tareas** que salen para ella.
- **Ideas** que vale la pena guardar.
No copies la transcripción. Si algo no está claro, márcalo con «¿?» en vez de inventarlo.

## 3 · Repartir (enséñalo antes y guarda con su «sí»)
Muestra una tabla: qué · tipo · proyecto · etiquetas (cabeza/dónde/tiempo) · fecha. Con su «sí»:
- Decisiones → `proyectos/<proyecto>/estado.md` (Decisiones), con `(fuente: reunión <título> <fecha>)`.
- Compromisos → `compromisos.md`. Tareas e ideas → `bandeja.md`.
- Si la reunión afecta a un proyecto que no existe y parece nuevo, propón crearlo (unidad de su edificio).
- Si de la reunión sale un correo de seguimiento, ofrece un **borrador** (nunca enviar).

## 4 · ¿Algo para el equipo?
Si sale un aprendizaje útil para su equipo (un proceso, un criterio, una plantilla), proponlo en una línea como
«mejora para tu edificio» y comprueba antes la lista «qué sube y qué no» de `reglas.md`. Por ahora, en el piloto,
se guarda en `bandeja.md` como `idea` con la etiqueta `para el equipo`.
