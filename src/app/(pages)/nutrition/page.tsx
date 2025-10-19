'use client';

import { useMemo } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { NutritionForm } from './nutrition-form';
import { useCollection } from '@/firebase/firestore/use-collection';
import { useFirebase, useMemoFirebase } from '@/firebase/provider';
import { collection, query, orderBy } from 'firebase/firestore';
import type { NutritionEntry } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';
import { NotebookText } from 'lucide-react';

export default function NutritionPage() {
  const { firestore, user } = useFirebase();

  const nutritionQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, `users/${user.uid}/nutritionEntries`),
      orderBy('date', 'desc')
    );
  }, [firestore, user]);

  const {
    data: nutritionEntries,
    isLoading,
    error,
  } = useCollection<NutritionEntry>(nutritionQuery);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <h1 className="text-3xl font-bold tracking-tight font-headline">
        Seguimiento de Nutrición
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Historial de Comidas</CardTitle>
              <CardDescription>
                Aquí puedes ver tus registros de comidas.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading && (
                <div className="text-center text-muted-foreground py-12">
                  <p>Cargando registros...</p>
                </div>
              )}
              {error && (
                <p className="text-destructive">
                  Error al cargar los registros.
                </p>
              )}
              {!isLoading && !error && (!nutritionEntries || nutritionEntries.length === 0) && (
                <div className="text-center text-muted-foreground py-12 border-2 border-dashed rounded-xl">
                  <NotebookText className="size-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="font-bold text-lg">Aún no has registrado ninguna comida</h3>
                  <p className="text-sm">Usa el formulario para añadir tu primera entrada.</p>
                </div>
              )}
              {nutritionEntries && nutritionEntries.length > 0 && (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Fecha</TableHead>
                      <TableHead>Alimento</TableHead>
                      <TableHead className="text-right">Calorías</TableHead>
                      <TableHead className="text-right">Proteína (g)</TableHead>
                      <TableHead className="text-right">Carbs (g)</TableHead>
                      <TableHead className="text-right">Grasa (g)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {nutritionEntries.map((entry) => (
                      <TableRow key={entry.id}>
                        <TableCell>
                          {format(entry.date.toDate(), 'P', { locale: es })}
                        </TableCell>
                        <TableCell className="font-medium">{entry.foodName}</TableCell>
                        <TableCell className="text-right">{entry.calories}</TableCell>
                        <TableCell className="text-right">{entry.protein}</TableCell>
                        <TableCell className="text-right">{entry.carbs}</TableCell>
                        <TableCell className="text-right">{entry.fat}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>
        <div className="lg:sticky lg:top-8">
          <Card>
            <CardHeader>
              <CardTitle>Registrar Comida</CardTitle>
              <CardDescription>
                Añade una nueva entrada a tu diario de comidas.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <NutritionForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
