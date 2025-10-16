'use server';

import {
  generatePersonalizedWorkoutPlan,
  type GeneratePersonalizedWorkoutPlanInput,
} from '@/ai/flows/generate-personalized-workout-plan';
import { z } from 'zod';

const formSchema = z.object({
  fitnessLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  goals: z.string().min(3, 'Goals must be at least 3 characters long.'),
  equipment: z.string().min(3, 'Please list available equipment.'),
  workoutDuration: z.coerce
    .number({ invalid_type_error: 'Please enter a number' })
    .min(10, 'Duration must be at least 10 minutes')
    .max(180)
    .transform(String),
  workoutFrequency: z.coerce
    .number({ invalid_type_error: 'Please enter a number' })
    .min(1, 'Frequency must be at least 1 day per week')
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
      message: 'Please fix the errors below.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const result = await generatePersonalizedWorkoutPlan(
      validatedFields.data as GeneratePersonalizedWorkoutPlanInput
    );
    return {
      message: 'Successfully generated your workout plan!',
      workoutPlan: result.workoutPlan,
    };
  } catch (e) {
    console.error(e);
    return {
      message: 'Failed to generate workout plan. Please try again.',
    };
  }
}
