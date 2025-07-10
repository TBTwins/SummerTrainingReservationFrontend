import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupportReservationCardList } from './support-reservation-card-list';

describe('SupportReservationCardList', () => {
  let component: SupportReservationCardList;
  let fixture: ComponentFixture<SupportReservationCardList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SupportReservationCardList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SupportReservationCardList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
