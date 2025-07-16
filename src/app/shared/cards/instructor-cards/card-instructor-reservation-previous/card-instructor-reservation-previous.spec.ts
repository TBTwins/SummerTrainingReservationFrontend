import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardInstructorReservationPrevious } from './card-instructor-reservation-previous';

describe('CardInstructorReservationPrevious', () => {
  let component: CardInstructorReservationPrevious;
  let fixture: ComponentFixture<CardInstructorReservationPrevious>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardInstructorReservationPrevious]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardInstructorReservationPrevious);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
