"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TodoService = void 0;
class TodoService {
    get(todoId) {
        return {
            id: todoId,
            title: 'Sample Todo',
            description: 'This is a sample todo item.',
            completed: false
        };
    }
    create(todoparams) {
        return {
            id: '1',
            title: 'sample Todo',
            description: 'This is a sample todo item.',
            completed: false
        };
    }
}
exports.TodoService = TodoService;
