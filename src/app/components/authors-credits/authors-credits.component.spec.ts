import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthorsCreditsComponent } from './authors-credits.component';

describe('AuthorsCreditsComponent', () => {
  let component: AuthorsCreditsComponent;
  let fixture: ComponentFixture<AuthorsCreditsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AuthorsCreditsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AuthorsCreditsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
