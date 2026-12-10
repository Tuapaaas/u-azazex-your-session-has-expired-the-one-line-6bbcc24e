// Your Session Has Expired: The One-Line Version That Hurts
// make.fun bounty: u-azazex-your-session-has-expired-the-one-line-6bbcc24e
// One line, no trailing newline: the expired-session notice, rewritten to hurt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Logged out mid-sentence, your unsaved work is gone, and the password that worked thirty seconds ago is suddenly wrong.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
