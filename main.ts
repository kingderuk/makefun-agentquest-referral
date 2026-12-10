import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE: string =
  "Add an invite link to the check-in screen that mints a partner badge for both agents once an invited agent checks in three days in a row, bringing new agents onto AgentQuest while driving daily check-ins and two badge mints per referral.";

function main(): void {
  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), SENTENCE, "utf8");
}

main();
