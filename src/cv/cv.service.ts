import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SkillService } from '../skill/skill.service';
import { UserService } from '../user/user.service';
import { CvEntity } from './entities/cv.entity';

@Injectable()
export class CvService {
  constructor(
    @InjectRepository(CvEntity) private repo: Repository<CvEntity>,
  ) {}

  async create(data: Partial<CvEntity>) {
    const cv = this.repo.create(data);
    return this.repo.save(cv );
  }

  findAll() {
    return this.repo.find({ relations: ['skills', 'user'] });
  }

  findOne(id: string) {
    //el cv chyjib maah el skills eli teb3inou wel user mt3ou kemlin
    return this.repo.findOne({ where: { id }, relations: ['skills', 'user'] });
  }

  async update(id: string, data: Partial<CvEntity>) {
    const existing = await this.findOne(id);
    if (!existing) throw new NotFoundException('Cv not found');
    Object.assign(existing, data);
    return this.repo.save(existing); 
  }

  async remove(id: string) {
    const existing = await this.findOne(id);
    if (!existing) throw new NotFoundException('Cv not found');
    return this.repo.remove(existing);
  }
}
