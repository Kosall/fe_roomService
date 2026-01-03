import { Component, computed, input } from '@angular/core';
import { Room } from '../../models/room';

@Component({
  selector: 'app-properties-description',
  imports: [],
  templateUrl: './properties-description.component.html',
  styleUrl: './properties-description.component.css'
})
export class PropertiesDescriptionComponent {
  room = input.required<Room>();

  fullAddress = computed(() => {
    const a = this.room().address ?? {};
    const parts = [
      a.line1,
      a.line2,
      a.villageName,
      a.communeName,
      a.districtName,
      a.provinceName
    ].filter(Boolean);
    return parts.join(', ');
  });
}
