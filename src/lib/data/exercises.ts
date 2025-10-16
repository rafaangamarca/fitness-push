import type { Exercise } from '@/lib/types';

export const exercises: Exercise[] = [
  {
    name: 'Bench Press',
    muscleGroup: 'Chest',
    difficulty: 'Intermediate',
    instructions: 'Lie on a flat bench, grab the barbell with a medium-width grip, and lower it to your mid-chest. Push the barbell back up until your arms are fully extended.',
    imageId: '6',
  },
  {
    name: 'Barbell Squat',
    muscleGroup: 'Legs',
    difficulty: 'Intermediate',
    instructions: 'Place a barbell on your upper back. Squat down by bending your hips and knees until your thighs are at least parallel to the floor. Return to the starting position.',
    imageId: '7',
  },
  {
    name: 'Deadlift',
    muscleGroup: 'Back',
    difficulty: 'Advanced',
    instructions: 'Stand with your mid-foot under the barbell. Bend over and grab the bar with a shoulder-width grip. Lift the bar by extending your hips and knees. Lower it back down with control.',
    imageId: '8',
  },
  {
    name: 'Pull-up',
    muscleGroup: 'Back',
    difficulty: 'Intermediate',
    instructions: 'Hang from a pull-up bar with your hands slightly wider than shoulder-width apart. Pull your body up until your chin is over the bar. Lower your body back down.',
    imageId: '9',
  },
  {
    name: 'Overhead Press',
    muscleGroup: 'Shoulders',
    difficulty: 'Intermediate',
    instructions: 'Stand with the barbell on your front shoulders. Press the bar overhead until your arms are fully extended. Lower it back to your shoulders with control.',
    imageId: '5',
  },
  {
    name: 'Plank',
    muscleGroup: 'Core',
    difficulty: 'Beginner',
    instructions: 'Hold a push-up position with your body forming a straight line from your head to your heels. Engage your core and hold for the desired amount of time.',
    imageId: '4',
  },
];
