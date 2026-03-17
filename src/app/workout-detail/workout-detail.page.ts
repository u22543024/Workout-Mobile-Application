import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { WorkoutService } from '../services/workout.service';


@Component({
  selector: 'app-workout-detail',
  standalone: false,
  templateUrl: 'workout-detail.page.html'
})
export class WorkoutDetailPage {
  workout: any;
  isCompleted: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private workoutService: WorkoutService,
    private router: Router
  ) {}

  ionViewWillEnter() {
    
    const id = +this.route.snapshot.paramMap.get('id')!;
    this.workout = this.workoutService.getWorkoutById(id);
    this.checkIfCompleted();
  }

  checkIfCompleted() {
    const username = localStorage.getItem('currentUser') || '';
    const completed = JSON.parse(localStorage.getItem(`${username}_completed`) || '[]');
    this.isCompleted = completed.includes(this.workout.ID);
  }

  completeWorkout() {
    const username = localStorage.getItem('currentUser') || '';
    const completed = JSON.parse(localStorage.getItem(`${username}_completed`) || '[]');
    if (!completed.includes(this.workout.ID)) {
      completed.push(this.workout.ID);
      localStorage.setItem(`${username}_completed`, JSON.stringify(completed));
      this.isCompleted = true;
      alert('Workout marked as completed!');
    }
  }

  goToDetails(id: number) {
    this.router.navigate(['/workout-detail', id]);
  }
}
