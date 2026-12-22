import test from "node:test";
import assert from "node:assert/strict";
import { MongoClient } from "mongodb";
import save from "../netlify/functions/save-visit.mjs";
import edge from "../netlify/edge-functions/visitor-tracker.js";
test(
  "local analytics integration",
  { skip: !process.env.TEST_PORT },
  async () => {
    const uri = "mongodb://127.0.0.1:" + Number(process.env.TEST_PORT);
    process.env.MONGODB_URI = uri;
    process.env.ANALYTICS_SECRET = "local-test-only".repeat(3);
    const endpoint = "https://example.org/.netlify/functions/save-visit";
    globalThis.Netlify = {
      env: {
        get: (k) => (k === "ANALYTICS_ENDPOINT" ? endpoint : process.env[k]),
      },
    };
    const db = new MongoClient(uri);
    const visits = db.db("blink_studio").collection("page_views");
    const before = await visits.countDocuments();
    assert.equal(
      (await save(new Request(endpoint, { method: "POST" }))).status,
      401,
    );
    let task,
      ok = true;
    globalThis.fetch = async (url, opts) => {
      if (String(url).startsWith("https://ipwho.is/"))
        return ok
          ? Response.json({ success: true, city: "Jalpaiguri" })
          : new Response("", { status: 429 });
      assert.equal(String(url), endpoint);
      return save(new Request(url, opts));
    };
    const context = {
      ip: "192.0.2.1",
      geo: { city: "Kolkata" },
      waitUntil: (p) => (task = p),
    };
    edge(new Request("https://example.org/style.css"), context);
    assert(!task);
    for (ok of [true, false]) {
      edge(
        new Request("https://example.org/?token=private", {
          headers: { accept: "text/html" },
        }),
        context,
      );
      await task;
    }
    assert.equal(await visits.countDocuments(), before + 2);
    const rows = await visits.find().sort({ _id: -1 }).limit(2).toArray();
    assert.equal(rows[0].location.city, "Kolkata");
    assert.equal(rows[1].location.city, "Jalpaiguri");
    assert(!JSON.stringify(rows).match(/192\.0\.2\.1|private/));
    assert(
      (await visits.indexes()).some((i) => i.expireAfterSeconds === 7776000),
    );
    await db.close();
  },
);
