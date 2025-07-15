import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Reserve } from '../layouts/mastersite/reserve-management/reserve.component';

describe('Reserve', () => {
  let component: Reserve;
  let fixture: ComponentFixture<Reserve>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reserve]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Reserve);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
