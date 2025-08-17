import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Emilio } from './emilio';

describe('Emilio', () => {
  let component: Emilio;
  let fixture: ComponentFixture<Emilio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Emilio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Emilio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
