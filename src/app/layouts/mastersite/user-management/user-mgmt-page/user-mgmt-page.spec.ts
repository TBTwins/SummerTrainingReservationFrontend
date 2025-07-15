import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserMgmtPage } from './user-mgmt-page';

describe('UserMgmtPage', () => {
  let component: UserMgmtPage;
  let fixture: ComponentFixture<UserMgmtPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserMgmtPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserMgmtPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
