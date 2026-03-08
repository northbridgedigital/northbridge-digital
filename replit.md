# NorthBridge Digital Landing Page

## Overview
A premium SaaS-style landing page for NorthBridge Digital - a step-by-step digital business progression platform.

## Tech Stack
- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS with custom dark navy theme
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Routing**: Wouter
- **Backend**: Express (minimal, serves static content)

## Architecture
- Single-page landing site with no database requirements
- All content is static/frontend-only
- Dark navy/blue gradient theme with glassmorphism effects

## Page Structure
1. **Navbar** - Fixed top navigation with logo and links
2. **Hero Section** - Large headline with CTA buttons and dashboard mockup
3. **Problem Section** - Addresses pain points of target audience
4. **Framework Section** - Three-stage progression cards (Foundation, Growth, Scale)
5. **How It Works Section** - Three-step vertical timeline
6. **Platform Preview Section** - Full dashboard UI mockup with analytics
7. **CTA Section** - Final call to action
8. **Footer** - Links and copyright

## Key Files
- `client/src/pages/landing.tsx` - Complete landing page with all sections
- `client/src/App.tsx` - Router setup
- `client/src/index.css` - Dark navy theme CSS variables
- `tailwind.config.ts` - Tailwind configuration

## Design Tokens
- Primary color: Blue (217 91% 60%)
- Background: Deep navy (222 47% 6%)
- Font: Inter (sans-serif)
- Cards: Glassmorphism with white/5 borders and bg-white/[0.02]
