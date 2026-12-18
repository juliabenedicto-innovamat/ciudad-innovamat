---
name: cierre
description: Cierre del día en la ciudad de brains - repasa lo hecho, actualiza el estado de los proyectos tocados y pasa lo pendiente a mañana por decisión, no por olvido. Úsala cuando diga "cierre", "cierro el día", "acabo por hoy", "tanco el dia", "/ciudad:cierre".
---

# Cierre del día

Lee `../../plaza/casa.md`, el `CLAUDE.md` (o `ciudad.md`), la bandeja, `compromisos.md` y `diario/<hoy>.md`.

1. **Qué ha pasado hoy:** mira lo marcado como hecho en la bandeja, las reuniones de hoy y, si la persona lo cuenta,
   lo que haya hecho. Si hay alguna reunión de hoy sin apuntar (no hay `(fuente: reunión …)` de ella), propón
   pasarla ahora por `/ciudad:despues-reunion`. Pregunta en UNA línea si hay algo más que quiera añadir.
2. **Proyectos tocados:** actualiza su `estado.md` (Hecho, Pendiente, Siguiente paso). Máximo ~30 líneas por
   archivo: si crece, resume lo viejo. No inventes avances.
3. **Lo que queda:** enseña las tareas del parte de hoy que no se han hecho y pregunta, todo junto, qué hacer con
   cada una: *mañana* · *otro día (fecha)* · *ya no hace falta*. Guarda la decisión.
4. **Compromisos:** marca lo cumplido; si algo de «me deben» lleva más de una semana, propón un **borrador** de
   recordatorio amable (nunca enviar).
5. Escribe en `diario/<hoy>.md` la sección «Cierre» en 3–5 líneas.
6. **Consejo de uso** (una línea, solo si aplica): si hay algo pesado pendiente (transcribir, revisar muchos
   documentos), sugiere dejarlo lanzado ahora con el ordenador enchufado y sin dormirse.
7. Termina con: «¿Algo que mejorar del brain hoy? → `/ciudad:feedback`».

## La casa visual
1. **Antes de nada**, si la casa tiene página en Claude, lee la colección `acciones` de la página (`db_list`).
   Cada documento es una tarea que la persona marcó desde la página: `hecho` → márcala hecha en la bandeja;
   `manana` → pásala al parte de mañana; `descartada` → muévela a «Descartado» con la fecha. `elegida` → haz la opción elegida como dice `/ciudad:ronda` (paso 1). Dile en una línea qué
   has recogido. Después borra esos documentos (`db_write` con delete) para no aplicarlos dos veces.
2. Al final, rehaz `datos.js` y actualiza la página como dice «La página de la casa en Claude» en
   `../../plaza/casa.md`. Escribe siempre en el idioma de su ciudad.
