import { Injectable } from '@nestjs/common';

@Injectable()
export class TodoService {
  private todos: any[] = [];

  async create(createTodoDto: any) {
    const todo = {
      id: Date.now().toString(),
      ...createTodoDto
    };
    this.todos.push(todo);
    return todo;
  }

  async findAll() {
    return this.todos;
  }

  async findOne(id: string) {
    return this.todos.find(todo => todo.id === id);
  }

  async update(id: string, updateTodoDto: any) {
    const todoIndex = this.todos.findIndex(todo => todo.id === id);
    if (todoIndex === -1) return null;
    
    this.todos[todoIndex] = {
      ...this.todos[todoIndex],
      ...updateTodoDto,
      id: this.todos[todoIndex].id,
      userId: this.todos[todoIndex].userId  
    };
    
    return this.todos[todoIndex];
  }

  async remove(id: string) {
    const todoIndex = this.todos.findIndex(todo => todo.id === id);
    if (todoIndex === -1) return null;
    
    const [removed] = this.todos.splice(todoIndex, 1);
    return removed;
  }
}