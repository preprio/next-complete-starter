# Next.js Complete Starter

Check out the [Complete guide to Next.js and Prepr](https://docs.prepr.io/connecting-front-end-apps/next-complete-guide) to learn more.

## Setup

Make sure to install the dependencies:

```bash
# yarn
yarn install

# npm
npm install

# pnpm
pnpm install --shamefully-hoist
```

## Add the environment file

Copy the .env.example file in this directory to .env (which will be ignored by Git) by running the following command:

```bash
cp .env.example .env
```

## Update the environment file

In the `.env` file, replace `<YOUR_PREPR_GRAPHQL_URL>` with the *API URL* of the Prepr *GraphQL Preview* access token from your Acme Lease Demo environment.

![preview API URL](https://assets-site.prepr.io//35k5a4g45wuy-preview-access-token.png)

## Update the code generator schema 

In the `codegen.ts` file, replace the schema value `<YOUR_PREPR_GRAPHQL_URL>` with the *API URL* of the Prepr *GraphQL Preview* access token from your Acme Lease Demo environment.

![preview API URL](https://assets-site.prepr.io//35k5a4g45wuy-preview-access-token.png)


## Preview and live preview

With `PREPR_ENV=preview` (set in `.env.example`), the site shows the Prepr preview toolbar and supports
[live preview](https://github.com/preprio/prepr-toolkit/blob/main/packages/toolkit/docs/live-preview.md):
inside Prepr's side-by-side preview, the page shows what an editor types before they save.
Leave `PREPR_ENV` unset on production deployments.

To use it:

1. In Prepr, open **Settings → Access tokens**, check **Enable edit mode** on the *GraphQL Preview* token and save.
2. Set your environment's preview URL to a deployment of this site that uses that token and runs with `PREPR_ENV=preview`, served over HTTPS.

How it is wired, using [`@preprio/toolkit`](https://github.com/preprio/prepr-toolkit/blob/main/packages/toolkit/docs/nextjs.md):

- `src/prepr-env.ts` defines the preview flag.
- `src/proxy.ts` runs the Prepr middleware with that flag.
- `codegen.ts` adds the `preprIds` document transform, so every query selects the `_id` that live preview matches on.
- `src/app/[[...slug]]/page.tsx` runs the query result through `normalizeQuery`.
- `src/app/layout.tsx` mounts `PreprRefresh`, which re-renders the page while an editor types and refreshes it on save.

## Development Server

Start the development server on http://localhost:3000

```bash
npm run dev
```

## Production

Build the application for production:

```bash
npm run build
```

Start the production build:

```bash
npm run start
```

Check out the [deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more
information.
