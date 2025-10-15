import {Documento} from '../../documento/entities/documento.entity';
import {
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Entity,
  BeforeInsert,
  OneToMany,
} from 'typeorm';
export enum TaskStatus {
  PENDING = 'pending',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
}

export enum TaskPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
}
@Entity()
export class Task {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({length: 255})
  title: string;

  @Column({type: 'text', nullable: true})
  description: string;

  @Column({
    type: 'enum',
    enum: TaskStatus,
    default: TaskStatus.PENDING,
  })
  status: TaskStatus;

  @Column({
    type: 'enum',
    enum: TaskPriority,
    default: TaskPriority.MEDIUM,
  })
  priority: TaskPriority;

  @Column('text', {
    array: true,
    default: [],
  })
  tags: string[];

  @Column({type: 'timestamp', nullable: true})
  dueDate: Date;

  @Column({type: 'timestamp', nullable: true})
  startDate: Date;

  @CreateDateColumn({type: 'timestamp'})
  createdAt: Date;

  @Column({type: 'timestamp', nullable: true})
  completedAt: Date;

  @OneToMany(() => Documento, documento => documento.task,{cascade:true,eager:true})
  documentos: Documento[];
}
