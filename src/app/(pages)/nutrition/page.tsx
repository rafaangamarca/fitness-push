import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { NotebookText } from "lucide-react";

export default function NutritionPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold tracking-tight font-headline mb-8">Seguimiento de Nutrición</h1>
      <Card>
        <CardHeader>
          <CardTitle>¡Próximamente!</CardTitle>
          <CardDescription>Se están preparando las funciones de seguimiento de calorías y macros.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center text-center text-muted-foreground min-h-[400px]">
          <NotebookText className="size-16 mb-4 text-primary" />
          <p className="font-bold text-lg">Esta página está en construcción.</p>
          <p>Pronto podrás registrar tus comidas y seguir tu nutrición.</p>
        </CardContent>
      </Card>
    </div>
  );
}
