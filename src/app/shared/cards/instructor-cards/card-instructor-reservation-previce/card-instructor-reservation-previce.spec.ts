import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardInstructorReservationPrevice } from './card-instructor-reservation-previce';

describe('CardInstructorReservationPrevice', () => {
  let component: CardInstructorReservationPrevice;
  let fixture: ComponentFixture<CardInstructorReservationPrevice>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardInstructorReservationPrevice]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardInstructorReservationPrevice);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
