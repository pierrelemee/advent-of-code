import { readFileSync } from "node:fs";

/**
 * Reads the challenge input and returns it as an iterator over its lines.
 *
 * The source is the first CLI argument of `proc`:
 *  - missing or "-" → standard input
 *  - else           → local file path
 *
 * On failure, prints the error and exits the process with code 1.
 */
export async function readInput(proc: NodeJS.Process): Promise<IteratorObject<string>> {
  try {
    return toLines(await readText(proc.argv[2], proc.env));
  } catch (err) {
    proc.stderr.write(`${err instanceof Error ? err.message : String(err)}\n`);
    proc.exit(1);
  }
}

async function readText(source: string | undefined, env: NodeJS.ProcessEnv): Promise<string> {
  if (!source || source === "-") {
    return readFileSync(0, "utf8");
  }

  return readFileSync(source, "utf8");
}

function* toLines(text: string): Generator<string> {
  const lines = text.split(/\r?\n/);
  if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop(); // trailing newline
  yield* lines;
}
