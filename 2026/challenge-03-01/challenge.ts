#!/usr/bin/env node

import { readInput } from "#helper/io.ts";

export function* enumerate<T>(start: number, stop: number): Generator<number> {
  for (let i = start; i <= stop; i++) {
    yield i
  }
}

function main(lines: IteratorObject<string>): void {
  const forest = lines.toArray();
  const [width, height] = [forest[0].length, forest.length];

  /**
   * Coordinates :
   * ±-> y
   * |
   * v
   * x
    */

  let nbSquares = 0;


  for (const x of enumerate(0, height - 1)) {
    for (const y of enumerate(0, width - 1)) {

      if (forest[x][y] === '#') {
        for (const delta of enumerate(1, Math.min(width - x - 1, height - y - 1))) {
          if (
              forest[x + delta][y] === '#' &&
              forest[x][y + delta] === '#' &&
              forest[x + delta][y + delta] === '#'
          ) {
            nbSquares++
          }
        }
      }

    }
  }

  console.log(nbSquares)
}

main(await readInput(process));
