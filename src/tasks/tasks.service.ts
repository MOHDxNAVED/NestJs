import { Injectable } from '@nestjs/common';
import {TaskStatus } from './tasks.model';
import { CreateTaskDto } from './create-task.dto';
import { UpdateTaskDto } from './update-task.dto';
import { wrongTaskStatusException } from './wrong-task-exception';
import { FindOptionsWhere, Like, Repository } from 'typeorm';
import { Tasks } from './task.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { TaskLabels } from './task-label.entity';
import { CreateTaskLabelDto } from './create-task-lable.dto';
import { findTaskParams } from './find-task-params';
import { PaginationParams } from 'src/common/pagination-params';



@Injectable()
export class TasksService {
    constructor(@InjectRepository(Tasks) private readonly tasksRepo:Repository<Tasks>,
    @InjectRepository(TaskLabels) private readonly labelsRepo:Repository<TaskLabels>
){}

    
    

  

    public async findAll(
    filters: findTaskParams,
    pagination: PaginationParams,
    userId: string,
  ): Promise<[Tasks[], number]> {
    const query = this.tasksRepo
      .createQueryBuilder('task')
      .leftJoinAndSelect('task.labels', 'labels')
      .where('task.userId = :userId', { userId });

    if (filters.status) {
      query.andWhere('task.status = :status', { status: filters.status });
    }

    if (pagination.search?.trim()) {
      query.andWhere(
        '(task.title ILIKE :search OR task.description ILIKE :search)',
        { search: `%${pagination.search}%` },
      );
    }

    if (pagination.labels?.length) {
      const subQuery = query
        .subQuery()
        .select('labels.taskId')
        .from('task_label', 'labels')
        .where('labels.name IN (:...names)', { names: pagination.labels })
        .getQuery();

      query.andWhere(`task.id IN ${subQuery}`);
    }

    query.orderBy(`task.${pagination.sortBy}`, pagination.sortOrder);
    query.skip(pagination.offset).take(pagination.limit);
    return query.getManyAndCount();
  }

    public async findOne(id:string):Promise<Tasks |null>{
        return await this.tasksRepo.findOne({where:{id},
          relations:['labels']
        })
    }

    
    public async createTask(createTaskDto:CreateTaskDto):Promise<Tasks>{
        if(createTaskDto.labels){
            createTaskDto.labels=this.getUniqueLabels(createTaskDto.labels)
        }

        return await this.tasksRepo.save(createTaskDto)


    }

    public async deleteTask(id:string):Promise<void>{
        await this.tasksRepo.delete({id})

    }

    public async updateTask(task:Tasks,updateTaskDto:UpdateTaskDto):Promise<Tasks>{
        if(updateTaskDto.status && !this.isValidStatusTransition(task.status,updateTaskDto.status)){
            throw new wrongTaskStatusException();
        }

        if(updateTaskDto.labels){
            updateTaskDto.labels=this.getUniqueLabels(updateTaskDto.labels);
        }

        Object.assign(task,updateTaskDto)
        return await this.tasksRepo.save(task)
    }

    public async addLabels(task:Tasks,labelsDto:CreateTaskLabelDto[]):Promise<Tasks>{
        const names=new Set(task.labels.map((label)=>label.name));
        const labels=this.getUniqueLabels(labelsDto)
        .filter((dto)=>!names.has(dto.name))
        .map((label)=>this.labelsRepo.create(label))

        if(labels.length){
            task.labels=[...task.labels,...labels]
            return await this.tasksRepo.save(task);
        }
        return task;
    }


    public async removeLabels(task:Tasks,labelsToRemove:string[]):Promise<Tasks>{

        task.labels=task.labels.filter((label)=>!labelsToRemove.includes(label.name));

        return await this.tasksRepo.save(task)

    }


    private isValidStatusTransition(currentStatus:TaskStatus,newStatus:TaskStatus):boolean{
        const statusOrder=[
            TaskStatus.OPEN,
            TaskStatus.IN_PROGRESS,
            TaskStatus.DONE
        ];
        return statusOrder.indexOf(currentStatus)<= statusOrder.indexOf(newStatus);
    }

    private getUniqueLabels(labelDtos:CreateTaskLabelDto[]):CreateTaskLabelDto[]{
        const UniqueNames=[...new Set(labelDtos.map((label)=>label.name))]
        return UniqueNames.map((name)=>({name}));

    }
}
