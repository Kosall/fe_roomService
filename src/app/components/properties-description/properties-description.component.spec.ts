import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropertiesDescriptionComponent } from './properties-description.component';

describe('PropertiesDescriptionComponent', () => {
  let component: PropertiesDescriptionComponent;
  let fixture: ComponentFixture<PropertiesDescriptionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PropertiesDescriptionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PropertiesDescriptionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
