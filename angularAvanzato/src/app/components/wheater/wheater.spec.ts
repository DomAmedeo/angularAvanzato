import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Wheater } from './wheater';

describe('Wheater', () => {
  let component: Wheater;
  let fixture: ComponentFixture<Wheater>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Wheater]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Wheater);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
