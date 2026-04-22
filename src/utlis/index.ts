import type {
    TDebounceFunction, TDebounceReturn
} from '~/types';

export function debounce<T extends unknown[]>(
    func: TDebounceFunction<T>,
    delay: number
): TDebounceReturn<T> {
    let timer: number;

    const debouncedFn = (...args: T) => {
        if (timer) clearTimeout(timer);
        timer = setTimeout(() => func(...args), delay);
    };

    debouncedFn.clear = () => {
        if (timer) {
            clearTimeout(timer);
        }
    };

    return debouncedFn satisfies TDebounceReturn<T>;
}
