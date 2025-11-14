import { Component, inject, input, OnInit, signal } from '@angular/core';
import { Room } from '../../models/room';
import { RoomService } from '../../services/room.service';
import { RoomListParams } from '../../models/room-list-params';
import { PropertyCardComponent } from '../property-card/property-card.component';
import { takeUntilDestroyed, toObservable } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';

@Component({
  selector: 'app-properties-grid',
  imports: [PropertyCardComponent],
  templateUrl: './properties-grid.component.html',
  styleUrl: './properties-grid.component.css'
})
export class PropertiesGridComponent  implements OnInit {
  filter=input.required<RoomListParams>();
  constructor(){
    toObservable(this.filter)
    .pipe(
      switchMap(fa=>this.roomService.list(fa)),
      takeUntilDestroyed()
    ).subscribe(data=>{
      this.rooms.set(data.content);
    })
  }
  
  private roomService=inject(RoomService);
  rooms=signal<Room[]>([]);
  params:RoomListParams={page:0,size:3};
  ngOnInit(): void {
    this.loadingData();
  }
  
  loadingData(){
    this.roomService.list(this.params).subscribe(data=>{
      console.log(data);
      this.rooms.set(data.content);
    });

  }

}
