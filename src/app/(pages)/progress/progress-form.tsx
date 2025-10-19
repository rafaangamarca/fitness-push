
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { addProgressLog, type FormState } from './actions';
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
        'Guardar Progreso'
      )}
      <Save className="ml-2 h-4 w-4" />
    </Button>
  );
}

export function ProgressForm() {
  const [state, formAction] = useFormState(addProgressLog, initialState);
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
          <Label htmlFor="weight">Peso Actual (kg)</Label>
          <Input
            id="weight"
            name="weight"
            type="number"
            step="0.1"
            placeholder="Ej., 78.5"
          />
          {state.errors?.weight && (
            <p className="text-sm text-destructive">{state.errors.weight[0]}</p>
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
