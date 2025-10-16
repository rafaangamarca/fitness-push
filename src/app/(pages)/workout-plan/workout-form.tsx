'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generatePlan, type FormState } from './actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Bot, Terminal, CheckCircle, Loader, AlertCircle } from 'lucide-react';
import React from 'react';

const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full bg-[#7CFC00] text-primary-foreground font-bold shadow-lg hover:bg-[#7CFC00]/90"
    >
      {pending ? (
        <>
          <Loader className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        'Generate Plan'
      )}
      <Bot className="ml-2 h-4 w-4" />
    </Button>
  );
}

export function WorkoutForm() {
  const [state, formAction] = useFormState(generatePlan, initialState);

  const [fitnessLevel, setFitnessLevel] = React.useState('');

  return (
    <div>
      <form action={formAction}>
        <Card>
          <CardHeader>
            <CardTitle>Your Fitness Profile</CardTitle>
            <CardDescription>
              All fields are required to generate your personalized plan.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="fitnessLevel">Fitness Level</Label>
                <Select name="fitnessLevel" onValueChange={setFitnessLevel} value={fitnessLevel}>
                  <SelectTrigger id="fitnessLevel">
                    <SelectValue placeholder="Select your level" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Beginner</SelectItem>
                    <SelectItem value="intermediate">Intermediate</SelectItem>
                    <SelectItem value="advanced">Advanced</SelectItem>
                  </SelectContent>
                </Select>
                {state.errors?.fitnessLevel && (
                  <p className="text-sm text-destructive">
                    {state.errors.fitnessLevel[0]}
                  </p>
                )}
              </div>
                 <div className="space-y-2">
                <Label htmlFor="goals">Primary Goal</Label>
                <Input
                  id="goals"
                  name="goals"
                  placeholder="e.g., Weight loss, muscle gain"
                />
                {state.errors?.goals && (
                  <p className="text-sm text-destructive">
                    {state.errors.goals[0]}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="equipment">Available Equipment</Label>
              <Textarea
                id="equipment"
                name="equipment"
                placeholder="e.g., Dumbbells, resistance bands, full gym access"
              />
              {state.errors?.equipment && (
                <p className="text-sm text-destructive">
                  {state.errors.equipment[0]}
                </p>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="workoutDuration">Workout Duration (minutes)</Label>
                <Input
                  id="workoutDuration"
                  name="workoutDuration"
                  type="number"
                  placeholder="e.g., 45"
                />
                 {state.errors?.workoutDuration && (
                  <p className="text-sm text-destructive">
                    {state.errors.workoutDuration[0]}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="workoutFrequency">Workouts per week</Label>
                <Input
                  id="workoutFrequency"
                  name="workoutFrequency"
                  type="number"
                  placeholder="e.g., 3"
                />
                {state.errors?.workoutFrequency && (
                  <p className="text-sm text-destructive">
                    {state.errors.workoutFrequency[0]}
                  </p>
                )}
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </Card>
      </form>
      {state.message && state.workoutPlan && (
        <Alert className="mt-8">
          <CheckCircle className="h-4 w-4" />
          <AlertTitle>Success!</AlertTitle>
          <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}

      {state.message && state.errors && (
         <Alert variant="destructive" className="mt-8">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>{state.message}</AlertDescription>
        </Alert>
      )}

      {state.workoutPlan && (
        <div className="mt-8">
            <h2 className="text-2xl font-bold tracking-tight font-headline mb-4 text-center">Your Personal Workout Plan</h2>
          <Card className="bg-primary/5">
            <CardContent className="p-6">
              <pre className="whitespace-pre-wrap font-body text-sm">
                {state.workoutPlan}
              </pre>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
