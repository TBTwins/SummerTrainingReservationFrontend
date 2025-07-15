import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardInstructorReservationUpcoming } from './card-instructor-reservation-upcoming';

describe('CardInstructorReservationUpcoming', () => {
  let component: CardInstructorReservationUpcoming;
  let fixture: ComponentFixture<CardInstructorReservationUpcoming>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardInstructorReservationUpcoming]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardInstructorReservationUpcoming);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
