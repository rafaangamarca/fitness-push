'use server';

import { z } from 'zod';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, serverTimestamp } from 'firebase/firestore';
import { getAuthenticatedAppForUser } from '@/firebase/server-app';
import { revalidatePath } from 'next/cache';

const formSchema = z.object({
  foodName: z.string().min(2, 'El nombre debe tener al menos 2 caracteres.'),
  calories: z.coerce.number().min(0, 'Las calorías no pueden ser negativas.'),
  protein: z.coerce.number().min(0, 'La proteína no puede ser negativa.'),
  carbs: z.coerce.number().min(0, 'Los carbohidratos no pueden ser negativos.'),
  fat: z.coerce.number().min(0, 'La grasa no puede ser negativa.'),
});

export type FormState = {
  message: string;
  errors?: {
    foodName?: string[];
    calories?: string[];
    protein?: string[];
    carbs?: string[];
    fat?: string[];
  };
};

export async function addNutritionEntry(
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
    foodName: formData.get('foodName'),
    calories: formData.get('calories'),
    protein: formData.get('protein'),
    carbs: formData.get('carbs'),
    fat: formData.get('fat'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Por favor, corrige los errores a continuación.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const nutritionEntryData = {
      ...validatedFields.data,
      date: serverTimestamp(),
      userProfileId: user.uid,
    };
    
    addDocumentNonBlocking(
      collection(firestore, `users/${user.uid}/nutritionEntries`),
      nutritionEntryData
    );

    revalidatePath('/nutrition');
    
    return {
      message: '¡Tu comida ha sido registrada con éxito!',
    };
  } catch (e) {
    console.error(e);
    return {
      message: 'Error al registrar la comida. Por favor, inténtalo de nuevo.',
    };
  }
}
