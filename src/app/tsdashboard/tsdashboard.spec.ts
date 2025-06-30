import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TSdashboard } from './tsdashboard';

describe('TSdashboard', () => {
  let component: TSdashboard;
  let fixture: ComponentFixture<TSdashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TSdashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TSdashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
