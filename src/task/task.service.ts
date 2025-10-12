import {
  BadRequestException,
  Injectable,
  InternalServerErrorException,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import {CreateTaskDto} from './dto/create-task.dto';
import {UpdateTaskDto} from './dto/update-task.dto';
import {InjectRepository} from '@nestjs/typeorm';
import {Repository} from 'typeorm';
import {Task} from './entities/task.entity';
import {PaginationDto} from 'src/common/dtos/pagination.dto';
// import {validate as isUUID} from 'uuid';
@Injectable()
export class TaskService {
  private readonly logger = new Logger('TaskService');

  constructor(
    @InjectRepository(Task)
    private readonly taskRepository: Repository<Task>,
  ) {}

  // async create(createTaskDto: CreateTaskDto) {
  //   try {
  //     const task = this.taskRepository.create(createTaskDto); //Solo crea la instancia del producto
  //     await this.taskRepository.save(task); //De esta manera guarda el registro en la base de datos
  //     return task;
  //   } catch (error) {
  //     this.handleDBExceptions(error);
  //   }
  // }

  //TODO: paginar
  async findAll(paginationDto: PaginationDto) {
    const {limit = 10, offset = 0} = paginationDto;
    try {
      const tasks = await this.taskRepository.find({
        take: limit,
        skip: offset,
      });
      return tasks;
    } catch (error) {
      this.handleDBExceptions(error);
    }
    return `This action returns all task`;
  }

  async findOne(term: string): Promise<Task> {
    let task: Task | null;
    //Se comenta este if porque no se usa uuid
    // if (isUUID(term)) {
    //   task = await this.taskRepository.findOneBy({id: term});
    // } else {
    //   console.log('No es UUID');
    //   const queryBuilder = this.taskRepository.createQueryBuilder('task');
    //   task = await queryBuilder
    //     .where('UPPER(task.title) = UPPER(:title)', {
    //       title: term,
    //     })
    //     .getOne();
    // }

    if (term.length === 36)  {
      task = await this.taskRepository.findOneBy({id: term});
    } else {
      console.log('No es UUID');
      const queryBuilder = this.taskRepository.createQueryBuilder('task');
      task = await queryBuilder
        .where('UPPER(task.title) = UPPER(:title)', {
          title: term,
        })
        .getOne();
    }

    if (!task) {
      throw new NotFoundException(`Task with term '${term}' not found`);
    }

    return task;
  }

  async update(id: string, updateTaskDto: UpdateTaskDto): Promise<Task> {
    console.log('ID:', id);
    console.log('UpdateTaskDto:', updateTaskDto);

    const task = await this.taskRepository.preload({
      id,
      ...updateTaskDto,
    });

    if (!task) {
      throw new NotFoundException(`Task with id '${id}' not found`);
    }

    try {
      await this.taskRepository.save(task);
      return task;
    } catch (error) {
      // Maneja el error específico de la base de datos
      // handleDBExceptions debería lanzar una excepción,
      // pero por seguridad agregamos esto:
      throw new InternalServerErrorException('Failed to update task');
    }
  }

  async remove(id: string): Promise<void> {
    const task = await this.findOne(id);
    await this.taskRepository.remove(task);
  }

  // Opción 1: Especificar que handleDBExceptions nunca retorna
  async create(createTaskDto: CreateTaskDto): Promise<Task> {
    try {
      const task = this.taskRepository.create(createTaskDto);
      await this.taskRepository.save(task);
      return task;
    } catch (error) {
      this.handleDBExceptions(error); // Esta función debe lanzar una excepción
      throw new Error('Unexpected error'); // Fallback (nunca debería ejecutarse)
    }
  }

  // Asegúrate de que tu método handleDBExceptions tenga esta firma:
  private handleDBExceptions(error: any): never {
    if (error.code === '23505') {
      throw new BadRequestException('Task already exists');
    }

    console.error('Unexpected database error:', error);
    throw new InternalServerErrorException('Unexpected server error');
  }
}
