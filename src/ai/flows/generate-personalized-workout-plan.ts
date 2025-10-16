'use server';
/**
 * @fileOverview This file defines a Genkit flow for generating personalized workout plans.
 *
 * The flow takes user's fitness level, goals, and available equipment as input
 * and returns a personalized workout plan.
 *
 * @exports generatePersonalizedWorkoutPlan - The main function to generate a personalized workout plan.
 * @exports GeneratePersonalizedWorkoutPlanInput - The input type for the generatePersonalizedWorkoutPlan function.
 * @exports GeneratePersonalizedWorkoutPlanOutput - The output type for the generatePersonalizedWorkoutPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedWorkoutPlanInputSchema = z.object({
  fitnessLevel: z
    .enum(['beginner', 'intermediate', 'advanced'])
    .describe('El nivel de condición física actual del usuario.'),
  goals: z
    .string()
    .describe(
      'Los objetivos de fitness del usuario, p. ej., pérdida de peso, ganancia muscular, estado físico general.'
    ),
  equipment: z
    .string()
    .describe(
      'El equipo disponible para el usuario, p. ej., mancuernas, bandas de resistencia, acceso al gimnasio.'
    ),
  workoutDuration: z
    .string()
    .describe('La duración de cada sesión de entrenamiento en minutos'),
  workoutFrequency: z
    .string()
    .describe('Cuántas veces por semana el usuario quiere entrenar'),
});

export type GeneratePersonalizedWorkoutPlanInput = z.infer<
  typeof GeneratePersonalizedWorkoutPlanInputSchema
>;

const GeneratePersonalizedWorkoutPlanOutputSchema = z.object({
  workoutPlan: z
    .string()
    .describe('Un plan de entrenamiento personalizado basado en la entrada del usuario.'),
});

export type GeneratePersonalizedWorkoutPlanOutput = z.infer<
  typeof GeneratePersonalizedWorkoutPlanOutputSchema
>;

export async function generatePersonalizedWorkoutPlan(
  input: GeneratePersonalizedWorkoutPlanInput
): Promise<GeneratePersonalizedWorkoutPlanOutput> {
  return generatePersonalizedWorkoutPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedWorkoutPlanPrompt',
  input: {schema: GeneratePersonalizedWorkoutPlanInputSchema},
  output: {schema: GeneratePersonalizedWorkoutPlanOutputSchema},
  prompt: `Eres un experto entrenador físico. Genera un plan de entrenamiento personalizado basado en el nivel de condición física, los objetivos, el equipo disponible, la duración del entrenamiento y la frecuencia de entrenamiento del usuario. La respuesta debe estar en español.

Nivel de Condición Física: {{{fitnessLevel}}}
Objetivos: {{{goals}}}
Equipo Disponible: {{{equipment}}}
Duración del Entrenamiento: {{{workoutDuration}}} minutos
Frecuencia del Entrenamiento: {{{workoutFrequency}}} veces por semana

Plan de Entrenamiento:`,
});

const generatePersonalizedWorkoutPlanFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedWorkoutPlanFlow',
    inputSchema: GeneratePersonalizedWorkoutPlanInputSchema,
    outputSchema: GeneratePersonalizedWorkoutPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
