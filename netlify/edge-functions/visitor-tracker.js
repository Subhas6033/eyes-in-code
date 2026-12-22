export default async function visitorTracker(request, context) {
  try {
    const url = new URL(request.url);

    const isPageRequest =
      request.method === "GET" &&
      request.headers.get("accept")?.includes("text/html");

    if (isPageRequest) {
      const geo = context.geo ?? {};

      const visitorData = {
        event: "page_view",

        country: geo.country?.name ?? "Unknown",
        countryCode: geo.country?.code ?? "Unknown",

        state: geo.subdivision?.name ?? "Unknown",
        city: geo.city ?? "Unknown",
        timezone: geo.timezone ?? "Unknown",

        path: url.pathname,
        method: request.method,

        timestamp: new Date().toISOString(),
      };

      console.log(JSON.stringify(visitorData));
    }
  } catch (error) {
    console.error("Visitor analytics failed", error.message);
  }

  return context.next();
}
