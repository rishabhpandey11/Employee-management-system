import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Roleassigndialogcomponent } from './roleassigndialogcomponent';

describe('Roleassigndialogcomponent', () => {
  let component: Roleassigndialogcomponent;
  let fixture: ComponentFixture<Roleassigndialogcomponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Roleassigndialogcomponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Roleassigndialogcomponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
