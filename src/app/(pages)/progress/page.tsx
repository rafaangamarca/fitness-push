import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { LineChart } from "lucide-react";

export default function ProgressPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold tracking-tight font-headline mb-8">Seguimiento de Progreso</h1>
      <Card>
        <CardHeader>
          <CardTitle>¡Próximamente!</CardTitle>
          <CardDescription>Gráficos de progreso detallados y análisis están en camino.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center text-center text-muted-foreground min-h-[400px]">
          <LineChart className="size-16 mb-4 text-primary" />
          <p className="font-bold text-lg">Esta página está en construcción.</p>
          <p>Pronto podrás seguir tus levantamientos, medidas y más.</p>
        </CardContent>
      </Card>
    </div>
  );
}
