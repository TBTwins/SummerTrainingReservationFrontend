import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardTechSupportSupervisourAssignmentsPrevious } from './card-tech-support-supervisour-assignments-previous';

describe('CardTechSupportSupervisourAssignmentsPrevious', () => {
  let component: CardTechSupportSupervisourAssignmentsPrevious;
  let fixture: ComponentFixture<CardTechSupportSupervisourAssignmentsPrevious>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardTechSupportSupervisourAssignmentsPrevious]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardTechSupportSupervisourAssignmentsPrevious);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
