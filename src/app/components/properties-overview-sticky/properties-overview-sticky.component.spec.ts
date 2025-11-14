import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PropertiesOverviewStickyComponent } from './properties-overview-sticky.component';

describe('PropertiesOverviewStickyComponent', () => {
  let component: PropertiesOverviewStickyComponent;
  let fixture: ComponentFixture<PropertiesOverviewStickyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PropertiesOverviewStickyComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PropertiesOverviewStickyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
