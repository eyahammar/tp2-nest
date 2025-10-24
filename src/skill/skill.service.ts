import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SkillEntity } from './entities/skill.entity';
import { CreateSkillDto } from './create-skill.dto';
import { UpdateSkillDto } from './update-skill.dto';

@Injectable()
export class SkillService {
  constructor(@InjectRepository(SkillEntity) private repo: Repository<SkillEntity>) {}

  create(createSkillDto: CreateSkillDto) {
    const skill = this.repo.create(createSkillDto);
    return this.repo.save(skill);
  }

  findAll() {
    return this.repo.find();
  }

  findOne(id: string) {
    return this.repo.findOne({ where: { id } });
  }

  async update(id: string, updateSkillDto: UpdateSkillDto) {
    const skill = await this.findOne(id);
    if (!skill) throw new NotFoundException('Skill not found');
    Object.assign(skill, updateSkillDto);
    return this.repo.save(skill);
  }

  async remove(id: string) {
    const skill = await this.findOne(id);
    if (!skill) throw new NotFoundException('Skill not found');
    return this.repo.remove(skill);
  }
}
