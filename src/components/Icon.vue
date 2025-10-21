<template>
    <span
        class="align-middle"
        :class="`material-symbols-${style}`"
        :style="cssVars"
    >
        <slot></slot>
    </span>
</template>

<script setup lang="ts">
import { computed } from 'vue';

const { style = 'outlined', ...props } = defineProps<{
    style?: 'outlined' | 'rounded' | 'sharp'
    fill?: 0 | 1
    weight?: number
    size?: number
}>()

const cssVars = computed(() => ({
    fontVariationSettings: `'FILL' ${props.fill ?? 0}, 'wght' ${props.weight ?? 400}, 'opsz' ${props.size ?? 24}`,
    fontSize: `${props.size ?? 24}px`,
}))
</script>
