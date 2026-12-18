---
name: ronda
description: Ronda de la ciudad de brains (cada hora o cada 30 min, sola) - recoge lo que la persona tocó en su página (opciones elegidas, hecho, mañana, no hace falta), hace lo elegido dentro de las reglas, cierra esas tareas, mira lo nuevo de correo, calendario y Slack y pone al día la casa. Úsala cuando la lance una tarea programada o cuando diga "ronda", "haz una ronda", "fes una ronda", "/ciudad:ronda". También para programarla ("rondas cada hora", "pon las rondas").
---

# Ronda

Corta y silenciosa: unos minutos, sin preguntar nada si no hace falta. Lee `../../plaza/reglas.md`,
`../../plaza/casa.md` y el `CLAUDE.md` (o `ciudad.md`) de la persona.

## 1. Lo que tocó en su página
Lee la colección `acciones` de su página (`db_list`). Por cada documento:
- `elegida` (con `opcion`): eligió una opción de una tarea de «Te toca decidir». **Su clic es su «sí» a esa opción**:
  hazla. Si hacerla es enviar algo (correo, Slack, WhatsApp, publicar, compartir), deja el **borrador** listo y
  pasa la tarea a «Solo falta tu OK» con el enlace al borrador: nunca envíes. Si la opción es apuntar, mover una
  fecha, preparar un documento o pedir algo en un borrador, hazlo y marca la tarea como hecha en la bandeja con
  `(elegido en la página: <opción>)`. Si no se puede hacer sin preguntarle algo, déjala en «Te toca decidir» con
  la pregunta concreta.
- `hecho` → márcala hecha en la bandeja · `manana` → al parte de mañana · `descartada` → «Descartado» con la fecha.
Después borra esos documentos (`db_write` con delete) para no aplicarlos dos veces.

## 2. Lo nuevo desde la última ronda
Solo lo que haya cambiado desde la última ronda (mira la hora en `diario/<hoy>.md`, sección «Rondas»): correos
donde el último mensaje no es suyo, cambios en el calendario de hoy, menciones y mensajes directos de Slack.
Lo que pida algo a la persona → tarea nueva en la bandeja (con `id`, tipo y proyecto). Nada de resumirle todo.

## 3. La casa
Rehaz `casa/datos.js` (quita `modo:'piloto'` si estaba) y actualiza la página como dice «La página de la casa en
Claude» en `casa.md` (versión incluida). Apunta en `diario/<hoy>.md`, sección «Rondas»: `HH:MM · N recogidas ·
M nuevas`. Si la ronda la lanzó una tarea programada, no escribas nada más. Si la pidió la persona, dile en una
línea qué has hecho.

## Programar las rondas (si lo pide)
- **La más simple:** en la app de escritorio de Claude, tarea programada **cada hora** en días laborables (de 8 a
  19), con la carpeta de su casa y la orden `/ciudad:ronda`. Si quiere cada 30 minutos, pídeselo así a Claude en
  el chat de la tarea: el formulario solo llega a cada hora.
- Necesita el Mac despierto y la app abierta: en Ajustes de la app, «Keep computer awake». Con la tapa cerrada se
  duerme igual. Si una ronda se pierde, al despertar hace una de recuperación.
- **Para trabajos largos** (muchas rondas seguidas, transcribir, montar varias cosas): Mac **enchufado y con la
  tapa abierta**, y en la terminal `caffeinate -dimsu -t 43200 &` (12 horas despierto). Díselo en una línea.
- En Claude Code también vale `/loop 30m /ciudad:ronda` (solo mientras esa sesión siga abierta).
