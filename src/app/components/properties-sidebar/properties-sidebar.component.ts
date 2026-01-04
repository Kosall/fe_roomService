import { Component, inject, output } from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms'
// import { FeaturingPropertiesComponent } from '../featuring-properties/featuring-properties.component';
import { RoomListParams } from '../../models/room-list-params';
import { AddressService, adminAreaResponse } from '../../services/address.service';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-properties-sidebar',
  imports: [ReactiveFormsModule],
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
  // private base:RoomListParams={
  //   page:0,
  //   size:10,
  //   priceMin:null,
  //   priceMax:null,
  //   provinceCode: null,
  //   districtCode: null,
  //   communeCode: null,
  //   villageCode: null
  // };
   
  constructor(){
     this.addressService.getProvinces().subscribe(list =>{
      this.provinces = list ?? [];
    });
    this.form.valueChanges
    .pipe(
      debounceTime(300),
      distinctUntilChanged(
        (a,b)=>JSON.stringify(a)===JSON.stringify(b)
      )
    ).subscribe(()=>{
      this.emitCurrent();
    });
  } 

  form=this.facebook.group(
    {
      provinceCode:this.facebook.control<string>(''),
      districtCode:this.facebook.control<string>({value:'',disabled:true}),
      communeCode:this.facebook.control<string>({value:'',disabled:true}),
      villageCode:this.facebook.control<string>({value:'',disabled:true}),
      // priceMin:this.facebook.control<number | null>(null, {validators:[Validators.min(0)]}),
      // priceMax:this.facebook.control<number | null>(null, {validators:[Validators.min(0)]})
      hasWiFi: this.facebook.control<boolean>(false),
      hasAirConditioner: this.facebook.control<boolean>(false),
      hasParking: this.facebook.control<boolean>(false),
      hasPrivateBathroom: this.facebook.control<boolean>(false),
      hasKitchen: this.facebook.control<boolean>(false),
      hasWashingMachine: this.facebook.control<boolean>(false)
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
  // clicking(){
  //   alert("Clicking!!!!")
  //   //console.log("Clicked!");
  //  // console.log(this.form.getRawValue());
  //   const raw  = this.form.getRawValue();
  //   // const{priceMin,priceMax}=this.form.getRawValue();
  //   this.filterChange.emit({...this.base,priceMin:raw.priceMin?? null,priceMax:raw.priceMax?? null,
  //     provinceCode: raw.provinceCode || null,
  //     districtCode: raw.districtCode || null,
  //     communeCode: raw.communeCode || null,
  //     villageCode: raw.villageCode || null,
  //   });
    
  // }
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
private emitCurrent() {
   const raw: any = this.form.getRawValue();

    // Optional: include names for chips (UI only; backend can ignore)
    const provinceName = this.provinces.find(x => x.code === raw.provinceCode)?.nameEn ?? null;
    const districtName = this.districts.find(x => x.code === raw.districtCode)?.nameEn ?? null;
    const communeName = this.communes.find(x => x.code === raw.communeCode)?.nameEn ?? null;
    const villageName = this.villages.find(x => x.code === raw.villageCode)?.nameEn ?? null;

    this.filterChange.emit({
      page: 0, // reset page when any filter changes
      provinceCode: raw.provinceCode || null,
      districtCode: this.districtCTRL.enabled ? raw.districtCode || null : null,
      communeCode: this.communeCTRL.enabled ? raw.communeCode || null : null,
      villageCode: this.villageCTRL.enabled ? raw.villageCode || null : null,

      hasWiFi: raw.hasWiFi ? true : null,
    hasAirConditioner: raw.hasAirConditioner ? true : null,
    hasParking: raw.hasParking ? true : null,
    hasPrivateBathroom: raw.hasPrivateBathroom ? true : null,
    hasKitchen: raw.hasKitchen ? true : null,
    hasWashingMachine: raw.hasWashingMachine ? true : null,

      // UI-friendly names for chips (optional)
      provinceName: provinceName,
      districtName: districtName,
      communeName: communeName,
      villageName: villageName
    } as any);

  }
  resetAll() {
    this.districts = [];
    this.communes = [];
    this.villages = [];

    this.form.reset(
      {
        provinceCode: '',
        districtCode: { value: '', disabled: true } as any,
        communeCode: { value: '', disabled: true } as any,
        villageCode: { value: '', disabled: true } as any,
        hasWiFi: false,
        hasAirConditioner: false,
        hasParking: false,
        hasPrivateBathroom: false,
        hasKitchen: false,
        hasWashingMachine: false,
      },
      { emitEvent: false }
    );

    this.emitCurrent();
  }

}
