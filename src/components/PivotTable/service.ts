import TransformWorker from './worker.ts?worker';
import type { IFlatSalesItem } from '~/types';
import type { IPivotTable } from './types';

export function transformDataWithWorker(data: IFlatSalesItem[]): Promise<IPivotTable> {
    return new Promise((resolve, reject) => {
        const worker = new TransformWorker();

        worker.onmessage = (event: MessageEvent<IPivotTable>) => {
            resolve(event.data);
            worker.terminate();
        };

        worker.onerror = () => {
            reject(new Error('Error during data transformation.'));
            worker.terminate();
        };

        worker.postMessage(data);
    });
}
