import { Injectable, InternalServerErrorException, Logger, NotFoundException } from '@nestjs/common';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from './entities/task.entity';
import { PaginationDto } from 'src/common/dtos/pagination.dto';

@Injectable()
export class TaskService {

  private readonly logger = new Logger('TaskService')

  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>
  ) {}

  async create(createTaskDto: CreateTaskDto) {
    try {
      const task = this.taskRepository.create(createTaskDto); //Solo crea la instancia del producto
      await this.taskRepository.save(task) //De esta manera guarda el registro en la base de datos
      return task;
    } catch (error) {
      this.handleDBExceptions(error)
    }
  }

  //TODO: paginar
  async findAll(paginationDto: PaginationDto) {
    
    const { limit = 10, offset = 0 } = paginationDto;
    try {
      const tasks = await this.taskRepository.find({
        take: limit,
        skip: offset
      })
      return tasks;
    } catch (error) {
      this.handleDBExceptions(error)
    }
    return `This action returns all task`;
  }

  async findOne(id: string) {
    const task = await this.taskRepository.findOneBy({id})
    if (!task) {
      throw new NotFoundException(`Task with id ${id} not found`)
    }
    return task;
  } 

  update(id: number, updateTaskDto: UpdateTaskDto) {
    return `This action updates a #${id} task`;
  }

  async remove(id: string) {
    const task = await this.findOne(id);
    await this.taskRepository.remove(task)
  }

  private handleDBExceptions (error:any) {
    if (error.code === '23503') {  //PostgreSQL foreign key violation
      throw new NotFoundException(`User with ID incoming was not found`);
    }
    this.logger.error(error)
    throw new InternalServerErrorException('Unexpected error, check server logs');
  }
}
