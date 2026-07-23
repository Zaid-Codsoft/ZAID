// One-off utility: regenerates public/app favicon.ico so it matches the
// site logo (blue rounded square with "ZB" initials) used in the header.
// Run manually with: node scripts/generate-favicon.mjs
// Not wired into dev/build — the logo rarely changes.
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og.js";

const ROOT = process.cwd();
const OUT_PATH = join(ROOT, "src", "app", "favicon.ico");

const PRIMARY = "#2563eb";
const FOREGROUND = "#fafafa";

function makeIcon(pxSize, { radius, fontSize }) {
  return new ImageResponse(
    {
      key: "div",
      props: {
        style: {
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: PRIMARY,
          borderRadius: radius,
          color: FOREGROUND,
          fontSize,
          fontWeight: 700,
          fontFamily: "Arial, sans-serif",
          letterSpacing: -0.5,
        },
        children: "ZB",
      },
    },
    { width: pxSize, height: pxSize },
  );
}

// ICO can embed raw PNG payloads directly (supported since Windows Vista),
// so we just render a few PNGs and wrap them in a minimal ICO container.
function buildIco(entries) {
  const count = entries.length;
  const headerSize = 6;
  const dirEntrySize = 16;
  let offset = headerSize + dirEntrySize * count;

  const header = Buffer.alloc(headerSize);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: 1 = icon
  header.writeUInt16LE(count, 4); // number of images

  const dirEntries = [];
  const imageBuffers = [];

  for (const { size: s, buffer } of entries) {
    const entry = Buffer.alloc(dirEntrySize);
    entry.writeUInt8(s >= 256 ? 0 : s, 0); // width (0 = 256)
    entry.writeUInt8(s >= 256 ? 0 : s, 1); // height (0 = 256)
    entry.writeUInt8(0, 2); // color palette
    entry.writeUInt8(0, 3); // reserved
    entry.writeUInt16LE(1, 4); // color planes
    entry.writeUInt16LE(32, 6); // bits per pixel
    entry.writeUInt32LE(buffer.length, 8); // image data size
    entry.writeUInt32LE(offset, 12); // image data offset
    offset += buffer.length;
    dirEntries.push(entry);
    imageBuffers.push(buffer);
  }

  return Buffer.concat([header, ...dirEntries, ...imageBuffers]);
}

async function main() {
  const sizes = [
    { size: 16, radius: 3, fontSize: 8 },
    { size: 32, radius: 7, fontSize: 15 },
    { size: 48, radius: 10, fontSize: 22 },
  ];

  const entries = [];
  for (const { size: s, radius, fontSize } of sizes) {
    const res = makeIcon(s, { radius, fontSize });
    const arrayBuffer = await res.arrayBuffer();
    entries.push({ size: s, buffer: Buffer.from(arrayBuffer) });
  }

  const ico = buildIco(entries);
  writeFileSync(OUT_PATH, ico);
  console.log(`[generate-favicon] Wrote ${OUT_PATH} (${ico.length} bytes, ${entries.length} sizes)`);
}

main();
