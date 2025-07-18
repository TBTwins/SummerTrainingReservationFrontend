import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AssignmentsManagement } from './assignments-management';

describe('AssignmentsManagement', () => {
  let component: AssignmentsManagement;
  let fixture: ComponentFixture<AssignmentsManagement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AssignmentsManagement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AssignmentsManagement);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
