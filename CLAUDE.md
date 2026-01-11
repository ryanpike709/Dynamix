# CLAUDE.md - Dynamix Commissioning Website

This document provides comprehensive guidance for AI assistants working with the Dynamix Commissioning corporate website codebase.

## Project Overview

**Dynamix Commissioning** is a professional corporate website for a completions and commissioning services company serving the oil & gas, mining, LNG, petrochemical, and renewable energy sectors.

### Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Package Manager**: npm
- **Build Tool**: Turbopack

## Repository Structure

```
/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── layout.tsx          # Root layout with Header/Footer
│   │   ├── page.tsx            # Home page
│   │   ├── globals.css         # Global styles & CSS variables
│   │   ├── about/              # About Us page
│   │   ├── services/           # Services page
│   │   ├── industries/         # Industries page
│   │   ├── technology/         # Technology platform page
│   │   ├── projects/           # Case studies page
│   │   ├── careers/            # Careers page
│   │   ├── contact/            # Contact page (client component)
│   │   └── blog/               # Blog/news page
│   └── components/             # Shared React components
│       ├── Header.tsx          # Navigation header (client component)
│       └── Footer.tsx          # Site footer
├── public/                     # Static assets
├── package.json                # Dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── next.config.ts              # Next.js configuration
├── postcss.config.mjs          # PostCSS configuration
└── eslint.config.mjs           # ESLint configuration
```

## Development Commands

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linting
npm run lint
```

## Key Conventions

### Component Patterns

1. **Server vs Client Components**
   - Most pages are server components (default)
   - Client components (forms, interactivity) use `'use client'` directive
   - Header.tsx and Contact page are client components

2. **File Naming**
   - Pages: `page.tsx` in route directories
   - Components: PascalCase (e.g., `Header.tsx`)
   - Route directories: kebab-case (e.g., `about/`, `case-studies/`)

3. **Component Structure**
   ```tsx
   // For pages with metadata
   import { Metadata } from 'next';

   export const metadata: Metadata = {
     title: 'Page Title',
     description: 'Page description',
   };

   export default function PageName() {
     return ( /* JSX */ );
   }
   ```

### Styling Conventions

1. **CSS Variables** - Defined in `globals.css`:
   ```css
   --primary-blue: #0f4c75     /* Primary brand color */
   --primary-blue-dark: #0b3d5f
   --teal: #1b9aaa             /* Secondary color */
   --accent-orange: #f7931e    /* CTA/accent color */
   --gray-50 to --gray-900     /* Neutral palette */
   ```

2. **Utility Classes** - Custom classes in globals.css:
   - `.gradient-primary` - Primary gradient background
   - `.gradient-hero` - Hero section gradient
   - `.btn-primary` - Orange CTA button
   - `.btn-secondary` - White outline button
   - `.card` - Card component with shadow and hover effect
   - `.section` - Standard section padding

3. **Tailwind Usage**
   - Use CSS variables with `var()`: `bg-[var(--primary-blue)]`
   - Responsive prefixes: `md:`, `lg:` for breakpoints
   - Arbitrary values in brackets: `text-[var(--gray-600)]`

### Data Patterns

- Page data (services, team members, projects) is defined as const arrays within page files
- No external CMS or database integration yet
- Forms submit to console (ready for HubSpot/CRM integration)

## Brand Guidelines

### Colors
- **Primary**: Professional blues (`#0f4c75`) and teals (`#1b9aaa`)
- **Accent**: Orange/amber (`#f7931e`) for CTAs and highlights
- **Neutrals**: Slate gray scale for text and backgrounds

### Tone
- Technical but approachable
- Confident and results-driven
- Safety-focused messaging
- Clean, modern, industrial aesthetic

### Key Messaging
- "From Construction to Operations - Seamless Handover"
- Zero-incident philosophy
- Digital-first approach
- 15+ years experience

## Page Structure

Each page follows a consistent pattern:

1. **Hero Section** - Full-width gradient with headline and description
2. **Content Sections** - Alternating white/gray backgrounds
3. **CTA Section** - Bottom gradient section with call-to-action

## Common Tasks

### Adding a New Page

1. Create directory in `src/app/`:
   ```bash
   mkdir src/app/new-page
   ```

2. Create page.tsx:
   ```tsx
   import { Metadata } from 'next';

   export const metadata: Metadata = {
     title: 'New Page',
     description: 'Description here',
   };

   export default function NewPage() {
     return (
       <div>
         {/* Hero Section */}
         <section className="gradient-hero py-24 md:py-32">
           {/* ... */}
         </section>

         {/* Content sections */}
       </div>
     );
   }
   ```

3. Add navigation link in `Header.tsx`

### Modifying Styles

1. **Global styles**: Edit `src/app/globals.css`
2. **Component-specific**: Use Tailwind classes inline
3. **New utility classes**: Add to globals.css

### Adding Interactive Features

1. Add `'use client'` at top of file
2. Import React hooks: `import { useState } from 'react'`
3. Implement interactivity

## Important Files

| File | Purpose |
|------|---------|
| `src/app/layout.tsx` | Root layout, metadata, Header/Footer |
| `src/app/globals.css` | CSS variables, utilities, animations |
| `src/components/Header.tsx` | Navigation with mobile menu |
| `src/components/Footer.tsx` | Footer with links and social |
| `src/app/page.tsx` | Home page with all sections |
| `src/app/contact/page.tsx` | Contact form (client component) |

## Testing & Quality

### Before Committing
1. Run `npm run build` to verify compilation
2. Run `npm run lint` to check for issues
3. Test responsive behavior at different breakpoints

### Known Patterns
- All pages prerender as static content
- No dynamic routes currently implemented
- Contact form is client-side only (no API route yet)

## Future Enhancements (Not Yet Implemented)

- CRM integration (HubSpot) for lead capture
- Blog CMS integration
- Project detail pages with dynamic routing
- Image optimization with actual photography
- Analytics integration
- Cookie consent banner

## AI Assistant Guidelines

### Do:
- Follow existing patterns when adding features
- Use CSS variables for brand colors
- Maintain consistent section structure
- Keep data co-located with pages
- Use semantic HTML elements
- Ensure responsive design with mobile-first approach

### Don't:
- Change brand colors without explicit request
- Remove existing accessibility features
- Add unnecessary dependencies
- Create separate CSS files (use Tailwind + globals.css)
- Break the existing page layout patterns

### When Making Changes:
1. Read existing similar code first
2. Follow established patterns
3. Run build to verify changes compile
4. Consider mobile responsiveness
5. Maintain consistent spacing and typography

## Contact for Issues

For technical issues or questions about this codebase, refer to:
- Next.js documentation: https://nextjs.org/docs
- Tailwind CSS v4 documentation: https://tailwindcss.com/docs
