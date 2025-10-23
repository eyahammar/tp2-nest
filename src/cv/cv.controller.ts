import { Body, Controller, Delete, Get, Param, Post, Put, Req, UnauthorizedException, NotFoundException } from '@nestjs/common';
import { CvService } from './cv.service';
import { CvEntity } from './entities/cv.entity';


@Controller('cvs')
export class CvController {
  constructor(private readonly svc: CvService) {}

  @Post()
  async create(@Body() data: Partial<CvEntity>) {
    return this.svc.create(data);
  }

  @Get()
  findAll() {
    return this.svc.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: Partial<CvEntity>) {
    const cv = await this.svc.findOne(id);
    if (!cv) throw new NotFoundException('Cv non trouvé');
    return this.svc.update(id, data);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const cv = await this.svc.findOne(id);
    if (!cv) throw new NotFoundException('Cv non trouvé');
    return this.svc.remove(id);
  }
}
