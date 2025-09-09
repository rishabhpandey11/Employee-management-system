import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Managertaskpage } from './managertaskpage';

describe('Managertaskpage', () => {
  let component: Managertaskpage;
  let fixture: ComponentFixture<Managertaskpage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Managertaskpage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Managertaskpage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
