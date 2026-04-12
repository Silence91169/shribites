# 🍡 Shri Bites — Premium Ladoo Brand Website

> *Kashi Ki Mithaas, Ab Har Ghar Mein*

A highly animated, premium single-page website for Shri Bites — a handcrafted dry fruit ladoo brand rooted in Varanasi.

## ✨ Features

- Full-screen loader with radial gradient curtain wipe + logo
- GSAP-powered hero animation
- Floating golden ladoo orbs with mouse parallax
- Varanasi story section with parallax temple background
- Magnetic product card tilt on hover
- Infinite scrolling marquee strip
- GSAP count-up stats on scroll
- WhatsApp CTA with pre-filled order message
- Custom golden dot cursor with lag follower
- Fully mobile responsive

## 🏗️ Architecture

```mermaid
graph TD
    A[index.html] --> B[main.jsx]
    B --> C[App.jsx]
    C --> D[React Router]
    D --> E[Home Page]
    D --> F[Privacy Page]
    D --> G[Terms Page]
    E --> H[Navbar]
    E --> I[Hero]
    E --> J[Story]
    E --> K[Products]
    E --> L[Marquee]
    E --> M[WhyUs]
    E --> N[Stats]
    E --> O[Contact]
    E --> P[Footer]
    I --> Q[FloatingLadoos]
    I --> R[Cursor]
    subgraph Animations
        S[GSAP Core] --> T[ScrollTrigger]
        U[Framer Motion]
    end
    subgraph Assets
        V[logo.png]
        W[varanasi-temple.jpeg]
        X[coconut-ladoo.jpg]
        Y[peanut-ladoo.png]
    end
    J --> W
    K --> X
    K --> Y
    H --> V
    subgraph External
        Z[WhatsApp]
        AA[Instagram]
        BB[Google Fonts]
    end
    O --> Z
    P --> AA
    A --> BB
```

## 🧱 Tech Stack

| Tool | Purpose |
|------|---------|
| React + Vite | Frontend framework |
| GSAP + ScrollTrigger | Animations |
| Framer Motion | Component transitions |
| Tailwind CSS | Styling |
| React Router DOM | Routing |
| Google Fonts | Typography |
| Vercel | Hosting |

## 📁 Project Structure

| Path | Description |
|------|-------------|
| src/components/Navbar.jsx | Fixed navbar with WhatsApp CTA |
| src/components/Hero.jsx | Full viewport hero with loader |
| src/components/Story.jsx | Varanasi story with temple bg |
| src/components/Products.jsx | Product cards with real images |
| src/components/Marquee.jsx | Infinite scrolling strip |
| src/components/WhyUs.jsx | 2x2 feature grid |
| src/components/Stats.jsx | Count-up stats section |
| src/components/Contact.jsx | Contact + WhatsApp CTA |
| src/components/Footer.jsx | Footer with legal links |
| src/components/Cursor.jsx | Custom golden cursor |
| src/pages/Privacy.jsx | Privacy policy page |
| src/pages/Terms.jsx | Terms of service page |
| src/assets/ | Logo, ladoo + temple images |

## ⚙️ Run Locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## 🚀 Deploy

```bash
npm run build
vercel --prod
```

© 2026 Shri Bites. Made with ❤️ in Varanasi, Kashi.
