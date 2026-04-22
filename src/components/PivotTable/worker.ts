import type { IFlatSalesItem } from '~/types';
import type { IPivotTableCategory } from '~components/PivotTable/types.ts';

self.onmessage = (event: MessageEvent<IFlatSalesItem[]>) => {
    const categoryGroups: Record<string, IPivotTableCategory> = {};
    const storeNamesSet = new Set<string>();

    for (const item of event.data) {
        const categoryName = item.category;

        storeNamesSet.add(item.store);

        if (!categoryGroups[categoryName]) {
            categoryGroups[categoryName] = {
                name: categoryName,
                products: [],
                totals: {}
            };
        }

        const currentCategory = categoryGroups[categoryName];

        let targetProduct = currentCategory.products.find(
            (product) => product.name === item.product
        );

        if (!targetProduct) {
            targetProduct = {
                name: item.product,
                sales: {}
            };
            currentCategory.products.push(targetProduct);
        }

        targetProduct.sales[item.store] = (targetProduct.sales[item.store] || 0) + item.pcs;
        currentCategory.totals[item.store] = (currentCategory.totals[item.store] || 0) + item.pcs;
    }

    self.postMessage({
        categories: Object.values(categoryGroups),
        stores: Array.from(storeNamesSet).sort()
    });
};
