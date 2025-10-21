<template>
    <div class="p-4 inline-flex flex-col gap-2 min-w-md rounded-xl bg-white shadow">
        <h2 class="flex gap-2 items-center">
            <span class="text-lg">{{ list.name }}</span>
        </h2>
        <TodoNew @create="e => createTodo(list.id, e)"></TodoNew>
        <div class="flex flex-col gap-2 pa-2 rounded">
            <Todo v-for="todo in list?.todos" :key="todo.id" :list="list.id" :todo="todo"></Todo>
            <span v-if="!list?.todos?.length">Start adding tasks.</span>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { TodoList } from '@/types/todo';
import { useTodoStore } from '@/stores/todo';
import Todo from './Todo.vue';
import TodoNew from './TodoNew.vue';

defineProps<{ list: TodoList }>()

const { createTodo } = useTodoStore();
</script>