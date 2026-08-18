# EcoTech — Next-Generation E-Waste Collection & Recycling Service

A state-of-the-art, high-converting, and visually stunning web platform built for a modern circular-economy environmental tech brand.

---

## 🌟 Key Highlights & Architectural Features

- **Service-Based Model (Non-Dashboard)**: Tailored specifically for consumer and enterprise electronic waste collection, asset disposition, and environmental reporting.
- **Accurate Page & Section Layouts**:
  - **Home 1 (`index.html`)**: Exactly 7 sections with an interactive 3D-inspired HTML5 Canvas particle & circuit node ecosystem hero.
  - **Home 2 (`home-2.html`)**: Exactly 7 sections with a distinct orbital circular future hero, interactive materials matrix, and public impact dashboard.
  - **About (`about.html`)**: Exactly 5 sections (Mission, Who We Are, Certifications/Standards, Team, CTA).
  - **Services (`services.html`)**: Exactly 5 sections (Hero, 6 Core Offerings, Logistics, Comparison Matrix, CTA).
  - **Service Details (`service-details.html`)**: Exactly 5 sections (Hero, Overview, Accepted Hardware Breakdown, NIST 800-88 Data Security, CTA).
  - **Impact (`impact.html`)**: Exactly 5 sections (Hero, Audited Metrics, Material Flow Visualization, Case Study, CTA).
  - **Pickup Booking (`booking.html`)**: Exactly 5 sections (Hero, Steps, Multi-Item Device Selector Wizard with Client Validation, Prep Guide, Trust Guarantees).
  - **Contact (`contact.html`)**: Exactly 5 sections (Hero, Depots & Direct Lines, Contact Form with Department Routing, Interactive Postal Code Coverage Checker, FAQs & CTA).
  - **404 (`404.html`)** & **Coming Soon (`coming-soon.html`)**: Bespoke branded error and kiosk network launch countdown pages.

---

## 🎨 Visual Design & Theme System

- **Palette**: Deep Forest (`#0A2E23`), Graphite Charcoal (`#101714`), and Electric Lime (`#10E778`).
- **Typography**: Google Fonts pairing — *Plus Jakarta Sans* for ultra-legible body/UI and *Syne* / *Space Grotesk* for futuristic editorial headlines.
- **Dual Themes (Dark & Light)**: High WCAG 2.1 AA contrast compliance with smooth switching and `localStorage` persistence.
- **Bi-Directional RTL Support**: Complete right-to-left layout rules (`rtl.css`) with real-time toggle.
- **Zero Heavy Framework Dependencies**: Pure Vanilla HTML5, modern CSS3 (Custom Properties, CSS Grid, Flexbox), and modular ES6+ JavaScript.

---

## 📁 Clean File Structure

```text
E-Waste_Collection_Recycling_Service/
├── index.html                  # Home 1 — 7 Sections (3D E-Waste Ecosystem Hero)
├── home-2.html                 # Home 2 — 7 Sections (Orbital Circular Future Hero)
├── about.html                  # About — 5 Sections
├── services.html               # Services — 5 Sections
├── service-details.html        # Service Details — 5 Sections
├── impact.html                 # Impact — 5 Sections
├── booking.html                # Booking — 5 Sections
├── contact.html                # Contact — 5 Sections
├── 404.html                    # 404 Error Page
├── coming-soon.html            # Coming Soon (Smart Kiosk network launch countdown)
├── robots.txt                  # Search engine directives
├── sitemap.xml                 # XML sitemap
├── README.md                   # Project documentation
├── documentation/
│   └── index.html              # Customization guide
└── assets/
    ├── css/
    │   ├── style.css           # Core design tokens, layout & utilities
    │   ├── dark-mode.css       # Light/Dark mode overrides
    │   └── rtl.css             # Right-to-left direction overrides
    ├── js/
    │   ├── main.js             # Sticky header, offcanvas, theme & RTL toggles, FAQs
    │   ├── animations.js       # Canvas ecosystems, counters, scroll observer
    │   ├── impact-calc.js      # Dynamic CO2 & material calculator
    │   └── booking-form.js     # Form validation, item counters, modal dialogs
    └── images/                 # Custom generated photorealistic assets
```
