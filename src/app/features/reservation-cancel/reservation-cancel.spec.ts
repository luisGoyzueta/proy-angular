import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReservationCancel } from './reservation-cancel';

describe('ReservationCancel', () => {
  let component: ReservationCancel;
  let fixture: ComponentFixture<ReservationCancel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReservationCancel],
    }).compileComponents();

    fixture = TestBed.createComponent(ReservationCancel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
