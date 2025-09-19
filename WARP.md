# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview
This is a Turkish business website for Lokidoor Otomasyon, built with Nuxt.js 2. It's a single-page application showcasing industrial automation services, company information, and contact details. The site is deployed as a static site on Netlify.

## Development Commands

### Essential Commands
- `yarn` or `yarn install` - Install dependencies
- `yarn dev` - Start development server (runs on port 3000 by default)
- `yarn build` - Build for production (SSR)
- `yarn generate` - Generate static site for deployment
- `yarn start` - Start production server (after build)

### Environment Setup
1. Create `.env` file from `.env.example` (if it exists)
2. Set `GOOGLE_API_KEY` environment variable for Google Maps integration

## Architecture Overview

### Tech Stack
- **Framework**: Nuxt.js 2.14.12 (Vue.js 2 based)
- **CSS Framework**: Bulma (via nuxt-buefy)
- **Styling**: Sass/SCSS with custom stylesheets
- **Maps**: vue2-google-maps for location display
- **Deployment**: Static site generation for Netlify

### Directory Structure
```
src/
├── components/          # Reusable Vue components
│   ├── navbar.vue      # Main navigation component
│   ├── footer.vue      # Footer component
│   ├── card.vue        # Service highlight cards
│   └── box.vue         # Service gallery boxes
├── layouts/
│   └── default.vue     # Main layout with navbar/footer
├── pages/
│   └── index.vue       # Single-page application content
├── plugins/
│   └── maps.js         # Google Maps configuration
├── stylesheets/
│   ├── root.sass       # Main stylesheet with modern styling
│   └── variables.sass  # Sass variables
└── static/
    └── favicon.ico     # Static assets
```

### Key Architecture Patterns

#### Single Page Application
- All content is in `src/pages/index.vue` as a single-page website
- Navigation uses anchor links to scroll to sections
- Sections: Hero, Why Us, Services, About, Gallery, Contact

#### Component Structure
- **Navbar**: Sticky header with mobile hamburger menu, smooth scrolling navigation
- **Cards**: Gradient cards highlighting company strengths
- **Boxes**: Service gallery with hover effects and images
- **Layout**: Intersection Observer for fade-in animations on scroll

#### Styling Approach
- Custom Sass architecture with modern CSS practices
- Bulma framework for grid system and components
- Responsive design with mobile-first approach
- CSS animations and smooth scrolling behavior
- Glass-morphism effects (backdrop-filter) in navigation

#### Data Management
- Static data defined in component `data()` functions
- No external API calls or complex state management
- Image assets stored in `/images/` directory

### Configuration Files

#### `nuxt.config.js`
- SSR enabled, static target for generation
- Source directory: `./src`
- Buefy module for Bulma components
- Google Maps API key from environment variables
- Custom head configuration for SEO

#### `netlify.toml`
- Build command: `yarn generate`
- Publish directory: `dist`
- Node.js 20 environment

### Google Maps Integration
- Configured in `src/plugins/maps.js`
- Turkish locale (TR) and language
- Requires `GOOGLE_API_KEY` environment variable
- Used for embedded contact map

### Business Context
The website represents Lokidoor Otomasyon, an industrial automation company providing:
- Automatic doors and shutters
- Electrical installations
- Plaster, paint, and tile work
- Plumbing services
- Furniture manufacturing and assembly
- Shelving and stand systems

Content is in Turkish and includes company contact information, service gallery, and embedded Google Maps for their Ankara location.