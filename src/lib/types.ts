export type Exercise = {
  name: string;
  muscleGroup: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  instructions: string;
  imageId: string;
};
