<script setup lang="ts">
import type { IPivotTableProduct } from '~components/PivotTable/types.ts';

interface Props {
    product: IPivotTableProduct;
    stores: string[];
}

defineProps<Props>();

</script>

<template>
    <tr
        :key="product.name"
        class="bg-gray-50/50"
    >
        <td class="px-6 py-3 pl-14 border-r border-gray-200 text-gray-500 border-b">
            {{ product.name }}
        </td>
        <td
            v-for="store in stores"
            :key="store"
            class="px-6 py-3 text-center border-gray-200 text-gray-700 border-b"
        >
            {{ product.sales[store] }}
        </td>
    </tr>
</template>
