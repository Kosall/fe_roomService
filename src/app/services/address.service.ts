import { inject, Inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { RoomListParams } from '../models/room-list-params';
import { catchError, Observable, throwError } from 'rxjs';
import { Page } from '../models/page';
import { Room } from '../models/room';
import { HttpClient, HttpParams } from '@angular/common/http';
import { buildParams } from '../core/http/utils';
import { error } from 'console';
export enum AdminLevel{
  PROVINCE='PROVINCE',
  DISTRICT='DISTRICT',
  COMMUNE='COMMUNE',
  VILLAGE='VILLAGE'
}


export interface adminAreaResponse{
  code:string;
  nameEn:string;
  level:AdminLevel;
  parentCode?:string|null;
  
}

@Injectable({
  providedIn: 'root'
})
export class AddressService {
private http=inject(HttpClient);
private base=`${environment.addressApiUrl}/api/admin-areas/thin`;
 private base2=`${environment.roomApiUrl}/api/rooms/search/pagination?size=10`;

///rooms/search/pagination
  constructor() { }
  getProvinces() : Observable<adminAreaResponse[]>{
    const param = new HttpParams().set('level',AdminLevel.PROVINCE);
    return this.http.get<adminAreaResponse[]>(this.base,{params: param});
  }
   getDistricts(provinceCode:string):Observable<adminAreaResponse[]>{
    const param=new HttpParams().set('level',AdminLevel.DISTRICT).set('parentCode',provinceCode);
    return this.http.get<adminAreaResponse[]>(this.base,{params:param}).pipe(
      catchError((error)=>{
        console.error("error fetching district",error);
        return throwError(()=>new Error("Fail to load district"));
      })
    );
  }
   getCommune(districtCode:string):Observable<adminAreaResponse[]>{
    const param=new HttpParams().set('level',AdminLevel.COMMUNE).set('parentCode',districtCode);
    return this.http.get<adminAreaResponse[]>(this.base,{params:param}).pipe(
      catchError((error)=>{
        console.error("error fetching commune",error);
        return throwError(()=>new Error("Fail to load commune"));
      })
    );
  }
getVillages(communeCode:string):Observable<adminAreaResponse[]>{
    const param=new HttpParams().set('level',AdminLevel.VILLAGE).set('parentCode',communeCode);
    return this.http.get<adminAreaResponse[]>(this.base,{params:param}).pipe(
      catchError((error)=>{
        console.error("error fetching village",error);
        return throwError(()=>new Error("Fail to load village"));
      })
    );
  }

  list(param?:RoomListParams):Observable<Page<Room>>{


    return this.http.get<Page<Room>>(this.base,{params:buildParams(param)});

  }
}
