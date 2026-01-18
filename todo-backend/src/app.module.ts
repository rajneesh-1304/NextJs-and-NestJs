import { Module, Controller, Get } from '@nestjs/common';
import { TodoController } from './todo.controller';
import { TodoService } from './todo.service';

@Controller() 
class AppController {
  @Get()
  root() {
    return { message: 'NestJS Todo Backend is running!' };
  }
}

@Module({
  imports: [],
  controllers: [TodoController, AppController],
  providers: [TodoService],
})
export class AppModule {}
