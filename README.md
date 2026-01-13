# Accounting SEO Lead Generation Website

A state-level SEO lead generation website built with Next.js, designed to rank on Google and generate qualified leads for accounting services.

## Purpose

This website exists for one purpose only: **Rank on Google and generate qualified leads that can be sold later as a digital asset.**

## Services

Exactly four services (DO NOT CHANGE):
- Accountant
- Tax Accountant
- CPA
- Bookkeeper

## URL Structure

```
/{service}
/{service}/{state}
/{service}/{state}/{city}
```

Examples:
- `/accountant`
- `/accountant/florida`
- `/accountant/florida/miami`

## Site Architecture

### Service Pillar Pages (4 pages)
- `/accountant`
- `/tax-accountant`
- `/cpa`
- `/bookkeeper`

Each includes:
- H1: {Service} Services
- Service explanation
- Cost ranges
- Who needs this service
- Price Estimator
- Lead Form
- Link to state page

### State Hub Pages (4 pages)
- `/accountant/{state}`
- `/tax-accountant/{state}`
- `/cpa/{state}`
- `/bookkeeper/{state}`

Each includes:
- H1: {Service} in {State} – Costs, Services & Free Quote
- State-specific content
- Cost factors
- Price Estimator
- Lead Form
- Links to service page and future city pages

### City Pages (Template)
- `/{service}/{state}/{city}`

Uses {City} placeholder for future city additions.

## Features

- **Price Estimator**: Calculates estimated monthly costs based on business type, revenue, transactions, payroll, and tax complexity
- **Lead Forms**: Global lead form component on all pages
- **Quote Page**: Dedicated `/get-a-quote` page with full form
- **SEO Optimized**: Proper meta titles, descriptions, and H1/H2 structure
- **Mobile-First**: Responsive design optimized for mobile devices

## Design

- Background: Light beige (#f5f5f0)
- Accent color: Blue (#2563eb)
- Clean, readable typography
- No animations or fancy UI
- Focus on conversion and lead generation

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## Configuration

Edit `lib/config.ts` to change:
- State (currently set to 'florida')
- Service configurations

## Building for Production

```bash
npm run build
npm start
```

## Notes

- City names use placeholders ({City}) and will be added later
- All forms currently log to console - integrate with your CRM/backend
- State is fixed to one state (configurable in `lib/config.ts`)

