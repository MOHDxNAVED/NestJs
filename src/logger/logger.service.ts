import { Injectable } from '@nestjs/common';

import { MessageformatterService } from './../messageformatter/messageformatter.service';



@Injectable()
export class LoggerService {
    constructor(private readonly messageformaterrService:MessageformatterService){}

    public log(message:string):string{
        const formatedMessage=this.messageformaterrService.format(message);
        return formatedMessage
    }
}
