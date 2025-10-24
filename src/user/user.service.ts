import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';
import { CreateUserDto } from './create-user.dto';
import { UpdateUserDto } from './update-user.dto';

@Injectable()
export class UserService {
  constructor(@InjectRepository(UserEntity) private repo: Repository<UserEntity>) {}

  create(createUserDto: CreateUserDto) {
    const user = this.repo.create(createUserDto); 
    return this.repo.save(user);         
  }

  findAll() {
    return this.repo.find({ relations: ['cvs'] });
  }

  findOne(id: string) {
    return this.repo.findOne({ where: { id }, relations: ['cvs'] });
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id);
    if (!user) throw new NotFoundException('User not found');

    Object.assign(user, updateUserDto);        
    return this.repo.save(user);       
  }

  async remove(id: string) {
    const user = await this.findOne(id);
    if (!user) throw new NotFoundException('User not found');
    return this.repo.remove(user);
  }
}
