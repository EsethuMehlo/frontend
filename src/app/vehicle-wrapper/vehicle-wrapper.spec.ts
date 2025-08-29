import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleWrapper } from './vehicle-wrapper';

describe('VehicleWrapper', () => {
  let component: VehicleWrapper;
  let fixture: ComponentFixture<VehicleWrapper>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleWrapper]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VehicleWrapper);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
