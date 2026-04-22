export type TDebounceFunction<Argument extends unknown[]> = (...args: Argument) => void;

export type TDebounceReturn<Argument extends unknown[]> =
    TDebounceFunction<Argument>
    & { clear: () => void };

export interface IFlatSalesItem {
    category: string;
    product: string;
    store: string;
    pcs: number;
}
