'use server';

import {
  generatePersonalizedWorkoutPlan,
  type GeneratePersonalizedWorkoutPlanInput,
} from '@/ai/flows/generate-personalized-workout-plan';
import { z } from 'zod';

const formSchema = z.object({
  fitnessLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  goals: z.string().min(3, 'Las metas deben tener al menos 3 caracteres.'),
  equipment: z.string().min(3, 'Por favor, enumera el equipo disponible.'),
  workoutDuration: z.coerce
    .number({ invalid_type_error: 'Por favor, introduce un número' })
    .min(10, 'La duración debe ser de al menos 10 minutos')
    .max(180)
    .transform(String),
  workoutFrequency: z.coerce
    .number({ invalid_type_error: 'Por favor, introduce un número' })
    .min(1, 'La frecuencia debe ser de al menos 1 día por semana')
    .max(7)
    .transform(String),
});

export type FormState = {
  message: string;
  workoutPlan?: string;
  errors?: {
    fitnessLevel?: string[];
    goals?: string[];
    equipment?: string[];
    workoutDuration?: string[];
    workoutFrequency?: string[];
  };
};

export async function generatePlan(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = formSchema.safeParse({
    fitnessLevel: formData.get('fitnessLevel'),
    goals: formData.get('goals'),
    equipment: formData.get('equipment'),
    workoutDuration: formData.get('workoutDuration'),
    workoutFrequency: formData.get('workoutFrequency'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Por favor, corrige los errores a continuación.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await generatePersonalizedWorkoutPlan(
      validatedFields.data as GeneratePersonalizedWorkoutPlanInput
    );
    return {
      message: '¡Tu plan de entrenamiento se ha generado con éxito!',
      workoutPlan: result.workoutPlan,
    };
  } catch (e) {
    console.error(e);
    return {
      message: 'Error al generar el plan de entrenamiento. Por favor, inténtalo de nuevo.',
    };
  }
}
