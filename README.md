# abhishek-patil-portfolio

Personal portfolio of Abhishek Patil, full stack engineer: a 3D, motion-rich site with work case studies, experience, about and contact pages.

## Tech stack

- React 19 + TypeScript (strict)
- Vite
- React Three Fiber (Three.js) for the 3D hero
- Motion for UI animation
- Plain CSS with theme variables (light and dark)

## Getting started

Use Node.js 22.12 or later and npm.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite. In Windows PowerShell, use `npm.cmd` instead of `npm` if script execution is restricted.

## Scripts

- `npm run dev` starts the development server.
- `npm run build` type-checks the project and creates the production build in `dist/`.
- `npm run preview` serves the production build locally (run `build` first).
- `npm run lint` checks the project with Oxlint.

## Content

Content lives in `src/content.ts`: profile, links, experience, projects, skills and page copy. Components only read from it. Values that start with `TODO:` are treated as unset and hidden until you fill them in.

## Deployment

On Vercel, use the Vite preset with `npm run build` and the `dist` output directory. The build writes a static HTML entry with route-specific metadata for each public page. Vercel serves the entries at extensionless URLs such as `/work/kuber`. React renders the page content and updates the metadata during in-app navigation.

The contact form opens a draft in the visitor’s email app by default. Direct submission requires setting `contact.formEndpoint` to a backend that accepts the form’s JSON payload and returns a successful HTTP status after accepting the message. For an external endpoint, allow the portfolio origin in the provider’s CORS configuration and add the provider origin to Vercel’s `connect-src` policy.

## Portfolio assistant

The chat answers common questions directly from the portfolio, including the experience total, skills and notice period. For open-ended questions, it can call the same-origin `/api/portfolio-chat` Vercel Function. The function gives IBM Granite a question and a small set of public facts from [the portfolio knowledge source](server/portfolioKnowledge.ts). It validates the source ID in the model response and uses that ID to attach a link to the original portfolio page or CV.

This is grounding. The model receives public reference material at answer time. To update its knowledge, edit `src/content.ts` and refresh the selected CV details in `server/portfolioKnowledge.ts` when the public PDF changes.

### Enable AI on the free plans

1. Use a Cloudflare Workers **Free** account and a Vercel **Hobby** project for this personal portfolio.
2. Create a scoped Workers AI token from the Cloudflare dashboard using its REST API setup. Add the account ID as `CLOUDFLARE_FREE_ACCOUNT_ID` and the token as `CLOUDFLARE_AI_TOKEN` in Vercel’s server environment. Keep the token in Vercel’s settings.
3. Set both variables for **Production**, then deploy or redeploy. Use the **Preview** environment as well if you want to try the model on a preview deployment. Ask “Which project best demonstrates Abhishek’s frontend skills, and why?” An **AI-assisted answer** label indicates that the answer came from the model.

The function uses one eligible model from the Workers AI free allocation. The Cloudflare Free plan rejects requests after its daily quota is reached. The chat uses its local reply when credentials are absent, an endpoint is unavailable, or the model returns an error or an unsupported answer. [Cloudflare REST setup](https://developers.cloudflare.com/workers-ai/get-started/rest-api/) · [Workers AI pricing](https://developers.cloudflare.com/workers-ai/platform/pricing/)

### Test AI before deploying

1. Add `CLOUDFLARE_FREE_ACCOUNT_ID` and `CLOUDFLARE_AI_TOKEN` to the ignored `.env.local` file in the project root.
2. Run `npx vercel dev --local` from the project root and open the URL it prints. This runs Vite and the Vercel Function on your machine. Ordinary `npm run dev` and `npm run preview` serve the portfolio with its local replies. [Vercel local development](https://vercel.com/docs/cli/dev#local)
