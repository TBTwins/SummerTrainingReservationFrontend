import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardTechSupportAssignmentsPrevious } from './card-tech-support-assignments-previous';

describe('CardTechSupportAssignmentsPrevious', () => {
  let component: CardTechSupportAssignmentsPrevious;
  let fixture: ComponentFixture<CardTechSupportAssignmentsPrevious>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardTechSupportAssignmentsPrevious]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardTechSupportAssignmentsPrevious);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
