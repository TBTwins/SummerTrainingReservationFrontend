import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResUpcoming } from './res-upcoming';

describe('ResUpcoming', () => {
  let component: ResUpcoming;
  let fixture: ComponentFixture<ResUpcoming>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResUpcoming]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResUpcoming);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
