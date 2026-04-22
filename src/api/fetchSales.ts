import type { IFlatSalesItem } from '~/types';

const DATA_API = 'https://hiring.wdev.sk/fe-data';

export async function fetchSales(): Promise<IFlatSalesItem[]> {
    await new Promise((resolve) => setTimeout(resolve, 4000));

    const response = await fetch(DATA_API);

    if (!response.ok) {
        throw new Error('Connection error');
    }

    return response.json() as Promise<IFlatSalesItem[]>;
}
