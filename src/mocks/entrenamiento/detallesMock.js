// Detalle por id para la consulta GraphQL. Se mantiene separado del listado REST.
export const detallesEntrenamiento = {
  'fuerza-basica': {
    id: 'fuerza-basica',
    descripcion: 'Rutina de cuerpo completo para nivel inicial.',
    caloriasQuemadas: 220,
    ejercicios: [
      { nombre: 'Sentadillas', repeticiones: 12 },
      { nombre: 'Flexiones', repeticiones: 10 },
      { nombre: 'Puente de glúteos', repeticiones: 15 },
    ],
  },
  'cardio-intervalos': {
    id: 'cardio-intervalos',
    descripcion: 'Intervalos breves para activar el sistema cardiovascular.',
    caloriasQuemadas: 280,
    ejercicios: [
      { nombre: 'Marcha con rodillas altas', repeticiones: 40 },
      { nombre: 'Jumping jacks', repeticiones: 30 },
      { nombre: 'Escaladores', repeticiones: 20 },
    ],
  },
  'movilidad-diaria': {
    id: 'movilidad-diaria',
    descripcion: 'Secuencia suave para trabajar movilidad de cuerpo completo.',
    caloriasQuemadas: 90,
    ejercicios: [
      { nombre: 'Círculos de hombros', repeticiones: 12 },
      { nombre: 'Rotaciones de torso', repeticiones: 10 },
      { nombre: 'Estocadas con movilidad', repeticiones: 8 },
    ],
  },
  'tren-superior': {
    id: 'tren-superior',
    descripcion: 'Ejercicios básicos para fortalecer brazos, pecho y espalda.',
    caloriasQuemadas: 240,
    ejercicios: [
      { nombre: 'Flexiones inclinadas', repeticiones: 12 },
      { nombre: 'Remo con banda', repeticiones: 15 },
      { nombre: 'Fondos en silla', repeticiones: 10 },
    ],
  },
  'core-estabilidad': {
    id: 'core-estabilidad',
    descripcion: 'Una sesión controlada para fortalecer el abdomen y mejorar la estabilidad del tronco.',
    caloriasQuemadas: 180,
    ejercicios: [
      { nombre: 'Plancha frontal', repeticiones: 30 },
      { nombre: 'Dead bug', repeticiones: 12 },
      { nombre: 'Bird dog', repeticiones: 10 },
      { nombre: 'Plancha lateral', repeticiones: 20 },
    ],
  },
  'hiit-bajo-impacto': {
    id: 'hiit-bajo-impacto',
    descripcion: 'Intervalos dinámicos sin saltos para elevar el ritmo con menor impacto en las articulaciones.',
    caloriasQuemadas: 170,
    ejercicios: [
      { nombre: 'Marcha activa', repeticiones: 40 },
      { nombre: 'Sentadilla con alcance', repeticiones: 15 },
      { nombre: 'Paso lateral rápido', repeticiones: 30 },
      { nombre: 'Boxeo al aire', repeticiones: 40 },
    ],
  },
  'yoga-recuperacion': {
    id: 'yoga-recuperacion',
    descripcion: 'Movimientos y respiración consciente para soltar tensión y recuperar la movilidad.',
    caloriasQuemadas: 110,
    ejercicios: [
      { nombre: 'Gato-vaca', repeticiones: 10 },
      { nombre: 'Postura del niño', repeticiones: 8 },
      { nombre: 'Perro boca abajo', repeticiones: 8 },
      { nombre: 'Torsión supina', repeticiones: 8 },
    ],
  },
  'piernas-gluteos': {
    id: 'piernas-gluteos',
    descripcion: 'Trabajo progresivo de tren inferior para activar piernas y glúteos con buena técnica.',
    caloriasQuemadas: 320,
    ejercicios: [
      { nombre: 'Sentadilla', repeticiones: 15 },
      { nombre: 'Puente de glúteos', repeticiones: 15 },
      { nombre: 'Zancadas alternas', repeticiones: 12 },
      { nombre: 'Peso muerto a una pierna', repeticiones: 10 },
      { nombre: 'Elevación de talones', repeticiones: 20 },
    ],
  },
}
