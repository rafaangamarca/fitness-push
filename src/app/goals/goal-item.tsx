'use client'

import type { Goal } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { updateGoalValue } from './actions';
import { Input } from '@/components/ui/input';
import { format, formatDistanceToNowStrict } from 'date-fns';
import { es } from 'date-fns/locale';
import { useState } from 'react';
import { useFormState } from 'react-dom';

interface GoalItemProps {
    goal: Goal;
}

export function GoalItem({ goal }: GoalItemProps) {
    const progressPercentage = Math.min(100, Math.round((goal.currentValue / goal.targetValue) * 100));
    
    const [isEditing, setIsEditing] = useState(false);
    
    const [state, formAction] = useFormState(updateGoalValue.bind(null, goal), { message: '' });

    const handleFormSubmit = (formData: FormData) => {
        formAction(formData);
        setIsEditing(false);
    }
    
    const isCompleted = goal.currentValue >= goal.targetValue;
    const endDate = goal.endDate.toDate();
    const isPastDue = !isCompleted && new Date() > endDate;

    return (
        <Card className={`transition-all ${isCompleted ? 'bg-primary/10 border-primary/50' : ''} ${isPastDue ? 'bg-destructive/10 border-destructive/50' : ''}`}>
            <CardContent className="p-4">
                <div className="flex justify-between items-start gap-4">
                    <div>
                        <p className={`font-bold ${isCompleted ? 'text-primary' : ''}`}>{goal.name}</p>
                        <p className="text-sm text-muted-foreground">{goal.description}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                            {isCompleted ? `Completada el ${format(endDate, 'PPP', { locale: es })}` : 
                             `Vence en ${formatDistanceToNowStrict(endDate, { locale: es, addSuffix: true })}`
                            }
                        </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                         <p className="font-semibold text-lg">{goal.currentValue} / {goal.targetValue}</p>
                    </div>
                </div>
                <div className="mt-4 space-y-2">
                    <Progress value={progressPercentage} className="h-2"/>
                    {!isCompleted && !isEditing && (
                        <Button variant="outline" size="sm" onClick={() => setIsEditing(true)} className="mt-2 text-xs">
                            Actualizar Progreso
                        </Button>
                    )}
                    {!isCompleted && isEditing && (
                        <form action={handleFormSubmit} className="flex gap-2 items-center mt-2">
                            <Input 
                                type="number" 
                                name="value" 
                                defaultValue={goal.currentValue} 
                                className="h-8"
                                step="0.1"
                            />
                            <Button size="sm" type="submit">Guardar</Button>
                            <Button variant="ghost" size="sm" onClick={() => setIsEditing(false)}>Cancelar</Button>
                        </form>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
