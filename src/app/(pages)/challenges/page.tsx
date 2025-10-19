'use client';

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Trophy, Swords, PlusCircle } from 'lucide-react';
import type { Challenge, ChallengeParticipant } from '@/lib/types';
import { format, formatDistanceToNowStrict } from 'date-fns';
import { es } from 'date-fns/locale';

// Datos de ejemplo
const challenges: Challenge[] = [
  {
    id: '1',
    name: 'Desafío de Pasos Semanal',
    description: 'Acumula la mayor cantidad de pasos esta semana.',
    startDate: new Date('2024-07-22T00:00:00Z') as any,
    endDate: new Date('2024-07-28T23:59:59Z') as any,
    metric: 'pasos',
    status: 'activo',
  },
  {
    id: '2',
    name: 'Maestro del Cardio',
    description: 'Registra la mayor cantidad de minutos de entrenamiento de cardio.',
    startDate: new Date('2024-07-29T00:00:00Z') as any,
    endDate: new Date('2024-08-04T23:59:59Z') as any,
    metric: 'minutos de entrenamiento',
    status: 'próximo',
  },
];

const participants: ChallengeParticipant[] = [
    { id: 'user1', name: 'Ana', avatarUrl: 'https://i.pravatar.cc/150?u=user1', score: 45200 },
    { id: 'user2', name: 'Carlos', avatarUrl: 'https://i.pravatar.cc/150?u=user2', score: 42100 },
    { id: 'user3', name: 'Tú', avatarUrl: 'https://i.pravatar.cc/150?u=user3', score: 38500 },
    { id: 'user4', name: 'Elena', avatarUrl: 'https://i.pravatar.cc/150?u=user4', score: 35000 },
];

export default function ChallengesPage() {
  const activeChallenge = challenges.find(c => c.status === 'activo');
  const upcomingChallenges = challenges.filter(c => c.status === 'próximo');
  
  // Ordenar participantes por puntuación descendente
  const leaderboard = [...participants].sort((a, b) => b.score - a.score);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
            <h1 className="text-3xl font-bold tracking-tight font-headline flex items-center gap-2">
                <Swords className="size-8" /> Desafíos Semanales
            </h1>
            <p className="text-muted-foreground">Compite con amigos y mantente motivado.</p>
        </div>
        <Button className="shadow-lg font-bold">
            <PlusCircle className="mr-2" /> Crear Desafío
        </Button>
      </div>

      {activeChallenge ? (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <div className="flex justify-between items-center">
                <div>
                    <CardTitle className="text-2xl text-primary flex items-center gap-2">
                        <Trophy /> {activeChallenge.name}
                    </CardTitle>
                    <CardDescription>{activeChallenge.description}</CardDescription>
                </div>
                <div className="text-right">
                    <Badge variant="default" className="text-sm">Activo</Badge>
                    <p className="text-sm text-muted-foreground mt-1">
                        Termina {formatDistanceToNowStrict(activeChallenge.endDate.toDate(), { locale: es, addSuffix: true })}
                    </p>
                </div>
            </div>
          </CardHeader>
          <CardContent>
            <h3 className="font-semibold mb-4 text-lg">Clasificación Actual</h3>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">Pos.</TableHead>
                  <TableHead>Participante</TableHead>
                  <TableHead className="text-right">Puntuación ({activeChallenge.metric})</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leaderboard.map((p, index) => (
                  <TableRow key={p.id} className={p.name === 'Tú' ? 'bg-primary/10' : ''}>
                    <TableCell className="font-bold text-lg">{index + 1}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarImage src={p.avatarUrl} alt={p.name} />
                          <AvatarFallback>{p.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{p.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-mono text-lg">{p.score.toLocaleString('es-ES')}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ) : (
        <Card className="text-center text-muted-foreground py-12 border-2 border-dashed rounded-xl">
             <Trophy className="size-12 mx-auto text-muted-foreground/50 mb-4" />
             <h3 className="font-bold text-lg">No hay desafíos activos en este momento</h3>
             <p className="text-sm">¡Crea uno nuevo para empezar a competir!</p>
        </Card>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Próximos Desafíos</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {upcomingChallenges.length > 0 ? (
            upcomingChallenges.map(c => (
              <div key={c.id} className="flex justify-between items-center p-3 rounded-lg bg-card-foreground/[.03]">
                <div>
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-sm text-muted-foreground">{c.description}</p>
                   <p className="text-xs text-muted-foreground mt-1">
                        Empieza el {format(c.startDate.toDate(), 'PPP', { locale: es })}
                    </p>
                </div>
                <Button variant="outline">Unirse</Button>
              </div>
            ))
          ) : (
             <p className="text-sm text-muted-foreground text-center py-4">No hay desafíos programados.</p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
