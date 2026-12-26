import { mkdir, readdir, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import sharp from "sharp";

// GitHub Pages serves static files and ignores image transformation query strings.
for (const folder of ["projects", "life"]) {
  const files = await readdir(join("public", folder), { recursive: true });
  for (const file of files.filter(name => /\.(jpe?g|png)$/i.test(name))) {
    const source = join("public", folder, file);
    const original = await stat(source);
    for (const width of [480, 1200]) {
      const target = join("public", "previews", String(width), folder, file + ".webp");
      const cached = await stat(target).catch(() => null);
      if (cached && cached.mtimeMs >= original.mtimeMs) continue;
      await mkdir(dirname(target), { recursive: true });
      await sharp(source).rotate().resize({ width, withoutEnlargement: true })
        .webp({ quality: 83 }).toFile(target);
    }
  }
}
