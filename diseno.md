# Diseño de la aplicación de entrenamientos

## 1. Objetivo

Crear una aplicación React para explorar entrenamientos y consultar el detalle de cada uno. El listado se obtiene desde una API REST mock y los datos específicos de una rutina se consultan desde una API GraphQL mock.

El proyecto actual parte de la plantilla React + Vite. La implementación seguirá la separación por páginas, componentes, operaciones GraphQL y mocks utilizada en `agenciaviajes-react`, adaptando nombres y responsabilidades al dominio de entrenamiento.

## 2. Alcance funcional

1. Mostrar los entrenamientos disponibles.
2. Para cada entrenamiento, mostrar título, duración y categoría.
3. Permitir abrir el detalle de un entrenamiento.
4. En el detalle, mostrar los ejercicios, sus repeticiones y las calorías estimadas.
5. Informar al usuario mientras se cargan los datos y cuando ocurre un error o no hay resultados.
6. Permitir volver al listado desde el detalle.

No se contempla autenticación, creación de rutinas ni persistencia real. Los datos serán demostrativos.

## 3. Flujo de usuario

1. Al iniciar, `main.jsx` configura los mocks y monta la aplicación con Apollo y React Router.
2. La página de entrenamientos solicita `GET /api/entrenamientos`.
3. La aplicación presenta los resultados como tarjetas. Cada tarjeta ofrece un enlace al detalle, por ejemplo `/entrenamientos/fuerza-basica`.
4. Al abrir una tarjeta, la página de detalle consulta GraphQL usando el identificador de la ruta.
5. El usuario ve la información general disponible y la lista de ejercicios. Puede volver al listado mediante un enlace visible.
6. Si una solicitud falla, se muestra un mensaje explícito y una acción para reintentar donde corresponda.

## 4. Responsabilidad de cada API

### REST: listado resumido

- **Endpoint mock:** `GET /api/entrenamientos`
- **Uso:** cargar los datos necesarios para explorar y seleccionar una rutina.
- **Respuesta propuesta:**

```json
[
  {
    "id": "fuerza-basica",
    "titulo": "Fuerza básica",
    "duracionMinutos": 30,
    "categoria": "Fuerza"
  },
  {
    "id": "cardio-intervalos",
    "titulo": "Cardio por intervalos",
    "duracionMinutos": 25,
    "categoria": "Cardio"
  }
]
```

### GraphQL: detalle de un entrenamiento

- **Operación propuesta:** `ObtenerDetalleEntrenamiento`
- **Variable:** `id: ID!`
- **Uso:** cargar información específica solo cuando el usuario abre un entrenamiento.
- **Esquema de respuesta esperado:**

```graphql
entrenamiento(id: ID!): Entrenamiento

type Entrenamiento {
  id: ID!
  descripcion: String
  caloriasQuemadas: Int
  ejercicios: [Ejercicio!]!
}

type Ejercicio {
  nombre: String!
  repeticiones: Int!
}
```

Ejemplo de datos mock para la consulta:

```js
{
  id: "fuerza-basica",
  descripcion: "Rutina de cuerpo completo para nivel inicial.",
  caloriasQuemadas: 220,
  ejercicios: [
    { nombre: "Sentadillas", repeticiones: 12 },
    { nombre: "Flexiones", repeticiones: 10 }
  ]
}
```

`caloriasQuemadas` representa una estimación por sesión. La duración y la categoría se mantienen como datos del listado REST; GraphQL complementa esos datos con el detalle solicitado.

## 5. Componentes y organización propuesta

```text
src/
  components/
    Navegacion.jsx
    Footer.jsx
    TarjetaEntrenamiento.jsx
    ListaEntrenamientos.jsx
    DetalleEntrenamiento.jsx
  pages/
    Inicio.jsx
    Entrenamientos.jsx
    EntrenamientoDetalle.jsx
    PaginaNoEncontrada.jsx
  controller/
    obtenerEntrenamientos.js
  graphql/
    client.js
    endpoint.js
    operaciones.js
  mocks/
    browser.js
    handlers.js
    entrenamiento/
      entrenamientosMock.js
      detallesMock.js
  App.jsx
  main.jsx
```

### Responsabilidades

- **`main.jsx`:** habilita MSW en desarrollo, inicializa el cliente Apollo y monta `App` dentro de `ApolloProvider` y `BrowserRouter`, siguiendo el ejemplo.
- **`App.jsx`:** define navegación común y rutas para inicio, listado, detalle y página no encontrada.
- **`Entrenamientos.jsx`:** presenta el encabezado de la sección y el componente de listado.
- **`ListaEntrenamientos.jsx`:** consulta REST, gestiona carga/error/listado vacío/reintento y renderiza una tarjeta por resultado.
- **`TarjetaEntrenamiento.jsx`:** muestra título, categoría, duración y enlace al detalle.
- **`EntrenamientoDetalle.jsx`:** obtiene el `id` desde la ruta y consulta GraphQL.
- **`DetalleEntrenamiento.jsx`:** representa la descripción, calorías y ejercicios recibidos.
- **`controller/obtenerEntrenamientos.js`:** encapsula `fetch`, valida la respuesta HTTP y entrega errores comprensibles a la interfaz.
- **`graphql/operaciones.js`:** define la consulta GraphQL con `gql`; `client.js` configura Apollo.
- **`mocks/handlers.js`:** simula la respuesta REST y la consulta GraphQL, usando los datos mock separados.

## 6. Ejemplos de implementación

### Consulta GraphQL

En `graphql/operaciones.js`, la operación solicitaría los campos del detalle:

```js
import { gql } from "@apollo/client";

export const OBTENER_DETALLE_ENTRENAMIENTO = gql`
  query ObtenerDetalleEntrenamiento($id: ID!) {
    entrenamiento(id: $id) {
      id
      descripcion
      caloriasQuemadas
      ejercicios {
        nombre
        repeticiones
      }
    }
  }
`;
```

### Uso desde la página de detalle

La página conecta el identificador de la ruta con la consulta y trata explícitamente los estados de Apollo:

```jsx
const { id } = useParams();
const { data, loading, error } = useQuery(
  OBTENER_DETALLE_ENTRENAMIENTO,
  { variables: { id } },
);

if (loading) return <p role="status">Cargando entrenamiento...</p>;
if (error) return <p role="alert">No se pudo cargar el entrenamiento.</p>;
if (!data?.entrenamiento) return <p role="alert">Entrenamiento no encontrado.</p>;

return <DetalleEntrenamiento entrenamiento={data.entrenamiento} />;
```

### Tarjeta del listado

La tarjeta recibe un objeto REST y navega al detalle por su `id`:

```jsx
<article>
  <p>{entrenamiento.categoria}</p>
  <h3>{entrenamiento.titulo}</h3>
  <p>{entrenamiento.duracionMinutos} min</p>
  <Link to={`/entrenamientos/${entrenamiento.id}`}>
    Ver entrenamiento
  </Link>
</article>
```

Los ejemplos muestran la forma de integrar las piezas; los componentes finales deberán seguir el formato, las convenciones y el diseño responsive existentes en el proyecto.

## 7. Diseño de interfaz

- Usar una interfaz clara orientada a actividad física: encabezado con título y breve descripción, seguido de una cuadrícula de tarjetas.
- Destacar la categoría como etiqueta y mostrar la duración de manera legible.
- Mantener una jerarquía visual consistente entre el título de la página, las tarjetas y el detalle.
- En el detalle, presentar calorías como dato destacado y ejercicios como lista con nombre y número de repeticiones.
- Adaptar la cuadrícula a una columna en pantallas pequeñas y varias columnas en pantallas amplias.
- Mantener el foco visible, etiquetas semánticas y mensajes de estado accesibles (`role="status"` y `role="alert"`).
- Reutilizar la estrategia de estilos del proyecto de referencia donde aplique, sin incorporar su contenido visual de viajes.

## 8. Estados y errores

### Listado REST

- **Cargando:** indicador textual mientras se obtiene la colección.
- **Error:** mensaje de conexión o respuesta HTTP fallida, con botón para reintentar.
- **Vacío:** mensaje informativo si la colección está vacía.
- **Éxito:** cuadrícula de tarjetas.

### Detalle GraphQL

- **Cargando:** indicador mientras Apollo resuelve la consulta.
- **Error:** mensaje de error y opción para volver al listado o intentar de nuevo.
- **Sin resultado:** informar que no existe un entrenamiento para el identificador solicitado.
- **Éxito:** mostrar los datos recibidos y la lista de ejercicios.

MSW debe interceptar ambos tipos de operación. Los handlers GraphQL deben responder a la operación `ObtenerDetalleEntrenamiento` y los handlers HTTP a `/api/entrenamientos`, manteniendo el estilo del mock del proyecto de referencia.

## 9. Criterios de aceptación

- El listado se carga desde el handler REST y cada tarjeta incluye título, duración y categoría.
- El enlace de cada tarjeta abre una ruta individual identificada por el `id`.
- La ruta individual consulta GraphQL y presenta descripción, calorías, ejercicios y repeticiones.
- Una respuesta vacía, un identificador inexistente y errores de API no dejan la interfaz en blanco.
- Se puede volver desde el detalle al listado.
- La interfaz funciona en pantallas pequeñas y permite navegar con teclado.
- REST y GraphQL usan datos mock independientes y sus responsabilidades están documentadas en el código.

## 10. Orden sugerido de desarrollo

1. Añadir dependencias e inicialización de Apollo, React Router y MSW según el patrón de `agenciaviajes-react`.
2. Definir los datos mock y handlers para REST y GraphQL.
3. Implementar el acceso REST y las páginas/rutas del listado.
4. Implementar la operación GraphQL y la vista de detalle.
5. Aplicar los estilos responsive y los estados de carga, error y vacío.
6. Ejecutar lint y build de Vite; comprobar manualmente el flujo listado → detalle → volver.
