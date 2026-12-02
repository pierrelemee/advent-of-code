#!/usr/bin/env node

import { readInput } from "#helper/io.ts";

const colors = "roygbv";

function main(lines: IteratorObject<string>): void {
  const [program] = lines;

  const counters = [...program].reduce(
      (acc, cur, i) => acc.set(cur, (acc.get(cur) || 0) + 1),
      new Map<string, number>([...colors].map(color => [color, 0]))
  )

  // Best order : first letter, because you have no choice, then always the furthest one, so basically the rest of the list but reversed
  const order = colors[0] + [...colors.slice(1)].reverse().join('');

  console.log(
      counters
          .entries()
          .toArray()
          .sort(([color1, _1], [color2, _2]) => order.indexOf(color1) - order.indexOf(color2))
          .map(([color, count]) => color.repeat(count))
          .join('')
  )
}

main(await readInput(process));
