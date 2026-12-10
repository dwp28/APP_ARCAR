# Entrega 3 · App Arcar

Equipo 3 · Sprint Review del 10 de diciembre de 2026

App Arcar permite encontrar plazas cercanas, comparar el precio antes de abrir la ficha y ensayar el recorrido hasta aparcar. La demostración usa un catálogo de Madrid y simula la ubicación, la disponibilidad y el trayecto.

## Enlaces de la entrega

- [Repositorio de App Arcar](https://github.com/dwp28/APP_ARCAR)
- [Versión congelada v-E3](https://github.com/dwp28/APP_ARCAR/tree/v-E3)
- [Instrucciones para ejecutar la aplicación](../README.md#ejecutar-la-app)
- [Prototipo de Figma desde B1 · Inicio](https://www.figma.com/proto/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=68-2291&starting-point-node-id=68%3A2291&scaling=scale-down)
- [Tablero de Jira](https://equipo3-agiles.atlassian.net/jira/software/projects/E3MA/boards/2)
- [Registro de pruebas y correcciones](registro-pruebas-entrega-3.md)

## Sprint 3

El objetivo registrado en Jira es que una persona pueda consultar plazas disponibles, elegir una y completar el recorrido hasta aparcar. Incluye comprobar los criterios de aceptación y probar ambos flujos con dos usuarios externos.

| Historia y tarea de implementación | Pantallas en Figma | Implementación web |
| --- | --- | --- |
| [E3MA-100 · Consultar plazas libres desde mi ubicación](https://equipo3-agiles.atlassian.net/browse/E3MA-100) · [E3MA-71](https://equipo3-agiles.atlassian.net/browse/E3MA-71) | [B1 · Inicio](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=68-2291), [B2 · Buscar](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=68-2358), [B3 · Filtros](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=68-2404), [B4 · Mapa](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=68-2451), [B5 · Lista](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=68-2519), [Sin resultados](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=148-2539) y [Error](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=148-2556) | [Inicio](../src/app/%28tabs%29/index.web.tsx), [búsqueda](../src/app/buscar.web.tsx), [filtros](../src/app/filtros.web.tsx), [mapa y listado](../src/app/%28tabs%29/mapa.web.tsx), [catálogo y estados](../src/features/parking/model.ts) |
| [E3MA-101 · Seleccionar una plaza y llegar hasta ella](https://equipo3-agiles.atlassian.net/browse/E3MA-101) · [E3MA-72](https://equipo3-agiles.atlassian.net/browse/E3MA-72) | [C1 · Ficha](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=68-2572), [C2 · Ruta](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=68-2642), [Plaza ocupada](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=148-2703) y [C3 · Fin](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=68-2622) | [Ficha](../src/app/plaza/%5Bid%5D.web.tsx), [ruta](../src/app/ruta/%5Bid%5D.web.tsx), [progreso de la simulación](../src/prototype/RouteProgress.tsx), [confirmación](../src/app/confirmacion/%5Bid%5D.web.tsx), [selección y disponibilidad](../src/features/parking/model.ts) |

Las pantallas web comparten la [lógica de interacción del prototipo](../src/prototype/PrototypeScreen.tsx). En Figma se comprobaron las conexiones del recorrido, los precios visibles en B5, la ruta seleccionada en C2 y las pantallas de recuperación. La fila de Parking del Carmen abre una ficha distinta en el prototipo. La incidencia figura en [E3MA-132](https://equipo3-agiles.atlassian.net/browse/E3MA-132).

## Recorrido para la revisión

Para descargar la versión congelada, ejecuta `git clone --branch v-E3 https://github.com/dwp28/APP_ARCAR.git` y sigue el README.

1. Abrir la app web e iniciar sesión con los datos de ejemplo. En Inicio, pulsar **Usar mi ubicación** para consultar la zona simulada de Gran Vía. Abrir el listado y comparar las plazas por tipo y precio.
2. Elegir **Parking Gran Vía**, iniciar el recorrido y esperar el aviso de llegada. Pulsar **He llegado** para ver la confirmación. Al volver al mapa, la plaza deja de figurar entre las libres de esa sesión.
3. Para mostrar la recuperación, abrir **Perfil → Ajustes** y simular una búsqueda sin resultados o un error. En un trayecto iniciado, usar **Opciones del trayecto → Simular plaza ocupada** y escoger otra plaza.

## Actas y evidencias pendientes

- [Retrospectiva del Sprint 1](https://equipo3-agiles.atlassian.net/wiki/spaces/E3MA/pages/7143425) y [retrospectiva del Sprint 2](https://equipo3-agiles.atlassian.net/wiki/spaces/E3MA/pages/7176193). Las dos páginas recogen las fechas previstas y los hechos respaldados por Jira, Figma o GitHub. Falta incorporar la fecha real, las personas asistentes y el acuerdo de mejora de cada reunión.
- El equipo indica que se aplicaron las correcciones de la Entrega 2. Falta adjuntar la devolución original para comprobar cada observación de forma individual.
- Los registros de sesiones externas y del recorrido cruzado del 19/11 están pendientes de incorporar. Las verificaciones técnicas del repositorio se pueden reproducir y quedan documentadas en el registro.
