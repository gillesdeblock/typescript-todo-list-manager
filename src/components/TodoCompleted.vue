<template>
    <div
        class="p-1 rounded-xl select-none hover:cursor-pointer"
        :class="completed ? 'todo-completed' : 'todo-uncompleted'"
        @click="completed = !completed">
        <Icon>{{ completed ? 'check' : 'close' }}</Icon>
    </div>
</template>

<script setup lang="ts">
import Icon from '@/components/Icon.vue';

const completed = defineModel<boolean, 'completed'>()
</script>
