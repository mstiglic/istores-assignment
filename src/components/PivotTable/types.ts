import type { ISortDirection } from '~components/PivotTable/constants.ts';

export interface IPivotTableProduct {
    name: string;
    sales: Record<string, number>;
}

export interface IPivotTableCategory {
    name: string;
    products: IPivotTableProduct[];
    totals: Record<string, number>;
}

export interface IPivotTableSortConfig {
    column: string;
    direction: ISortDirection;
}

export interface IPivotTable {
    categories: IPivotTableCategory[];
    stores: string[]
}


