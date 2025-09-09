import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Adminuserpage } from './adminuserpage';

describe('Adminuserpage', () => {
  let component: Adminuserpage;
  let fixture: ComponentFixture<Adminuserpage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Adminuserpage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Adminuserpage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
