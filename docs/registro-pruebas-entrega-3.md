# Registro de pruebas · Entrega 3

## Prototipo de Figma

| Sesión requerida | Referencia | Registro disponible |
| --- | --- | --- |
| Recorrido cruzado del 19/11/2026 | [E3MA-88](https://equipo3-agiles.atlassian.net/browse/E3MA-88) | Pendiente de incorporar el registro original |
| Primera sesión externa con el prototipo | [E3MA-89](https://equipo3-agiles.atlassian.net/browse/E3MA-89) | Pendiente de incorporar el registro original |
| Segunda sesión externa con el prototipo | [E3MA-89](https://equipo3-agiles.atlassian.net/browse/E3MA-89) | Pendiente de incorporar el registro original |

| Problema observado | Pantalla | Severidad | Corrección | Estado | Evidencia |
| --- | --- | --- | --- | --- | --- |
| Pendiente de transcribir los problemas documentados en las sesiones | — | — | — | Pendiente de evidencia | [E3MA-90](https://equipo3-agiles.atlassian.net/browse/E3MA-90) |

### Cambios del prototipo comprobados el 10/12

| Ajuste comprobado | Pantalla | Resultado |
| --- | --- | --- |
| Ver el precio antes de abrir la ficha | [B5 · Lista de plazas](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=68-2519) | Hay precios en las filas de calle y parking |
| Pasar directamente al recorrido seleccionado | [C2 · Mapa ruta](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=68-2642) | La pantalla muestra «Mejor ruta seleccionada» y conecta con el final |
| Ofrecer acciones de recuperación | [Sin resultados](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=148-2539), [error](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=148-2556) y [plaza ocupada](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=148-2703) | Las tres pantallas incluyen conexiones para continuar |

### Revisión técnica de los recorridos en Figma · 10/12/2026

| Recorrido comprobado | Resultado |
| --- | --- |
| Consultar desde Inicio o Buscar y abrir la lista | Las acciones llevan al mapa. La lista muestra plazas de calle y de parking con sus tarifas antes de abrir la ficha. |
| Elegir Parking Gran Vía e iniciar la ruta | La ficha enlaza con la ruta seleccionada. «He llegado» abre la confirmación y desde ahí se puede volver al inicio. |
| Recuperar una búsqueda vacía o con error | «Cambiar filtros» abre el filtro y desde ahí se puede volver al mapa. «Reintentar» vuelve al mapa. |
| Elegir una alternativa si una plaza se ocupa | «Ver otra plaza disponible» abre la ficha de Montera, 12, desde la que se puede iniciar su ruta. |

| Problema observado | Pantalla | Severidad | Corrección prevista | Estado | Tarea |
| --- | --- | --- | --- | --- | --- |
| La fila de Parking del Carmen muestra 2,95 €/h, pero abre la ficha de Parking Gran Vía, a 2,50 €/h. | [B5 · Lista de plazas](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=68-2519) → [C1 · Ficha](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=68-2572) | Media | Enlazar la fila a la ficha de Parking del Carmen, conservando su tarifa y su destino al iniciar la ruta. | Pendiente | [E3MA-132](https://equipo3-agiles.atlassian.net/browse/E3MA-132) |

## Sesiones externas con la app

| Sesión requerida | Referencia | Registro disponible |
| --- | --- | --- |
| Primera sesión externa con la app | [E3MA-116](https://equipo3-agiles.atlassian.net/browse/E3MA-116) | Pendiente de incorporar el registro original |
| Segunda sesión externa con la app | [E3MA-116](https://equipo3-agiles.atlassian.net/browse/E3MA-116) | Pendiente de incorporar el registro original |

| Problema observado | Pantalla | Severidad | Corrección | Estado | Evidencia |
| --- | --- | --- | --- | --- | --- |
| Pendiente de transcribir los problemas documentados en las sesiones | — | — | — | Pendiente de evidencia | [E3MA-117](https://equipo3-agiles.atlassian.net/browse/E3MA-117) |

Para registrar cada sesión, indicar fecha, código de participante, versión, tareas realizadas y si las completó sin ayuda, con ayuda o no las completó. En la tabla de problemas, enlazar una nota o captura de la sesión cuando esté disponible. La severidad es grave si bloquea una tarea principal, media si existe una salida y leve si apenas afecta a completar la tarea.

## Sesiones simuladas · Ensayo del guion

Los perfiles y las observaciones siguientes son simulados. Las severidades son orientativas. Los estados de las correcciones proceden de la revisión técnica de `v-E3`. Los registros de las sesiones externas se incorporan en las tablas anteriores.

### Sesión simulada 1 · Buscar y comparar plazas

**Perfil.** Persona que conduce a diario y quiere saber cuánto le costará aparcar cerca de Gran Vía.

**Tarea.** Encontrar una plaza y comparar una opción de calle con un parking antes de abrir la ficha.

**Nota de ensayo.** En la lista, Parking Gran Vía aparece a 2,50 € antes de abrir la ficha. En la búsqueda sin resultados, el radio de 5 minutos deja la lista vacía. Al ampliarlo a 15 minutos aparecen parkings y se conserva el destino. En la sesión con una persona externa conviene observar si decide ampliar el radio por su cuenta y si entiende por qué una búsqueda puede seguir vacía.

| Pantalla | Observación simulada | Severidad | Corrección y estado |
| --- | --- | --- | --- |
| B5 · Lista de plazas | Busca el precio en la lista para decidir qué plaza abrir. | Media | Mostrar el precio en cada fila. Verificado en Figma y en la app web. |
| B2.1 · Sin resultados | Amplía el radio para recuperar opciones sin volver a escribir el destino. Si el mapa sigue vacío, puede interpretar que el filtro no se ha aplicado. | Media | Volver a consultar las plazas al aplicar filtros y mantener el destino. Corregido y verificado en la app. [E3MA-131](https://equipo3-agiles.atlassian.net/browse/E3MA-131) |

### Sesión simulada 2 · Llegar y aparcar

**Perfil.** Persona que aparca ocasionalmente en el centro y quiere seguir una ruta sencilla.

**Tarea.** Elegir una plaza, iniciar la ruta y completar el recorrido si la plaza inicial se ocupa.

**Nota de ensayo.** El recorrido empieza en Parking del Carmen. Al simular la ocupación, la app ofrece otra plaza. Se selecciona Gran Vía, 32, se reanuda el trayecto y se llega a «Has aparcado». En la sesión con una persona externa conviene observar si encuentra por su cuenta la opción de elegir otra plaza y si reconoce el nuevo destino al retomar la ruta.

| Pantalla | Observación simulada | Severidad | Corrección y estado |
| --- | --- | --- | --- |
| C2 · Ruta | Tras elegir la plaza, espera empezar el trayecto directamente. Una selección adicional de ruta le haría dudar sobre qué pulsar. | Leve | Mostrar la ruta ya seleccionada. Verificado en Figma y en la app web. |
| Plaza ocupada | Al perder la plaza inicial, busca una alternativa desde el mismo recorrido. | Grave si impide continuar | Permitir elegir otra plaza y llegar hasta la confirmación. Verificado de principio a fin en la app web. |

## Verificación técnica de la app · 10/12/2026

| Problema reproducido | Pantalla | Severidad | Corrección | Estado | Tarea |
| --- | --- | --- | --- | --- | --- |
| La simulación de búsqueda vacía persistía al aplicar filtros. El mapa solo se recuperaba iniciando otra búsqueda. | B2.1 · Sin resultados y B3 · Filtros | Media | Al aplicar filtros se vuelve a consultar el catálogo para el mismo destino. Se añadió una prueba de regresión. | Corregida y verificada en navegador | [E3MA-131](https://equipo3-agiles.atlassian.net/browse/E3MA-131) |

| Historia | Comprobación | Resultado observado |
| --- | --- | --- |
| E3MA-100 | Inicio → Usar mi ubicación → Mapa → Lista | Aparecieron plazas en la zona simulada y el precio de Parking Gran Vía se leyó en la lista antes de abrir la ficha. |
| E3MA-100 | Simular búsqueda vacía → Cambiar filtros → Parking, 15 minutos → Ver plazas cercanas | Se recuperó el mapa con los parkings libres del mismo destino. Un radio de 5 minutos puede mantener el resultado vacío. |
| E3MA-100 | Simular error de conexión → Reintentar | El mapa volvió a mostrar las plazas sin repetir la búsqueda. |
| E3MA-101 | Parking Gran Vía → ficha → iniciar recorrido → confirmar la llegada | Se mostró la confirmación y, al volver al mapa, el parking ya no aparecía como disponible en esa sesión. |
| E3MA-101 | Parking del Carmen → iniciar recorrido → simular ocupación → elegir otra plaza | Se abrió la ficha de Gran Vía, 32 y se completó el recorrido alternativo hasta «Has aparcado». |

TypeScript, ESLint, exportación web y 25 pruebas automatizadas superadas.
