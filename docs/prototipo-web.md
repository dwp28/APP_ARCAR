# App Arcar: prototipo en web

La versión web conserva el diseño de las pantallas de 393 × 852 del [prototipo del equipo](https://www.figma.com/design/OOlI7kOF5jODjBgmeMvH13/App-Arcar---Design). El marco exterior mide 417 × 876; se reduce proporcionalmente para caber en la ventana. El contenido mantiene las medidas originales, sin distribuirse como una página de escritorio.

## Pantallas de referencia

| Pantalla | Nodo de Figma |
| --- | --- |
| Inicio de sesión | 68:2089 |
| Crear cuenta | 68:2140 |
| Confirmación de cuenta | 68:2176 |
| Onboarding 1, 2 y 3 | 68:2191 · 68:2226 · 68:2261 |
| Recuperación de contraseña | 68:2120 |
| Inicio | 68:2291 |
| Búsqueda | 68:2358 |
| Filtros | 68:2404 |
| Mapa | 68:2451 |
| Lista | 68:2519 |
| Ficha de parking | 68:2572 |
| Recorrido de parking | 68:2642 |
| Llegada al parking | 68:2622 |
| Favoritos | 68:2691 |
| Ficha de favorito | 68:2729 |
| Compartir favorito | 68:2772 |
| Perfil | 68:2856 |
| Ficha en calle | 68:2962 |
| Recorrido en calle | 68:3014 |
| Aparcamiento en calle | 68:3058 |
| Sin resultados | 148:2539 |
| Error de búsqueda | 148:2556 |
| Plaza ocupada | 148:2703 |

Se mantienen Inter, colores, tamaños, radios, espaciados, mapas e iconos del archivo. `src/prototype/generated/` contiene las capas adaptadas a React; `design-style.tsx` traduce sus medidas a CSS. Los recursos SVG están en `assets/prototype/`, deduplicados por contenido. No se utilizan capturas de pantalla como interfaz ni enlaces temporales de Figma en ejecución. Cada pantalla espera a que sus imágenes estén listas para evitar mostrar mapas incompletos durante la carga.

`PrototypeScreen.tsx` conecta las capas con el catálogo y el estado compartido. Las rutas `.web.tsx` utilizan esta interfaz. Las rutas de React Native continúan disponibles en Android e iOS; su adaptación visual se realiza por separado.

## Comportamiento

- Búsqueda editable, borrado del destino y envío con Enter. Las sugerencias cambian al escribir y reconocen acentos, mayúsculas, palabras parciales, formas como «granvia» y errores pequeños como «garn via». Las direcciones iguales se deduplican. Los destinos desconocidos muestran el estado vacío.
- Filtros por calle/parking, distancia a pie, plazas libres, acceso adaptado y precio máximo. El precio recorre 2 €/h, 3 €/h y sin límite. La preferencia ordena por tiempo o precio; los tiempos son simulados.
- Mapa con arrastre limitado al área de demostración, zoom, centrado y marcadores seleccionables. Las flechas del teclado mueven el mapa, +/− ajustan el zoom y Home vuelve al centro. La lista utiliza el mismo catálogo y muestra el precio de las plazas en calle y los parkings antes de abrirlos.
- Ficha, corazón azul relleno al guardar y confirmación del recorrido. La ruta muestra «Mejor ruta seleccionada» y no incluye el selector anterior. Una plaza confirmada deja de aparecer libre durante la sesión.
- Recuperación de plaza ocupada, consulta vacía y error. Los escenarios se pueden activar en Perfil → Ajustes; la ocupación también se puede simular desde el control de ubicación del trayecto.
- Favoritos persistidos en el navegador, con ficha, cambio de nombre, nota editable, guardado y borrado. Casa y Trabajo son destinos de ejemplo; Universidad se puede añadir desde Sugerencias.
- El panel de compartir prepara la ubicación para WhatsApp, Telegram, X, correo, mensajes y Maps. Copiar utiliza el portapapeles o presenta un campo de copia manual si el navegador no lo permite. Instagram copia el texto e indica que se pegue en la aplicación. Los envíos se completan en el servicio que el usuario elija; la app no envía mensajes por sí sola. La nota personal solo se incluye si se marca su casilla.
- Inicio de sesión y registro editables con cualquier dato de ejemplo. El registro muestra Cuenta creada y los tres pasos del onboarding, con Siguiente, Saltar y Empezar. Cerrar sesión vuelve al acceso. Al recargar se vuelve a la pantalla de acceso y se conservan los favoritos locales.
- Controles de teclado, nombres accesibles, foco visible, diálogo con cierre mediante Escape y respeto a la preferencia de movimiento reducido.

Los textos de resultado, el número de plazas, la dirección seleccionada y los favoritos reflejan el estado de la aplicación; pueden variar respecto a la imagen de referencia. Los mapas, los precios y las rutas son datos de demostración. En web, «Usar mi ubicación» abre la zona de ejemplo; no consulta la ubicación real. El perfil muestra el nombre y correo introducidos durante el recorrido; vehículo y notificaciones siguen siendo ejemplos. No hay autenticación real, envío de correos de recuperación ni cuentas remotas. Los favoritos y sus notas son locales al navegador, no a una cuenta.

El proyecto de Supabase «App Arcar» llegó a crearse, pero se aplazó su integración por decisión del equipo. No se añadieron tablas ni cuentas y la app no contiene credenciales ni un cliente de Supabase. El acceso de demostración no almacena contraseñas.

## Revisión del 26 de noviembre de 2026

Se recorrieron manualmente en el navegador integrado la búsqueda, los filtros, mapa/lista, ficha de parking, llegada, ficha en calle, aparcamiento, ocupación durante un trayecto y selección de otra plaza. La revisión posterior comprobó registro con datos libres, confirmación y onboarding, la búsqueda con un error de escritura, arrastre y centrado del mapa, precios visibles, ruta sin selector, guardado de favoritos, edición de nombre y nota, y copia de la ubicación con y sin nota. No se enviaron mensajes a servicios externos durante la comprobación.

Las transiciones de pantalla usan opacidad y desplazamiento breve; los diálogos y el panel de compartir tienen entrada y salida. Se respeta la preferencia de movimiento reducido. Las pruebas automáticas cubren búsqueda, filtros, disponibilidad, confirmación, favoritos, notas, contenido compartido y recuperación del almacenamiento: 24 casos en cuatro suites.

En una ventana de 1280 × 1000, la pantalla interior mide 393 × 852. En una ventana de 393 × 852, el teléfono completo cabe dentro de los márgenes, sin recortar la navegación inferior. No se atribuyen estas comprobaciones a usuarios externos ni a un teléfono físico. Quedan pendientes la revisión del equipo, la adaptación visual nativa y las pruebas en Android e iPhone reales.
