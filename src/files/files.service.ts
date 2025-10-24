import { join } from 'path';
import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateFileDto } from './dto/create-file.dto';
import { UpdateFileDto } from './dto/update-file.dto';
import { existsSync } from 'fs';


@Injectable()
export class FilesService {
  create(createFileDto: CreateFileDto) {
    return 'This action adds a new file';
  }

  getStaticProductImage (imageName:string) {
    const path = join(__dirname,'../../static/uploads',imageName) //Path fisico donde se encuentra la imagen en el servidor
    console.log('PATH',path)
    if (!existsSync(path)) {
      throw new BadRequestException(`File with image name ${imageName} not found`)
    } 
    return path
  }

  findAll() {
    return `This action returns all files`;
  }

  findOne(id: number) {
    return `This action returns a #${id} file`;
  }

  update(id: number, updateFileDto: UpdateFileDto) {
    return `This action updates a #${id} file`;
  }

  remove(id: number) {
    return `This action removes a #${id} file`;
  }
}
