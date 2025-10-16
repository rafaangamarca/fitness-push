import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Target } from "lucide-react";

export default function GoalsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold tracking-tight font-headline mb-8">Establecimiento de Metas</h1>
      <Card>
        <CardHeader>
          <CardTitle>¡Próximamente!</CardTitle>
          <CardDescription>El establecimiento y seguimiento detallado de metas está en camino.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center text-center text-muted-foreground min-h-[400px]">
          <Target className="size-16 mb-4 text-primary" />
          <p className="font-bold text-lg">Esta página está en construcción.</p>
          <p>Pronto podrás establecer y alcanzar tus metas de fitness.</p>
        </CardContent>
      </Card>
    </div>
  );
}
