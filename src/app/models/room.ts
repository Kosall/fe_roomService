import { GenderPreference, PropertyType, RoomType } from "./enumeration";
import { RoomLocation } from "./room-location";

export interface Room {
    id?:string,
    name?:string,
    price:number,
    floor?:number,
    roomSize?:number,
    location?:RoomLocation,
    hasFan?:boolean,
    hasAirConditioner?:boolean,
    hasParking:boolean,
    hasPrivateBathroom?:boolean,
    hasBalcony?:boolean,
    hasKitchen?:boolean,
    hasFridge?:boolean,
    hasWashingMachine?:boolean,
    hasTV?:boolean,
    hasWifi?:boolean,
    hasElevator?:boolean,
    hasOccupant?:boolean,
    hasPetFriendly?:boolean,
    isSmokingAllowed?:boolean,
    isSharedRoom?:boolean,
    genderPreference?:GenderPreference,
    roomType?:RoomType,
    propertyType?:PropertyType,
    distanceToCenter?:number,
    nearByLandMark?:string[],
    isUtilityIncluded?:boolean,
    depositRequired?:boolean,
    minStayMonth?:number,
    hasPhotos?:boolean,
    photoCount?:number,
    hasVideoTour?:boolean,
    hasVerifiedListing?:boolean,
    availableFrom?:string,
    availabelTo?:string,
    createAt?:string,
    lastUpdated?:string,
    extraAttributes?:Record<string,any>;




}
