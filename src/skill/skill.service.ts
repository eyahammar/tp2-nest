import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SkillEntity } from './entities/skill.entity';

@Injectable()
export class SkillService {
  constructor(@InjectRepository(SkillEntity) private repo: Repository<SkillEntity>) {}

  create(data: Partial<SkillEntity>) {
    const s = this.repo.create(data);
    return this.repo.save(s);
  }

  findAll() {
    return this.repo.find();
  }

  findOne(id: string) {
    return this.repo.findOne({ where: { id } });
  }

  async update(id: string, data: Partial<SkillEntity>) {
    const s = await this.findOne(id);
    if (!s) throw new NotFoundException('Skill not found');
    Object.assign(s, data);
    return this.repo.save(s);
  }

  async remove(id: string) {
    const s = await this.findOne(id);
    if (!s) throw new NotFoundException('Skill not found');
    return this.repo.remove(s);
  }
}
