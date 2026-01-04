import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VisualizzaWheater } from './visualizza-wheater';

describe('VisualizzaWheater', () => {
  let component: VisualizzaWheater;
  let fixture: ComponentFixture<VisualizzaWheater>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VisualizzaWheater]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VisualizzaWheater);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
