import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FeaturingPropertiesComponent } from './featuring-properties.component';

describe('FeaturingPropertiesComponent', () => {
  let component: FeaturingPropertiesComponent;
  let fixture: ComponentFixture<FeaturingPropertiesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FeaturingPropertiesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FeaturingPropertiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
