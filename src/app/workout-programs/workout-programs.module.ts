import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { WorkoutProgramsPageRoutingModule } from './workout-programs-routing.module';

import { WorkoutProgramsPage } from './workout-programs.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    WorkoutProgramsPageRoutingModule
  ],
  declarations: [WorkoutProgramsPage]
})
export class WorkoutProgramsPageModule {}
