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
    .describe('The user\'s current fitness level.'),
  goals: z
    .string()
    .describe(
      'The user\'s fitness goals, e.g., weight loss, muscle gain, general fitness.'
    ),
  equipment: z
    .string()
    .describe(
      'The equipment available to the user, e.g., dumbbells, resistance bands, gym access.'
    ),
  workoutDuration: z
    .string()
    .describe('The duration of each workout session in minutes'),
  workoutFrequency: z
    .string()
    .describe('How many times per week the user wants to workout'),
});

export type GeneratePersonalizedWorkoutPlanInput = z.infer<
  typeof GeneratePersonalizedWorkoutPlanInputSchema
>;

const GeneratePersonalizedWorkoutPlanOutputSchema = z.object({
  workoutPlan: z
    .string()
    .describe('A personalized workout plan based on the user input.'),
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
  prompt: `You are an expert fitness coach. Generate a personalized workout plan based on the user's fitness level, goals, available equipment, workout duration, and workout frequency.

Fitness Level: {{{fitnessLevel}}}
Goals: {{{goals}}}
Available Equipment: {{{equipment}}}
Workout Duration: {{{workoutDuration}}} minutes
Workout Frequency: {{{workoutFrequency}}} times per week

Workout Plan:`,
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
