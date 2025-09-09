import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Verifieduserscomponent } from './verifieduserscomponent';

describe('Verifieduserscomponent', () => {
  let component: Verifieduserscomponent;
  let fixture: ComponentFixture<Verifieduserscomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Verifieduserscomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Verifieduserscomponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
