import { createServer } from "node:http";
import save from "./netlify/functions/save-visit.mjs";
createServer(async (req, res) => {
  try {
    if (req.url !== "/internal/blink-visit" || req.method !== "POST")
      return res.writeHead(404).end();
    let n = 0;
    const chunks = [];
    for await (const chunk of req) {
      n += chunk.length;
      if (n > 4096) return res.writeHead(413).end();
      chunks.push(chunk);
    }
    const result = await save(
      new Request("http://localhost/internal/blink-visit", {
        method: "POST",
        headers: { authorization: req.headers.authorization || "" },
        body: Buffer.concat(chunks),
      }),
    );
    res.writeHead(result.status, { "Cache-Control": "no-store" }).end();
  } catch {
    res.writeHead(503).end();
  }
}).listen(8787, "127.0.0.1");
