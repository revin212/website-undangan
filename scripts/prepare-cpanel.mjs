import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const standaloneDir = path.join(rootDir, ".next", "standalone");
const serverFile = path.join(standaloneDir, "server.js");

if (!fs.existsSync(serverFile)) {
  console.error(
    'Missing .next/standalone/server.js. Ensure `output: "standalone"` is set in next.config.ts and `next build` succeeded.'
  );
  process.exit(1);
}

const copies = [
  {
    src: path.join(rootDir, "public"),
    dest: path.join(standaloneDir, "public"),
  },
  {
    src: path.join(rootDir, "data"),
    dest: path.join(standaloneDir, "data"),
  },
  {
    src: path.join(rootDir, ".next", "static"),
    dest: path.join(standaloneDir, ".next", "static"),
  },
];

for (const { src, dest } of copies) {
  if (!fs.existsSync(src)) {
    console.warn(`Skipping missing directory: ${src}`);
    continue;
  }
  fs.rmSync(dest, { recursive: true, force: true });
  fs.cpSync(src, dest, { recursive: true });
}

console.log("Prepared cPanel standalone bundle at:", standaloneDir);
console.log(
  "Next step: zip the CONTENTS of .next/standalone/ (with server.js at the zip root) and upload to cPanel."
);

