#!/usr/bin/env node

import { readInput } from "#helper/io.ts";

function main(lines: IteratorObject<string>): void {
  let counters = new Map<number, number>();
  for (const line of lines) {
    const id = Number(line);

    counters.set(id, (counters.get(id) || 0) + 1);
  }

  console.log(counters
      .entries()
      .toArray()
      .sort(
          ([id1, count1], [id2, count2]) => count2 - count1
      )
      .map(([id, count]) => id)
      .slice(0, 3)
      .reduce( (acc, cur) => acc * cur, 1)
  );
}

main(await readInput(process));
