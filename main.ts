import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// One paw, one snooze button: the clock never stood a chance.
// The gag is a single frame, so the program is a single copy.
function emit(): void {
  const dir = dirname(fileURLToPath(import.meta.url));
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(out, { recursive: true });
  copyFileSync(join(dir, "scene.jpg"), join(out, "entry.png"));
}

emit();
