# CloudFront: single-page-app fallback

The site is a single-page app with client-side routes (`/woe/privacy`,
`/woe/terms`, and a catch-all that sends unknown paths to the home page). The
bucket is a plain S3 origin, which answers 403 for any key that does not exist,
so a direct request for a route never reaches the app unless CloudFront serves
`index.html` in its place.

One-time console step on the distribution (Error pages -> Create custom error
response), twice:

| HTTP error code | Customize error response | Response page path | HTTP response code |
| --- | --- | --- | --- |
| 403 Forbidden | Yes | `/index.html` | 200 OK |
| 404 Not Found | Yes | `/index.html` | 200 OK |

Keep the error caching TTL at its default. After that, every path serves the
app and the router decides what to show; real assets are unaffected because
they exist as objects. Verify with `curl -I https://nidora.dev/woe/privacy`
(expect 200 and `text/html`).
