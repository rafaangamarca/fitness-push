'use client';

import { useMemo } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { GoalForm } from './goal-form';
import { useCollection } from '@/firebase/firestore/use-collection';
import { useFirebase, useMemoFirebase } from '@/firebase/provider';
import { collection, query, orderBy } from 'firebase/firestore';
import { GoalItem } from './goal-item';
import type { Goal } from '@/lib/types';
import { Target } from 'lucide-react';

export default function GoalsPage() {
  const { firestore, user } = useFirebase();

  const goalsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, `users/${user.uid}/goals`),
      orderBy('endDate', 'desc')
    );
  }, [firestore, user]);

  const {
    data: goals,
    isLoading,
    error,
  } = useCollection<Goal>(goalsQuery);

  const activeGoals = useMemo(() => goals?.filter(g => g.currentValue < g.targetValue) || [], [goals]);
  const completedGoals = useMemo(() => goals?.filter(g => g.currentValue >= g.targetValue) || [], [goals]);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <h1 className="text-3xl font-bold tracking-tight font-headline">
        Establecimiento de Metas
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Tus Metas</CardTitle>
              <CardDescription>
                Aquí puedes ver y gestionar tus metas de fitness.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading && (
                 <div className="text-center text-muted-foreground py-12">
                    <p>Cargando metas...</p>
                 </div>
              )}
               {error && (
                <p className="text-destructive">
                  Error al cargar las metas.
                </p>
              )}
              {!isLoading && !error && (!goals || goals.length === 0) && (
                <div className="text-center text-muted-foreground py-12 border-2 border-dashed rounded-xl">
                  <Target className="size-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="font-bold text-lg">Aún no has establecido ninguna meta</h3>
                  <p className="text-sm">Usa el formulario para añadir tu primer objetivo.</p>
                </div>
              )}
              
              {goals && goals.length > 0 && (
                <div className="space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold mb-4">Metas Activas</h3>
                        {activeGoals.length > 0 ? (
                            <div className="space-y-4">
                                {activeGoals.map(goal => <GoalItem key={goal.id} goal={goal} />)}
                            </div>
                        ) : (
                             <p className="text-sm text-muted-foreground">No tienes metas activas.</p>
                        )}
                    </div>
                     <div>
                        <h3 className="text-lg font-semibold mb-4 mt-8">Metas Completadas</h3>
                        {completedGoals.length > 0 ? (
                            <div className="space-y-4">
                                {completedGoals.map(goal => <GoalItem key={goal.id} goal={goal} />)}
                            </div>
                        ) : (
                             <p className="text-sm text-muted-foreground">Aún no has completado ninguna meta.</p>
                        )}
                    </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
        <div className="lg:sticky lg:top-8">
          <Card>
            <CardHeader>
              <CardTitle>Crear Nueva Meta</CardTitle>
              <CardDescription>
                Define un nuevo objetivo para mantenerte motivado.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <GoalForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
