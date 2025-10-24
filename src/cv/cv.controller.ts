import { Body, Controller, Delete, Get, Param, Post, Put, NotFoundException, Patch } from '@nestjs/common';
import { CvService } from './cv.service';
import { CreateCvDto } from './create-cv.dto';
import { UpdateCvDto } from './update-cv.dto';


@Controller('cvs')
export class CvController {
  constructor(private readonly svc: CvService) {}

  @Post()
  async create(@Body() createCvDto: CreateCvDto) {
    return this.svc.create(createCvDto);
  }

  @Get()
  findAll() {
    return this.svc.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.svc.findOne(id);
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() updateCvDto: UpdateCvDto) {
    const cv = await this.svc.findOne(id);
    if (!cv) throw new NotFoundException('Cv non trouvé');
    return this.svc.update(id, updateCvDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const cv = await this.svc.findOne(id);
    if (!cv) throw new NotFoundException('Cv non trouvé');
    return this.svc.remove(id);
  }
}
