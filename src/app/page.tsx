'use client'

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Bot, Dumbbell, Target, NotebookText } from 'lucide-react';
import Link from 'next/link';
import { Progress } from '@/components/ui/progress';
import { ProgressChart } from '@/components/progress-chart';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useFirebase, useMemoFirebase } from '@/firebase/provider';
import { useCollection } from '@/firebase';
import { collection, query, where, limit, orderBy } from 'firebase/firestore';
import type { Goal } from '@/lib/types';
import { useMemo } from 'react';

function ActiveGoalCard() {
  const { firestore, user } = useFirebase();

  const activeGoalQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, `users/${user.uid}/goals`),
      where('currentValue', '<', 'targetValue'),
      orderBy('currentValue', 'desc'),
      orderBy('endDate', 'asc'),
      limit(1)
    );
  }, [firestore, user]);

  const { data: goals, isLoading } = useCollection<Goal>(activeGoalQuery);

  const activeGoal = useMemo(() => goals?.[0], [goals]);

  const progressPercentage = useMemo(() => {
    if (!activeGoal) return 0;
    return (activeGoal.currentValue / activeGoal.targetValue) * 100;
  }, [activeGoal]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Meta Activa</CardTitle>
        <CardDescription>Tu objetivo principal y tu progreso.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {isLoading && <p>Cargando meta...</p>}
        {!isLoading && !activeGoal && (
          <div className="text-center text-muted-foreground py-4">
            <p>No tienes una meta activa.</p>
            <Button variant="link" asChild><Link href="/goals">Crea una ahora</Link></Button>
          </div>
        )}
        {activeGoal && (
           <>
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-full bg-primary/10">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold">{activeGoal.name}</p>
                <p className="text-sm text-muted-foreground">
                  Objetivo: {activeGoal.targetValue} / Actual: {activeGoal.currentValue}
                </p>
              </div>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </>
        )}
        <Button variant="outline" className="w-full" asChild>
          <Link href="/goals">
            Ver Todas las Metas <ArrowRight className="ml-2" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  )
}


export default function Page() {
  const heroImage = PlaceHolderImages.find((p) => p.id === '6');

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Panel de control
          </h1>
          <p className="text-muted-foreground">
            ¡Bienvenido de nuevo! Aquí tienes un resumen de tu estado físico.
          </p>
        </div>
        <Button
          asChild
          className="shadow-lg font-bold"
        >
          <Link href="/workout-plan">
            Generar Nuevo Entrenamiento <Bot className="ml-2" />
          </Link>
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Progreso de esta semana</CardTitle>
            <CardDescription>
              Volumen levantado esta semana en comparación con la semana pasada.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ProgressChart />
          </CardContent>
        </Card>
        <ActiveGoalCard />
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Entrenamiento de Hoy</CardTitle>
            <CardDescription>Día de Pecho - ¡Da lo mejor de ti!</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-start gap-4">
              <Image
                src={heroImage?.imageUrl ?? 'https://picsum.photos/seed/6/150/150'}
                width={120}
                height={120}
                alt="Entrenamiento de Hoy"
                className="rounded-lg object-cover aspect-square"
                data-ai-hint={heroImage?.imageHint ?? 'chest workout'}
              />
              <div className="space-y-3 flex-1 text-sm">
                <div className="flex justify-between items-center">
                  <p>Press banca</p>
                  <p className="font-medium text-muted-foreground">
                    3 series x 8-10 reps
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p>Press Inclinado con Mancuernas</p>
                  <p className="font-medium text-muted-foreground">
                    3 series x 10-12 reps
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p>Aperturas con Cable</p>
                  <p className="font-medium text-muted-foreground">
                    4 series x 12-15 reps
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Accesos Rápidos</CardTitle>
            <CardDescription>Pasa directamente a la acción.</CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-2 gap-4">
            <Button
              variant="secondary"
              className="h-24 flex-col gap-2 text-base"
              asChild
            >
              <Link href="/nutrition">
                <NotebookText />
                Registrar Nutrición
              </Link>
            </Button>
            <Button
              variant="secondary"
              className="h-24 flex-col gap-2 text-base"
              asChild
            >
              <Link href="/exercise-library">
                <Dumbbell />
                Explorar Ejercicios
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
