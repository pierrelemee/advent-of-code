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

  const values: Set<string> = new Set(["0"]);
  const pendingActions: Array<[string, (value: string) => string]> =
    functions.map((f) => ["0", f]);

  while (pendingActions.length > 0) {
    const action = pendingActions.shift();

    if (action) {
      const computedValue = action[1]?.(action[0]);

      if (!values.has(computedValue) && computedValue.length <= 4) {
        functions.forEach((f) =>
          pendingActions.push([computedValue, f] as [
            string,
            (value: string) => string,
          ]),
        );
        values.add(computedValue);
      }
    }
  }

  console.log(values.values().reduce((acc, cur) => acc + Number(cur), 0));
}

main(await readInput(process));
