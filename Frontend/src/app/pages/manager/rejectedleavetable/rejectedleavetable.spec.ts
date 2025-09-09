import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Rejectedleavetable } from './rejectedleavetable';

describe('Rejectedleavetable', () => {
  let component: Rejectedleavetable;
  let fixture: ComponentFixture<Rejectedleavetable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Rejectedleavetable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Rejectedleavetable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
