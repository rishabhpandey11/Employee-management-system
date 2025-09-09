import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Approvedleavetable } from './approvedleavetable';

describe('Approvedleavetable', () => {
  let component: Approvedleavetable;
  let fixture: ComponentFixture<Approvedleavetable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Approvedleavetable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Approvedleavetable);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
