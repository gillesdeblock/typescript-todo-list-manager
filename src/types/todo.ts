export type TodoList = {
    id: string;
    name: string;
    todos: Todo[];
}

export type Todo = {
    id: string;
    title: string;
    description?: string;
    completed: boolean;
    tags?: string[];
}
