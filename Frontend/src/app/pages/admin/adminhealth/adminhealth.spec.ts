import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Adminhealth } from './adminhealth';

describe('Adminhealth', () => {
  let component: Adminhealth;
  let fixture: ComponentFixture<Adminhealth>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Adminhealth]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Adminhealth);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
