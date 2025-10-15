import {Task} from '../../task/entities/task.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity()
export class Documento {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({type: 'text'})
  url: string;

  @CreateDateColumn({type: 'timestamp'})
  createdAt: Date;

  @Column({type: 'timestamp', nullable: true})
  updatedAt: Date;

  @Column({type: 'timestamp', nullable: true})
  deletedAt: Date;

  @ManyToOne(() => Task, task => task.documentos,{onDelete:'CASCADE'}) //Al utilizar onDelete:'CASCADE', si se elimina una tarea, se eliminan sus documentos asociados
  task: Task;
}
