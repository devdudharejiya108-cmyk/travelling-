# Wanderluxe Project Reference

Last updated: 2026-12-18

This document is the authoritative reference for the Wanderluxe website. Update it whenever functionality, requirements, dependencies, routes, content sources, or project structure changes.

## Purpose

Wanderluxe is a responsive luxury-travel landing website. It presents destinations, travel services, photography, traveller testimonials, and a trip-enquiry form in one scrollable React page.

## Technology

| Area | Technology | Project reference |
| --- | --- | --- |
| UI library | React 18.3.1 | [package.json](package.json) |
| Build tool | Vite 5.4.8 | [vite.config.js](vite.config.js), [package.json](package.json) |
| Styling | Tailwind CSS 3.4.14 | [tailwind.config.js](tailwind.config.js), [src/index.css](src/index.css) |
| Entry point | React DOM createRoot | [src/main.jsx](src/main.jsx) |
| Content | JavaScript exports | [src/data/content.js](src/data/content.js) |
| PostCSS | Tailwind CSS and Autoprefixer | [postcss.config.js](postcss.config.js) |

## Run and build

```bash
npm install
npm run dev
npm run build
npm run preview
```

- Development server: Vite
- Production output: `dist/`
- Package dependencies: [package.json](package.json)
- Locked dependencies: [package-lock.json](package-lock.json)

## Project structure

```text
.
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── README.md
├── PROJECT.md
└── src
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    ├── data
    │   └── content.js
    └── components
        ├── Navbar.jsx
        ├── Hero.jsx
        ├── SearchBar.jsx
        ├── Destinations.jsx
        ├── Experiences.jsx
        ├── Gallery.jsx
        ├── Testimonials.jsx
        ├── Contact.jsx
        ├── Footer.jsx
        └── Reveal.jsx
```

## Application composition

[src/main.jsx](src/main.jsx) mounts the React application into `#root` from [index.html](index.html).

[src/App.jsx](src/App.jsx) composes the complete page in this order:

1. [Navbar](src/components/Navbar.jsx)
2. [Hero](src/components/Hero.jsx)
3. [SearchBar](src/components/SearchBar.jsx)
4. [Destinations](src/components/Destinations.jsx)
5. [Experiences](src/components/Experiences.jsx)
6. [Gallery](src/components/Gallery.jsx)
7. [Testimonials](src/components/Testimonials.jsx)
8. [Contact](src/components/Contact.jsx)
9. [Footer](src/components/Footer.jsx)

The application uses section anchor links rather than a router. Route and navigation requirements should be documented here before introducing a routing library.

## Feature reference

### Brand metadata

The document title and SEO description are defined in [index.html](index.html).

- Google Fonts are loaded for Inter and Playfair Display.
- The root element is `#root`.
- The page title is “Wanderluxe | Luxury Travel Experiences”.

### Navigation

Implemented in [src/components/Navbar.jsx](src/components/Navbar.jsx).

- Fixed to the top of the viewport.
- Becomes a semi-transparent ivory navigation bar after scrolling 40 pixels.
- Includes desktop and mobile layouts.
- Provides anchor navigation to Destinations, Experiences, Gallery, Stories, and Contact.
- Includes a “Plan My Trip” call-to-action.
- Mobile menu state closes after selecting a link.

**Reference:** [src/components/Navbar.jsx](src/components/Navbar.jsx)

### Hero

Implemented in [src/components/Hero.jsx](src/components/Hero.jsx).

- Uses the full viewport height with a 640-pixel minimum height.
- Rotates through hero slides every 6.5 seconds.
- Automatically cycles through [src/data/content.js](src/data/content.js) slide data.
- Allows manual selection using slide indicators.
- Includes the main headline and two anchor actions:
  - Explore Destinations
  - Plan My Trip
- Applies a dark gradient overlay over the active image.
- Shows the current destination name and caption.
- Uses the `slowzoom` Tailwind animation.

**Reference:** [src/components/Hero.jsx](src/components/Hero.jsx), [src/data/content.js](src/data/content.js), [tailwind.config.js](tailwind.config.js)

### Search interface

Implemented in [src/components/SearchBar.jsx](src/components/SearchBar.jsx).

- Tabs: Flights, Hotels, and Packages.
- Packages is selected by default.
- Fields: destination, check-in, check-out, and guests.
- Guest count has a minimum value of 1.
- Positioned as an overlapping card below the hero.
- Form submission is currently prevented from performing network or navigation actions.

**Current limitation:** This interface does not run a real search and does not send or persist entered values.

**Reference:** [src/components/SearchBar.jsx](src/components/SearchBar.jsx)

### Destinations

Implemented in [src/components/Destinations.jsx](src/components/Destinations.jsx).

- Destination data is read from [src/data/content.js](src/data/content.js).
- Categories: All, Islands, Mountains, Culture, City, and Coastal.
- All destinations are shown by default.
- Selecting a category filters the destination cards.
- Cards display:
  - Image
  - Category
  - Rating
  - Country
  - Name
  - Trip duration
  - Starting price
- Images are lazy-loaded.
- Cards lift and images zoom on hover.
- Destination content uses `Reveal` entrance animations.

**Reference:** [src/components/Destinations.jsx](src/components/Destinations.jsx), [src/data/content.js](src/data/content.js), [src/components/Reveal.jsx](src/components/Reveal.jsx)

### Experiences

Implemented in [src/components/Experiences.jsx](src/components/Experiences.jsx).

- Dark navy feature section.
- Displays four services from [src/data/content.js](src/data/content.js):
  - Private Villas
  - Curated Itineraries
  - Seamless Journeys
  - Authentic Encounters
- Displays four company statistics:
  - 12k+ Happy Travellers
  - 85 Countries
  - 15 Years of Craft
  - 4.9 Average Rating
- Uses staggered reveal animations.

**Reference:** [src/components/Experiences.jsx](src/components/Experiences.jsx), [src/data/content.js](src/data/content.js)

### Gallery

Implemented in [src/components/Gallery.jsx](src/components/Gallery.jsx).

- Uses six gallery entries from [src/data/content.js](src/data/content.js).
- Responsive masonry-style grid.
- Selected items span two rows.
- Images are lazy-loaded.
- Images zoom on hover.
- Uses staggered reveal animations.

**Reference:** [src/components/Gallery.jsx](src/components/Gallery.jsx), [src/data/content.js](src/data/content.js)

### Testimonials

Implemented in [src/components/Testimonials.jsx](src/components/Testimonials.jsx).

- Rotates testimonial content every 7 seconds.
- Allows manual testimonial selection.
- Displays quote, traveller name, trip role, and avatar.
- Uses lazy loading through the browser for no special loading configuration.

**Reference:** [src/components/Testimonials.jsx](src/components/Testimonials.jsx), [src/data/content.js](src/data/content.js)

### Contact

Implemented in [src/components/Contact.jsx](src/components/Contact.jsx).

- Full-width background travel image.
- Displays email, phone, and office locations.
- Requires:
  - Full name
  - Email address
  - Dream destination
- Includes an optional trip-details textarea.
- Replaces the form with a thank-you confirmation after client-side submission.
- The confirmation does not indicate successful delivery to a server.

**Current limitation:** The form has no API, email provider, validation service, or persistent storage.

**Reference:** [src/components/Contact.jsx](src/components/Contact.jsx)

### Footer

Implemented in [src/components/Footer.jsx](src/components/Footer.jsx).

- Displays the Wanderluxe wordmark.
- Generates the copyright year dynamically.
- Displays Instagram, Facebook, and YouTube labels.
- Social links currently use `#home`; replace them with real URLs when available.

**Reference:** [src/components/Footer.jsx](src/components/Footer.jsx)

### Scroll reveal behavior

Implemented in [src/components/Reveal.jsx](src/components/Reveal.jsx) and [src/index.css](src/index.css).

- Uses `IntersectionObserver`.
- Reveals elements when 12% of the element is visible.
- Unobserves each element after it enters the viewport.
- Supports an optional stagger delay.
- Animates opacity and vertical position.

**Reference:** [src/components/Reveal.jsx](src/components/Reveal.jsx), [src/index.css](src/index.css)

## Design system

### Tailwind theme

Defined in [tailwind.config.js](tailwind.config.js).

| Token | Purpose |
| --- | --- |
| `ivory` | Primary light page background |
| `cream` | Secondary light section background |
| `navy` | Primary brand and text color |
| `navy-light` | Secondary navy tone |
| `navy-dark` | Hero/footer overlay tone |
| `gold` | Primary accent |
| `gold-light` | Bright accent and hover-compatible copy |
| `gold-dark` | Eyebrow and warm accent |
| `terracotta` | Country and warm detail text |

Global typography and utility classes are in [src/index.css](src/index.css):

- `container-x`
- `eyebrow`
- `heading`
- `btn-gold`
- `btn-ghost`

Typography:

- Serif: Playfair Display, Georgia
- Sans-serif: Inter, system UI, sans-serif

### Responsive behavior

- Primary container: 5/8/10 Tailwind padding breakpoints.
- Destination grid: 1, 2, or 3 columns.
- Experience grid: 1, 2, or 4 columns.
- Gallery grid: 2 columns on mobile and 3 columns from the `md` breakpoint.
- Contact section: single-column mobile and 2-column desktop layout.
- Navigation switches to a mobile menu below the `lg` breakpoint.

**References:** [tailwind.config.js](tailwind.config.js), [src/index.css](src/index.css), [src/components/Navbar.jsx](src/components/Navbar.jsx)

## Content editing

Edit site content and image sources in [src/data/content.js](src/data/content.js).

Exports:

- `heroSlides`
- `destinations`
- `filters`
- `experiences`
- `gallery`
- `testimonials`
- `stats`

Unsplash images are created with the local `img()` helper using the Unsplash image CDN.

**Requirements for content updates:**

1. Update [src/data/content.js](src/data/content.js) as the source of truth.
2. Update this document when a feature, data shape, export, category, or requirement changes.
3. Verify image dimensions and loading behavior.
4. Update [README.md](README.md) only for setup-level changes.
5. Run `npm run build` before completing the change.

## External assets and dependencies

- Unsplash image URLs are used throughout the site.
- Google Fonts are loaded through [index.html](index.html).
- No API keys or environment variables are currently required.
- No backend or database is currently included.
- The `.env` file is not required by the current implementation.

**References:** [src/data/content.js](src/data/content.js), [src/components/Contact.jsx](src/components/Contact.jsx), [index.html](index.html), [.gitignore](.gitignore)

## Accessibility requirements

Maintain the following behavior for future updates:

- Icon-only controls must have descriptive `aria-label` values.
- Form controls must have labels or associated accessible names.
- Images must include meaningful alt text, or an empty alt attribute when decorative.
- Interactive elements must remain keyboard accessible.
- Text and controls must maintain readable contrast.
- The mobile menu button must expose a clear accessible name.
- Section navigation targets must remain valid.

**References:** [src/components/Navbar.jsx](src/components/Navbar.jsx), [src/components/Hero.jsx](src/components/Hero.jsx), [src/components/Testimonials.jsx](src/components/Testimonials.jsx), [src/components/SearchBar.jsx](src/components/SearchBar.jsx), [src/components/Contact.jsx](src/components/Contact.jsx)

## Current known limitations

| Limitation | Impact | Reference |
| --- | --- | --- |
| Search form is not connected to results | Search fields do not perform a booking or flight search | [src/components/SearchBar.jsx](src/components/SearchBar.jsx) |
| Contact form is client-only | Enquiries are not delivered or stored | [src/components/Contact.jsx](src/components/Contact.jsx) |
| No destination detail pages | Cards do not link to detail views | [src/components/Destinations.jsx](src/components/Destinations.jsx) |
| Social links are placeholders | Social links do not open external profiles | [src/components/Footer.jsx](src/components/Footer.jsx) |
| No backend or API | Dynamic data, authentication, bookings, and persistence are unavailable | [src/App.jsx](src/App.jsx) |
| No automated tests | Feature behavior is not covered by a test suite | [package.json](package.json) |

## Requirements and change policy

Whenever the project changes, apply all relevant updates:

- Update the implementation.
- Update [PROJECT.md](PROJECT.md).
- Update [README.md](README.md) for setup or top-level usage changes.
- Update [src/data/content.js](src/data/content.js) for repeatable site content.
- Update [tailwind.config.js](tailwind.config.js) or [src/index.css](src/index.css) for global design changes.
- Update this feature table and the known-limitations table when status changes.
- Add or update automated tests when test tooling is introduced.
- Run the smallest relevant validation and finish with `npm run build`.

## Change checklist

Before completing a project update:

- [ ] Requirements are reflected in the implementation.
- [ ] No unrelated files or behavior were changed.
- [ ] Every new feature or changed behavior is referenced in [PROJECT.md](PROJECT.md).
- [ ] Removed features are removed from this document.
- [ ] New dependencies are documented in [package.json](package.json) and [package-lock.json](package-lock.json).
- [ ] New routes or navigation targets are documented.
- [ ] New API contracts or environment variables are documented.
- [ ] Accessibility was reviewed.
- [ ] Responsive layouts were checked.
- [ ] `npm run build` succeeds.
