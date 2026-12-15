# App Entrenamientos

Aplicación web desarrollada con React y Vite para explorar rutinas de ejercicio y consultar el detalle de cada entrenamiento. El catálogo presenta el título, la categoría y la duración de cada rutina; su vista de detalle muestra una descripción, las calorías estimadas y los ejercicios con sus repeticiones.

## Cómo se obtienen los datos

La aplicación usa dos interfaces simuladas, cada una para una parte distinta de la experiencia:

- **API REST:** al abrir el catálogo, la aplicación solicita `GET /api/entrenamientos`. La respuesta contiene un resumen de cada rutina, con su identificador, título, categoría y duración.
- **API GraphQL:** al seleccionar una rutina, la operación `ObtenerDetalleEntrenamiento` solicita su información específica usando el identificador de la ruta. La respuesta incluye descripción, calorías estimadas y ejercicios con sus repeticiones.
- **MSW (Mock Service Worker):** intercepta las solicitudes REST y GraphQL y responde con datos de ejemplo definidos en el proyecto. Así se puede desarrollar y probar la interfaz sin conectarse a un servidor API real.

## Tecnologías y dependencias

### Aplicación

- **React:** permite construir la interfaz con componentes reutilizables, como las tarjetas del catálogo y la vista de detalle.
- **Vite:** inicia el servidor de desarrollo y genera los archivos optimizados para publicar la aplicación.
- **React Router:** conecta las direcciones de la aplicación con sus páginas. Por ejemplo, `/entrenamientos` abre el catálogo y `/entrenamientos/fuerza-basica` abre el detalle de esa rutina.
- **Apollo Client:** envía la consulta GraphQL desde la página de detalle y administra su respuesta mientras la interfaz se actualiza.
- **GraphQL:** define la forma de la consulta del detalle y los campos que la aplicación necesita recibir.
- **RxJS:** dependencia utilizada internamente por Apollo Client para gestionar el flujo de solicitudes y respuestas.

### Pruebas y calidad

- **Vitest:** ejecuta las pruebas automatizadas de la aplicación.
- **React Testing Library:** renderiza componentes y páginas en un entorno de prueba y permite comprobar lo que una persona ve y usa.
- **`@testing-library/user-event`:** simula acciones habituales, como hacer clic en un enlace o botón.
- **`@testing-library/jest-dom`:** añade comprobaciones legibles para elementos de la interfaz, por ejemplo verificar que un mensaje sea visible.
- **jsdom:** proporciona a Vitest un entorno de navegador simulado para renderizar y probar React.
- **MSW:** reutiliza los mismos datos y handlers simulados en las pruebas, interceptando las solicitudes sin depender de servicios externos.
- **`@vitest/coverage-v8`:** calcula qué partes del código se ejecutaron durante las pruebas y genera un informe de cobertura.
- **Cypress:** automatiza recorridos E2E en un navegador, como abrir el catálogo, consultar una rutina y regresar al listado.
- **ESLint:** analiza el código para detectar problemas comunes y mantener convenciones consistentes.

Para iniciar la aplicación en desarrollo:

```bash
npm install
npm run dev
```

Comandos disponibles para las pruebas:

```bash
npm test
npm run test:coverage
npm run test:e2e
```

La documentación detallada de los casos unitarios y E2E, los resultados de ejecución y el análisis de cobertura está en [docs/pruebas.md](./docs/pruebas.md).
