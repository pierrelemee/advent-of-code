#!/usr/bin/env node

import { readInput } from "#helper/io.ts";
import * as console from "node:console";
import { enumerate } from "#helper/iterate.ts";

type ButtonType = "[A]" | "[*A]" | "[/A]" | "[A->B]" | "[oct]" | "[bksp]";

function main(lines: IteratorObject<string>): void {
  const buttons = lines.toArray().at(0) ?? "";

  const functions: ((value: string) => string)[] = [
    ...buttons.matchAll(/\[([^\]]*)\]/g),
  ].map((m) => {
    const label = m[1];

    if (label.match(/^[0-9]+$/g)) {
      return (value: string) => (Number(value) * 10 + Number(label)).toString();
    }

    if (label.match(/^\*[0-9]+$/g)) {
      return (value: string) =>
        (Number(value) * Number(label.replace(/^\*/, ""))).toString();
    }

    if (label.match(/^\/[0-9]+$/g)) {
      return (value: string) =>
        String(Math.floor(Number(value) / Number(label.replace(/^\//, ""))));
    }

    if (label.match(/^[0-9]->[0-9]$/g)) {
      const [source, replacement] = label.split("->");

      return (value: string) =>
        value === "0" ? replacement : value.replaceAll(source, replacement);
    }

    if (label === "oct") {
      return (value: string) => Number(value).toString(8);
    }

    if (label === "bksp") {
      return (value: string) => value.slice(0, -1) || "0";
    }

    throw new Error(`Unrecognized function ${label}`);
  });

  const values: number[] = [0];

  for (const a of enumerate(0, functions.length - 1)) {
    for (const b of enumerate(0, functions.length - 1)) {
      for (const c of enumerate(0, functions.length - 1)) {
        values.push(
          Number(
            [functions[a], functions[b], functions[c]].reduce(
              (acc, cur) => cur?.(acc),
              "0",
            ),
          ),
        );
      }
    }
  }

  console.log(
    values
      .reduce(
        (acc, cur) => (acc.includes(cur) ? acc : acc.concat(cur)),
        [] as number[],
      )
      .reduce((acc, cur) => acc + cur),
  );
}

main(await readInput(process));
