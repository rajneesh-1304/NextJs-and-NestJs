import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { TodoService } from './todo.service';
import type { Todo } from './todo.interface';

@Controller('todo')
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Post()
  create(@Body('title') title: string): Todo {
    return this.todoService.create(title);
  }

  @Get()
  findAll(): Todo[] {
    return this.todoService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Todo {
    return this.todoService.findOne(+id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body('title') title?: string,
    @Body('completed') completed?: boolean,
  ): Todo {
    return this.todoService.update(+id, title, completed);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Todo {
    return this.todoService.remove(+id);
  }
}
