import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitch = [
  "Name: The Bell Ferry",
  "Hook: Steer a tiny ferry whose two passengers rewrite its rules, turning a calm river crossing into a new handling puzzle every trip.",
  "Core loop: Pick two of three waiting passengers, ring the bell, and steer between rocks and whirlpools to the far dock before the tide turns; a drummer lets you row only on the beat, a glassblower's cargo cracks on hard turns, and a blind cartographer fogs the river but reveals rocks when you ring.",
  "Why replay: Thirty passengers make 435 pairs, each changing steering, vision or cargo; a daily trio, shifting tides and new docks vary the crossing, and delivering a pair unlocks their shared story and a harder route.",
].join("\n");

const lines = pitch.split("\n");
if (lines.length !== 4) throw new Error(`pitch must have exactly 4 lines, got ${lines.length}`);
if (pitch.length < 1 || pitch.length > 800) throw new Error(`pitch must be 1-800 chars, got ${pitch.length}`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), pitch, "utf8");
console.log(`wrote entry.txt: ${pitch.length} chars, ${lines.length} lines`);
