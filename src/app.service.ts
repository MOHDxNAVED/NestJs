import { Injectable } from '@nestjs/common';
import { DummyService } from './dummy/dummy.service';
import { LoggerService } from './logger/logger.service';
import { AppConfig } from './config/app.config';
import { TypeConfigService } from './config/type-config.service';

@Injectable()
export class AppService {
  constructor(private readonly dummyService:DummyService, 
    private readonly loggerService:LoggerService,
    private readonly configService:TypeConfigService
  ){}
  getHello(): string {
    const prefix=this.configService.get<AppConfig>('app')?.messagePreFix
    return this.loggerService.log(`${prefix} Hello World! ${this.dummyService.work()}`);
  }
}
