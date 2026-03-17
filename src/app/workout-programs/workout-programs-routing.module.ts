import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { WorkoutProgramsPage } from './workout-programs.page';

const routes: Routes = [
  {
    path: '',
    component: WorkoutProgramsPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class WorkoutProgramsPageRoutingModule {}
