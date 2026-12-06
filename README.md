# PRIOR ENGAGEMENTS

Initial project foundation for the PRIOR ENGAGEMENTS website.

## Architecture

- React and TypeScript, built with Vite
- Static hosting on Netlify
- Product and category data maintained locally in `src/data/`
- Responsive styling without a UI framework
- Telephone inquiries through a direct `tel:` link
- Supplied editorial photography for the homepage, lookbook, and catalog preview

The project intentionally has no cart, checkout, payment processing, analytics, backend, or paid-service dependencies. The visual storefront and filterable illustrative catalog are implemented as a prototype; final product information and brand details still require approval.

The current collection entries and product names are illustrative placeholders. The supplied photos are style references, not confirmed product photography or inventory. Replace them with approved catalog details and product photos before launch.

## Development

```sh
npm install
npm run dev
```

Run the production build with:

```sh
npm run build
```

## Netlify

The included `netlify.toml` builds with `npm run build` and publishes `dist/`.
