export function* enumerate<T>(start: number, stop: number): Generator<number> {
    for (let i = start; i <= stop; i++) {
        yield i
    }
}