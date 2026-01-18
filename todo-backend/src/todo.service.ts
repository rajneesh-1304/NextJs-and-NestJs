import { Injectable, NotFoundException } from '@nestjs/common';
import { Todo } from './todo.interface';

@Injectable()
export class TodoService {
  private todos: Todo[] = [];

  create(title: string): Todo {
    const todo: Todo = {
      id: Date.now(),
      title,
      completed: false,
    };
    this.todos.push(todo);
    return todo;
  }

  findAll(): Todo[] {
    return this.todos;
  }

  findOne(id: number): Todo {
    const todo = this.todos.find(t => t.id === id);
    if (!todo) throw new NotFoundException('Todo not found');
    return todo;
  }

  update(id: number, title?: string, completed?: boolean): Todo {
    const todo = this.findOne(id);
    if (title !== undefined) todo.title = title;
    if (completed !== undefined) todo.completed = completed;
    return todo;
  }

  remove(id: number): Todo {
    const index = this.todos.findIndex(t => t.id === id);
    if (index === -1) throw new NotFoundException('Todo not found');
    return this.todos.splice(index, 1)[0];
  }
}
