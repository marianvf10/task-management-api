import { Module } from '@nestjs/common';
import { TaskService } from './task.service';
import { TaskController } from './task.controller';
import { Task } from './entities/task.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Documento } from 'src/documento/entities/documento.entity';

@Module({
  controllers: [TaskController],
  providers: [TaskService],
    imports: [
      TypeOrmModule.forFeature([Task]),TypeOrmModule.forFeature([Documento])
    ]
})
export class TaskModule {}
