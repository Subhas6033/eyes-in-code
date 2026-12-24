import { mkdir, copyFile } from "node:fs/promises";
await mkdir("dist", { recursive: true });
for (const name of [
  "index.html",
  "style.css",
  "portrait.js",
  "script.js",
  "export.js",
  "gif.js",
  "vendor.js",
  "sample.png",
  "LICENSES.txt",
])
  await copyFile(name, "dist/" + name);
