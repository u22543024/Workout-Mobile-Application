import { Component, OnInit } from '@angular/core';
import { WorkoutService } from '../services/workout.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-workout-programs',
  templateUrl: './workout-programs.page.html',
  standalone:false,
  styleUrls: ['./workout-programs.page.scss'],
})
export class WorkoutProgramsPage {

  workouts: any[] = [];

  constructor(private workoutService: WorkoutService, private router: Router) {
    this.workouts = this.workoutService.getWorkouts();
  }

  
  goToDetails(ID: number) {
    this.router.navigate(['/workout-detail', ID]);
  }
}


