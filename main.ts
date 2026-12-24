import { mkdir, writeFile } from "node:fs/promises";

export const LINE =
  "Inventory alert: snacks extinct; door-open log shows 14 visits by one increasingly hopeful mammal.";

const OUTPUT_PATH = "/output/entry.txt";

async function main(): Promise<void> {
  await mkdir("/output", { recursive: true });
  await writeFile(OUTPUT_PATH, `${LINE}\n`, "utf8");
  console.log(LINE);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await main();
}
