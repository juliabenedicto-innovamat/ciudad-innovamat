---
name: feedback
description: Manda feedback del piloto de la ciudad de brains a Júls - hace una captura de pantalla de donde está la persona, recoge lo que quiere decir (escrito o dictado) y lo guarda en la hoja de feedback del piloto. Úsala cuando diga "feedback", "esto no me gusta", "esto no funciona", "quiero comentar algo", "/ciudad:feedback".
allowed-tools: Bash(screencapture:*) Bash(mkdir:*) Bash(shasum:*) Bash(date:*) Bash(sips:*)
---

# Feedback del piloto

Que dar feedback cueste 30 segundos. La persona puede hablar en vez de escribir: **dictado del Mac** (pulsar dos
veces la tecla Fn, o la del micrófono) o Wispr Flow si lo tiene.

Destino (propiedad de Júls, compartido con quien hace el piloto):
- Hoja: `1IXejVtUPAUSOUlyUQgy2tHIzbUGYbQBzk58dapjFSfg` (primera pestaña, columnas A–I:
  Fecha · Hora · Quién · Edificio · Dónde estaba · Qué pasa · Tipo · Captura · Estado).
- Carpeta de capturas en Drive: `1l1VIAxvOlbl2iPy5ZYYQHvK4dpRsmDo3`.

## 1 · ¿Qué pasa?
Si ya lo ha dicho al invocar la skill, úsalo. Si no, pregunta en una línea: «Cuéntame qué pasa (puedes dictarlo).
¿Hago captura de la pantalla?». Si dice que no a la captura, sáltate el paso 2.

## 2 · Captura
1. Di: «En 5 segundos hago la captura: pon delante lo que quieres enseñar.»
2. Ejecuta:
   `mkdir -p ~/Documents/ciudad-feedback && screencapture -x -T 5 ~/Documents/ciudad-feedback/$(date +%Y%m%d-%H%M%S).png`
   **Si no puedes ejecutar comandos en su Mac** (por ejemplo en Cowork o en el chat), pídele que haga la captura por su cuenta:
   `Cmd + Ctrl + Shift + 4`, seleccionar la zona y pegarla aquí con `Cmd + V`. Usa esa imagen.
   Si macOS pide permiso de **Grabación de pantalla** para Claude, explícale que lo active en Ajustes del Sistema →
   Privacidad y seguridad → Grabación de pantalla, y que vuelva a lanzar `/ciudad:feedback`. Si falla, sigue sin
   captura.
3. **Enséñale la captura** (ábrela con tu herramienta de leer imágenes) y pregunta: «¿La envío? Puede salir algo
   privado.» Solo sigue con su «sí». Si dice que no, no la subas (tampoco la borres).

## 3 · Ordenar el feedback
Con lo que ha dicho, prepara (sin cambiar su sentido):
- **Dónde estaba:** la skill o el momento (por ejemplo «mudanza, paso 2», «parte de la mañana»).
- **Qué pasa:** su texto, limpio de muletillas, en su idioma.
- **Tipo:** `no funciona` · `no me gusta` · `me falta` · `idea` · `me encanta`.
- **Quién** y **Edificio:** del `CLAUDE.md` o `ciudad.md` de la carpeta; si no están, pregúntale el nombre.

## 4 · Enviar
1. Si hay captura aprobada: súbela a la carpeta de capturas con el conector de Google Drive (`create_file`,
   `contentMimeType: image/png`, `parentId` = la carpeta de arriba, título `AAAA-MM-DD-HHMM-<quién>.png`). Para el
   contenido, usa la referencia de archivo si tu herramienta la admite (`sha256:<hash>:<ruta absoluta>`; el hash con
   `shasum -a 256`). Guarda el enlace que devuelve.
2. Añade una fila a la hoja con el conector de Google Sheets (`append_values`, rango `A:I`, todo como texto):
   fecha `AAAA-MM-DD`, hora `HH:MM`, quién, edificio, dónde estaba, qué pasa, tipo, enlace de la captura (o vacío),
   `nuevo`.
3. Responde: «✓ Enviado a Júls. Gracias.» y nada más.

## Si no se puede enviar
Si no hay conector de Drive o de Sheets, o no tiene permiso en la hoja: guarda el feedback en
`~/Documents/ciudad-feedback/feedback.md` (con la ruta de la captura) y dile: «No he podido enviarlo. Lo he guardado
en tu Mac; mándale a Júls ese archivo por Slack.»
