// Visitior analytics
async function track(context, path) {
  const geo = context.geo ?? {};

  let source = "netlify";
  let fallbackReason = "missing_ip";

  // Default Netlify geolocation
  let location = {
    country: geo.country?.name ?? null,
    countryCode: geo.country?.code ?? null,
    state: geo.subdivision?.name ?? null,
    city: geo.city ?? null,

    timezone: geo.timezone ?? null,
  };

  // Primary geolocation provider
  if (context.ip) {
    try {
      const url = new URL("https://ipwho.is/" + context.ip);

      // Request only the required fields
      url.searchParams.set(
        "fields",
        "success,country,country_code,region,city,timezone.id",
      );

      const response = await fetch(url, {
        signal: AbortSignal.timeout(2000),
        redirect: "error",
      });

      if (!response.ok) {
        fallbackReason = "http_" + response.status;
      } else {
        const data = await response.json();

        if (
          data?.success === true &&
          typeof data.city === "string" &&
          data.city.trim()
        ) {
          source = "ipwho.is";
          fallbackReason = null;

          location = {
            country: data.country ?? null,
            countryCode: data.country_code ?? null,
            state: data.region ?? null,
            city: data.city.trim(),

            timezone: data.timezone?.id ?? null,
          };
        } else {
          fallbackReason = "no_city";
        }
      }
    } catch (error) {
      fallbackReason =
        error.name === "TimeoutError" ? "timeout" : "lookup_failed";
    }
  }

  // Generate visitor analytics
  const visitorData = {
    event: "page_view",
    path,
    source,
    fallbackReason,
    location,
    timestamp: new Date().toISOString(),
  };

  const token = Netlify.env.get("ANALYTICS_SECRET");
  if (!token || token.length < 32) {
    console.warn("analytics_not_configured");
    return;
  }
  const endpoint = new URL(Netlify.env.get("ANALYTICS_ENDPOINT"));
  if (endpoint.protocol !== "https:") return;
  const response = await fetch(endpoint, {
    method: "POST",
    redirect: "error",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
    },
    body: JSON.stringify(visitorData),
    signal: AbortSignal.timeout(10000),
  });
  console.log(JSON.stringify({
    event: response.ok ? "visit_saved" : "visit_failed",
    status: response.status, source, fallbackReason,
  }));
}

// Netlify edge functions
export default function visitorTracker(request, context) {
  const isPageRequest =
    request.method === "GET" &&
    request.headers.get("accept")?.includes("text/html");

  if (isPageRequest && Netlify.env.get("ANALYTICS_SECRET")) {
    // Run analytics in the background
    context.waitUntil(
      track(context, new URL(request.url).pathname).catch(() => {
        console.warn("Visitor analytics failed");
      }),
    );
  }

  // Returning without a response continues
  // the Netlify request chain.
}

