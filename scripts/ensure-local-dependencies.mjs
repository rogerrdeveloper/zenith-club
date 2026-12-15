// This source archive can be opened directly with npm run dev on a new machine.
import { existsSync } from "node:fs";

if (!existsSync(new URL("../node_modules/vinext/dist/cli.js", import.meta.url))) {
  await import("./install-ci.mjs");
}
