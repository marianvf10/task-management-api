import {
  IsArray,
  IsDate,
  IsEnum,
  IsOptional,
  IsPositive,
  IsString,
  MinLength,
} from 'class-validator';
import {Transform} from 'class-transformer';
import {parseDateFromDDMMYYYY} from '../../common/validators/dateValidators.js';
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

// Custom transformer for dd-mm-yyyy format
export class CreateTaskDto {
  @IsString()
  @MinLength(3)
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsEnum(TaskStatus)
  status: TaskStatus;

  @IsEnum(TaskPriority)
  priority: TaskPriority;

  @Transform(parseDateFromDDMMYYYY)
  @IsDate()
  startDate: Date;

  @Transform(parseDateFromDDMMYYYY)
  @IsDate()
  dueDate: Date;

  @IsPositive()
  userId: number;

  @IsString({each: true})
  @IsArray()
  @IsOptional()
  tags: string[];

  //Ejemplo de array de strings
  // @IsString({each:true}) //Para asegurarse que cada elemento del array sea un string
  // sizes: string[]
}
