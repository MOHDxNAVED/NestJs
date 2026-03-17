import { registerAs } from "@nestjs/config";

export interface AppConfig{
    messagePreFix:string;
}

export const appConfig=registerAs('app',():AppConfig=>({
    messagePreFix:process.env.APP_MESSAGE_PREFIX??'Hello'
}));