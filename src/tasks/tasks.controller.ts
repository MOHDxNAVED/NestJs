import { BadRequestException, Body, Controller, Delete, ForbiddenException, Get, HttpCode, HttpStatus, NotFoundException, Param, Patch, Post, Query} from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './create-task.dto';
import { findOneParams } from './findOnePrams';
import { UpdateTaskDto } from './update-task.dto';
import { wrongTaskStatusException } from './wrong-task-exception';
import { Tasks } from './task.entity';
import { CreateTaskLabelDto } from './create-task-lable.dto';
import { findTaskParams } from './find-task-params';
import { PaginationParams } from '../common/pagination-params';
import { paginationResponse } from 'src/common/pagination-response';
import { CurrentUserId } from './../users/decorators/current-user-id.decorator';


@Controller('tasks')
export class TasksController {
    constructor (private readonly taskService:TasksService){}

    

    @Get()
    public async findAll(
        @Query() filters: findTaskParams,
        @Query() pagination: PaginationParams,
        @CurrentUserId() userId: string,
    ):Promise<paginationResponse<Tasks>>{
        const [items, total] = await this.taskService.findAll(
      filters,
      pagination,
      userId,
    );

        return{
            data:items,
            meta:{
                total,
                ...pagination,
            }
        }
    }

    @Get('/:id')
     public async findOne(
    @Param() params: findOneParams,
    @CurrentUserId() userId: string,
  ): Promise<Tasks> {
    const task = await this.findOneorFail(params.id);
    this.checkTaskOwnership(task, userId);
    return task;
    }

    @Post()
    public async create(
    @Body() createTaskDto: CreateTaskDto,
    // @Request() request: AuthRequest,
    @CurrentUserId() userId: string,
  ): Promise<Tasks> {
    return await this.taskService.createTask({
      ...createTaskDto,
      userId,
    });
    }

@Patch('/:id')
public async updateTask(
  @Param() param: findOneParams,
  @Body() updateTaskDto: UpdateTaskDto,
  @CurrentUserId() userId: string,
):Promise<Tasks> {
  const task = await this.findOneorFail(param.id);
  this.checkTaskOwnership(task, userId);
  try{
    return await this.taskService.updateTask(task,updateTaskDto)
  }catch(error){
    if(error instanceof wrongTaskStatusException){
        throw new BadRequestException([error.message])
    }
    throw error
  }
  
}


@Delete('/:id')
@HttpCode(HttpStatus.NO_CONTENT)
public async deleteTask(
    @Param() params: findOneParams,
    @CurrentUserId() userId: string,
  ): Promise<void> {
    const task=await this.findOneorFail(params.id)
     this.checkTaskOwnership(task, userId);
    await this.taskService.deleteTask(params.id)

}


@Post(':id/labels')
async addLabels(
    @Param() {id}:findOneParams,
    @Body() labels:CreateTaskLabelDto[],
     @CurrentUserId() userId: string,

):Promise<Tasks>{
    const task=await this.findOneorFail(id);
     this.checkTaskOwnership(task, userId);
    return await this.taskService.addLabels(task,labels)
}

@Delete(':id/labels')
@HttpCode(HttpStatus.NO_CONTENT)
async removeLabels(
    @Param() {id}:findOneParams,
    @Body() labelsNames:string[],
     @CurrentUserId() userId: string,
):Promise<void>{
    const task=await this.findOneorFail(id)
     this.checkTaskOwnership(task, userId);
    await this.taskService.removeLabels(task,labelsNames)
}


    private async findOneorFail(id:string):Promise<Tasks>{
        const task=await this.taskService.findOne(id);

        if(!task){
            throw new NotFoundException();
        }

        return task;
    }

     private checkTaskOwnership(task: Tasks, userId: string): void {
    if (task.userId !== userId) {
      throw new ForbiddenException('You can only access your own tasks');
    }
  }

   
}
