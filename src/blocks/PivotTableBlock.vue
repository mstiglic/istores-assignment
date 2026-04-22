<script setup lang="ts">
import type { IPivotTable } from '~components/PivotTable/types.ts';
import {
    computed,
    ref
} from 'vue';
import PivotTable from '~components/PivotTable/ui/PivotTable.vue';
import SearchInput from '~components/SearchInput.vue';
import { fetchSales } from '~api/fetchSales.ts';
import { transformDataWithWorker } from '~components/PivotTable/service.ts';

const rawData = await fetchSales();
const pivotTableData = await transformDataWithWorker(rawData);

const localTableValue = ref<IPivotTable>(pivotTableData);
const searchQuery = ref('');
const debouncedSearchQuery = ref('');

const filteredLocalTableValue = computed<IPivotTable>(() => {
    const query = debouncedSearchQuery.value.toLowerCase().trim();
    let duplicatedLocalTableValue = { ...localTableValue.value };

    if (query) {
        duplicatedLocalTableValue.categories = duplicatedLocalTableValue.categories.map(category => {
            const categoryMatch = category.name.toLowerCase().includes(query);
            const products = category.products.filter(product => product.name.toLowerCase().includes(query));

            if (categoryMatch || products.length) {
                return {
                    ...category,
                    products: categoryMatch ? category.products : products
                };
            }
            return null;
        }).filter((category) => category !== null);
    }

    return duplicatedLocalTableValue;
});
</script>

<template>
    <div class="flex flex-col gap-6">
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <SearchInput
                v-model="searchQuery"
                v-model:debounced="debouncedSearchQuery"
            />
        </div>

        <PivotTable
            :data="filteredLocalTableValue"
            :expand-all="!!debouncedSearchQuery.length"
        >
            <template v-if="!filteredLocalTableValue?.categories.length" #empty>
                <p class="text-lg">
                    Found no items
                </p>
            </template>
        </PivotTable>
    </div>
</template>
