import type { Todo, TodoList } from '@/types/todo';

import { v4 as uuid } from 'uuid';
import { ref, type Ref } from 'vue'
import { defineStore } from 'pinia'
import { useStorage } from '@/composables/useStorage';

export const useTodoStore = defineStore('todo', () => {
  const lists = useStorage<TodoList[]>('lists', [])

  function createTodoList() {
    lists.value.push({
      id: uuid(),
      name: 'My tasks',
      todos: [],
    })
  }

  function deleteTodoList(listID: string) {
    const index = lists.value.findIndex(({ id }) => id === listID)
    if (index > -1) lists.value.splice(index, 1)
  }

  function createTodo(listID: string, title?: string) {
    const list = lists.value.find(({ id }) => id === listID);
    if (list) {
      list.todos.push({
        id: uuid(),
        title: title || 'Your task here...',
        completed: false,
      })
    }
  }

  function setTodoCompleted(listID: string, todoID: string, completed: boolean) {
    const list = lists.value.find(({ id }) => id === listID)
    if (list) {
      const todo = list.todos.find(({ id }) => id === todoID)
      if (todo) {
        todo.completed = completed
      } 
    }
  }

  return {
    lists,
    createTodo,
    createTodoList,
    deleteTodoList,
    setTodoCompleted,
  }
})
