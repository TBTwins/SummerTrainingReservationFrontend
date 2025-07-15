import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardTechSupportSupervisourReservationsUpComing } from './card-tech-support-supervisour-reservations-up-coming';

describe('CardTechSupportSupervisourReservationsUpComing', () => {
  let component: CardTechSupportSupervisourReservationsUpComing;
  let fixture: ComponentFixture<CardTechSupportSupervisourReservationsUpComing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardTechSupportSupervisourReservationsUpComing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardTechSupportSupervisourReservationsUpComing);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
