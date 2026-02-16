# Flatiron Real Estate

A modern real estate website built with Next.js, featuring a comprehensive design system and reusable component architecture.

## Tech Stack

- **Next.js 16** - React framework with App Router
- **React 19** - UI library
- **TypeScript 5** - Type safety
- **Tailwind CSS 4** - Utility-first styling with design tokens
- **Lucide React** - Icon library

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Available Routes

### Main Pages
- `/` - Homepage
- `/company` - Company/About page
- `/privacy-policy` - Privacy Policy

### Product Pages
- `/products/fix-and-flips` - Fix & Flip loans
- `/products/rental-loans` - Rental Loans
- `/products/stabilized-bridge` - Stabilized Bridge loans

### Partner Pages
- `/partners/real-estate-agents` - Real Estate Agents
- `/partners/brokers` - Brokers
- `/partners/investors` - Investors

### Utility Pages
- `/typography-test` - Typography testing utility

## Project Structure

```
/app
  /components
    /shared              # Reusable components
    *.tsx                # Page sections
  /products              # Product pages
  page.tsx               # Home page
  globals.css            # Design tokens and global styles
/public                  # Static assets
```

## Design System

The project uses a semantic design token system for consistent styling across all components.

### Color Tokens

- `text-primary-blue` / `bg-primary-blue` - Brand colors
- `text-neutral-black` / `bg-neutral-black` - Text and backgrounds
- `text-neutral-gray-{100-900}` / `bg-neutral-gray-{100-900}` - Gray scale
- `bg-navy-{800-950}` - Navy backgrounds
- `bg-off-white` - Subtle backgrounds

### Typography

- `text-display-{xl|lg|md}` - Display headings (48px - 72px)
- `text-heading-{xl|lg|md|sm}` - Section headings (20px - 36px)
- `text-body-{lg|md}` - Body text (16px - 18px)
- `text-eyebrow` - Labels and tags

## Components

### Container

Provides consistent max-width and horizontal padding.

```tsx
import Container from "@/app/components/shared/Container";

<Container>
  {/* Your content */}
</Container>
```

### Section

Provides consistent vertical spacing and optional backgrounds.

```tsx
import Section from "@/app/components/shared/Section";

<Section paddingY="lg" background="off-white">
  <Container>
    {/* Your content */}
  </Container>
</Section>
```

## Design Reference

**Figma**: [Flatiron Web Design](https://www.figma.com/design/ch5p2vDLgV4Ilz0JyLg1lF/Flatiron-Web?node-id=456-1239&m=dev)

## License

All rights reserved.
