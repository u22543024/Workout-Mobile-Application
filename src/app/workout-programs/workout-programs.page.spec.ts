import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WorkoutProgramsPage } from './workout-programs.page';

describe('WorkoutProgramsPage', () => {
  let component: WorkoutProgramsPage;
  let fixture: ComponentFixture<WorkoutProgramsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(WorkoutProgramsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
