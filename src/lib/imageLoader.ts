import type { ImageLoaderProps } from "next/image";
import { assetPath } from "./assetPath";

export default function imageLoader({ src, width }: ImageLoaderProps) {
  if (/^\/(life|projects)\/.+\.(jpe?g|png)$/i.test(src)) {
    return assetPath(`/previews/${width <= 480 ? 480 : 1200}${src}.webp`);
  }
  return assetPath(src);
}
