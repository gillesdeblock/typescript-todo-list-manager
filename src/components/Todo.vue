<template>
    <div
        class="px-4 py-3 flex items-center gap-4 rounded-xl"
        :class="completed ? 'bg-green-500/10' : 'bg-gray-500/10'"
    >
        <TodoCompleted v-model="completed"></TodoCompleted>

        <div class="flex flex-col gap-2" :class="completed ? 'line-through' : null">
            <span class="font-semibold">{{ todo.title }}</span>
            <sub v-if="todo.description">{{ todo.description }}</sub>
        </div>        
    </div>
</template>

<script setup lang="ts">
import type { Todo } from '@/types/todo';
import { computed } from 'vue';
import { useTodoStore } from '@/stores/todo';
import TodoCompleted from '@/components/TodoCompleted.vue';

const { setTodoCompleted } = useTodoStore();
const props = defineProps<({ list: string, todo: Todo })>()

const completed = computed({
    get() {
        return !!props.todo.completed
    },
    set(value) {
        console.log('set todo completed', props.todo.id, value)
        setTodoCompleted(props.list, props.todo.id, value)
    },
})
</script>