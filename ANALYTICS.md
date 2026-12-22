# Blink Studio location history

This patch is for Subhas6033/eyes-in-code. Keep the existing frontend. Replace netlify.toml and netlify/edge-functions/visitor-tracker.js with the supplied files. Add the other files in this archive to the repository root with their paths preserved. Commit package-lock.json. Ignore node_modules/, dist/ and .env files. Netlify installs dependencies automatically. The build publishes only index.html, script.js and style.css. Add any future static assets to build.mjs.

## Configure before deploying

1. In MongoDB Atlas create a database user with readWrite on blink_studio only. Use the Atlas Drivers connection string, including the encoded username and password. The first valid visit creates blink_studio.page_views and a 90-day TTL index on createdAt. If the index already exists, inspect its settings before reusing the collection.
2. Atlas must allow connections from the writer. Allowlist the fixed outbound IPs of the Netlify Function if available. If your plan lacks fixed outbound IPs, the optional VPS method below lets you allowlist the VPS IP instead. Do not open Atlas to the entire internet.
3. In Netlify project environment variables, set Production values with Functions scope. Set ANALYTICS_SECRET to a random token (generate with openssl rand -hex 32). Set ANALYTICS_ENDPOINT to your canonical HTTPS site URL followed by /.netlify/functions/save-visit (no redirects). For example https://blinkeye.netlify.app/.netlify/functions/save-visit if it is your primary domain. Set MONGODB_URI to the Atlas URI. Keep secrets out of Git, frontend code and netlify.toml. Only trusted production code should receive these variables.
4. Add a visible notice and update the project's privacy description before deployment. Suggested wording: “Your photos stay on this device. Our hosted site sends your IP address to ipwho.is to estimate your city. We keep approximate location, request path, source and time for 90 days to measure page views.” The custom database excludes raw IPs, coordinates, postal codes and images. Hosting providers may separately log requests.
5. Run npm ci and node build.mjs in the project root. Push to main. Check the production deployment for both functions. Load the homepage in a new tab. Look for visit_saved in the Edge Function logs, then use Atlas Data Explorer to browse blink_studio → page_views. Sort by { "createdAt": -1 }. Dates are stored in UTC.

## Queries for mongosh

    use blink_studio
    db.page_views.find({}, { _id: 0 }).sort({ createdAt: -1 }).limit(20)
    db.page_views.aggregate([
      { $group: { _id: { city: "$location.city", state: "$location.state", country: "$location.countryCode" }, views: { $sum: 1 } } },
      { $sort: { views: -1 } }
    ])

These are approximate IP-based HTML request counts. Reloads and bots can count. Offline use and cached loads may not reach the edge. Earlier Netlify logs are not imported. TTL cleanup is asynchronous. There is no public read endpoint.

## Troubleshooting

- No events: check production variables, deploy again after changes, and confirm the GET request accepts text/html.
- 401: the writer and edge secrets must match. 404: verify the canonical domain and path. A redirect is rejected to protect the token.
- 503: verify the URI, database permissions, Atlas network access and writer logs. An analytics failure does not block the page or retry the database write.
- Tests: with a disposable local MongoDB server on port 27017 and Node 22.18+, run TEST_PORT=27017 node --test --test-force-exit test/analytics.mjs. The test adds two sample records to the local blink_studio database.

## Optional VPS method

If using this route, keep only ANALYTICS_ENDPOINT and ANALYTICS_SECRET on Netlify. Delete netlify/functions/save-visit.mjs from the Netlify deploy only if you maintain a separate copy for the VPS. Without a URI the Netlify writer stays disabled. On a trusted VPS copy vps.mjs, netlify/functions/save-visit.mjs, package.json and package-lock.json together. Run npm ci, then run node vps.mjs with MONGODB_URI and ANALYTICS_SECRET set via a service manager. Allowlist only the VPS outbound IP in Atlas. Proxy a dedicated HTTPS path to the loopback listener using an existing TLS-enabled Nginx server:

    location = /internal/blink-visit {
        client_max_body_size 4k;
        proxy_pass http://127.0.0.1:8787;
    }

Use https://YOUR-VPS-DOMAIN/internal/blink-visit for ANALYTICS_ENDPOINT. Do not expose port 8787 or log authorization headers.
