<script setup lang="ts">

import type { IPivotTableCategory } from '../types.ts';

interface Props {
    category: IPivotTableCategory;
    isExpanded: boolean;
    stores: string[];
}

const props = defineProps<Props>();
const emit = defineEmits<{
    toggle: [Props['category']['name']]
}>();

function handleToggle(): void {
    emit('toggle', props.category.name);
}

</script>

<template>
    <tr>
        <td
            class="bg-gray-100 px-6 py-5 border-gray-200 font-bold flex items-center cursor-pointer select-none border-b"
            @click="handleToggle"
        >
            <div
                class="mr-3 w-6 h-6 flex items-center justify-center transition-transform"
                :class="{ 'rotate-90': isExpanded }"
            >
                ▶
            </div>
            {{ category.name }}
        </td>
        <td
            v-for="store in stores"
            :key="store"
            class="px-6 py-5 text-center border-gray-200 font-bold border-b"
        >
            {{ category.totals[store] }}
        </td>
    </tr>
</template>


