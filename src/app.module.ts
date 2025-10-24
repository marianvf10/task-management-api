import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DatabaseModule } from './database/database.module';
import { AppConfiguration } from './config/app.config';
import { UserModule } from './user/user.module';
import { TaskModule } from './task/task.module';
import { CommonModule } from './common/common.module';
import { DocumentoModule } from './documento/documento.module';
import { FilesModule } from './files/files.module';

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
    DocumentoModule,
    FilesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
