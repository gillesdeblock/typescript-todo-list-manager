import { computed, ref, watch, type Ref, type UnwrapRef } from "vue";

function sanitize(value: any): string {
    try {
        return JSON.stringify(value)
    } catch (error) {
        return ''
    }
}

function desanitize(value: string | null): any {
    try {
        if (typeof value !== 'string') {
            return value
        }
        return JSON.parse(value)
    } catch (error) {
        return value
    }
}

export function useStorage<T>(property: string, value: T, storage = localStorage): Ref<UnwrapRef<T>> {
    const source = ref(value as UnwrapRef<T>)
    const sourceFromStorage = computed(() => storage.getItem(property))

    if (!storage.getItem(property)) {
        storage.setItem(property, sanitize(source.value));
    }

    watch(sourceFromStorage, () => {
        if (desanitize(sourceFromStorage.value) !== source.value) {
            source.value = desanitize(sourceFromStorage.value)
        }
    }, { immediate: true, deep: true })
    
    watch(source, () => {
        if (desanitize(sourceFromStorage.value) !== source.value) {
            storage.setItem(property, sanitize(source.value))
        }
    }, { immediate: true, deep: true })

    return source as Ref<UnwrapRef<T>>
}
