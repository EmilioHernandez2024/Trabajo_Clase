import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Laura } from './laura';

describe('Laura', () => {
  let component: Laura;
  let fixture: ComponentFixture<Laura>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Laura]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Laura);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
