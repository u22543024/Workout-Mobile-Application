import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class WorkoutService {
  private workouts = [
    { 
      ID: 1,
      Name: 'Weight Loss Program',
      Description: 'A high-intensity workout for burning fat.',
      Exercise: 'Jump Rope, Burpees, Sqauts',
      Duration: '45 mins',
      Equipment: 'Jump Rope'
    },
    { 
      ID: 2,
      Name: 'Muscle Gain Program',
      Description: 'Build muscle and strength',
      Exercise: 'Deadlifts, Bench Press, Pull-ups',
      Duration: '45 mins',
      Equipment: 'Barbell, Dumbbells'
    },
    { 
      ID: 3,
      Name: 'Cardio Program',
      Description: 'Improve endurance and burn calories',
      Exercise: 'Running, Jump Rope, Cycling',
      Duration: '30 mins',
      Equipment: 'Treadmill, Jump Rope, Stationary Bike'
    },
    { 
      ID: 4,
      Name: 'Flexibility & Mobility Program',
      Description: 'Enhance flexibility and improve movement',
      Exercise: 'Yoga, Stretching, Pilates',
      Duration: '40 mins',
      Equipment: 'Yoga Mat, Resistance Bands'
    },
  ];

  getWorkouts() {
    return this.workouts;
  }

  getWorkoutById(id: number) {
    return this.workouts.find(w => w.ID === id);
  }
}
