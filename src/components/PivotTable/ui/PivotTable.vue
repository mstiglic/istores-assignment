<script setup lang="ts">
import {
    computed,
    ref,
    watch
} from 'vue';
import type {
    IPivotTable,
    IPivotTableSortConfig
} from '~components/PivotTable/types.ts';
import PivotTableHeaderRow from '~components/PivotTable/ui/PivotTableHeaderRow.vue';
import PivotTableCategoryRow from '~components/PivotTable/ui/PivotTableCategoryRow.vue';
import PivotTableProductRow from '~components/PivotTable/ui/PivotTableProductRow.vue';
import { SORT_DIRECTION } from '~components/PivotTable/constants.ts';

interface Props {
    data: IPivotTable;
    isLoading?: boolean;
    expandAll?: boolean
}

const props = defineProps<Props>();

const sortConfig = ref<IPivotTableSortConfig>();
const expandedCategories = ref<Set<string>>(new Set());

function toggleCategory(categoryName: string): void {
    if (expandedCategories.value.has(categoryName)) {
        expandedCategories.value.delete(categoryName);

        return;
    }

    expandedCategories.value.add(categoryName);
}

function isExpanded(categoryName: string): boolean {
    return expandedCategories.value.has(categoryName);
}

const localValue = computed<IPivotTable>(() => {
    if (!sortConfig.value?.column || !sortConfig.value?.direction) {
        return props.data;
    }

    const {
        column,
        direction
    } = sortConfig.value;

    const isAsc = direction === SORT_DIRECTION.ASC;

    const categories = props.data.categories.map(category => ({
        ...category,
        products: [...category.products]
    }));

    const compare = (a: number, b: number) => isAsc ? a - b : b - a;

    categories.sort((a, b) => compare(
        a.totals[column] || 0,
        b.totals[column] || 0
    ));

    categories.forEach(category => {
        category.products.sort((a, b) => compare(
            a.sales[column] || 0,
            b.sales[column] || 0
        ));
    });

    return {
        ...props.data,
        categories
    };
});

watch(() => props.expandAll, (expandAll) => {
    if (expandAll) {
        expandedCategories.value = new Set(props.data.categories.map(category => category.name));
    } else {
        expandedCategories.value.clear();
    }
});

</script>

<template>
    <div>
        <div v-if="isLoading" class="space-y-4 animate-pulse">
            <div class="h-12 bg-gray-200 rounded-lg w-full" />
            <div class="h-64 bg-gray-200 rounded-xl" />
        </div>

        <div
            v-else-if="$slots.error"
            class="flex flex-col items-center justify-center py-20 text-center"
        >
            <slot name="error" />
        </div>

        <div v-else class="bg-white border border-gray-200 rounded-2xl overflow-hidden">
            <div class="overflow-x-auto">
                <table class="w-full text-sm text-left border-separate border-spacing-0">
                    <thead>
                        <PivotTableHeaderRow
                            v-model:sort-config="sortConfig"
                            :stores="data.stores"
                        />
                    </thead>

                    <tbody>
                        <tr v-if="$slots.empty">
                            <td
                                :colspan="data.stores.length + 1"
                                class="px-6 py-20 text-center text-gray-500"
                            >
                                <slot name="empty" />
                            </td>
                        </tr>
                        <template
                            v-for="category in localValue.categories"
                            v-else
                            :key="category.name"
                        >
                            <PivotTableCategoryRow
                                :category="category"
                                :is-expanded="isExpanded(category.name)"
                                :stores="data.stores"
                                @toggle="toggleCategory"
                            />
                            <template v-if="isExpanded(category.name)">
                                <PivotTableProductRow
                                    v-for="product in category.products"
                                    :key="product.name"
                                    :product="product"
                                    :stores="data.stores"
                                />
                            </template>
                        </template>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>

<style scoped>
tbody:deep(tr:last-child > td) {
  border-bottom: none;
}
</style>
