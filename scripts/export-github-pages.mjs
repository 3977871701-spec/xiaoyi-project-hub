import { copyFile, cp, mkdir, writeFile } from "node:fs/promises";
import worker from "../dist/server/index.js";

const projectRoot = new URL("../", import.meta.url);
const docsRoot = new URL("../docs/", import.meta.url);
const publicBase = "/xiaoyi-project-hub";

await mkdir(docsRoot, { recursive: true });

const response = await worker.fetch(
  new Request("http://localhost/", {
    headers: { accept: "text/html" },
  }),
  {
    ASSETS: {
      fetch: async () => new Response("Not found", { status: 404 }),
    },
  },
  {
    waitUntil() {},
    passThroughOnException() {},
  },
);

if (!response.ok) {
  throw new Error(`Static render failed with HTTP ${response.status}`);
}

const rendered = await response.text();
const html = rendered
  .replaceAll("/_next/", `${publicBase}/_next/`)
  .replaceAll('content="/og.png"', `content="${publicBase}/og.png"`);

await writeFile(new URL("index.html", docsRoot), html, "utf8");
await writeFile(new URL(".nojekyll", docsRoot), "", "utf8");
await cp(
  new URL("../dist/client/_next/", import.meta.url),
  new URL("_next/", docsRoot),
  { recursive: true, force: true },
);
await copyFile(
  new URL("../public/og.png", import.meta.url),
  new URL("og.png", docsRoot),
);

console.log("GitHub Pages export ready in docs/");
