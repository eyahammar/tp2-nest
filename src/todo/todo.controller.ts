import { Controller, Get, Post, Put, Delete, Body, Param, Req, UnauthorizedException } from '@nestjs/common';
import { TodoService } from './todo.service';
import { Request } from 'express';

interface AuthRequest extends Request {
  userId?: string;
}

@Controller('todos')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Post()
  async create(@Body() createTodoDto: any, @Req() req: AuthRequest) {
    return this.todoService.create({
      ...createTodoDto,
      userId: req.userId
    });
  }

  @Get()
  async findAll() {
    return this.todoService.findAll();
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateTodoDto: any, @Req() req: AuthRequest) {
    const todo = await this.todoService.findOne(id);
    
    if (!todo) {
      throw new UnauthorizedException('Todo non trouvé');
    }

    if (todo.userId !== req.userId) {
      throw new UnauthorizedException('Vous n\'êtes pas autorisé à modifier ce todo');
    }

    return this.todoService.update(id, updateTodoDto);
  }

  @Delete(':id')
  async remove(@Param('id') id: string, @Req() req: AuthRequest) {
    const todo = await this.todoService.findOne(id);
    
    if (!todo) {
      throw new UnauthorizedException('Todo non trouvé');
    }

    if (todo.userId !== req.userId) {
      throw new UnauthorizedException('Vous n\'êtes pas autorisé à supprimer ce todo');
    }

    return this.todoService.remove(id);
  }
}