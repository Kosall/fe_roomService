import { Component, input, output } from '@angular/core';
import { RoomVM } from '../../models/room-vm';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-properties-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './properties-list.component.html',
  styleUrl: './properties-list.component.css'
})
export class PropertiesListComponent {
rooms = input.required<RoomVM[]>();
favoriteToggle = output<string>();
}
