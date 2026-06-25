# Dr. Abdullah Al Masud — Portfolio Website

Full-stack portfolio website for **Dr. Abdullah Al Masud**, Head of Department (HOD), Oral & Maxillofacial Surgery at Dhaka Dental College & Hospital.

Built with a MindShift-inspired design: alternating white/light-gray and dark teal sections, with teal-green (`#0d9e8a`) as the primary accent throughout.

## Tech Stack

| Layer    | Technology |
|----------|------------|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| Animation | GSAP, Framer Motion, Three.js (`@react-three/fiber`) |
| Forms    | React Hook Form, Zod |
| Backend  | Node.js, Express.js (REST API) |
| Database | MongoDB (Mongoose) |
| Deploy   | Vercel (frontend) · Render (backend) · MongoDB Atlas |

## Pages

| Route | Description |
|-------|-------------|
| `/` | Homepage — Hero, About, Services, Qualifications, Chamber, Testimonials, Blog preview |
| `/about` | About the doctor and qualifications |
| `/services` | Full list of surgical services |
| `/blog` | Health blog listing |
| `/blog/[slug]` | Individual blog post |
| `/appointment` | Online appointment booking |
| `/contact` | Contact form and chamber info |

## Project Structure

```
dr-abdullah-portfolio/
├── frontend/
│   ├── app/              # Next.js App Router pages & layouts
│   ├── components/       # UI sections and shared components
│   ├── hooks/            # GSAP scroll animation hooks
│   ├── lib/              # API client, doctor/chamber constants
│   └── public/images/    # Static assets (doctor photo, etc.)
├── backend/
│   ├── src/
│   │   ├── config/       # Chamber hours & shared config
│   │   ├── controllers/
│   │   ├── models/
│   │   └── routes/
│   └── seed.js           # Sample reviews & blog posts
└── README.md
```

## Prerequisites

- Node.js 18+
- MongoDB Atlas account (free tier) or local MongoDB

## Local Development

### 1. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/dr-abdullah-portfolio
FRONTEND_URL=http://localhost:3000
NODE_ENV=development
```

Start the API:

```bash
npm run dev
```

Seed sample data (reviews & blog posts):

```bash
npm run seed
```

### 2. Frontend

```bash
cd frontend
npm install
```

Create `frontend/.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Start the dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> If you see stale build errors (e.g. missing webpack chunks), clear the cache and restart:
> ```bash
> rm -rf .next && npm run dev
> ```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| POST | `/api/appointments` | Create appointment request |
| GET | `/api/appointments` | List all appointments |
| PATCH | `/api/appointments/:id` | Update appointment status |
| GET | `/api/reviews` | Get approved reviews |
| POST | `/api/reviews` | Submit a review |
| PATCH | `/api/reviews/:id/approve` | Approve a review |
| GET | `/api/blog` | Get published blog posts |
| GET | `/api/blog/:slug` | Get single blog post |
| POST | `/api/blog` | Create blog post |
| POST | `/api/contact` | Submit contact form |
| GET | `/api/contact` | List contact messages (admin) |

Appointment requests validate visiting hours server-side: **Friday is closed**, and only approved time slots (5:00 PM – 9:30 PM) are accepted.

## Deployment

### MongoDB Atlas

1. Create a free M0 cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Add network access: `0.0.0.0/0`
3. Create a database user with read/write access
4. Copy the connection string to `MONGODB_URI`

### Render (Backend)

1. Connect your GitHub repository
2. Set **Root Directory** to `backend`
3. **Build Command:** `npm install`
4. **Start Command:** `node src/index.js`
5. Environment variables:
   - `MONGODB_URI`
   - `FRONTEND_URL` — your Vercel frontend URL
   - `NODE_ENV=production`
   - `PORT=5000`

### Vercel (Frontend)

1. Import the repository
2. Set **Root Directory** to `frontend`
3. **Build Command:** `npm run build`
4. Environment variables:
   - `NEXT_PUBLIC_API_URL=https://your-backend.onrender.com/api`
   - `NEXT_PUBLIC_SITE_URL=https://www.drabdullahalmasud.com`

After deploying, update `FRONTEND_URL` on Render and `NEXT_PUBLIC_API_URL` on Vercel so CORS works correctly.

Seed production data (run locally against production MongoDB or via Render shell):

```bash
cd backend && npm run seed
```

## Features

- MindShift-inspired light/dark section layout with teal accent palette
- Responsive, mobile-first design with white navbar
- Hero section with Three.js background, GSAP animations, and doctor portrait
- Online appointment booking with date/time validation
- Patient testimonials carousel (Swiper)
- Dynamic health blog from API
- Contact form with chamber details and map
- Chamber visiting hours displayed site-wide
- SEO metadata, JSON-LD structured data, sitemap, robots.txt, and Open Graph tags
- Scroll progress bar, page loader, floating book button
- Skeleton loading states

## Doctor Information

| | |
|---|---|
| **Name** | Dr. Abdullah Al Masud |
| **Degrees** | BDS (2001), FCPS (2010) — Oral & Maxillofacial Surgery |
| **Position** | Head of Department (HOD), Oral & Maxillofacial Surgery |
| **Institution** | Dhaka Dental College & Hospital |
| **Bengali Title** | বিভাগীয় প্রধান, ওরাল এন্ড ম্যাক্সিলোফেসিয়াল সার্জারি বিভাগ |
| **Languages** | English & Bengali |
| **Facebook** | [facebook.com/draamasud](https://www.facebook.com/draamasud) |
| **LinkedIn** | [linkedin.com/in/abdullah-masud-58463157](https://www.linkedin.com/in/abdullah-masud-58463157/) |
| **YouTube** | [@FacialSurgeryBD](https://www.youtube.com/@FacialSurgeryBD) |

### Chamber — Dental & Maxillofacial Surgery Center

- **Address:** 23/1, Zigatola, 2nd floor of Sonali Bank, Dhaka-1209
- **Phone:** +8801711236437
- **Visiting Hours:** Saturday – Thursday, 5:00 PM – 10:00 PM
- **Closed:** Friday

## SEO Setup After Deployment

1. **Google Search Console**
   - Go to [Google Search Console](https://search.google.com/search-console)
   - Add your domain as a property
   - Verify ownership using the HTML tag method — add your verification code to `metadata.verification.google` in `frontend/app/layout.tsx`
   - Submit sitemap: `https://www.drabdullahalmasud.com/sitemap.xml`

2. **Google Business Profile**
   - Go to [Google Business](https://business.google.com)
   - Create a profile for **Dental & Maxillofacial Surgery Center**
   - Address: 23/1 Zigatola, Dhaka-1209
   - Phone: +8801711236437
   - Hours: Saturday–Thursday 5PM–10PM
   - Category: Oral & Maxillofacial Surgeon
   - Add your website URL

3. **Bing Webmaster Tools**
   - Go to [Bing Webmaster Tools](https://www.bing.com/webmasters)
   - Add and verify your site
   - Submit sitemap: `https://www.drabdullahalmasud.com/sitemap.xml`

4. **Update site URL**
   - Set `NEXT_PUBLIC_SITE_URL=https://www.drabdullahalmasud.com` in `frontend/.env.local` (production)
   - This drives `metadataBase`, canonical URLs, Open Graph links, and JSON-LD schemas in `frontend/lib/seo.ts`

## Credits

© 2025 Dr. Abdullah Al Masud. Developed By **TrevioIT**
