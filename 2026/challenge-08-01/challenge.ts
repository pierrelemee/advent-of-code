#!/usr/bin/env node

import { readInput } from "#helper/io.ts";
import * as console from "node:console";

function main(lines: IteratorObject<string>): void {
  const parameters = new Map<string, string>(
    lines.toArray().map((line) =>
      line
        .split(":")
        .map((i) => i.trim())
        .slice(0, 2),
    ) as [],
  );

  const seed: string = parameters.get("Seed") || "";
  const start: number = Number(parameters.get("Password start"));
  const length: number = Number(parameters.get("Password length"));

  let password = seed;
  let step = 1;
  while (password.length < start + length) {
    password = password.concat(
      password
        .substring(step - 1, 2 * step - 1)
        .split("")
        .reverse()
        .join(""),
    );
    step++;
  }

  console.log(password.substring(start - 1, start - 1 + length));
}

main(await readInput(process));
