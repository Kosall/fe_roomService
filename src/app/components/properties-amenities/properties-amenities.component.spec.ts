import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropertiesAmenitiesComponent } from './properties-amenities.component';

describe('PropertiesAmenitiesComponent', () => {
  let component: PropertiesAmenitiesComponent;
  let fixture: ComponentFixture<PropertiesAmenitiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PropertiesAmenitiesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PropertiesAmenitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
