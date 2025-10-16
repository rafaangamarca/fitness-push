import { WorkoutForm } from './workout-form';

export default function WorkoutPlanPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight font-headline">
            Plan de Entrenamiento con IA
          </h1>
          <p className="text-muted-foreground mt-2">
            Cuéntanos sobre ti y deja que nuestra IA cree el plan perfecto para ti.
          </p>
        </div>
        <WorkoutForm />
      </div>
    </div>
  );
}
