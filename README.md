# App Arcar

[**Abrir App Arcar en el navegador**](https://app-arcar.vercel.app)

Pulsa **Iniciar sesión** con los datos de ejemplo para probar la búsqueda, el mapa y los favoritos. Pulsa **Crear cuenta** para recorrer el registro y la presentación.

App móvil del Equipo 3 para la asignatura Metodologías Ágiles para la Gestión de Proyectos.

App Arcar permite consultar plazas de aparcamiento cerca de un destino, comparar sus datos y seguir un recorrido hasta la plaza elegida. El primer incremento utilizará un catálogo de demostración de Madrid con disponibilidad, precios e indicaciones simulados.

## Estado del proyecto

El prototipo y el sistema visual están disponibles en Figma. La tecnología de desarrollo quedó definida el 13 de noviembre de 2026 en E3MA-84.

El esqueleto de E3MA-70 incorpora Expo SDK 57, TypeScript y Expo Router, con pantallas conectadas para consultar plazas, seleccionar una, seguir un recorrido simulado y confirmar el aparcamiento. Incluye filtros, favoritos locales y estados de recuperación. En ordenador, la demo web muestra las pantallas de Figma dentro de un marco de iPhone. En móvil, el contenido se adapta al ancho del navegador y se puede desplazar si falta altura.

Al abrir la web aparece Iniciar sesión. Los campos son editables y permiten entrar con datos de ejemplo. Crear cuenta lleva a la confirmación y a los tres pasos del onboarding. Este recorrido es de demostración: no crea cuentas reales ni guarda contraseñas. La base de datos y la autenticación real quedan aplazadas.

La búsqueda reconoce palabras completas, fragmentos y pequeños errores de escritura. El mapa se puede arrastrar, ampliar y volver a centrar; sigue mostrando cartografía de demostración. El listado muestra los precios antes de abrir una plaza y la ruta ya no ofrece alternativas. Los favoritos tienen ficha, nombre editable, nota personal y panel para compartir; nombre y nota se conservan localmente.

El catálogo, los precios, la disponibilidad y las indicaciones son simulados. El mapa nativo usa react-native-maps; la web utiliza los mapas vectoriales originales del prototipo con marcadores interactivos y recursos locales. La cartografía web es fija y no ofrece navegación GPS. La adaptación visual nativa y las pruebas en teléfonos físicos siguen pendientes.

El filtro **Recarga** muestra las estaciones eléctricas del catálogo de demostración. El marcador rosa indica las plazas libres con recarga. La lista y la ficha muestran también los conectores disponibles en esas plazas. Si dos plazas libres tienen cuatro conectores, pueden cargar dos coches a la vez. Confirmar la llegada ocupa una plaza durante la sesión.

## Tecnología

| Parte | Tecnología |
|---|---|
| Aplicación | React Native con Expo SDK 57 |
| Lenguaje | TypeScript en modo estricto |
| Plataformas | iPhone y Android |
| Navegación entre pantallas | Expo Router |
| Mapas | react-native-maps |
| Ubicación | expo-location, con permiso en primer plano |
| Favoritos y preferencias | AsyncStorage |
| Estado compartido | Context y useReducer de React |
| Tipografía | Inter |
| Entorno | Node.js 24 LTS y npm |
| Comprobación | TypeScript, ESLint y Jest con jest-expo |

El [acuerdo técnico](docs/decision-tecnica.md) recoge las versiones de referencia, la estructura prevista y los criterios de aceptación.

## Primer incremento

1. Introducir un destino del catálogo o usar la ubicación autorizada.
2. Consultar las plazas en mapa y lista.
3. Aplicar filtros y abrir la ficha de una plaza.
4. Iniciar su recorrido de demostración.
5. Elegir otra plaza si la seleccionada se ocupa.
6. Confirmar el aparcamiento y actualizar el estado local.

La búsqueda incluirá los estados sin resultados y error, con acciones para continuar. Favoritos y preferencias se conservarán en el dispositivo. Las sesiones de pruebas podrán restablecer los datos de demostración.

## Documentación

- [Entrega 3 y trazabilidad de las historias](docs/entrega-3.md).
- [Registro de pruebas de la Entrega 3](docs/registro-pruebas-entrega-3.md).

- [Decisión técnica y criterios de aceptación](docs/decision-tecnica.md).
- [Guion de pruebas de usabilidad](docs/guion-pruebas-usabilidad.md).
- [Arranque, pantallas y comprobaciones del esqueleto](docs/esqueleto-app.md).
- [Adaptación del prototipo y revisión del iPhone en web](docs/prototipo-web.md).

## Diseño y seguimiento

- [Caso de estudio de las Entregas 1 y 2](https://www.figma.com/slides/3niNUGJdIsP0yzm2vi9Q7U/Entrega-2----Equipo-3).
- [Prototipo de App Arcar](https://www.figma.com/proto/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design?node-id=68-2291&starting-point-node-id=68%3A2291&scaling=scale-down).
- [Diseño principal y componentes aplicados](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design).
- [Moodboard](https://www.figma.com/design/8lXXIjhuv3KmbZ4QmfRPjq?node-id=41-1669).
- [Foundations](https://www.figma.com/design/8lXXIjhuv3KmbZ4QmfRPjq?node-id=45-1098).
- [Sitemap](https://www.figma.com/design/8lXXIjhuv3KmbZ4QmfRPjq?node-id=134-41).
- [Flowchart](https://www.figma.com/design/8lXXIjhuv3KmbZ4QmfRPjq?node-id=135-41).
- [Investigación y recorrido cruzado de octubre](https://www.figma.com/board/1TuPsTORP0EQ3r0UsdaGD1/Plantilla-1).
- [Tablero de Jira](https://equipo3-agiles.atlassian.net/jira/software/projects/E3MA/boards/2).
- [Decisión de tecnología en Jira](https://equipo3-agiles.atlassian.net/browse/E3MA-84).

## Ejecutar la app

La demo web se ejecuta con Node.js 24 LTS y npm. Desde la carpeta del repositorio, instala las dependencias y abre la versión web:

```bash
npm ci
npm run web
```

En Windows, usa `npm.cmd ci` y `npm.cmd run web` si PowerShell bloquea el script `npm.ps1`. Pulsa **Iniciar sesión** con los datos precargados. El catálogo simulado funciona sin claves.

Para abrir el esqueleto nativo, ejecuta `npm start` y escanea el código QR desde Expo Go compatible con SDK 57 y conectado a la misma red. La comprobación de la entrega se centra en la versión web.

Comprobaciones del proyecto:

```bash
npm run typecheck
npm run lint
npm test
npm run export:web
npx expo export --platform android --output-dir dist-android
npx expo-doctor
```

Las exportaciones generan los paquetes JavaScript y recursos; no son un APK ni sustituyen una prueba en el teléfono.

Los módulos nativos se instalarán mediante `npx expo install` para mantener la compatibilidad con SDK 57. Las versiones exactas quedarán registradas en el lockfile.

## Trabajo del equipo

Cada tarea se sigue en Jira y los cambios se revisan mediante pull requests. El mensaje del cambio debe indicar la tarea relacionada y lo que se ha modificado.

La referencia visual es el prototipo principal de App Arcar. Los componentes se reutilizarán desde la implementación común y sus valores de color, tipografía y espaciado se mantendrán en el tema de la aplicación.

Las pruebas de usabilidad del Sprint 2 se registrarán con sus participantes, tareas, resultados e incidencias. El recorrido cruzado de octubre y las pruebas externas tendrán registros separados.

## Equipo

Daniel Relloso · Daniel Willson · Javier Jiménez · Pablo Monserrat

