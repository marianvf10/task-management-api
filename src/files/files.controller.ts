import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
Res
} from '@nestjs/common';
import {FilesService} from './files.service';
import {CreateFileDto} from './dto/create-file.dto';
import {UpdateFileDto} from './dto/update-file.dto';
import {FileInterceptor} from '@nestjs/platform-express'; //Esto solo funciona con Express
import {diskStorage} from 'multer';
import {fileNamer, fileFilter} from './helpers';
import { Response } from 'express';
import { ConfigService } from '@nestjs/config';
@Controller('files')
export class FilesController {
  constructor(
    private readonly filesService: FilesService,
    private readonly configService: ConfigService) {}

  @Post()
  @UseInterceptors(
    FileInterceptor('file', {
      fileFilter: fileFilter,
      limits: {fileSize: 50000},
      storage: diskStorage({
        destination: './static/uploads',
        filename: fileNamer,
      }),
    }),
  ) //Los interceptores interceptan las peticiones antes de que lleguen al controlador, tambien pueden mutar las respuestas
  uploadFile(@UploadedFile() file: Express.Multer.File) {
    console.log('FILE ->', file);
    try {
      const secureUrl = `${this.configService.get('HOST_API')}/files/${file.filename}`;
      return {secureUrl};
    } catch (error) {
      console.log('ERROR ->', error);
    }
  }

  // @Post() Original
  // create(@Body() createFileDto: CreateFileDto) {
  //   return this.filesService.create(createFileDto);
  // }

  @Get()
  findAll() {
    return this.filesService.findAll();
  }

  @Get(':imageName')
  findOne(
    @Res() res:Response, //En el momento que se usa este decorador, si dejamos asi el codigo se rompe. Por que? porque con esto le decimos a nest que manualmente vamos a emitir una respuesta
    @Param('imageName') imageName: string) {
   const path = this.filesService.getStaticProductImage(imageName);
  //  res.status(403).json({ //De esta manera nosotros podemos retornar cualquier cosa pero tener cuidado porque estoy se salta los interceptores globlaes
  //   ok: false,
  //   path:path
  //  })

   res.sendFile(path)
    // return this.filesService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateFileDto: UpdateFileDto) {
    return this.filesService.update(+id, updateFileDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.filesService.remove(+id);
  }
}
