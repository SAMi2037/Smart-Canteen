# SmartCanteen (powered by The Noobs) – Smart QR-Based Cafeteria Ordering System

> **Skip the Queue. Scan, Order & Enjoy!**  
> A modern, premium-quality FoodTech platform designed specifically for university campuses and hospital cafeterias.

---

## 🌟 Overview & Highlights

**SmartCanteen** solves the daily congestion and long queues found in busy cafeterias. By placing secure, table-specific QR codes on every dining table, diners (students, professors, doctors, nurses, and hospital visitors) can instantly access a live, interactive cafeteria menu on their smartphone without downloading any mobile app.

### Key Value Propositions
- ⚡ **Zero App Installation:** Works instantly in mobile Safari, Chrome, and any web browser upon QR scan.
- ⏱️ **0-Minute Counter Queue Time:** Diners take their seats, explore high-res food photography, customize orders, and place them straight to the kitchen.
- 📦 **Live Food Availability & Stock Sync:** Real-time visibility into items that are in stock, currently cooking the next batch, or temporarily sold out.
- 🛎️ **Online Order Tracking:** Diners track their meal's 4-stage journey (`Received` → `Chef Cooking` → `Plated & Checked` → `Served at Table`).
- 💵 **Pay After Serving:** Flexibility with payments collected after hot food is delivered to the table (Cash, bKash, Nagad, debit/credit cards).
- 📊 **Unified Kitchen & Admin Operations:** Kitchen Display System (KDS) order prioritization, automated low-stock warnings, and peak-hour sales analytics.

---

## 🎨 Design System & Visual Hierarchy

- **Color Palette:**
  - **Primary Deep Forest Green:** `#0D4A2F`
  - **Fresh Lime Accent:** `#10B981` / `#22C55E`
  - **Dark Navy Header & Contrast:** `#0F172A` / `#0B1528`
  - **Clean Surface & Off-White:** `#FAFAF9` / `#FFFFFF`
- **Typography:** Modern Google Fonts (`Inter` for crisp body copy and `Plus Jakarta Sans` for bold display headings).
- **Icons:** Minimalist, consistent icon set via `lucide-react`.
- **Interactions:** Subtle floating cards, laser QR scan animations, slide-over cart drawer with confetti celebration, and real-time order tracker simulation.

---

## 🚀 Live Demo & How to Run

To publish the site, see [HOW-TO-DEPLOY.md](HOW-TO-DEPLOY.md).

### Quick Start (Vite Dev Server)
Run `npm install` once, then use any option below. The site opens at:
**[http://localhost:5173](http://localhost:5173)**

#### Option 1: Double-Click the Windows Launcher
Double-click `start-smartcanteen.bat` in this folder. It will start the server and open your default browser automatically.

#### Option 2: PowerShell
```powershell
.\Start-SmartCanteen.ps1
```

#### Option 3: Manual Terminal Command
```bash
npm run dev
```

#### Option 4: Production Build & Preview
```bash
npm run build
npm run preview
```

---

## 📂 Project Structure

```
SmartCanteen/                     # React.js + Vite + Tailwind CSS
├── public/                   # Static assets & icons
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Sticky navbar with cart badge & QR trigger
│   │   ├── Hero.jsx              # Impressive 2-col hero with phone mockup & floating cards
│   │   ├── ProblemSolution.jsx   # 3 Problems vs 3 SmartCanteen Solutions
│   │   ├── HowItWorks.jsx        # 3 illustrated steps with interactive live simulator
│   │   ├── MenuPreview.jsx       # Category filters (All, Snacks, Meals, Drinks, Desserts) & Add-to-Cart
│   │   ├── SmartFeatures.jsx     # 6 feature cards with technical capability tags
│   │   ├── DashboardPreview.jsx  # Cafeteria manager console (KDS, Stock, Sales Peaks)
│   │   ├── Institutions.jsx      # University vs Hospital cafeteria specializations
│   │   ├── CtaSection.jsx        # Final conversion section
│   │   ├── Footer.jsx            # Legal, quick links, contact info (Dhaka, Bangladesh)
│   │   ├── CartDrawer.jsx        # Slide-over cart, table picker, BDT pricing & checkout
│   │   ├── OrderTrackerModal.jsx # Real-time 4-stage kitchen order progress tracker
│   │   ├── QrModal.jsx           # Realistic table QR camera scan simulator
│   │   └── ContactModal.jsx      # Institutional pilot request form
│   ├── data/
│   │   └── mockData.js           # Sample menu items, categories, orders & inventory
│   ├── App.jsx                   # Central state management & modal controls
│   ├── index.css                 # Tailwind directives, fonts & custom animations
│   └── main.jsx                  # React DOM entry
├── index.html                    # HTML shell with meta tags & title
├── package.json                  # Dependencies (React 19, Lucide, Tailwind, Confetti)
├── postcss.config.js             # PostCSS Tailwind integration
├── tailwind.config.js            # Custom color palette, shadows, keyframes
├── vite.config.js                # Vite configuration
│
├── start-smartcanteen.bat            # One-click Windows launcher
├── Start-SmartCanteen.ps1            # One-click PowerShell launcher
├── vercel.json                       # Vercel build settings
├── HOW-TO-DEPLOY.md                  # How to put the site live
└── README.md                         # Project documentation & backend roadmap
```

---

## 🛠️ Next Phase: Java Spring Boot & MySQL Integration Roadmap

Following this frontend implementation, the backend architecture will connect:

```
[Customer Mobile / Tablet Browser]
             │
             │ HTTPS / REST & WebSocket
             ▼
[Spring Boot Backend (Java 17/21)]
  ├── /api/v1/auth           (JWT auth for admin / kitchen staff)
  ├── /api/v1/cafeteria/tables (Dynamic QR token generation per table)
  ├── /api/v1/menu           (Categories, items, prices in BDT, stock status)
  ├── /api/v1/orders         (Create order, update status, table tracking)
  ├── /api/v1/inventory      (Ingredient tracking & low-stock alerts)
  └── /ws/kitchen-feed       (STOMP/WebSocket real-time KDS order push)
             │
             │ Spring Data JPA / Hibernate
             ▼
[MySQL Database]
  ├── tables: cafeterias, dining_tables, categories, menu_items,
  │           orders, order_items, payments, inventory_items
```
