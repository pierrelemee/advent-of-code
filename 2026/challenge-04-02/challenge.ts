#!/usr/bin/env node

import { readInput } from "#helper/io.ts";
import {enumerate} from "#helper/iterate.ts";
import * as console from "node:console";


function main(lines: IteratorObject<string>): void {
  const barcode = lines.toArray().join('');
  let nbInstructions = barcode.length;

  for (const length of enumerate(1, barcode.length - 1)) {

    // Cut line in chunks of `length` length, by putting in each chunk of `index` characters by their position `index` % `length`
    // `rgboryo` and `3` => [`roo`, `gr`, `by`]
    const chunks = [...barcode].reduce(
        (acc, cur, ind) => {
          return acc.set(ind % length, (acc.get(ind % length) ?? "") + cur);
        },
        new Map<number, string>()
    );

    // If every chunk contains only one color, e.g. one character in `roygbv`, or `?` then the `length` is eligible
    if (chunks
        .values()
        .every(
            (e) => [...e].reduce(
                // A valid chunk only contains max one color when removing duplicates or question mark
                (acc, cur) => cur != '?' && !acc.includes(cur) ? acc + cur : acc, '').length <= 1
        )
    ) {
      nbInstructions = length;
      break;
    }

  }

  console.log(nbInstructions);
}

main(await readInput(process));
