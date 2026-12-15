# Pruebas automatizadas

Este documento resume la suite automatizada de App Entrenamientos, los comportamientos que valida y los resultados de su ejecución.

**Fecha de ejecución:** 14 de diciembre de 2026  
**Herramientas:** Vitest 4.1.12, React Testing Library 16.3.3, MSW 2.15.0, Cypress 16.5.1 y Vite 8.4.2.

## Cómo está organizada la suite

Las pruebas unitarias y de integración se ejecutan con Vitest en jsdom, un entorno que simula el navegador. React Testing Library monta los componentes y permite comprobar la interfaz por sus roles y nombres accesibles; `user-event` simula acciones como hacer clic o elegir una opción. `jest-dom` aporta aserciones legibles para verificar elementos visibles y atributos.

MSW reutiliza los handlers del proyecto durante las pruebas. En Vitest se configura con `onUnhandledRequest: 'error'`, de modo que una solicitud sin handler hace fallar el caso en vez de pasar inadvertida. Cada prueba restaura los handlers al finalizar. Las vistas que consultan GraphQL se montan con un cliente Apollo nuevo para que la caché no comparta resultados entre casos.

La suite E2E usa Cypress contra la aplicación iniciada con Vite y MSW en modo desarrollo. Cada recorrido parte de una URL conocida y usa `data-cy` para identificar controles estables, además de comprobar el contenido que ve la persona usuaria.

## Pruebas unitarias e integración

Vitest ejecutó **23 pruebas en 6 archivos**. Cubren lógica aislada, llamadas simuladas a las API y navegación entre páginas.

| Archivo | Nivel | Casos comprobados |
| --- | --- | --- |
| `src/controller/__tests__/obtenerEntrenamientos.test.js` | Unitaria | Respuesta REST válida; estados HTTP 404, 500 y 503; fallo de conexión; respuesta que no es una lista; y JSON inválido. |
| `src/components/__tests__/TarjetaEntrenamiento.test.jsx` | Unitaria | Título, categoría y duración visibles; enlace con la ruta correspondiente al identificador. |
| `src/components/__tests__/ListaEntrenamientos.test.jsx` | Integración REST | Indicador de carga seguido del catálogo; colección vacía; error accesible y recuperación al reintentar. |
| `src/pages/__tests__/EntrenamientoDetalle.test.jsx` | Integración GraphQL | Consulta según el id de la ruta y presentación de descripción, calorías y ejercicios; respuesta `null`; error y acción para reintentar. |
| `src/__tests__/App.test.jsx` | Integración de rutas | Página de inicio; navegación desde el catálogo a un detalle mediante REST y GraphQL; ruta desconocida y enlace de retorno. |
| `src/pages/__tests__/MiRutina.test.jsx` | Integración de planificación | Agendar y quitar sesiones, actualizar el resumen y guardar cambios; impedir horarios duplicados; recuperar y ordenar sesiones guardadas; catálogo vacío; error REST y datos guardados inválidos; error de almacenamiento local. |

Las llamadas HTTP y GraphQL de estos casos pasan por MSW. Las pruebas no dependen de un servidor remoto.

## Pruebas E2E

Cypress ejecutó **exactamente 4 casos**, todos aprobados:

| Caso | Recorrido y resultado |
| --- | --- |
| E2E-01: explorar el listado | Abre `/entrenamientos` y comprueba encabezado, tarjeta, título, categoría, duración y enlace al detalle. **Aprobado.** |
| E2E-02: consultar una rutina | Abre Fuerza básica desde el catálogo y verifica la URL, calorías, cantidad de ejercicios y repeticiones. **Aprobado.** |
| E2E-03: volver al listado | Abre Cardio por intervalos, usa el enlace de retorno y confirma que el catálogo vuelve a mostrarse. **Aprobado.** |
| E2E-04: identificador inexistente | Abre directamente un id desconocido y comprueba el mensaje de no encontrado y el enlace de retorno. **Aprobado.** |

**Resultado E2E:** 4 aprobadas, 0 fallidas, 0 pendientes y 0 omitidas. Cypress usó Electron 150 en modo headless. No se generaron capturas ni video.

## Cobertura Vitest

La cobertura se midió con `@vitest/coverage-v8` sobre `src/App.jsx`, componentes, páginas, controlador REST y operaciones/cliente GraphQL. Se excluyeron mocks, archivos de prueba y setup. Los umbrales configurados son 90 % para sentencias, funciones y líneas; ramas se informa como referencia, sin umbral obligatorio.

| Métrica | Resultado | Umbral | Estado |
| --- | ---: | ---: | --- |
| Sentencias (Stmts) | 96,05 % (146/152) | 90 % | Cumple |
| Funciones (Funcs) | 98,07 % (51/52) | 90 % | Cumple |
| Líneas (Lines) | 99,25 % (134/135) | 90 % | Cumple |
| Ramas (Branches) | 90,90 % (90/99) | Sin umbral | Informativo |

### Análisis

La cobertura global supera los tres mínimos configurados. Funciones y líneas presentan cobertura especialmente alta; las brechas restantes se concentran en alternativas condicionales y algunos errores secundarios.

En el desglose por área, componentes obtuvo 93,75 % en sentencias y 82,35 % en ramas; controlador, 94,73 % y 77,77 %; páginas, 96,90 % y 94,52 %, respectivamente. Entre las rutas que el informe señala como parcialmente cubiertas están la vista de una rutina sin ejercicios, algunas alternativas de validación y respuestas HTTP, y estados secundarios de detalle y planificación. Estas brechas no reducen la cobertura bajo los umbrales, aunque pueden orientar casos adicionales si se busca cubrir cada rama.

El reporte HTML detallado queda disponible localmente después de ejecutar `npm run test:coverage` en `coverage/index.html`.

## Verificaciones complementarias

- `npm run lint`: **aprobado**.
- `npm run build`: **aprobado**. Vite advierte que el chunk de MSW supera los 500 kB minificados; no impide la compilación ni las pruebas.
- `npm test`: **6 archivos y 23 pruebas aprobadas**.
- `npm run test:coverage`: **aprobado**, con los porcentajes indicados arriba.
- `npm run test:e2e`: **4 de 4 pruebas aprobadas**. Cypress advierte que Electron está marcado como navegador obsoleto para futuras versiones; la ejecución actual termina correctamente.

## Ejecución local

Inicia Vite con MSW:

```bash
npm run dev
```

En otra terminal ejecuta las suites:

```bash
npm test
npm run test:coverage
npm run test:e2e
```
