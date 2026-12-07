// Entry: one roast line written to $MAKEFUN_OUTPUT_DIR/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, one specific flaw (a 900-line do-everything function),
// one sharp turn (the dev who touched it never came back).
const ROAST =
  "Your codebase has a 900-line function called doEverything, guarded by commented-out code nobody dares delete, because the last dev who touched it is still on leave.";

function writeEntry(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ROAST + "\n", "utf8");
}

writeEntry();
