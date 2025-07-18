import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardTechSupportAssignmentsUpComing } from './card-tech-support-assignments-up-coming';

describe('CardTechSupportAssignmentsUpComing', () => {
  let component: CardTechSupportAssignmentsUpComing;
  let fixture: ComponentFixture<CardTechSupportAssignmentsUpComing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardTechSupportAssignmentsUpComing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardTechSupportAssignmentsUpComing);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
