
'use server';

import { z } from 'zod';
import { addDocumentNonBlocking } from '@/firebase/non-blocking-updates';
import { collection, serverTimestamp } from 'firebase/firestore';
import { getAuthenticatedAppForUser } from '@/firebase/server-app';
import { revalidatePath } from 'next/cache';

const formSchema = z.object({
  weight: z.coerce
    .number({ invalid_type_error: 'Por favor, introduce un número válido.' })
    .min(20, 'El peso debe ser de al menos 20 kg.')
    .max(300, 'El peso no puede exceder los 300 kg.'),
});

export type FormState = {
  message: string;
  errors?: {
    weight?: string[];
  };
};

export async function addProgressLog(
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
    weight: formData.get('weight'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Por favor, corrige los errores a continuación.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const progressLogData = {
      ...validatedFields.data,
      date: serverTimestamp(),
      userProfileId: user.uid,
    };
    
    addDocumentNonBlocking(
      collection(firestore, `users/${user.uid}/progressLogs`),
      progressLogData
    );

    revalidatePath('/progress');
    
    return {
      message: '¡Tu progreso ha sido registrado con éxito!',
    };
  } catch (e) {
    console.error(e);
    return {
      message: 'Error al registrar el progreso. Por favor, inténtalo de nuevo.',
    };
  }
}
