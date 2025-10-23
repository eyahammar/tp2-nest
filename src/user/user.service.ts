import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';

@Injectable()
export class UserService {
  constructor(@InjectRepository(UserEntity) private repo: Repository<UserEntity>) {}

  create(data: Partial<UserEntity>) {
    const u = this.repo.create(data); 
    return this.repo.save(u);         
  }

  findAll() {
    return this.repo.find({ relations: ['cvs'] });
  }

  findOne(id: string) {
    return this.repo.findOne({ where: { id }, relations: ['cvs'] });
  }

  async update(id: string, data: Partial<UserEntity>) {
    const u = await this.findOne(id);
    if (!u) throw new NotFoundException('User not found');

    Object.assign(u, data);        
    return this.repo.save(u);       
  }

  async remove(id: string) {
    const u = await this.findOne(id);
    if (!u) throw new NotFoundException('User not found');
    return this.repo.remove(u);
  }
}
