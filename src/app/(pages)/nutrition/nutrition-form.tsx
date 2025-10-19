'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { addNutritionEntry, type FormState } from './actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, Loader, AlertCircle, Save } from 'lucide-react';
import React, { useEffect, useRef } from 'react';

const initialState: FormState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full font-bold shadow-lg"
    >
      {pending ? (
        <>
          <Loader className="mr-2 h-4 w-4 animate-spin" />
          Guardando...
        </>
      ) : (
        'Guardar Comida'
      )}
      <Save className="ml-2 h-4 w-4" />
    </Button>
  );
}

export function NutritionForm() {
  const [state, formAction] = useFormState(addNutritionEntry, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && !state.errors) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <div>
      <form action={formAction} ref={formRef} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="foodName">Nombre del Alimento</Label>
          <Input id="foodName" name="foodName" placeholder="Ej., Pechuga de pollo" />
          {state.errors?.foodName && (
            <p className="text-sm text-destructive">{state.errors.foodName[0]}</p>
          )}
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="calories">Calorías</Label>
          <Input id="calories" name="calories" type="number" placeholder="Ej., 165" />
          {state.errors?.calories && (
            <p className="text-sm text-destructive">{state.errors.calories[0]}</p>
          )}
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="space-y-2">
            <Label htmlFor="protein">Proteína (g)</Label>
            <Input id="protein" name="protein" type="number" step="0.1" placeholder="31" />
            {state.errors?.protein && (
              <p className="text-sm text-destructive">{state.errors.protein[0]}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="carbs">Carbs (g)</Label>
            <Input id="carbs" name="carbs" type="number" step="0.1" placeholder="0" />
            {state.errors?.carbs && (
              <p className="text-sm text-destructive">{state.errors.carbs[0]}</p>
            )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="fat">Grasa (g)</Label>
            <Input id="fat" name="fat" type="number" step="0.1" placeholder="3.6" />
            {state.errors?.fat && (
              <p className="text-sm text-destructive">{state.errors.fat[0]}</p>
            )}
          </div>
        </div>
        
        <SubmitButton />
      </form>
      
      {state.message && (
        <div className="mt-6">
          {state.errors ? (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          ) : (
             <Alert>
              <CheckCircle className="h-4 w-4" />
              <AlertTitle>¡Éxito!</AlertTitle>
              <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}
        </div>
      )}
    </div>
  );
}
