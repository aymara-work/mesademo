# Mesa de examen oral integrador · Física I

UTN Facultad Regional San Rafael · Departamento de Materias Básicas

Demostración del circuito de la mesa de examen final oral integrador de Física I con el Banco Oficial de Tarjetas de Evaluación Oral Integradora (53 tarjetas).

## Circuito

1. **Inscripción y sorteo.** El estudiante se inscribe a la mesa hasta 72 horas antes del examen. El sistema sortea dos tarjetas de ejes distintos.
2. **Elección.** El estudiante elige una tarjeta. La elección queda registrada con fecha y hora y no se puede modificar.
3. **Preparación.** El estudiante accede a la situación física, las preguntas guía, un instructivo de preparación y los prompts para NotebookLM y ChatGPT (modo voz). La pregunta integradora queda reservada al tribunal.
4. **Mesa oral.** Cada profesor del tribunal (mínimo dos) califica con la rúbrica institucional: comprensión conceptual (4), modelización física (3), integración temática (2) y comunicación técnica (1).
5. **Registro.** El sistema consolida las calificaciones y propone la nota (parte entera del promedio del tribunal). El tribunal asienta la nota definitiva, que se registra en la Ficha Individual FI-F1-01 y en el acta de la mesa. Ambas se descargan para imprimir; el acta, también en CSV.

## Vistas

| Dirección | Uso |
|---|---|
| `#estudiante` | Inscripción, sorteo, elección y preparación |
| `#tribunal` | Creación de mesas, calificación por profesor y asiento en acta |
| `#acta` | Acta de la mesa, descarga para imprimir y CSV |

## Archivos

- `index.html`: la aplicación completa (HTML, estilos y lógica).
- `cards.js`: el banco de 53 tarjetas, ejes, familias y rúbrica. Las modificaciones de contenido se hacen en este archivo.

## Alcance de esta versión

- Es un sitio estático: las inscripciones y calificaciones se guardan en el navegador de quien lo usa (`localStorage`). Sirve para demostrar el circuito completo en un mismo equipo.
- No tiene autenticación. En la implementación institucional, la identidad del estudiante y de los profesores la provee el usuario de Moodle de la Facultad, y los registros se guardan en una base compartida.
- La nota mínima de aprobación se configura por mesa (6 por defecto) hasta que la fije el reglamento.
