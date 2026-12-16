# TravelExplore – Going live with a real database (Supabase)

Until you do this, the site runs in **DEMO mode**: everything is saved in each visitor's own
browser, so the owner panel can't see customers' bookings from other devices.
Follow these steps once (about 10 minutes, free plan is enough).

## 1. Create the database
1. Sign up at **supabase.com** → **New project** (choose a region close to India, e.g. Mumbai/Singapore). Save the database password.
2. Open **SQL Editor → New query**, paste the whole file **`supabase/schema.sql`**, click **Run**.
   You should see "Success". (It is safe to run again.)

## 2. Authentication settings
Supabase → **Authentication**:
- **Providers → Email**: keep enabled and leave **"Confirm email" ON** for production.
  New customers must click the email confirmation link before their first sign-in.
- **URL Configuration → Site URL**: your website address, e.g. `https://yourdomain.com`.

## 3. Connect the website
Supabase → **Project Settings → API** → copy **Project URL** and the **anon public** key.
On Hostinger → **File Manager → public_html → config.js** → paste them:

    window.__TE_CONFIG__ = {
      SUPABASE_URL: "https://xxxx.supabase.co",
      SUPABASE_ANON_KEY: "eyJ..."
    };

(Running locally instead? Copy `.env.example` to `.env` and fill the same two values.)
Never paste the `service_role` key anywhere on the website.

## 4. Make yourself the owner
1. Open your website → **Sign Up** using YOUR owner email.
2. In Supabase **SQL Editor** run (change the email):

       update public.profiles set role = 'owner'
       where id = (select id from auth.users where email = 'you@yourdomain.com');

3. Go to **yourdomain.com/owner/login**, sign in, and on the Overview page click
   **"Create default slots"** (creates 16 weekly departures per destination; edit anytime).

The admin dashboard is available only when Supabase is configured. Local/demo accounts cannot
receive owner access; the owner role is assigned in Supabase and enforced by the database's
row-level security policies. Do not put a Supabase `service_role` key in the website.

## 5. Daily use (owner panel at /owner)
- **Overview** – bookings, revenue, seats left, slots that are full / filling fast.
- **Destinations & Slots** – per destination: every departure date, seats, booked, left,
  FULL / Closed status, guest list per date, add/close/delete slots, change seat counts.
- **Bookings** – search, filter, cancel/restore, export CSV.
- **Photos** – inside each destination: upload photos or paste image links. Customers see them first.

## Good to know
- Customers can't overbook: seats are checked inside the database at the moment of booking.
- Customers can never see each other's data, and nobody can make themselves an owner.
- **Payments are still simulated** (see `src/app/services/paymentService.ts`). Before real money,
  connect a gateway (Razorpay/Cashfree/PayU) with server-side order creation + verification.
- Bookings keep working if a customer deletes their account (records are kept for your accounts).
