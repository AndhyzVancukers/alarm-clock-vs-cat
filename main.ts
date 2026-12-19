// The world's worst alarm clock, mid-shift: red-faced, sweating,
// bells shaking, blowing a trumpet straight at the cat — while the
// huge orange cat sleeps on in total serenity, one paw draped over
// the clock's bell like a snooze button it never asked permission
// for. No caption, no text: the failure has to read at a glance.

import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const picture = join(here, "alarm-cat.png");

// The gate takes a whole PNG of at most 1 MiB at 1024 by 1024; fail
// loudly rather than hand in an invalid entry if the picture grows.
const bytes = statSync(picture).size;
const header = Buffer.alloc(8);
const { openSync, readSync, closeSync } = await import("node:fs");
const fd = openSync(picture, "r");
readSync(fd, header, 0, 8, 0);
closeSync(fd);
const isPng = header.toString("hex") === "89504e470d0a1a0a";
if (!isPng || bytes < 1 || bytes > 1024 * 1024) {
  throw new Error(`picture breaks the gate: png=${isPng}, ${bytes} bytes`);
}

mkdirSync("/output", { recursive: true });
copyFileSync(picture, "/output/entry.png");
console.log(`wrote /output/entry.png (${bytes} bytes)`);
