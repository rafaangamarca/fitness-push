export type Exercise = {
  name: string;
  muscleGroup: string;
  difficulty: 'Principiante' | 'Intermedio' | 'Avanzado';
  instructions: string;
  imageId: string;
};
