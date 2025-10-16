import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { LineChart } from "lucide-react";

export default function ProgressPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold tracking-tight font-headline mb-8">Progress Tracking</h1>
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon!</CardTitle>
          <CardDescription>Detailed progress charts and analytics are on the way.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center text-center text-muted-foreground min-h-[400px]">
          <LineChart className="size-16 mb-4 text-primary" />
          <p className="font-bold text-lg">This page is under construction.</p>
          <p>You&apos;ll soon be able to track your lifts, measurements, and more.</p>
        </CardContent>
      </Card>
    </div>
  );
}
