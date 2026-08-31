# Deploy BUJJI with Lovable

## Architecture

BUJJI is a Vite + React frontend (`client/`) with an Express API (`server/`). Lovable can build and publish the frontend. The Express API must be deployed separately or migrated to Lovable Cloud/Supabase Edge Functions; a Lovable static deployment cannot run `server/server.js`.

The current Express API stores addresses and orders in memory. This is suitable for local testing only. Before production, migrate those records to a persistent database and add user authorization so each user can access only their own data.

## 1. Prepare the repository

1. Commit and push this repository to GitHub.
2. In Lovable, create a project and connect its GitHub integration to this repository.
3. Set the project's working directory to `client` if the import UI asks for one. The client is a standard Vite application.
4. Use Node 22, build command `npm run build`, and output directory `dist` when Lovable asks for build settings.

If the GitHub import does not support selecting a subdirectory, use the `client` folder as a separate GitHub repository. Do not copy `node_modules`, `.env`, or payment secrets.

## 2. Deploy the API

Choose one of these paths before enabling checkout, saved addresses, or order history:

- **Fastest:** deploy `server/app.js` as a serverless Express API on a provider such as Vercel, Render, or Railway, and connect it to a real database.
- **Lovable-native:** enable Lovable Cloud and ask it to replace the Express endpoints with Supabase tables plus Edge Functions. This is the recommended production path inside Lovable.

Set the deployed API's public base URL in `VITE_API_BASE_URL`, for example `https://api.bujji.example/api`.

## 3. Configure Lovable environment values

In Lovable's project environment settings, add the public frontend values from `client/.env.example`:

- `VITE_API_BASE_URL`
- `VITE_RAZORPAY_KEY_ID`
- `VITE_GOOGLE_MAP_KEY`
- `VITE_STRIPE_PUBLISHABLE_KEY` only if Stripe is enabled

Values prefixed with `VITE_` are public and embedded at build time. Never place `RAZORPAY_KEY_SECRET`, Stripe secret keys, database URLs, or Firebase service-account credentials in Lovable frontend variables. Store secrets only in the API host or Lovable Cloud secrets.

For Firebase Google sign-in, add the final Lovable domain and any custom domain to Firebase Authentication's authorized domains.

## 4. Lovable migration prompt

Paste this into Lovable after connecting the repository:

> Keep the existing BUJJI React UI and routes. Enable Lovable Cloud/Supabase. Create persistent, user-owned `addresses` and `orders` tables with row-level security so users can access only their own records. Replace calls to `/api/addresses` and `/api/orders` with the Supabase client. Add Edge Functions for Razorpay order creation and Razorpay signature verification. Store `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` as Cloud secrets; never expose the secret to the browser. Keep `VITE_RAZORPAY_KEY_ID` as the public checkout key. Update the payment flow to create an order only after server-side verification succeeds. Do not change the visual design.

## 5. Publish and verify

Publish from Lovable, then verify login, map access, address persistence, order history, and a Razorpay test transaction. Re-publish after changing any `VITE_` value because Vite embeds those values during the build.
