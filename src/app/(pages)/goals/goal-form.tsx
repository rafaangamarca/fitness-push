'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { addGoal, type FormState } from './actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { CheckCircle, Loader, AlertCircle, Save } from 'lucide-react';
import React, { useEffect, useRef } from 'react';
import { Textarea } from '@/components/ui/textarea';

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
        'Guardar Meta'
      )}
      <Save className="ml-2 h-4 w-4" />
    </Button>
  );
}

export function GoalForm() {
  const [state, formAction] = useFormState(addGoal, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.message && !state.errors) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <div>
      <form action={formAction} ref={formRef} className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="name">Nombre de la Meta</Label>
          <Input id="name" name="name" placeholder="Ej., Perder 10kg" />
          {state.errors?.name && (
            <p className="text-sm text-destructive">{state.errors.name[0]}</p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="description">Descripción</Label>
          <Textarea id="description" name="description" placeholder="Ej., Quiero mejorar mi resistencia y salud." />
           {state.errors?.description && (
            <p className="text-sm text-destructive">{state.errors.description[0]}</p>
          )}
        </div>
        <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <Label htmlFor="targetValue">Valor Objetivo</Label>
                <Input id="targetValue" name="targetValue" type="number" step="0.1" placeholder="Ej., 70"/>
                 {state.errors?.targetValue && (
                    <p className="text-sm text-destructive">{state.errors.targetValue[0]}</p>
                )}
            </div>
            <div className="space-y-2">
                <Label htmlFor="currentValue">Valor Actual</Label>
                <Input id="currentValue" name="currentValue" type="number" step="0.1" placeholder="Ej., 80"/>
                {state.errors?.currentValue && (
                    <p className="text-sm text-destructive">{state.errors.currentValue[0]}</p>
                )}
            </div>
        </div>
         <div className="space-y-2">
          <Label htmlFor="endDate">Fecha Límite</Label>
          <Input id="endDate" name="endDate" type="date"/>
           {state.errors?.endDate && (
            <p className="text-sm text-destructive">{state.errors.endDate[0]}</p>
          )}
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
