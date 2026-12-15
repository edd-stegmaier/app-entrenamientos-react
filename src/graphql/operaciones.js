import { gql } from '@apollo/client'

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
`
