---
name: apuntar
description: Apunta cualquier cosa que se le ocurra a la persona (tarea, idea, decisión, algo que debe o le deben, una pregunta), desde cualquier sitio de su ciudad, y la clasifica sola, por proyecto y con etiquetas de cabeza, dónde y tiempo, en su bandeja de la ciudad de brains. Si está dentro de un proyecto, va a ese proyecto. Úsala cuando diga "apunta", "apúntalo", "que no se me olvide", "apunta-ho", "idea:", "recuérdame", "/ciudad:apuntar".
---

# Apuntar (se clasifica sola)

La persona suelta algo, a veces a medias o dictado. Tú lo guardas bien clasificado **sin hacer preguntas**, salvo
que no puedas saber a qué se refiere en absoluto.

Lee `../../plaza/casa.md` (formatos) y, si existe, el `CLAUDE.md` de la carpeta (sus proyectos y edificio).
Si la carpeta tiene un `ciudad.md` (modo convivencia), apunta donde diga ese mapa que va su bandeja; si no lo dice,
usa `bandeja.md` en la raíz y créalo si no existe.

## Dónde está la persona
Apuntar funciona desde cualquier sitio de su ciudad, no solo desde su casa:
- Si la sesión está **dentro de la carpeta de un proyecto** (o de un proyecto que `ciudad.md` mapea a una carpeta),
  ese es el proyecto por defecto. Busca hacia arriba el `CLAUDE.md` o `ciudad.md` de su casa para saber dónde está
  la bandeja.
- Si en esta conversación ya se está trabajando en un proyecto, ese es el proyecto por defecto.
- Si no encuentras su casa (ni `CLAUDE.md` de la ciudad ni `ciudad.md`), guarda en `~/Documents/ciudad/bandeja.md`
  y dilo en una línea.

## Clasificar
Para cada cosa (puede haber varias en un mismo mensaje: sepáralas):
1. **Proyecto:** el proyecto por defecto (ver arriba) salvo que el texto hable claramente de otro; si no hay, el
   de su lista que encaje por nombre, escuela, persona o tema. Si no encaja ninguno: `sin proyecto`.
2. **Tipo:** `tarea` · `idea` · `decisión` · `debo` · `me deben` · `pregunta`.
3. **Cabeza:** `rápida` o `pensar` (pensar = redactar algo largo, decidir, diseñar, preparar una presentación).
4. **Dónde:** `móvil` (contestar, llamar, aprobar) · `ordenador` (documentos, diseño, datos) · `coche` (se puede
   hacer hablando: llamar, dictar un resumen, pensar en voz alta).
5. **Tiempo:** `2 min` · `15 min` · `1 h+`.
6. **Fecha:** si dice cuándo («el jueves», «antes del 20»), conviértela a `AAAA-MM-DD`.

## Guardar
- Añade la línea arriba del todo en la bandeja con el formato de `casa.md`. Fuente: `apuntado por ti`.
- `debo` / `me deben` → además en `compromisos.md` y, si nombra a alguien, en los temas pendientes de su ficha
  (`personas/<nombre>.md`).
- Si estás dentro de un proyecto, añade también la línea a la sección Pendiente de su `estado.md`.
- `decisión` sobre un proyecto → además en `proyectos/<proyecto>/estado.md`, sección Decisiones.
- Si es `pensar` y tiene fecha o es de prioridad alta, **propón** reservar un hueco en el calendario (conector
  Google Calendar): busca un hueco libre antes de la fecha y pregunta «¿Te reservo el jueves de 9:30 a 10:30?».
  Solo crea el evento con su «sí».

## Responder
Una línea por cosa apuntada, así: `✓ Escuela Sant Jordi · tarea · pensar/ordenador/1 h+ · para el 20-dic`.
Si dudaste en algo (proyecto o fecha), dilo en la misma línea con «¿?» para que lo corrija si quiere.
No repitas el texto entero ni des explicaciones.

## La casa visual
Si la casa tiene página en Claude (o `casa/datos.js`), rehaz `datos.js` al final y actualiza la página como
dice «La página de la casa en Claude» en `../../plaza/casa.md`. Escribe siempre en el idioma de su ciudad.
