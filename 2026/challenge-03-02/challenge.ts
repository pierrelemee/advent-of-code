#!/usr/bin/env node

import { readInput } from "#helper/io.ts";

function* enumerate<T>(start: number, stop: number): Generator<number> {
  for (let i = start; i <= stop; i++) {
    yield i
  }
}

function main(lines: IteratorObject<string>): void {
  const forest = lines.toArray();
  const [width, height] = [forest[0].length, forest.length];

  const position = (x: number, y: number) => (forest[x] || "")[y] || ''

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
        for (const xDelta of enumerate(0, height - 1)) {
          for (const yDelta of enumerate(1, width - 1)) {
            if (
                position(x + xDelta, y + yDelta) === '#' &&
                position(x + xDelta + yDelta, y + yDelta - xDelta) === '#' &&
                position(x + xDelta + yDelta - xDelta, y + yDelta - xDelta -yDelta) === '#'
            ) {
              nbSquares++
            }
          }
        }
      }

    }
  }

  console.log(nbSquares)
}

main(await readInput(process));
