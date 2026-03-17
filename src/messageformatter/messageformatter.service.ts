import { Injectable } from '@nestjs/common';
import { timeStamp } from 'console';
import { timestamp } from 'rxjs';


export class MessageformatterService {
    public format(message:string):string{
       const timstamp1= new Date().toString()
        return `[${timstamp1} ${message}]`
    }
}
