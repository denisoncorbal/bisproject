import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuthenticationInfo } from './authentication-info';

describe('AuthenticationInfo', () => {
  let component: AuthenticationInfo;
  let fixture: ComponentFixture<AuthenticationInfo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AuthenticationInfo],
    }).compileComponents();

    fixture = TestBed.createComponent(AuthenticationInfo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
