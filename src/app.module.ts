import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { DatabaseModule } from './database/database.module.js';
import { AppConfiguration } from './config/app.config.js';
import { UserModule } from './user/user.module.js';
import { TaskModule } from './task/task.module.js';
import { CommonModule } from './common/common.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [AppConfiguration],
      isGlobal: true, // opcional, hace ConfigService accesible en todos los módulos
    }),
    DatabaseModule,
    UserModule,
    TaskModule,
    CommonModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
