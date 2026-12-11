# Vitacare Global website starter

This is the first responsive public-site implementation using the supplied original Vitacare logo. It contains the approved public-facing service information, booking-fee notices, VITA CARD overview, contact links and responsive navigation.

## Important current limitations
- This is the public-facing frontend starter, not a deployed/live website.
- Booking forms, Paystack payment verification, secure client-document uploads, VITA CARD registration/verification, product catalogue administration and the protected admin dashboard are not yet connected.
- Do not collect identity documents through ordinary public forms or WhatsApp. A private authenticated upload flow must be implemented before requesting IDs.
- No secret Supabase, Paystack or other private keys belong in browser code or this repository.

## Run locally
1. Install Node.js 20.9+ on a computer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and fill in the Supabase project URL and publishable key.
4. Run `npm run dev`.

The project is structured for deployment to a Next.js host such as Vercel after the backend flows are completed and tested.
