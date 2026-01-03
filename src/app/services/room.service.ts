import { inject, Inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { RoomListParams } from '../models/room-list-params';
import { Observable } from 'rxjs';
import { Page } from '../models/page';
import { Room } from '../models/room';
import { HttpClient } from '@angular/common/http';
import { buildParams } from '../core/http/utils';

@Injectable({
  providedIn: 'root'
})
export class RoomService {
private http=inject(HttpClient);
private base=`${environment.apiUrl}`;

///rooms/search/pagination
  constructor() { }
  

  list(param?:RoomListParams):Observable<Page<Room>>{


    return this.http.get<Page<Room>>(this.base+"/search/pagination?size=10",{params:buildParams(param)});

  }

   getById(id: string): Observable<Room> {
    return this.http.get<Room>(`${this.base}/${id}`);
  }
}
