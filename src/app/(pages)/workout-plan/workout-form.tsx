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
          Generando...
        </>
      ) : (
        'Generar Plan'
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
            <CardTitle>Tu Perfil de Fitness</CardTitle>
            <CardDescription>
              Todos los campos son obligatorios para generar tu plan personalizado.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="fitnessLevel">Nivel de Condición Física</Label>
                <Select name="fitnessLevel" onValueChange={setFitnessLevel} value={fitnessLevel}>
                  <SelectTrigger id="fitnessLevel">
                    <SelectValue placeholder="Selecciona tu nivel" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="beginner">Principiante</SelectItem>
                    <SelectItem value="intermediate">Intermedio</SelectItem>
                    <SelectItem value="advanced">Avanzado</SelectItem>
                  </SelectContent>
                </Select>
                {state.errors?.fitnessLevel && (
                  <p className="text-sm text-destructive">
                    {state.errors.fitnessLevel[0]}
                  </p>
                )}
              </div>
                 <div className="space-y-2">
                <Label htmlFor="goals">Objetivo Principal</Label>
                <Input
                  id="goals"
                  name="goals"
                  placeholder="Ej., Pérdida de peso, ganar músculo"
                />
                {state.errors?.goals && (
                  <p className="text-sm text-destructive">
                    {state.errors.goals[0]}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="equipment">Equipo Disponible</Label>
              <Textarea
                id="equipment"
                name="equipment"
                placeholder="Ej., Mancuernas, bandas de resistencia, acceso a gimnasio completo"
              />
              {state.errors?.equipment && (
                <p className="text-sm text-destructive">
                  {state.errors.equipment[0]}
                </p>
              )}
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="workoutDuration">Duración del Entrenamiento (minutos)</Label>
                <Input
                  id="workoutDuration"
                  name="workoutDuration"
                  type="number"
                  placeholder="Ej., 45"
                />
                 {state.errors?.workoutDuration && (
                  <p className="text-sm text-destructive">
                    {state.errors.workoutDuration[0]}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="workoutFrequency">Entrenamientos por semana</Label>
                <Input
                  id="workoutFrequency"
                  name="workoutFrequency"
                  type="number"
                  placeholder="Ej., 3"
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
          <AlertTitle>¡Éxito!</AlertTitle>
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
            <h2 className="text-2xl font-bold tracking-tight font-headline mb-4 text-center">Tu Plan de Entrenamiento Personal</h2>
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
