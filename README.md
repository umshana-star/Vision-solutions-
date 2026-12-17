# Vision Solutions

Premium website, camera shop and client workspace for **Vision Solutions**: professional CCTV, security camera sales, internet installation and networking for homes, individuals and businesses. Built with Next.js (App Router), React, Framer Motion, PostgreSQL and Drizzle ORM.

## Public website

| Route | Content |
| --- | --- |
| `/` | Animated full-screen hero (video + floating security/network visuals), customer categories, CCTV services, featured products, internet & networking, about, quote call-to-action and enquiry form |
| `/about` | Company profile, owner (Andile Phadazee Hlatshwayo, Owner – Vision Solutions), what we do, why choose us |
| `/cctv-services` | Six CCTV services, analog vs IP guidance, process |
| `/shop` | Camera shop with nine categories, search, product cards, quick view and WhatsApp enquiry buttons (`/shop?category=ip-cameras` deep-links to a category) |
| `/networking` | Ten home and business internet & networking services |
| `/contact` | Contact details and enquiry form |
| `/services` | Redirects to `/cctv-services` |
| `/sitemap.xml`, `/robots.txt` | Generated from the domain the site is served from |

Contact details are unchanged: phone/WhatsApp **075 096 5006** (`+27 75 096 5006`) and **hlatshwayoandile705@gmail.com**.

### Enquiries
Every "Request a Quote" button opens one enquiry form: name, phone, email, customer category (Home / Individual / Business), service, product enquiry, residential or commercial property, area and message. **Send enquiry** stores it in PostgreSQL and returns a reference number with a "Continue on WhatsApp" link. **Enquire on WhatsApp** opens WhatsApp with the form's details pre-filled. Product cards and the product dialog also have direct WhatsApp enquiry links.

### Motion
Framer Motion powers the hero text reveal, parallax and Ken Burns background, floating cards, scroll-triggered and staggered entrances, hover effects, animated buttons, the mobile menu and page transitions (`src/app/(site)/template.tsx`). `prefers-reduced-motion` is respected, and the hero video is skipped on small screens and when data saver is on. The hero video is H.264 MP4 and falls back to the still image if a browser cannot play it.

## Managing products
Sign in as the owner, open **Camera shop** in the dashboard sidebar, then add, edit, hide/publish, feature or delete products. Changes appear on the public shop immediately. Leave the price blank to show "Price on request"; leave the image blank to use the category photo (or paste an `https://` image link). The starter catalogue is placeholder content with **no prices published**; replace it with your real stock and prices. It is seeded once and never returns after you delete items.

## Owner access
The owner account is created on first sign-in with the email `hlatshwayoandile705@gmail.com` (or `VISION_OWNER_EMAIL`) and the password in the server variable `VISION_OWNER_PASSWORD` (minimum 12 characters). The password is then stored as a salted scrypt hash, so the variable can be removed afterwards. The owner sees every real customer enquiry, can schedule visits and manages products. Visitors can also create client accounts or explore the isolated demo workspace from **Client Portal**. Signed-in users can change their password under **Account settings**; this signs out other devices. Password reset by email is not available because the app does not send email.

## Publishing

### Render (one-step blueprint)
`render.yaml` describes the web service and its PostgreSQL database. Once this project is in a GitHub repository:

1. Sign in to Render, choose **New → Blueprint**, and connect the repository.
2. Render reads `render.yaml` and lists what it will create. Enter a value for `VISION_OWNER_PASSWORD` (12+ characters). This becomes the owner password, so choose your own.
3. Choose **Apply**. Render creates the database, builds the app, applies the schema (`scripts/db-push.sh`) and starts the site.
4. The live address appears at the top of the service page (for example `https://vision-solutions.onrender.com`). Add your own domain under the service's custom domain settings.

The blueprint starts on Render's Free plan so it deploys without a payment card. Free web services sleep after 15 minutes without visitors and take about a minute to wake, and a Free database is deleted 30 days after creation unless it is upgraded. Render advises against Free instances for production, so move the web service and the database to paid plans for a business site. The region is set to Frankfurt; change `region` in `render.yaml` before the first deploy if you prefer another.

A new deployment starts with an empty database. The product catalogue is created automatically on first visit, and the owner account is created the first time you sign in with the business email and the password you set in step 2.

### Any other host
The app is a standard Next.js server application with a PostgreSQL database, so any Node.js host that supports Next.js will work.

1. Create a PostgreSQL database and set `DATABASE_URL`.
2. Set `VISION_OWNER_PASSWORD` (12+ characters) for the first owner sign-in, and `COOKIE_SECURE=true` when serving over HTTPS.
3. Build and run: `npm ci`, `bash scripts/db-push.sh`, `npm run build`, `npm start` (port 3000 by default).
4. Point your domain at the app and terminate HTTPS at the host or proxy.
5. Sign in once as the owner with the business email, then remove `VISION_OWNER_PASSWORD`.

Optional: `NEXT_PUBLIC_SITE_URL` (canonical URL advertised in robots.txt), `VISION_OWNER_EMAIL`. See `.env.example`.

## Development
1. Set `DATABASE_URL` (PostgreSQL) in `.env`.
2. `npm install`, then `npx drizzle-kit push` to create/update tables.
3. `npm run dev`, or `npm run build` for production.
4. Validate with `npx next typegen`, `npm exec tsc -- --noEmit`, `npx eslint src` and `npm run build`. Health check: `/api/health`.

## Security notes
Passwords use salted scrypt; session tokens are random with only hashes stored; cookies are HTTP-only and SameSite=Lax; all mutations validate input, block cross-site requests and enforce ownership; product APIs are owner-only. Responses include `X-Content-Type-Options`, `Referrer-Policy` and `Permissions-Policy`. Rate limits are per process, so a multi-instance deployment should add a shared limiter at the edge. Never commit `.env` or `.env.local`. Photography is sourced from Pexels (free licence) and stored locally; fonts (Manrope, Space Grotesk) are SIL OFL and served locally.
