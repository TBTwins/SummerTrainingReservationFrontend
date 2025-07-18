import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationAssignments } from './reservation-assignments';

describe('ReservationAssignments', () => {
  let component: ReservationAssignments;
  let fixture: ComponentFixture<ReservationAssignments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservationAssignments]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReservationAssignments);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
