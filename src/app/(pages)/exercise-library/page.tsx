import Image from 'next/image';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import type { Exercise } from '@/lib/types';
import { exercises } from '@/lib/data/exercises';

export default function ExerciseLibraryPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight font-headline">
          Biblioteca de Ejercicios
        </h1>
        <p className="text-muted-foreground">
          Encuentra tu próximo ejercicio favorito.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exercises.map((exercise: Exercise) => {
          const image = PlaceHolderImages.find((p) => p.id === exercise.imageId);
          return (
            <Card key={exercise.name} className="flex flex-col">
              <CardHeader>
                <div className="relative aspect-video w-full mb-4">
                  <Image
                    src={image?.imageUrl ?? `https://picsum.photos/seed/${exercise.imageId}/400/300`}
                    alt={exercise.name}
                    fill
                    className="rounded-md object-cover"
                    data-ai-hint={image?.imageHint ?? 'fitness exercise'}
                  />
                </div>
                <CardTitle>{exercise.name === 'press banca' ? 'Press de Banca' : exercise.name}</CardTitle>
                <div className="flex gap-2 pt-1">
                  <Badge variant="secondary">{exercise.muscleGroup}</Badge>
                  <Badge variant="outline">{exercise.difficulty}</Badge>
                </div>
              </CardHeader>
              <CardContent className="flex-grow flex flex-col">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="item-1">
                    <AccordionTrigger>Cómo realizar</AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {exercise.instructions}
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
