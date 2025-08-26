import { Room } from "./room";

export interface Page<T> {
    page?:number,
    size?:number,
    totalElement?:number,
    totalPage?:number,
    content:T[]
}
