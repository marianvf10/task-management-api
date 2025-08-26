import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users/users.module';
import { DatabaseModule } from './database/database.module';
import { AppConfiguration } from './config/app.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      load: [AppConfiguration],
      isGlobal: true, // opcional, hace ConfigService accesible en todos los módulos
    }),
    DatabaseModule,
    UsersModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
