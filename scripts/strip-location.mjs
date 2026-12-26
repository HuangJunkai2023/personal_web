import { readFile, readdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// The camera originals stay in public/. Only process the static export.
// Keep segment sizes unchanged because a single photo can contain multiple
// JPEGs (HDR gain maps) or an appended motion clip with absolute offsets.
function cleanJpeg(bytes) {
  let changed = false;
  const signature = "Exif\0\0";
  for (let pos = bytes.indexOf(signature); pos >= 0; pos = bytes.indexOf(signature, pos + 6)) {
    if (pos < 4 || bytes.readUInt16BE(pos - 4) !== 0xffe1) continue;
    const end = pos - 2 + bytes.readUInt16BE(pos - 2);
    if (end > bytes.length || end < pos + 14) throw new Error("Invalid EXIF length");
    const tiff = bytes.subarray(pos + 6, end);
    const view = new DataView(tiff.buffer, tiff.byteOffset, tiff.byteLength);
    const little = tiff.toString("ascii", 0, 2) === "II";
    const u16 = offset => view.getUint16(offset, little);
    if (u16(2) !== 42) throw new Error("Invalid TIFF header");
    const directory = view.getUint32(4, little);
    const count = u16(directory);
    let gps = false;
    let orientation = 1;
    for (let i = 0; i < count; i++) {
      const entry = directory + 2 + i * 12;
      const tag = u16(entry);
      if (tag === 0x8825) gps = true;
      if (tag === 0x0112) orientation = u16(entry + 8);
    }
    if (!gps) continue;

    // Replace the entire geotagged EXIF block with one Orientation SHORT.
    // Removing just the GPS pointer would leave the original coordinates.
    tiff.fill(0);
    tiff.write("MM");
    tiff.writeUInt16BE(42, 2);
    tiff.writeUInt32BE(8, 4);
    tiff.writeUInt16BE(1, 8);
    tiff.writeUInt16BE(0x0112, 10);
    tiff.writeUInt16BE(3, 12);
    tiff.writeUInt32BE(1, 14);
    tiff.writeUInt16BE(orientation, 18);
    changed = true;
  }
  return changed;
}

// Android camera originals use ©xyz and the playback copies use 3GPP loci.
// Replace location boxes with same-size padding, leaving all media data and
// track offsets untouched. Never search compressed streams for box names.
function cleanMp4(bytes) {
  let changed = false;
  for (let pos = 0; pos + 8 <= bytes.length;) {
    const type = bytes.toString("latin1", pos + 4, pos + 8);
    const size = bytes.readUInt32BE(pos);
    const header = size === 1 ? 16 : 8;
    const length = size === 1 ? Number(bytes.readBigUInt64BE(pos + 8)) : size || bytes.length - pos;
    if (length < header || pos + length > bytes.length) throw new Error("Invalid MP4 box size");
    const content = bytes.subarray(pos + header, pos + length);
    if (type === "moov" || type === "udta") {
      if (cleanMp4(content)) changed = true;
    } else if (type === "©xyz" || type === "loci") {
      bytes.write("free", pos + 4);
      content.fill(0);
      changed = true;
    }
    pos += length;
  }
  return changed;
}

let cleaned = 0;
for (const file of await readdir("out", { recursive: true })) {
  if (!/\.(jpe?g|mp4)$/i.test(file)) continue;
  const path = join("out", file);
  const bytes = await readFile(path);
  const clean = /\.mp4$/i.test(file) ? cleanMp4 : cleanJpeg;
  if (clean(bytes)) {
    await writeFile(path, bytes);
    cleaned++;
  }
}
console.log(`Removed location metadata from ${cleaned} exported media files.`);
