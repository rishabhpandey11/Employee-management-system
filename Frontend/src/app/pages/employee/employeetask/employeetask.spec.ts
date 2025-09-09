import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Employeetask } from './employeetask';

describe('Employeetask', () => {
  let component: Employeetask;
  let fixture: ComponentFixture<Employeetask>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Employeetask]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Employeetask);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
