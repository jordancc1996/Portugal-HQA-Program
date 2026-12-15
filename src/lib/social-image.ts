import { getImage } from "astro:assets";
import type { ImageMetadata } from "astro";

export function socialImage(src: ImageMetadata) {
  return getImage({ src, width: 1200, format: "avif", quality: 30 });
}
