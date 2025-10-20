'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';

const plans = [
  {
    name: 'Básico',
    price: 'Gratis',
    priceDescription: 'Para siempre',
    description: 'Empieza tu viaje de fitness con las herramientas esenciales.',
    features: [
      'Seguimiento de hasta 3 metas',
      'Registro manual de nutrición',
      'Acceso a la biblioteca de ejercicios',
      'Generador de planes de IA (1 por mes)',
    ],
    buttonText: 'Plan Actual',
    isCurrent: true,
  },
  {
    name: 'Pro',
    price: '9.99€',
    priceDescription: 'por mes',
    description: 'Lleva tu fitness al siguiente nivel con funciones avanzadas.',
    features: [
      'Todo en el plan Básico, y además:',
      'Metas ilimitadas',
      'Análisis avanzado de progreso',
      'Generador de planes de IA ilimitados',
      'Participación en desafíos exclusivos',
    ],
    buttonText: 'Actualizar a Pro',
    isMostPopular: true,
  },
  {
    name: 'Premium',
    price: '19.99€',
    priceDescription: 'por mes',
    description: 'La experiencia definitiva con soporte personalizado.',
    features: [
      'Todo en el plan Pro, y además:',
      'Soporte prioritario por chat',
      'Consultas mensuales con un entrenador',
      'Planes de nutrición personalizados por IA',
      'Acceso anticipado a nuevas funciones',
    ],
    buttonText: 'Pasar a Premium',
  },
];

export default function MembershipsPage() {
  return (
    <div className="p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight font-headline">
            Elige tu Plan Perfecto
          </h1>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            Desbloquea todo el potencial de FitPulse y alcanza tus metas más
            rápido con una de nuestras membresías.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`flex flex-col h-full transition-all ${plan.isMostPopular ? 'border-primary ring-2 ring-primary shadow-lg' : ''}`}
            >
              <CardHeader className="relative">
                {plan.isMostPopular && (
                  <Badge className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2">
                    Más Popular
                  </Badge>
                )}
                <CardTitle className="text-2xl">{plan.name}</CardTitle>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-muted-foreground">
                    {plan.priceDescription}
                  </span>
                </div>
                <CardDescription>{plan.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-3 text-sm">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <Check className="size-4 text-primary mr-2 mt-0.5 shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button
                  className="w-full font-bold"
                  variant={plan.isMostPopular ? 'default' : 'outline'}
                  disabled={plan.isCurrent}
                >
                  {plan.buttonText}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
