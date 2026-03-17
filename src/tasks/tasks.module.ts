import { Module } from '@nestjs/common';
import { TasksController } from './tasks.controller';
import { TasksService } from './tasks.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Tasks } from './task.entity';
import { TaskLabels } from './task-label.entity';

@Module({
  imports:[TypeOrmModule.forFeature([Tasks,TaskLabels])],
  controllers: [TasksController],
  providers: [TasksService]
})
export class TasksModule {}
