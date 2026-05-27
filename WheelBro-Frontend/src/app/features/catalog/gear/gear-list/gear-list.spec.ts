import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GearList } from './gear-list';

describe('GearList', () => {
  let component: GearList;
  let fixture: ComponentFixture<GearList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GearList],
    }).compileComponents();

    fixture = TestBed.createComponent(GearList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
