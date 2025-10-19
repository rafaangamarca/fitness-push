'use client';

import { useMemo } from 'react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { ProgressForm } from './progress-form';
import { useCollection } from '@/firebase/firestore/use-collection';
import { useFirebase, useMemoFirebase } from '@/firebase/provider';
import { collection, query, orderBy } from 'firebase/firestore';
import { ProgressChart } from './progress-chart';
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
import type { ProgressLog } from '@/lib/types';
import { LineChart } from 'lucide-react';

export default function ProgressPage() {
  const { firestore, user } = useFirebase();

  const progressLogsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(
      collection(firestore, `users/${user.uid}/progressLogs`),
      orderBy('date', 'asc')
    );
  }, [firestore, user]);

  const {
    data: progressLogs,
    isLoading,
    error,
  } = useCollection<ProgressLog>(progressLogsQuery);

  const chartData = useMemo(() => {
    if (!progressLogs) return [];
    return progressLogs.map((log) => ({
      date: format(log.date.toDate(), 'dd MMM', { locale: es }),
      weight: log.weight,
    }));
  }, [progressLogs]);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <h1 className="text-3xl font-bold tracking-tight font-headline">
        Seguimiento de Progreso
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Gráfico de Peso</CardTitle>
              <CardDescription>
                Tu progreso de peso a lo largo del tiempo.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading && <div className="text-center p-8">Cargando gráfico...</div>}
              {error && (
                <p className="text-destructive">
                  Error al cargar los datos del gráfico.
                </p>
              )}
              {progressLogs && progressLogs.length > 0 && <ProgressChart data={chartData} />}
              {!isLoading && !error && progressLogs && progressLogs.length === 0 && (
                <div className="text-center text-muted-foreground py-12 border-2 border-dashed rounded-xl">
                  <LineChart className="size-12 mx-auto text-muted-foreground/50 mb-4" />
                  <h3 className="font-bold text-lg">Aún no hay datos para mostrar.</h3>
                  <p className="text-sm">Añade una entrada de progreso para empezar.</p>
                </div>
              )}
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Historial de Progreso</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha</TableHead>
                    <TableHead className="text-right">Peso (kg)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {isLoading && (
                    <TableRow>
                      <TableCell colSpan={2} className="text-center">
                        Cargando...
                      </TableCell>
                    </TableRow>
                  )}
                  {progressLogs && progressLogs.length > 0 ? (
                    progressLogs
                      .slice()
                      .reverse()
                      .map((log) => (
                        <TableRow key={log.id}>
                          <TableCell>
                            {format(log.date.toDate(), 'PPP', { locale: es })}
                          </TableCell>
                          <TableCell className="text-right">
                            {log.weight}
                          </TableCell>
                        </TableRow>
                      ))
                  ) : (
                    !isLoading && (
                      <TableRow>
                        <TableCell colSpan={2} className="text-center">
                          No hay registros de progreso.
                        </TableCell>
                      </TableRow>
                    )
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
        <div className="lg:sticky lg:top-8">
          <Card>
            <CardHeader>
              <CardTitle>Registrar Progreso</CardTitle>
              <CardDescription>
                Añade una nueva entrada para seguir tu evolución.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ProgressForm />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
