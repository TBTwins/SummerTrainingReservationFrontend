import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateReserve } from './create-reserve';

describe('Reserve', () => {
  let component: CreateReserve;
  let fixture: ComponentFixture<CreateReserve>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateReserve]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateReserve);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
