#!/usr/bin/env node

import { readInput } from "#helper/io.ts";

const colors = "roygbv";

function main(lines: IteratorObject<string>): void {
  const [program] = lines;

  let distance = 0;

  let position = "r";

  for (let next of program) {
    distance += (((colors.indexOf(next) - colors.indexOf(position) + colors.length) % colors.length) || colors.length);
    position = next;
  }

  console.log(distance);
}

main(await readInput(process));
