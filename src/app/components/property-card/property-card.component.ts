import { Component, Input } from '@angular/core';
import { Room } from '../../models/room';

@Component({
  selector: 'app-property-card',
  imports: [],
  templateUrl: './property-card.component.html',
  styleUrl: './property-card.component.css'
})
export class PropertyCardComponent {
  @Input({required:true}) room!:Room


  onFavorite(roomId?:string){
    if(roomId){
      console.log("clicked room id :"+roomId);
      alert("clicked room id :"+roomId);
    }else{
      console.warn("this undefined!");
    }

  }

}
