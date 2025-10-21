<template>
    <div class="p-12 h-full bg-blue-200/10">
        <button class="btn-primary py-1 px-2 inline-flex items-center mb-8" @click="createTodoList">
            <Icon>add</Icon>
            New list
        </button>
        <div class="grid grid-cols-3 gap-6">
            <TodoList v-for="list in lists" :key="list.id" :list="list"></TodoList>
        </div>
    </div>
</template>

<script setup lang="ts">
import { useTodoStore } from './stores/todo';
import { storeToRefs } from 'pinia';
import TodoList from './components/TodoList.vue';
import Icon from './components/Icon.vue';

const { lists } = storeToRefs(useTodoStore());
const { createTodoList } = useTodoStore();
</script>
