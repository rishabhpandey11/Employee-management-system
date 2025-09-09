import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Alltasks } from './alltasks';

describe('Alltasks', () => {
  let component: Alltasks;
  let fixture: ComponentFixture<Alltasks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Alltasks]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Alltasks);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
