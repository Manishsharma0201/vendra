# Vendra

Vendra is a React storefront foundation built with Vite, Tailwind CSS, Redux Toolkit, React Router, and Lucide React.

## Development

```sh
npm ci
npm run dev
npm run lint
npm run build
```

## Source structure

| Directory | Purpose |
| --- | --- |
| `src/app` | Application router and Redux store configuration |
| `src/components/common` | Shared UI used across pages |
| `src/components/layout` | Site navigation, footer, and route layout |
| `src/features` | Product, cart, and wishlist state and future feature logic |
| `src/pages` | Route-level components |
| `src/services` | Reserved for API clients and other integrations |
| `src/hooks` | Reserved for hooks shared across features |
| `src/utils` | Reserved for utilities shared across features |

The reserved directories can be populated as their first consumers are added. A deployment should serve `index.html` for client-side routes so direct visits and refreshes reach React Router.
