import {
  Body,
  Controller,
  Get,
  Path,
  Post,
  Query,
  Route,
  SuccessResponse,
} from "tsoa";

import {Todo} from "./todo";
import {TodoCreationParams,TodoService} from "./todoService";

@Route("todos")// This is the base route for the TodoController    http://localhost:3000/todos
export class TodoController extends Controller {
  @Get("{todoId}")
  public async getTodo(
    @Path() todoId: string,   // http://localhost:3000/todos/:dwvdiwedwef
  ): Promise<Todo> {
    return new TodoService().get(todoId);
  }
}

  