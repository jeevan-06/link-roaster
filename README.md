# 🔥 Link Roaster AI

> AI-powered URL intelligence and cyber-battles. We read it so you don't have to. Then we roast it.

Paste any URL — news, blog, product page, corporate fluff — and get back a classified dossier: AI-generated summary, sharp roast, trust score, red flags, and a stamped verdict. Or, throw two URLs into the arena and let the AI decide the ultimate winner in **Battle Mode**.

---

## ✨ Features

- **AI Roast Engine** — Powered by Google Gemini (1.5 Flash) to generate a structured, 5-part dossier per URL.
- **Custom AI Personalities** — Choose your poison: Funny, Savage, Professional, or Sarcastic.
- **Battle Mode** — Pit two URLs against each other. The AI scrapes both, compares them on credibility and readability, and declares a definitive winner.
- **Trust Scores & Red Flags** — Numeric trust scores (0-100) and specific red-flag callouts extracted directly from the content.
- **Premium Cyberpunk UI** — Built with React Bits, Framer Motion, and GSAP. Features include:
  - Interactive 3D `Hyperspeed` background.
  - `ElectricBorder` high-tech neon highlights.
  - `CircularGallery` 3D scrollable assets.
  - `MagicRings` interactive cursor-following particle physics.
- **Developer Dossier** — Interactive creator profile card with an animated scan-and-reveal interaction.
- **Rate Limiting** — Strict rate limiting (8 roasts/minute per IP) prevents AI quota abuse.
- **Graceful Error Handling** — Catch-alls for social media blocks, 404s, DNS failures, and AI timeouts.

---

## 🖥️ Prerequisites

1. **Node.js 20+**
2. **Git**
3. **Supabase Account** (Free tier for PostgreSQL database)
4. **Google Gemini API Key** (Free tier via Google AI Studio)

---

## 🚀 Local Setup (Step by Step)

### Step 1 — Clone & Open Project
1. Clone the repository and open it in your code editor.
2. Open your integrated terminal at the project root.

### Step 2 — Set up Supabase (Database)
1. Go to **[Supabase](https://supabase.com)** and create a new project.
2. Navigate to the **SQL Editor** in your Supabase dashboard.
3. Open `supabase-schema.sql` from this repository and **run the entire script** to create your tables.
4. Go to **Project Settings → API**.
5. Copy your **Project URL** and your **service_role secret key**.

### Step 3 — Get your Gemini API key
1. Go to **[Google AI Studio](https://aistudio.google.com/)**.
2. Click **"Get API Key"** and generate a new key.

### Step 4 — Configure environment variables
Navigate to the `server` folder:
```bash
cd server
copy .env.example .env
```

Open `server/.env` and fill it in:
```env
GEMINI_API_KEY=your_gemini_api_key_here
SUPABASE_URL=https://xxxxx.supabase.co
SUPABASE_SERVICE_KEY=your-service-role-key-here
PORT=3001
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Navigate to the `client` folder:
```bash
cd ../client
copy .env.example .env
```
*(The client `.env` can stay empty for local development as Vite proxies API calls automatically).*

### Step 5 — Install dependencies
From the project root, run:
```bash
npm run install:all
```

### Step 6 — Run the app
From the project root, start both the frontend and backend concurrently:
```bash
npm run dev
```

Open your browser to: **http://localhost:5173** 🎉

---

## 🌐 Deployment (Production Guide)

Link Roaster is built using a decoupled architecture, ideal for hosting the Frontend on **Vercel** and the Backend on **Railway**.

### Backend → Railway
1. Push your code to a GitHub repository.
2. Log into **Railway.app**, create a New Project, and deploy from your GitHub repo.
3. In the Railway service variables, add:
   ```env
   GEMINI_API_KEY = your_key
   SUPABASE_URL = https://xxxxx.supabase.co
   SUPABASE_SERVICE_KEY = your_key
   PORT = 3001
   NODE_ENV = production
   CLIENT_URL = https://YOUR-VERCEL-URL.vercel.app
   ```
4. Railway will provide a URL (e.g., `https://url-roaster-production.up.railway.app`).

### Frontend → Vercel
1. Log into **Vercel.com**, import your GitHub repository.
2. In the Vercel project settings, configure:
   - **Root Directory**: `client`
   - **Framework Preset**: Vite
3. Add the following Environment Variable to link to your backend:
   ```env
   VITE_API_URL = https://url-roaster-production.up.railway.app
   ```
4. Deploy the project.
5. **Important**: Go back to your Railway backend and ensure `CLIENT_URL` exactly matches your new Vercel domain to avoid CORS errors.

---

## 🛡️ Error Handling Reference

| Error | What happened | User message |
|-------|--------------|--------------|
| `INVALID_URL` | Malformed URL | Include https:// |
| `SOCIAL_BLOCK` | Twitter/Instagram | They block bots |
| `TIMEOUT` | >12s response | Page is probably down |
| `ACCESS_DENIED` | 403/401 | Page blocks scrapers |
| `AI_RATE_LIMIT` | Gemini overloaded | Retry in a moment |
| `TOO_MANY_REQUESTS` | Rate limited | Max 8/min per IP |

---

*Link Roaster AI — Classified Intelligence for the Open Web*
