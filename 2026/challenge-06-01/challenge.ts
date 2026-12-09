#!/usr/bin/env node

import { readInput } from "#helper/io.ts";
import { enumerate } from "#helper/iterate.ts";
import * as console from "node:console";

function main(lines: IteratorObject<string>): void {
  const connections: Map<number, number[]> = new Map();
  for (const line of lines) {
    const [id, links] = line.split("-");
    const neighbors = links.split(",").map((f) => Number(f));

    connections.set(Number(id), neighbors);

    for (const neighbor of neighbors) {
      if (connections.has(neighbor)) {
        connections.set(
          neighbor,
          (connections.get(neighbor) ?? []).concat([Number(id)]),
        );
      }
    }
  }

  let middleId: number | undefined = undefined;

  for (const [id, followings] of connections.entries()) {
    if (!middleId && followings.length === 4) {
      // Must have exactly 4 neighbors
      // If these neighbors *all* have 2 other neighbors than `id` it's over
      // otherwise repeat with the unique neighbor that is not shared with the others
      // We must blacklist all shared numbers recursively
      let blacklistedIds = new Set([id]);
      let neighbors = followings;

      while (neighbors.length) {
        console.log(id, neighbors, blacklistedIds);
        // First add to `blacklistedIds` the list of shared neighbors among the neighbors and
        neighbors
          .flatMap((neighbor) => connections.get(neighbor) || [])
          .reduce(
            (acc, cur) => acc.set(cur, (acc.get(cur) ?? 0) + 1),
            new Map(),
          )
          .entries()
          .filter(([_, count]) => count > 1)
          .map(([id, _]) => id)
          .forEach((id) => blacklistedIds.add(id));

        const next = neighbors.map((n) =>
          (connections.get(n) || []).filter((n) => !blacklistedIds.has(n)),
        );

        if (!next.every((n) => n.length === next[0].length)) {
          break;
        } else {
          if (next[0].length === 0) {
            middleId = id;
            break;
          } else {
            neighbors = next.map((n) => n[0]);
          }
        }
      }
    }
  }

  console.log(middleId);
}

main(await readInput(process));
