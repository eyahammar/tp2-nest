import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { CvEntity } from './entities/cv.entity';
import { UserEntity } from '../user/entities/user.entity';
import { SkillEntity } from '../skill/entities/skill.entity';
import { CreateCvDto } from './create-cv.dto';
import { UpdateCvDto } from './update-cv.dto';

@Injectable()
export class CvService {
  constructor(
    @InjectRepository(CvEntity) private repo: Repository<CvEntity>,
    @InjectRepository(UserEntity) private userRepository: Repository<UserEntity>,
    @InjectRepository(SkillEntity) private skillRepository: Repository<SkillEntity>,
  ) {}

  async create(createCvDto: CreateCvDto) {
    const cv = this.repo.create({ ...createCvDto });//spreads lfields taa cv mdto flentity

    if (createCvDto.userId) {
    const user = await this.userRepository.findOne({ where: { id: createCvDto.userId } });
    if (!user) throw new NotFoundException('User not found');
    cv.user = user;
    }//ken 3adina userid ywali yji userenity bch yassignlou user heka

    if (createCvDto.skillsIds && createCvDto.skillsIds.length > 0) {
      const skills = await this.skillRepository.find({ where: { id: In(createCvDto.skillsIds) } });
      cv.skills = skills;
    }

    return this.repo.save(cv );
  }

  findAll() {
    return this.repo.find({ relations: ['skills', 'user'] });
  }

  findOne(id: string) {
    //el cv chyjib maah el skills eli teb3inou wel user mt3ou kemlin
    return this.repo.findOne({ where: { id }, relations: ['skills', 'user'] });
  }

  async update(id: string, updateCvDto: UpdateCvDto) {
    const cv = await this.findOne(id);
    if (!cv) throw new NotFoundException('Cv not found');


    Object.assign(cv, updateCvDto);

    if (updateCvDto.userId) {
      const user = await this.userRepository.findOne({ where: { id: updateCvDto.userId } });
      if (!user) throw new NotFoundException('User not found');
      cv.user = user;
    }

    if (updateCvDto.skillsIds) {
      const skills = await this.skillRepository.find({ where: { id: In(updateCvDto.skillsIds) } });
      cv.skills = skills;
    }

    return this.repo.save(cv); 
  }

  async remove(id: string) {
    const cv = await this.findOne(id);
    if (!cv) throw new NotFoundException('Cv not found');
    return this.repo.remove(cv);
  }
}
