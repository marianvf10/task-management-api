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
} from '@nestjs/common';
import {FilesService} from './files.service';
import {CreateFileDto} from './dto/create-file.dto';
import {UpdateFileDto} from './dto/update-file.dto';
import {FileInterceptor} from '@nestjs/platform-express'; //Esto solo funciona con Express
import { diskStorage } from 'multer';
import { fileNamer,fileFilter } from './helpers';
@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Post()
  @UseInterceptors(FileInterceptor('file', {fileFilter: 
    fileFilter,
    limits: {fileSize:50000},
    storage:diskStorage({
      destination:'./static/uploads',
      filename: fileNamer
    },
  )})) //Los interceptores interceptan las peticiones antes de que lleguen al controlador, tambien pueden mutar las respuestas
  uploadFile(@UploadedFile() file: Express.Multer.File) {
    if (!file)
      throw new BadRequestException('Make sure that the file is an image');

    console.log(file);
    return {fileName: file.originalname};
  }

  // @Post() Original
  // create(@Body() createFileDto: CreateFileDto) {
  //   return this.filesService.create(createFileDto);
  // }

  @Get()
  findAll() {
    return this.filesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.filesService.findOne(+id);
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
