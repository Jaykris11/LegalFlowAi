// Download the actual site fonts (Playfair Display + Inter) so the video reuses
// the brand typography exactly. Run once: node fetch-fonts.mjs
import fs from "node:fs/promises";
import path from "node:path";

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36";

const families = [
  { family: "Playfair Display", weights: [600, 700, 800] },
  { family: "Inter", weights: [400, 600, 800] },
];

const outDir = "public/fonts";
await fs.mkdir(outDir, { recursive: true });

const map = {};

for (const { family, weights } of families) {
  const qs = `family=${encodeURIComponent(family)}:wght@${weights.map(String).join(";")}`;
  const cssRes = await fetch(`https://fonts.googleapis.com/css2?${qs}&display=swap`, {
    headers: { "User-Agent": UA },
  });
  const css = await cssRes.text();

  // Split into @font-face blocks and keep the latin one per weight.
  const blocks = css.split(/@font-face\s*\{/).filter((b) => b.includes("font-family"));
  for (const block of blocks) {
    const weightMatch = block.match(/font-weight:\s*(\d+)/);
    const urlMatch = block.match(/url\((https:[^)]+\.woff2)\)/);
    if (!weightMatch || !urlMatch) continue;
    const weight = weightMatch[1];
    // Prefer the block whose unicode-range includes basic latin.
    const latin = block.includes("U+0000-00FF");
    if (!latin) continue;

    const fileName = `${family.toLowerCase().replace(/\s+/g, "-")}-${weight}.woff2`;
    const abs = path.join(outDir, fileName);
    const buf = Buffer.from(await (await fetch(urlMatch[1])).arrayBuffer());
    await fs.writeFile(abs, buf);
    map[`${family}-${weight}`] = `fonts/${fileName}`;
    console.log("saved", fileName, buf.length, "bytes");
  }
}

await fs.writeFile("public/fonts/map.json", JSON.stringify(map, null, 2));
console.log("done");
