# Vendra project context

Vendra is a resume-oriented e-commerce frontend built with JavaScript, React, Vite, Tailwind CSS, Redux Toolkit, React Router, and Lucide React.

## Working across chats

- Start by checking `git status --short --branch` and reviewing the relevant files. Preserve in-progress work and use the current source to verify this handoff.
- Keep code readable for beginner-to-intermediate React developers. Reuse the existing feature structure and configuration, and add dependencies or shared abstractions only when the work needs them.
- Keep commits and pushes manual unless the user explicitly requests them.
- Update this file after changes to architecture, project scope, development commands, or verification status. Record significant decisions, completed milestones, and unresolved issues here. Keep routine file-by-file history in Git.

## Architecture

- `src/main.jsx` initializes the Redux provider and browser router. `src/app/store.js` registers the `products`, `cart`, and `wishlist` feature reducers from `src/features/`.
- `src/app/router.jsx` defines `/`, `/products`, `/products/:id`, `/cart`, `/wishlist`, `/checkout`, and the wildcard 404. All routes render through the shared layout and its outlet. Hosting needs an SPA fallback to `index.html` for direct route visits.
- Route components live in `src/pages/`. Reusable UI lives in `src/components/common/`, and the navbar, layout, and footer live in `src/components/layout/`. Global styling in `src/index.css` uses indigo, slate neutrals, and responsive containers.
- `src/services/`, `src/hooks/`, and `src/utils/` are reserved for integrations, shared hooks, and shared utilities. Git will include these directories when they have files.

## Current milestone

- The application foundation is implemented. The pages are placeholders, and the 404 links home.
- The products slice starts with an empty item list, no selected product, idle list and detail statuses, and null errors. Cart and wishlist each start with an empty item list. Navbar badges display the lengths of those lists.
- Product requests, sample products, cart and wishlist operations, checkout, and local storage are outside the completed foundation. Use the user's next task to establish feature scope.
- Foundation verification passed with `npm run lint`, `npm run build`, a Redux initial-state assertion, and a render smoke check of all seven routes. Live mobile layout and keyboard behavior are still unverified because the browser connection was unavailable.

## Development

- Install locked dependencies with `npm ci`, start Vite with `npm run dev`, and check changes with `npm run lint` and `npm run build`.
- Use `npm run preview` to serve the production build locally.
