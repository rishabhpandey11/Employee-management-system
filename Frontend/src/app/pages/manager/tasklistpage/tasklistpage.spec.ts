import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Tasklistpage } from './tasklistpage';

describe('Tasklistpage', () => {
  let component: Tasklistpage;
  let fixture: ComponentFixture<Tasklistpage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Tasklistpage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Tasklistpage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
