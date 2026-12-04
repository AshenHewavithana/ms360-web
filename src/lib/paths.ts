/**
 * The site's base path ("" locally, "/ms360-web" on GitHub Pages).
 * next/image doesn't add basePath to `src`, so prefix public-folder images with this.
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
