import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Adventbutton } from './adventbutton';

describe('Adventbutton', () => {
  let component: Adventbutton;
  let fixture: ComponentFixture<Adventbutton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Adventbutton]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Adventbutton);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
