import { Room } from "./room";

export interface Page<T> {
    totalElements: number;
    page?:number,
    size?:number,
    totalPage?:number,
    content:T[]
}
