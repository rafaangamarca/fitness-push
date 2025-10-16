import type { Exercise } from '@/lib/types';

export const exercises: Exercise[] = [
  {
    name: 'Press de Banca',
    muscleGroup: 'Pecho',
    difficulty: 'Intermedio',
    instructions: 'Acuéstate en un banco plano, agarra la barra con un agarre de ancho medio y bájala hasta la mitad de tu pecho. Empuja la barra hacia arriba hasta que tus brazos estén completamente extendidos.',
    imageId: '6',
  },
  {
    name: 'Sentadilla con Barra',
    muscleGroup: 'Piernas',
    difficulty: 'Intermedio',
    instructions: 'Coloca una barra en la parte superior de tu espalda. Haz una sentadilla doblando las caderas y las rodillas hasta que tus muslos estén al menos paralelos al suelo. Vuelve a la posición inicial.',
    imageId: '7',
  },
  {
    name: 'Peso Muerto',
    muscleGroup: 'Espalda',
    difficulty: 'Avanzado',
    instructions: 'Párate con la parte media del pie debajo de la barra. Agáchate y agarra la barra con un agarre al ancho de los hombros. Levanta la barra extendiendo las caderas y las rodillas. Bájala de nuevo con control.',
    imageId: '8',
  },
  {
    name: 'Dominada',
    muscleGroup: 'Espalda',
    difficulty: 'Intermedio',
    instructions: 'Cuélgate de una barra de dominadas con las manos un poco más anchas que el ancho de los hombros. Levanta tu cuerpo hasta que tu barbilla esté por encima de la barra. Baja tu cuerpo de nuevo.',
    imageId: '9',
  },
  {
    name: 'Press Militar',
    muscleGroup: 'Hombros',
    difficulty: 'Intermedio',
    instructions: 'Párate con la barra sobre tus hombros delanteros. Presiona la barra por encima de la cabeza hasta que tus brazos estén completamente extendidos. Bájala de nuevo a tus hombros con control.',
    imageId: '5',
  },
  {
    name: 'Plancha',
    muscleGroup: 'Core',
    difficulty: 'Principiante',
    instructions: 'Mantén una posición de flexión con tu cuerpo formando una línea recta desde la cabeza hasta los talones. Contrae el core y mantén la posición durante el tiempo deseado.',
    imageId: '4',
  },
];
