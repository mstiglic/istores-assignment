<script setup lang="ts">

import type { IPivotTableSortConfig } from '~components/PivotTable/types.ts';
import { SORT_DIRECTION } from '~components/PivotTable/constants.ts';

interface Props {
    stores: string[];
    sortConfig?: IPivotTableSortConfig
}

const props = defineProps<Props>();
const emit = defineEmits<{
    'update:sortConfig': [Props['sortConfig']];
}>();

function handleToggle(storeName: string): void {
    if (props.sortConfig?.column !== storeName) {
        emit('update:sortConfig', {
            column: storeName,
            direction: SORT_DIRECTION.ASC
        });

        return;
    }

    if (props.sortConfig?.direction === 'asc') {
        emit('update:sortConfig', {
            column: storeName,
            direction: SORT_DIRECTION.DESC
        });

        return;
    }

    emit('update:sortConfig', undefined);
}

function getChevronSymbol(storeName: string) {
    if (props.sortConfig?.column !== storeName) {
        return '—';
    }

    if (props.sortConfig?.direction === SORT_DIRECTION.ASC) {
        return '▲';
    }

    return '▼';
}
</script>

<template>
    <tr class="bg-gray-200/50 font-bold text-gray-700">
        <th class="bg-gray-100 px-6 py-4 border-b border-gray-300">
            Categories / Products
        </th>
        <th
            v-for="store in stores"
            :key="store"
            class="px-6 py-4 text-center border-b border-gray-300 cursor-pointer hover:bg-gray-200 select-none"
            @click="handleToggle(store)"
        >
            <div class="flex items-center justify-center gap-2">
                {{ store }}
                <span v-text="getChevronSymbol(store)" />
            </div>
        </th>
    </tr>
</template>


