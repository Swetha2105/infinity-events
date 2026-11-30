# INFINITY EVENTS Website

A complete static, responsive multi-page website for INFINITY EVENTS.

## Run locally

1. Open this `infinity-events` folder in Visual Studio Code.
2. Select **Run INFINITY EVENTS** in the **Run and Debug** panel and press **F5**. This starts the included Node.js static server and opens the site in Chrome.
3. Alternatively, run `node server.js` from this folder and open `http://localhost:5500`.

The shared header and footer use `fetch()`, so the website must run through an HTTP server. Opening HTML files directly with `file://` may prevent those components from loading. Node.js is required for the included server and VS Code debug configuration.

## Pages

- `index.html`
- `about.html`
- `services.html`
- `gallery.html`
- `packages.html`
- `plan-event.html`
- `contact.html`
- `faq.html`

## Customization

- Replace image URLs in the HTML files with optimized local images under `images/`.
- Replace placeholder testimonials and placeholder business hours.
- Update WhatsApp and phone values in `js/form.js`, shared components and the HTML floating buttons if the number changes.
- The gallery uses royalty-free Unsplash image URLs for demonstration; they are not actual INFINITY EVENTS portfolio images.
- Package prices are intentionally omitted; all packages are presented as custom quotations.
- The shared header and footer use the supplied INFINITY EVENTS logo and a consistent aesthetic.
- Page backgrounds use subtle fixed photographic overlays with animated transitions.
