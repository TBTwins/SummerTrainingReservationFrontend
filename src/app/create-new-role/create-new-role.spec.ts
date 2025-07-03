import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CreateNewRole } from './create-new-role';



describe('CreateNewRole', () => {
  let component: CreateNewRole;
  let fixture: ComponentFixture<CreateNewRole>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreateNewRole]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateNewRole);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
