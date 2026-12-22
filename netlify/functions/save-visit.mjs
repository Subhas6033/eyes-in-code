import { MongoClient } from "mongodb";
import { timingSafeEqual } from "node:crypto";

let connection;
async function openCollection() {
  const client = new MongoClient(process.env.MONGODB_URI, {
    maxPoolSize: 3,
    serverSelectionTimeoutMS: 4000,
    connectTimeoutMS: 4000,
    socketTimeoutMS: 5000,
    maxIdleTimeMS: 60000,
  });
  try {
    await client.connect();
    const visits = client.db("blink_studio").collection("page_views");
    await visits.createIndex(
      { createdAt: 1 },
      { expireAfterSeconds: 90 * 86400 },
    );
    return visits;
  } catch (err) {
    await client.close();
    throw err;
  }
}
const reply = (status) =>
  new Response(null, { status, headers: { "Cache-Control": "no-store" } });
export default async function saveVisit(request) {
  if (request.method !== "POST") return reply(405);
  const secret = process.env.ANALYTICS_SECRET;
  if (!secret || secret.length < 32 || !process.env.MONGODB_URI)
    return reply(503);
  const expected = Buffer.from("Bearer " + secret);
  const provided = Buffer.from(request.headers.get("authorization") || "");
  if (
    expected.length !== provided.length ||
    !timingSafeEqual(expected, provided)
  )
    return reply(401);

  const data = await request.json().catch(() => null);
  if (
    data?.event !== "page_view" ||
    !["/", "/index.html"].includes(data.path) ||
    !["netlify", "ipwho.is"].includes(data.source) ||
    !data.location
  )
    return reply(400);
  const location = {};
  for (const key of ["city", "state", "country", "countryCode", "timezone"]) {
    const value = data.location[key];
    if (value != null && (typeof value !== "string" || value.length > 150))
      return reply(400);
    location[key] = value ?? null;
  }
  try {
    connection ??= openCollection().catch((err) => {
      connection = undefined;
      throw err;
    });
    const visits = await connection;
    await visits.insertOne({
      event: "page_view",
      path: data.path,
      source: data.source,
      location,
      createdAt: new Date(),
    });
    return reply(204);
  } catch (err) {
    console.error("analytics_database_error", err.name, err.code);
    return reply(503);
  }
}
