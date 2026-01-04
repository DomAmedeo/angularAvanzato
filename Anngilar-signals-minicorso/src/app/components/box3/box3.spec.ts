import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Box3 } from './box3';

describe('Box3', () => {
  let component: Box3;
  let fixture: ComponentFixture<Box3>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Box3]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Box3);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
