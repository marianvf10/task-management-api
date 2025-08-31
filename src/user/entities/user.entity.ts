import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';

@Entity()
export class User {
  /**
   * this decorator will help to auto generate id for the table.
   */
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({type: 'varchar', length: 30})
  name: string;

  @Column({type: 'varchar', length: 30, nullable: true})
  lastname: string;

  @Column({type: 'varchar', length: 15, unique: true})
  username: string;

  @Column({type: 'varchar', length: 40, unique: true})
  email: string;

  @CreateDateColumn({type: 'timestamp'})
  createdAt: Date;

  @UpdateDateColumn({type: 'timestamp'})
  updatedAt: Date;

  @Column({type: 'varchar'})
  password: string;

  //   @Column({ type: 'enum', enum: ['m', 'f', 'u'] })
  //   /**
  //    * m - male
  //    * f - female
  //    * u - unspecified
  //    */
  //   gender: string;
}
