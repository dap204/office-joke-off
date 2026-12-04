import { mkdirSync, writeFileSync } from "node:fs";

const SYNC_ANNIVERSARY_LINE =
  "Our 'quick five-minute sync' just celebrated its first anniversary.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SYNC_ANNIVERSARY_LINE, "utf8");
