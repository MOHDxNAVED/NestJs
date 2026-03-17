export class paginationResponse<T>{
    data:T[];
    meta:{
        limit:number;
        offset:number;
        total:number;
    }
}