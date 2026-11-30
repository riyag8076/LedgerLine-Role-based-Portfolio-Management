# Ledgerline — Portfolio Management System (Module 1: Frontend Foundation)

Production-quality **frontend-only** foundation for a fintech portfolio management
platform. No backend, database, or auth logic is implemented — every network call is
mocked behind a service layer so a real API can be dropped in later without touching
components.

## Stack
React 18 · Vite · React Router DOM · Tailwind CSS · Framer Motion · Axios · React Icons ·
Recharts · Context API

## Design system
- **Palette:** deep ink navy, jade green, brass gold — a "ledger statement" aesthetic
  instead of a generic dashboard look.
- **Type:** Fraunces (display), Inter (body), IBM Plex Mono (tabular figures / data).
- **Signature motif:** the `.ledger-rule` divider — a hairline rule with a small mono
  reference label, echoing a real financial statement line.
- Dark / light mode via `ThemeContext`, persisted to `localStorage`.

## Getting started
```bash
npm install
npm run dev
```
Build for production:
```bash
npm run build
npm run preview
```

## Project structure
```
src/
  components/
    common/      Button, Input, Card, Modal, Loader, SkeletonLoader, ThemeToggle
    layout/      Navbar, Footer
    landing/     Hero, About, Services, Features, WhyChooseUs, Stats,
                 Testimonials, Faq, Contact, Newsletter
    market/      MarketTicker, MarketSection (mocked live data)
    calculator/  SipCalculator (Recharts)
    cards/       ServiceCard, FeatureCard, TestimonialCard, StatCard, FaqAccordion
  pages/
    LandingPage.jsx, ContactPage.jsx, FaqPage.jsx, DashboardPlaceholder.jsx
    auth/        CustomerLogin, CustomerSignup, WorkerLogin, AdminLogin,
                 ForgotPassword, ResetPassword, OtpVerification, EmailVerification
    errors/      NotFound (404), Forbidden (403), ServerError (500)
  layouts/       MainLayout, AuthLayout
  context/       ThemeContext, AuthContext (UI-only, no real tokens)
  routes/        ProtectedRoute (placeholder guard)
  services/      apiClient, marketService, authService — all mocked
  constants/     navLinks, marketData
  utils/         formatters, validators
  styles/        index.css (Tailwind + design tokens)
```

## Notes for future modules
- Do not change the folder architecture — build on top of it.
- Swap mock data in `src/services/*.js` for real API calls; the return shapes are
  already the contract components expect.
- `AuthContext` and `ProtectedRoute` are intentionally minimal placeholders — wire in
  real tokens/roles when the backend module lands.
