import { Component, OnInit } from '@angular/core';
import { WorkoutService } from '../services/workout.service';

@Component({
  selector: 'app-progress',
  standalone:false,
  templateUrl: 'progress.page.html'
})
export class ProgressPage implements OnInit {
  completedWorkouts: { name: string; status: string }[] = [];

  constructor(private workoutService: WorkoutService) {}
  ngOnInit() {
    this.loadCompletedWorkouts();
  }

  loadCompletedWorkouts() {
    const username = localStorage.getItem('currentUser') || '';
    const completedIds: number[] = JSON.parse(localStorage.getItem(`${username}_completed`) || '[]');

    
    this.completedWorkouts = completedIds
      .map(id => {
        const workout = this.workoutService.getWorkoutById(id);
        return workout
          ? { name: workout.Name, status: 'Completed' }
          : { name: `Workout ID ${id}`, status: 'Completed' }; 
      });
  }

  resetProgress() {
    const username = localStorage.getItem('currentUser') || '';
    localStorage.removeItem(`${username}_completed`);
    this.completedWorkouts = [];
    alert('Progress reset');
  }
}
