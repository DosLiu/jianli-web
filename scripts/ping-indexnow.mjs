#!/usr/bin/env node

const HOST = "jianli.liutongxue.com.cn";
const SITE_URL = `https://${HOST}`;
const KEY = "a8f3d6c19e2447b89c5e1a7f3d0b6248";
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

async function main() {
  // 1. Verify the hosted key file is reachable and matches
  const keyRes = await fetch(KEY_LOCATION);
  if (!keyRes.ok) {
    throw new Error(`Key file not reachable (${keyRes.status}): ${KEY_LOCATION}`);
  }
  const keyBody = (await keyRes.text()).trim();
  if (keyBody !== KEY) {
    throw new Error(`Key file mismatch at ${KEY_LOCATION}`);
  }

  // 2. Collect URLs from live sitemap.xml + GEO llms files
  const sitemapRes = await fetch(`${SITE_URL}/sitemap.xml`);
  if (!sitemapRes.ok) {
    throw new Error(`Failed to fetch sitemap.xml (${sitemapRes.status})`);
  }
  const xml = await sitemapRes.text();
  const sitemapUrls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) =>
    m[1].trim()
  );

  const urlList = Array.from(
    new Set([
      ...sitemapUrls,
      `${SITE_URL}/llms.txt`,
      `${SITE_URL}/llms-full.txt`,
    ])
  );

  if (urlList.length === 0) {
    throw new Error("No URLs found to submit to IndexNow");
  }

  // 3. Submit batch to IndexNow
  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });

  const text = await res.text();
  console.log(`IndexNow HTTP ${res.status} ${res.statusText}`);
  console.log(`Submitted ${urlList.length} URLs:`);
  for (const url of urlList) {
    console.log(`  - ${url}`);
  }
  if (text) console.log(`Response: ${text}`);

  if (res.status !== 200 && res.status !== 202) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error("IndexNow submission failed:", err.message);
  process.exitCode = 1;
});
