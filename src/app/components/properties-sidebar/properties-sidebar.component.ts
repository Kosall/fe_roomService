import { Component, inject, output } from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms'
import { FeaturingPropertiesComponent } from '../featuring-properties/featuring-properties.component';
import { RoomListParams } from '../../models/room-list-params';
import { AddressService, adminAreaResponse } from '../../services/address.service';

@Component({
  selector: 'app-properties-sidebar',
  imports: [FeaturingPropertiesComponent,ReactiveFormsModule],
  templateUrl: './properties-sidebar.component.html',
  styleUrl: './properties-sidebar.component.css'
})
export class PropertiesSidebarComponent {

  private facebook=inject(FormBuilder);
  private addressService=inject(AddressService);
   provinces:adminAreaResponse[]=[];
  districts:adminAreaResponse[]=[];
  communes:adminAreaResponse[]=[];
  villages:adminAreaResponse[]=[];
  filterChange=output<RoomListParams>();
  private base:RoomListParams={
    page:0,
    size:10,
    priceMin:null,
    priceMax:null,
    provinceCode: null,
    districtCode: null,
    communeCode: null,
    villageCode: null
  };
   
  constructor(){
     this.addressService.getProvinces().subscribe(list =>{
      this.provinces = list ?? [];
    });
  } 

  form=this.facebook.group(
    {
      provinceCode:this.facebook.control<string>(''),
      districtCode:this.facebook.control<string>({value:'',disabled:true}),
      communeCode:this.facebook.control<string>({value:'',disabled:true}),
      villageCode:this.facebook.control<string>({value:'',disabled:true}),
      priceMin:this.facebook.control<number | null>(null, {validators:[Validators.min(0)]}),
      priceMax:this.facebook.control<number | null>(null, {validators:[Validators.min(0)]})
    }
  );
  get provinceCTRL(){
    return this.form.controls.provinceCode;
  }
  get districtCTRL(){
    return this.form.controls.districtCode;
  }
  get communeCTRL(){
    return this.form.controls.communeCode;
  }
  get villageCTRL(){
    return this.form.controls.villageCode;
  }
  clicking(){
    alert("Clicking!!!!")
    //console.log("Clicked!");
   // console.log(this.form.getRawValue());
    const raw  = this.form.getRawValue();
    // const{priceMin,priceMax}=this.form.getRawValue();
    this.filterChange.emit({...this.base,priceMin:raw.priceMin?? null,priceMax:raw.priceMax?? null,
      provinceCode: raw.provinceCode || null,
      districtCode: raw.districtCode || null,
      communeCode: raw.communeCode || null,
      villageCode: raw.villageCode || null,
    });
    
  }
  onProvinceChange(code:string){
      this.districts=[];
      this.communes=[];
      this.villages=[];
      this.form.patchValue({ districtCode:'',communeCode:'',villageCode:''});
      if(!code){
        [this.districtCTRL,this.communeCTRL,this.villageCTRL].forEach(ctr=>ctr.disable());
        return;
      }
      this.districtCTRL.enable();
      [this.communeCTRL,this.villageCTRL].forEach(ctr=>ctr.disable());

    this.addressService.getDistricts(code).subscribe(list=>{
     
      this.districts=list;
      

    });

  }
  onDistrictChange(code:string){
    this.communes=[];
    this.villages=[];
    this.form.patchValue({communeCode:'',villageCode:''});
    if(!code){
       [this.communeCTRL,this.villageCTRL].forEach(ctr=>ctr.disable());return;
    }
     this.communeCTRL.enable();
      [this.villageCTRL].forEach(ctr=>ctr.disable());
      this.addressService.getCommune(code).subscribe(list=>{
        this.communes=list;
      });
  }
  onCommuneChange(code:string){
    
    this.villages=[];
    this.form.patchValue({villageCode:''});
    if(!code){
       [this.villageCTRL].forEach(ctr=>ctr.disable());return;
    }
     this.villageCTRL.enable();
      
      this.addressService.getVillages(code).subscribe(list=>{
        this.villages=list;
      });
  }

}
