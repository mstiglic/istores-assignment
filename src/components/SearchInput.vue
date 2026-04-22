<script lang="ts" setup>
import { onBeforeUnmount } from 'vue';
import { debounce } from '~/utlis';

interface Props {
    modelValue: string;
    debounced: string;
    isDisabled?: boolean;
}

const props = defineProps<Props>();

const emit = defineEmits<{
    'update:modelValue': [Props['modelValue']];
    'update:debounced': [Props['debounced']];
}>();

const emitDebounce = debounce((value: string) => {
    emit('update:debounced', value);
}, 300);

const onInput = (event: Event) => {
    if (props.isDisabled) {
        return;
    }

    const target = event.target as HTMLInputElement;
    const newValue = target.value;

    emit('update:modelValue', newValue);
    emitDebounce(newValue);
};

onBeforeUnmount(() => {
    emitDebounce.clear();
});

</script>
<template>
    <div
        class="relative w-full max-w-md"
        :class="isDisabled ? 'cursor-not-allowed opacity-50' : 'cursor-text'"
    >
        <input
            id="search-input"
            :value="modelValue"
            type="text"
            placeholder="Search in products..."
            class="w-full pl-11 pr-4 py-3 bg-white border border-gray-300 rounded-xl outline-none"
            :disabled="isDisabled"
            @input="onInput"
        />
        <span class="absolute left-4 top-3.5 text-gray-500">🔍</span>
    </div>
</template>

