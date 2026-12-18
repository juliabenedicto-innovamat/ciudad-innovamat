# Ciudad de brains · piloto

Plugin de Claude para el piloto de la ciudad de brains de Innovamat.

## Instalar (pestaña Code de la app de Claude)
1. Escribe: `/plugin marketplace add juliabenedicto-innovamat/ciudad-innovamat`
2. Escribe: `/plugin install ciudad@ciudad-innovamat`
3. Abre una sesión en una carpeta vacía (por ejemplo `Documentos/ciudad`) y escribe: `/ciudad:mudanza`
4. **Que se actualice solo** (importante: viene apagado): escribe `/plugin`, ve a la pestaña **Marketplaces**,
   elige `ciudad-innovamat` y activa **auto-update**. En Cowork: Personalizar → Plugins → el marketplace →
   **Sync automatically**. Así te llegan las mejoras sin hacer nada; tu casa se pone al día en el siguiente
   `/ciudad:parte`.

## Ver una casa de ejemplo
Abre `plugins/ciudad/plantilla/casa.html` en el navegador: sale la casa de «Nora Puig» (personas y proyectos
inventados). Es la misma página que tendrás tú, con tus datos.

## Skills
- `/ciudad:mudanza` — te ordena lo que ya tienes y te monta tu casa (una hora, una ronda de preguntas)
- `/ciudad:apuntar <lo que sea>` — se clasifica solo
- `/ciudad:parte` — cada mañana
- `/ciudad:despues-reunion` — al salir de una reunión
- `/ciudad:ronda` — cada hora, sola si quieres: hace lo que elegiste en tu página y la pone al día
- `/ciudad:cierre` — al acabar el día
- `/ciudad:feedback` — cuéntale a Júls qué no te encaja (con captura y dictado)

Reglas de la plaza: `plugins/ciudad/plaza/reglas.md`. Nada se envía, borra ni mueve sin tu «sí».
