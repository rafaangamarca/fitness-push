import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Target } from "lucide-react";

export default function GoalsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold tracking-tight font-headline mb-8">Goal Setting</h1>
      <Card>
        <CardHeader>
          <CardTitle>Coming Soon!</CardTitle>
          <CardDescription>Detailed goal setting and tracking are on the way.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center text-center text-muted-foreground min-h-[400px]">
          <Target className="size-16 mb-4 text-primary" />
          <p className="font-bold text-lg">This page is under construction.</p>
          <p>You&apos;ll soon be able to set and crush your fitness goals.</p>
        </CardContent>
      </Card>
    </div>
  );
}
