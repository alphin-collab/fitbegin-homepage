# FitBegin homepage

A responsive fitness-club landing page built with Next.js App Router and React. It recreates the supplied design across the hero, facilities, company, services, fitness club, trainers, testimonials, blog and footer sections.

## Technology

- Next.js 15 and React 19
- CSS with responsive breakpoints and reduced-motion support
- Lucide React icons
- Saira typography via Fontsource
- WebP image assets cropped from the supplied reference image

## Installation

Use Node.js 24 or later and pnpm 11.25.0. From the project directory run

~~~sh
pnpm install --frozen-lockfile
pnpm dev
~~~

Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build |
| `pnpm start` | Serve the production build |

To use a different port, run `pnpm dev --port 3001`.

## Deployment

For Vercel, push this directory to a Git repository, import the repository in Vercel, and select the Next.js framework preset. If the project is in a subdirectory, set that directory as the root. Use Node.js 24, `pnpm install --frozen-lockfile` as the install command, and `pnpm build` as the build command. Deploy and open the URL shown by Vercel.

The project also runs on any Node.js host that supports Next.js. Install dependencies, build, and run `pnpm start` with the host-provided `PORT` environment variable.

## Environment configuration

No environment variables are required for the demo. `PORT` is optional for the production server. Do not put secrets in client-side code.

## API documentation

Both endpoints accept JSON and return `{ "ok": true, "mode": "local-demo" }` after validation. Invalid requests return HTTP 400 with an `error` message. Unknown form types return HTTP 404.

| Method and path | JSON body |
| --- | --- |
| `POST /api/consultation` | `{ "name": "Demo Member", "email": "member@example.com", "goal": "General fitness" }` |
| `POST /api/subscribe` | `{ "email": "reader@example.com" }` |

The browser saves successful demo submissions to local storage on the current device. The API validates input and does not send emails or store submissions on a server.

## Assumptions and limitations

- The supplied screenshot is the visual reference. Its photographic elements were cropped into separate assets, so some decorative details are part of those images.
- The navigation links scroll to sections. Service and trainer cards open details, blog cards open articles, and category chips filter the blog library.
- Consultation and newsletter forms are local demonstrations. Connect a database and email provider before using them for real submissions.
- Social links lead to the platforms’ homepages until official FitBegin profiles are provided.
- The reference’s footer copy was adapted to fitness. The site does not include an account system or a booking backend.
