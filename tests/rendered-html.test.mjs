import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("renders the Chinese project hub", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /小易项目库/);
  assert.match(html, /<strong>31<\/strong><span>个公开项目<\/span>/);
  assert.match(html, /AI 语音多路灯控开关 V01/);
  assert.match(html, /EDA DCDC 降压转换器/);
  assert.match(html, /AI 漫剧生成工作流/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/);
});

test("contains all public repository links and the social card", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  const links = page.match(/https:\/\/github\.com\/3977871701-spec\/[^"]+/g) ?? [];
  const uniqueRepositoryLinks = new Set(links.filter((link) => !link.endsWith("3977871701-spec")));

  assert.equal(uniqueRepositoryLinks.size, 31);
  await access(new URL("../public/og.png", import.meta.url));
});
