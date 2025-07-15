import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardTechSupportSupervisourAssignmentsUpComing } from './card-tech-support-supervisour-assignments-up-coming';

describe('CardTechSupportSupervisourAssignmentsUpComing', () => {
  let component: CardTechSupportSupervisourAssignmentsUpComing;
  let fixture: ComponentFixture<CardTechSupportSupervisourAssignmentsUpComing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardTechSupportSupervisourAssignmentsUpComing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardTechSupportSupervisourAssignmentsUpComing);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
