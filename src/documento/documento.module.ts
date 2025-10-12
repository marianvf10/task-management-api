import {Module} from '@nestjs/common';
import {DocumentoService} from './documento.service';
import {DocumentoController} from './documento.controller';
import {TypeOrmModule} from '@nestjs/typeorm';
import {Documento} from './entities/documento.entity';

@Module({
  controllers: [DocumentoController],
  providers: [DocumentoService],
  imports: [TypeOrmModule.forFeature([Documento])],
})
export class DocumentoModule {}
