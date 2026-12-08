# Casa Luxe Dubai

Quiet-luxury website, lead capture system, and protected admin dashboard for **Casa Luxe** (custom & ready-made curtains and sofas in Dubai).

## Local Setup

1. Copy `.env.example` to `.env.local` and fill in your real keys (never commit `.env.local`).
2. Run the SQL in `supabase/schema.sql` inside your Supabase SQL Editor.
3. Install dependencies and start the dev server:
   ```bash
   npm install
   npm run dev
   ```
4. Open `http://localhost:3000`.

## Delete My Data Process

When a client requests deletion of their personal data (via email or WhatsApp):
1. Sign in to `/admin` and locate the lead by name or phone number.
2. Note any uploaded photo paths in `leads.photo_urls` and delete those files from the `lead-photos` bucket in Supabase Storage.
3. Delete the lead row from the `leads` table (via Supabase Table Editor or `DELETE /api/admin/leads/<id>`).
4. Confirm deletion to the client within 7 business days.
