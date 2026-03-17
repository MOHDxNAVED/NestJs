import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DummyService } from './dummy/dummy.service';
import { MessageformatterService } from './messageformatter/messageformatter.service';
import { LoggerService } from './logger/logger.service';
import { TasksModule } from './tasks/tasks.module';
import { TasksController } from './tasks.controller';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { appConfig } from './config/app.config';
import { appConfigSchema, ConfigType } from './config/app.config.type';
import { typeOrmConfig } from './config/database.config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TypeConfigService } from './config/type-config.service';
import { Tasks } from './tasks/task.entity';
import { User } from './users/user.entity';
import { TaskLabels } from './tasks/task-label.entity';
import { authConfig } from './config/auth.config';
import { UsersModule } from './users/user.module';

@Module({  
  imports: [TypeOrmModule.forRootAsync({
    imports:[ConfigModule],
    inject:[ConfigService],
    useFactory:(configService:TypeConfigService)=>({
      ...configService.get('database'),
      entities:[Tasks,User,TaskLabels]
    })
  }), 
    ConfigModule.forRoot({
    isGlobal:true,
    load:[appConfig,typeOrmConfig,authConfig],
    validationSchema:appConfigSchema,
    validationOptions:{
      //allowUnknown:false
      abortEarly:true,
    }
  }),
    TasksModule,UsersModule],
  controllers: [AppController, TasksController],
  providers: [AppService, DummyService, MessageformatterService, LoggerService,
    {
      provide:TypeConfigService,
      useExisting:ConfigService,
    },
  ],
})
export class AppModule {}
