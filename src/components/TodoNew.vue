<template>
    <input class="px-3 py-2 outline-none border border-gray-500/10 rounded-xl" type="text" v-model="value" placeholder="Describe your task..." @keyup.enter="onEnter"></input>
</template>

<script setup lang="ts">
import { useTodoStore } from '@/stores/todo';
import { ref } from 'vue';

const value = ref('')
const emit = defineEmits<({ create: [string] })>()

const onEnter = () => {
    emit('create', value.value)
    value.value = ''
}
</script>