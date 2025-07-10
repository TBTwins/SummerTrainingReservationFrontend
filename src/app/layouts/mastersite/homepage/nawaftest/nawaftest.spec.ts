import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Nawaftest } from './nawaftest';

describe('Nawaftest', () => {
  let component: Nawaftest;
  let fixture: ComponentFixture<Nawaftest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Nawaftest]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Nawaftest);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
