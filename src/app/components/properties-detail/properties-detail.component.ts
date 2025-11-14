import { Component } from '@angular/core';
import { PropertiesGalleryComponent } from '../properties-gallery/properties-gallery.component';
import { PropertiesDescriptionComponent } from '../properties-description/properties-description.component';
import { PropertiesAmenitiesComponent } from '../properties-amenities/properties-amenities.component';
import { PropertiesOverviewStickyComponent } from '../properties-overview-sticky/properties-overview-sticky.component';
import { PropertiesMapComponent } from '../properties-map/properties-map.component';


@Component({
  selector: 'app-properties-detail',
  imports: [PropertiesGalleryComponent,PropertiesDescriptionComponent,PropertiesAmenitiesComponent,PropertiesOverviewStickyComponent,PropertiesMapComponent],
  templateUrl: './properties-detail.component.html',
  styleUrl: './properties-detail.component.css'
})
export class PropertiesDetailComponent {

}
