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

export type Challenge = {
    id: string;
    name: string;
    description: string;
    startDate: Timestamp | Date;
    endDate: Timestamp | Date;
    metric: 'pasos' | 'minutos de entrenamiento';
    status: 'próximo' | 'activo' | 'completado';
}

export type ChallengeParticipant = {
    id: string; // Corresponds to userProfileId
    name: string;
    avatarUrl: string;
    score: number;
}
