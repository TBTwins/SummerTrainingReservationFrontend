import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardTechSupportAssignmentsCurrent } from './card-tech-support-assignments-current';

describe('CardTechSupportAssignmentsCurrent', () => {
  let component: CardTechSupportAssignmentsCurrent;
  let fixture: ComponentFixture<CardTechSupportAssignmentsCurrent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardTechSupportAssignmentsCurrent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardTechSupportAssignmentsCurrent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
