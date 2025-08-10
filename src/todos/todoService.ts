import {Todo} from './todo'

export type TodoCreationParams=Pick<Todo, 'title'| 'description'>

export class TodoService{
    public  get(todoId:string):Todo{
        return {
            id:todoId,
            title: 'Sample Todo',
            description: 'This is a sample todo item.',
            completed:false
        }
    }

        public  create(todoparams:TodoCreationParams):Todo{
        return {
            id:'1',
            title: 'sample Todo',
            description: 'This is a sample todo item.',
            completed:false
        }
    }
}
