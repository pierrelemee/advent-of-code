#!/usr/bin/env node

import { readInput } from "#helper/io.ts";
import {enumerate} from "#helper/iterate.ts";
import * as console from "node:console";


function main(lines: IteratorObject<string>): void {
  const nbInstructions : number[] = [];

  for (const line of lines) {
    for (const length of enumerate(1, line.length)) {
      if (length === line.length) {
        nbInstructions.push(length);
      } else {
        // Cut line in chunks of `length` length, by putting in each chunk of `index` characters by their position `index` % `length`
        // `rgboryo` and `3` => [`roo`, `gr`, `by`]
        const chunks = [...line].reduce(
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
          nbInstructions.push(length);
          break;
        }
      }
    }
  }

  console.log(nbInstructions.reduce((acc, curr) => acc + curr, 0));
}

main(await readInput(process));
