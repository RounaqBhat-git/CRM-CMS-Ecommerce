# CRM Ecommerce

A full-stack CRM + E-Commerce platform built with **Next.js 14 App Router**, Tailwind CSS, and a JSON flat-file database.

---

## Stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS v3 |
| Auth | JWT via `jsonwebtoken` + `bcryptjs` |
| Database | JSON file (`data/db.json`) via `lib/db.js` |
| AI | Groq (`openai/gpt-oss-120b`) via `lib/ai.js` |

---

## Getting Started

```bash
cp .env.example .env.local      # fill in JWT_SECRET & GROQ_API_KEY
npm install
npm run dev                      # http://localhost:3000
```

---

## AI Integration

AI features are powered by **[Groq](https://console.groq.com)** running **`openai/gpt-oss-120b`** — Groq's recommended replacement for the deprecated Llama 3.3 70B, available on the free tier with no credit card required.

### What it does
- **✨ Generate product description** — on the New/Edit Product admin form, fills the description field from the product name using an e-commerce copywriting prompt
- **✨ Generate blog content** — on the New/Edit Content admin form, writes a full blog post body from the title and optional outline

### How it works
All AI calls go through `lib/ai.js`, which is a thin provider-agnostic wrapper:

```
Admin form → POST /api/ai/generate-description
             POST /api/ai/generate-content
                  ↓
             lib/ai.js → Groq API (openai/gpt-oss-120b)
                  ↓
             Generated text fills the form textarea
```

### Switching providers
The wrapper uses the standard OpenAI chat completions request/response shape, which Groq implements natively. Switching to a different provider requires only three changes in `lib/ai.js`:

| Provider | API URL | Auth header | Model |
|----------|---------|-------------|-------|
| **Groq** *(current)* | `api.groq.com/openai/v1/chat/completions` | `Authorization: Bearer` | `openai/gpt-oss-120b` |
| OpenAI | `api.openai.com/v1/chat/completions` | `Authorization: Bearer` | `gpt-4o-mini` |
| Anthropic | `api.anthropic.com/v1/messages` | `x-api-key` | `claude-3-haiku-*` |

### Getting a free Groq API key
1. Go to **[console.groq.com](https://console.groq.com)**
2. Sign up (free — no credit card)
3. Navigate to **API Keys** → **Create API Key**
4. Copy the key (starts with `gsk_…`) into `.env.local`:
   ```
   GROQ_API_KEY=gsk_your_key_here
   ```
5. Restart the dev server

---

## Project Structure

```
crm-ecommerce/
├── app/
│   ├── page.js                  # Home — hero, featured products, blog strip
│   ├── layout.js                # Root layout (Navbar + CartProvider)
│   ├── globals.css
│   ├── shop/page.js             # Product listing
│   ├── shop/[slug]/page.js      # Product detail + Add to Cart
│   ├── blog/page.js             # Blog listing (published only)
│   ├── blog/[slug]/page.js      # Blog post
│   ├── about/page.js
│   ├── cart/page.js             # Cart with checkout flow
│   ├── login/page.js
│   ├── register/page.js
│   ├── account/
│   │   ├── page.js              # Account dashboard + order history
│   │   └── orders/page.js
│   ├── admin/
│   │   ├── login/page.js
│   │   ├── page.js              # Admin dashboard (live stats)
│   │   ├── content/             # Blog/page CMS with publish toggle + AI
│   │   ├── products/            # Product management with AI description
│   │   ├── customers/           # CRM — customer list + notes + orders
│   │   └── orders/page.js       # Orders with inline status update
│   └── api/
│       ├── auth/{register,login,admin-login,logout,me}/route.js
│       ├── content/route.js + [id]/route.js
│       ├── products/route.js + [id]/route.js
│       ├── orders/route.js + [id]/route.js
│       ├── customers/[id]/notes/route.js
│       └── ai/{generate-description,generate-content}/route.js
├── components/
│   ├── Navbar.js                # Public site navigation + cart badge
│   ├── AdminLayout.js           # Admin sidebar layout
│   ├── CartContext.js           # Cart state (localStorage-backed)
│   └── index.js
├── lib/
│   ├── db.js                    # JSON file DB helpers
│   ├── auth.js                  # JWT + bcrypt helpers
│   └── ai.js                    # Groq/LLM wrapper (provider-agnostic)
├── data/db.json                 # Flat-file database
├── middleware.js                # Route protection (admin + account)
└── .env.example
```

---

## User Roles

All users are stored in a single `users` collection with a `role` field:

| Role | Access | Demo credentials |
|------|--------|-----------------|
| `admin` | Full admin panel | `admin@example.com` / `admin123` |
| `employee` | Full admin panel | `employee@example.com` / `employee123` |
| `customer` | Shop + account | `customer@example.com` / `customer123` |

---

## API Routes

### Auth
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/register` | Register a customer |
| POST | `/api/auth/login` | Customer login |
| POST | `/api/auth/admin-login` | Admin/employee login |
| POST | `/api/auth/logout` | Clear auth cookie |
| GET  | `/api/auth/me` | Get current session user |

### Products
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/products` | List all products |
| POST | `/api/products` | Create product |
| GET | `/api/products/[id]` | Get product |
| PUT | `/api/products/[id]` | Update product |
| DELETE | `/api/products/[id]` | Delete product |

### Content
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/content` | List all content |
| POST | `/api/content` | Create content |
| GET | `/api/content/[id]` | Get content item |
| PUT | `/api/content/[id]` | Update content item (incl. publish/unpublish) |
| DELETE | `/api/content/[id]` | Delete content item |

### Orders
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/orders` | List orders (customers see own only, via JWT) |
| POST | `/api/orders` | Create order |
| PUT | `/api/orders/[id]` | Update order status (admin/employee only) |

### CRM
| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/customers/[id]/notes` | Get customer + notes |
| POST | `/api/customers/[id]/notes` | Add note to customer (records author) |

### AI
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/ai/generate-description` | AI product description |
| POST | `/api/ai/generate-content` | AI blog post |

---

## Environment Variables

See [`.env.example`](.env.example) for all required variables.

| Variable | Purpose |
|----------|---------|
| `JWT_SECRET` | Signs/verifies JWT tokens |
| `GROQ_API_KEY` | Enables AI features (free at console.groq.com) |
| `NEXT_PUBLIC_BASE_URL` | Base URL for the app |
