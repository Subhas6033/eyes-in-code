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
    postalCode: geo.postalCode ?? null,
    timezone: geo.timezone ?? null,
  };

  // Primary geolocation provider
  if (context.ip) {
    try {
      const url = new URL("https://ipwho.is/" + context.ip);

      // Request only the required fields
      url.searchParams.set(
        "fields",
        "success,country,country_code,region,city,postal,timezone.id",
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
            postalCode: data.postal ?? null,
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

  // Log analytics in Netlify
  console.log(JSON.stringify(visitorData));
}

// Netlify edge functions
export default function visitorTracker(request, context) {
  const isPageRequest =
    request.method === "GET" &&
    request.headers.get("accept")?.includes("text/html");

  if (isPageRequest) {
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
