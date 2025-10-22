<template>
    <div class="p-4 inline-flex flex-col gap-2 min-w-md rounded-xl bg-white shadow">
        <h2 class="flex gap-2 items-center">
            <span class="text-lg">{{ list.name }}</span>
            <button class="btn-primary inline-flex items-center ml-auto px-2 py-1 gap-1" @click="archive = !archive">
                <Icon>{{ archive ? 'archive' : 'inbox' }}</Icon>
                <span>{{ archive ? 'Inbox' : 'Archive' }}</span>
            </button>
            <button class="btn-danger inline-flex items-center px-2 py-1 gap-1" @click="deleteTodoList(list.id)">
                <Icon>delete</Icon>
            </button>
        </h2>
        
        <div class="flex flex-col gap-2 pa-2 rounded">
            <template v-if="archive">
                <Todo v-for="todo in completedTodos" :key="todo.id" :list="list.id" :todo="todo"></Todo>
                <span v-if="!completedTodos.length">No tasks completed yet.</span>
            </template>
            <template v-else>
                <TodoNew @create="e => createTodo(list.id, e)"></TodoNew>
                <Todo v-for="todo in unfinishedTodos" :key="todo.id" :list="list.id" :todo="todo"></Todo>
                <span v-if="!unfinishedTodos.length">All tasks completed! 🎉</span>
            </template>
        </div>
    </div>
</template>

<script setup lang="ts">
import type { TodoList } from '@/types/todo';
import { useTodoStore } from '@/stores/todo';
import Todo from './Todo.vue';
import TodoNew from './TodoNew.vue';
import { computed, ref, type ComputedRef } from 'vue';
import Icon from './Icon.vue';

const { list } = defineProps<{ list: TodoList }>()

const archive = ref(false);

const unfinishedTodos = computed(() => list.todos.filter(todo => !todo.completed))
const completedTodos = computed(() => list.todos.filter(todo => todo.completed))

const { createTodo, deleteTodoList } = useTodoStore();
</script>