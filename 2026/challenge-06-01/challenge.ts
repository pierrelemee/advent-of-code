#!/usr/bin/env node

import { readInput } from "#helper/io.ts";

class Light {
  public readonly id: string;
  public connections: Light[];

  public constructor(id: string) {
    this.id = id;
    this.connections = [];
  }

  public addConnection(connection: Light): void {
    this.connections.push(connection);
  }

  public computeNext(excluded: Light[] = []) : Light|undefined
  {
    return this.connections
        .filter(c => !excluded.includes(c))
            .flatMap(c => c.connections)
            .filter(c => c != this)
            .reduce((acc, cur) => acc.set(cur, 1 + (acc.get(cur) || 0)), new Map<Light, number>)
            .entries()
            .filter(([_, count]) => count > 1)
            .map(([light, _]) => light)
            .toArray()
        .at(0);
  }
}

function main(lines: IteratorObject<string>): void {
  const lights: Map<string, Light> = new Map();
  for (const line of lines) {
    const [id, connections] = line.split("-");
    if (!lights.has(id)) {
      lights.set(id, new Light(id))
    }

    connections.split(",").forEach((connection) => {
      if (!lights.has(connection)) {
        lights.set(connection, new Light(connection));
      }
      lights.get(id)?.addConnection(lights.get(connection) as Light);
      lights.get(connection)?.addConnection(lights.get(id) as Light);
    })
  }

  // Find a light having exactly two links and consider it top left corner, then build the map recursively
  const corner = lights.values().find(l => l.connections.length === 2);

  if (corner) {
    // Queue: --> c,b,a -->
    const path = [corner];
    let head: Light|undefined = corner;
    let excluded: Light[] = [corner];

    while (!!head) {
      // Compute next
      const next: Light|undefined = head.computeNext(excluded);

      if (next) {
        path.push(next);
        excluded = [head, ...head.connections]
      }
      head = next;
    }

    console.log(path[Math.floor(path.length / 2)].id);
  }


}

main(await readInput(process));
