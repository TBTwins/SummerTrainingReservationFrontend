import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Mohammadtest } from './mohammadtest';

describe('Mohammadtest', () => {
  let component: Mohammadtest;
  let fixture: ComponentFixture<Mohammadtest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mohammadtest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Mohammadtest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
