# Examen final integrador mediante tarjetas · Física I

Universidad Tecnológica Nacional · Departamento de Materias Básicas

Demostración de la propuesta de protocolo de examen final integrador mediante tarjetas en Moodle, aplicada a Física I con el Banco Oficial de Tarjetas (53 tarjetas). Documento para consideración del Consejo Departamental · Versión de trabajo.

## Vistas

| Dirección | Contenido |
|---|---|
| `#protocolo` | Fundamentación completa: objeto, banco, sorteo, coloquio, rúbrica, organización de la mesa, garantías, piloto y tratamiento por el Consejo |
| `#banco` | Alcance temático del banco: situación, temas y resultados de aprendizaje de cada tarjeta, filtrables por eje |
| `#estudiante` | Actividad de sorteo, tema definitivo, horario individual y preparación |
| `#tribunal` | Registro del sorteo, calificación por profesor, contingencias y asiento en acta |
| `#acta` | Acta de la mesa, descarga para imprimir y CSV |

## Circuito

1. **Sorteo.** La actividad se habilita 72 horas antes del examen, en una ventana horaria configurable por mesa. En el primer acceso el sistema asigna una tarjeta al azar.
2. **Tema definitivo.** El estudiante acepta la tarjeta o solicita una segunda de otro eje, y confirma una sola. La elección es irrevocable, salvo incidencia técnica documentada.
3. **Registro.** Se registran identidad, tarjetas asignadas, fecha y hora de cada operación, tarjeta elegida y confirmación. La cátedra consulta el registro antes de la mesa.
4. **Preparación.** El estudiante recibe situación, resultados de aprendizaje, consigna de desarrollo, recursos permitidos, preguntas probables del tribunal, un instructivo y prompts para NotebookLM y ChatGPT (modo voz).
5. **Exposición y coloquio.** 5 minutos de exposición, 5 de coloquio y 2 de registro y deliberación. Horario individual de 12 minutos, en bloques de cinco estudiantes con un descanso de 15 minutos cada dos bloques.
6. **Calificación.** Cada profesor (mínimo dos) califica de 1 a 10: comprensión conceptual (30 %), integración de contenidos (25 %), aplicación de principios (25 %) y argumentación y defensa (20 %). Registra además si formuló la pregunta conceptual y la de integración o modificación de condiciones, y si detectó un error conceptual crítico. Aprobación desde 6.
7. **Acta.** El tribunal asienta la nota definitiva, que se registra en la Ficha Individual FI-F1-01 y en el acta de la mesa.

## Contingencias y garantías

- El tribunal puede anular una asignación por incidencia técnica documentada y habilitar un sorteo supervisado; la anulación queda en el registro con su motivo.
- El estudiante puede solicitar adecuaciones razonables al ingresar; el tribunal las ve antes de la mesa.
- Para demostrar el sorteo fuera de la ventana, la vista del estudiante ofrece un reloj de demostración; los registros generados así quedan marcados como simulados.

## Archivos

- `index.html`: la aplicación completa.
- `cards.js`: banco de tarjetas, ejes y familias. Las modificaciones de contenido se hacen en este archivo.

## Alcance de esta versión

- Sitio estático: los registros se guardan en el navegador de quien lo usa (`localStorage`).
- Sin autenticación. En la implementación institucional, la identidad la provee el usuario de Moodle y los registros se guardan en el Campus Virtual. El cuestionario estándar de Moodle no asegura por sí solo el flujo de dos asignaciones y elección definitiva: requiere validación con el equipo administrador del campus.
