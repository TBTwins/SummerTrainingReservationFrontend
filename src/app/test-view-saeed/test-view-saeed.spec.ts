import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TestViewSaeed } from './test-view-saeed';

describe('TestViewSaeed', () => {
  let component: TestViewSaeed;
  let fixture: ComponentFixture<TestViewSaeed>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestViewSaeed]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TestViewSaeed);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
