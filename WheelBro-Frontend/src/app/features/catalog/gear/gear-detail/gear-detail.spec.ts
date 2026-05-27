import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GearDetail } from './gear-detail';

describe('GearDetail', () => {
  let component: GearDetail;
  let fixture: ComponentFixture<GearDetail>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GearDetail],
    }).compileComponents();

    fixture = TestBed.createComponent(GearDetail);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
