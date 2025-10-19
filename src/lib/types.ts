import { Timestamp } from "firebase/firestore";

export type Exercise = {
  name: string;
  muscleGroup: string;
  difficulty: 'Principiante' | 'Intermedio' | 'Avanzado';
  instructions: string;
  imageId: string;
};

export type ProgressLog = {
    id: string;
    date: Timestamp;
    weight: number;
    userProfileId: string;
}

export type Goal = {
    id: string;
    name: string;
    description: string;
    targetValue: number;
    currentValue: number;
    startDate: Timestamp;
    endDate: Timestamp;
    userProfileId: string;
}

export type NutritionEntry = {
    id: string;
    date: Timestamp;
    foodName: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    userProfileId: string;
}
