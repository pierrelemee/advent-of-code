#!/usr/bin/env node

import { readInput } from "#helper/io.ts";

type Locations = Map<string, Position>;

type Coordinates = {
  x: number;
  y: number;
}

type CoordinatesComputer = (locations: Locations) => Coordinates|undefined;

const RegexAtPositionStatement = /^(?<location>[A-Z]{1,7}) is at (?<x>\d{1,8}),(?<y>\d{1,8})/
const RegexShiftedPositionStatement = /^(?<location>[A-Z]{1,7}) is (?<x>([+\-])\d{1,8}),(?<y>([+\-])\d{1,8}) from (?<source>[A-Z]{1,7})/
const RegexBetweenPositionStatement = /^(?<location>[A-Z]{1,7}) is between (?<from>[A-Z]{1,7}) and (?<to>[A-Z]{1,7})/

type Statement = {
  regex: RegExp;
  convert: (line: string) => Position;
}

type StatementType = "at_position" | "shifted" | "between"

const statements : { [key in StatementType]: Statement } = {
  at_position: {
    regex: RegexAtPositionStatement,
    convert: (line) => {
      const matches = {...RegexAtPositionStatement.exec(line)?.groups};
      return new Position(
          matches.location,
          (locations: Locations) => ({x: Number(matches.x), y: Number(matches.y)})
      )
    }
  },
  shifted: {
    regex: RegexShiftedPositionStatement,
    convert: (line: string) => {
      const matches = {...RegexShiftedPositionStatement.exec(line)?.groups};
      return new Position(
              matches.location,
              (locations: Locations) => {
                const coordinates = locations.get(matches.source)?.coordinates
                if (coordinates) {
                  return {
                    x: coordinates.x + Number(matches.x),
                    y: coordinates.y + Number(matches.y),
                  }
                }
                return
              },
              [matches.source]
          )
    }
  },
  between: {
    regex: RegexBetweenPositionStatement,
    convert: (line: string) => {
      const matches = {...RegexBetweenPositionStatement.exec(line)?.groups};
      return new Position(
              matches.location,
              (locations: Locations) => {
                const coordinatesFrom = locations.get(matches.from)?.coordinates
                const coordinatesTo = locations.get(matches.to)?.coordinates
                if (coordinatesFrom && coordinatesTo) {
                  return {
                    x: coordinatesFrom.x + Math.floor((coordinatesTo.x -coordinatesFrom.x) / 2),
                    y: coordinatesFrom.y + Math.floor((coordinatesTo.y -coordinatesFrom.y) / 2),
                  }
                }
                return
              },
              [matches.from, matches.to]
          )
    }
  }
}

class Position {
  public readonly location: string
  public readonly computer: CoordinatesComputer;
  public readonly dependencies: string[];
  public coordinates?: Coordinates;

  public constructor(location: string, computer: CoordinatesComputer, dependencies: string[] = []) {
    this.location = location;
    this.computer = computer;
    this.dependencies = dependencies;
  }

  public isLocated() : boolean{
    return !!this.coordinates;
  }

  public canBeLocated(locations: Locations): boolean {
    return !this.isLocated() &&
        (
            this.dependencies.length === 0 ||
            this.dependencies.every(
              (dependency: string) => locations.get(dependency)?.isLocated()
            )
        );
  }

  public compute(locations: Locations): void
  {
    this.coordinates = this.computer(locations)
  }
}

function main(lines: IteratorObject<string>): void {
  const locations: Locations = new Map<string, Position>();

  for (const line of lines) {
    const statement = Object.values(statements).find(s => s.regex.test(line));

    if (!statement) {
      throw new Error(`Unrecognized statement: ${line}`);
    }

    const location = statement.convert(line);

    locations.set(location.location, location);
  }

  let locationsToCompute: Position[];

  while ((locationsToCompute = locations.values().filter(l => l.canBeLocated(locations)).toArray()).length) {
    locationsToCompute.forEach(
        (location) => {
          location.compute(locations)
        });
  }

  const shovelCoordinates = locations.get("SHOVEL")?.coordinates

  if (shovelCoordinates) {
    console.log(`${shovelCoordinates.x},${shovelCoordinates.y}`);
  }
}

main(await readInput(process));
