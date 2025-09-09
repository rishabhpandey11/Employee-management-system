import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Employeeleave } from './employeeleave';

describe('Employeeleave', () => {
  let component: Employeeleave;
  let fixture: ComponentFixture<Employeeleave>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Employeeleave]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Employeeleave);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
