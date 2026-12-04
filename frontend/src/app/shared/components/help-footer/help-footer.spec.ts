import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HelpFooter } from './help-footer';

describe('HelpFooter', () => {
  let component: HelpFooter;
  let fixture: ComponentFixture<HelpFooter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HelpFooter],
    }).compileComponents();

    fixture = TestBed.createComponent(HelpFooter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
