import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { NotebookText } from "lucide-react";

export default function NutritionPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold tracking-tight font-headline mb-8">Nutrition Tracking</h1>
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon!</CardTitle>
          <CardDescription>Calorie and macro tracking features are being prepared.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center text-center text-muted-foreground min-h-[400px]">
          <NotebookText className="size-16 mb-4 text-primary" />
          <p className="font-bold text-lg">This page is under construction.</p>
          <p>You&apos;ll soon be able to log your meals and track your nutrition.</p>
        </CardContent>
      </Card>
    </div>
  );
}
