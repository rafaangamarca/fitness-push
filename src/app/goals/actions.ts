'use server';

import { z } from 'zod';
import { addDocumentNonBlocking, updateDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, serverTimestamp, doc } from 'firebase/firestore';
import { getAuthenticatedAppForUser } from '@/firebase/server-app';
import { revalidatePath } from 'next/cache';
import { Goal } from '@/lib/types';

const formSchema = z.object({
  name: z.string().min(3, 'El nombre debe tener al menos 3 caracteres.'),
  description: z.string().min(3, 'La descripción debe tener al menos 3 caracteres.'),
  targetValue: z.coerce.number({invalid_type_error: 'Introduce un número válido.'}),
  currentValue: z.coerce.number({invalid_type_error: 'Introduce un número válido.'}),
  endDate: z.string().refine((date) => !isNaN(Date.parse(date)), {
    message: 'La fecha no es válida.',
  }),
});

export type FormState = {
  message: string;
  errors?: {
    name?: string[];
    description?: string[];
    targetValue?: string[];
    currentValue?: string[];
    endDate?: string[];
    general?: string[];
  };
};

export async function addGoal(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const { firestore, user } = await getAuthenticatedAppForUser();
  if (!user) {
    return {
      message: 'Error de autenticación. Por favor, inicia sesión de nuevo.',
    };
  }

  const validatedFields = formSchema.safeParse({
    name: formData.get('name'),
    description: formData.get('description'),
    targetValue: formData.get('targetValue'),
    currentValue: formData.get('currentValue'),
    endDate: formData.get('endDate'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Por favor, corrige los errores a continuación.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const goalData = {
      ...validatedFields.data,
      startDate: serverTimestamp(),
      endDate: new Date(validatedFields.data.endDate),
      userProfileId: user.uid,
    };
    
    addDocumentNonBlocking(
      collection(firestore, `users/${user.uid}/goals`),
      goalData
    );

    revalidatePath('/goals');
    revalidatePath('/');
    
    return {
      message: '¡Tu meta ha sido creada con éxito!',
    };
  } catch (e) {
    console.error(e);
    return {
      message: 'Error al crear la meta. Por favor, inténtalo de nuevo.',
    };
  }
}

const updateValueSchema = z.object({
  value: z.coerce.number({ invalid_type_error: 'Introduce un número válido.'}),
});

export async function updateGoalValue(goal: Goal, formData: FormData): Promise<FormState> {
    const { firestore, user } = await getAuthenticatedAppForUser();
    if (!user) {
        return { message: 'No autenticado' };
    }

    const validatedFields = updateValueSchema.safeParse({
        value: formData.get('value'),
    });

    if (!validatedFields.success) {
        return {
        message: 'Valor inválido.',
        errors: { general: validatedFields.error.flatten().fieldErrors.value },
        };
    }

    try {
        const goalRef = doc(firestore, `users/${user.uid}/goals/${goal.id}`);
        updateDocumentNonBlocking(goalRef, { currentValue: validatedFields.data.value });
        revalidatePath('/goals');
        revalidatePath('/');
        return { message: 'Valor actualizado' };
    } catch (e) {
        console.error(e);
        return { message: 'Error al actualizar' };
    }
}
