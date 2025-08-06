# Inclusive Leaders Project

## Project Overview
An advanced professional development platform creating an immersive, interactive learning experience with sophisticated user interface design and precise layout management using React.js, Tailwind CSS, and modern web technologies.

## User Preferences
- **Scrolling**: ONLY horizontal Victorian scroller with filigree pen writing animation is allowed throughout the entire website
- **No vertical scrollbars**: All native browser scrollbars and vertical scrolling components must be completely hidden
- **Victorian Theme**: Maintain consistent Victorian styling across all components

## Project Architecture

### Core Technologies
- React.js with responsive component architecture
- Tailwind CSS for adaptive design
- React Query for state management
- Dynamic routing with unit-specific access controls
- Pixel-perfect UI layout system
- Advanced responsive design techniques

### Scrolling System (Critical)
**ONLY ONE TYPE OF SCROLLER IS ALLOWED:**
- `HorizontalVictorianScrollbar` component located at `client/src/components/horizontal-victorian-scrollbar.tsx`
- Features Victorian pen with filigree design that writes calligraphy text as it scrolls
- Shows only on unit pages (`/unit/`, `/north`, `/east`, `/south`, `/west`)
- All other scrolling components have been permanently removed
- All native browser scrollbars are completely hidden via CSS

### Database
- PostgreSQL database with Drizzle ORM
- Schema defined in `shared/schema.ts`
- Storage interface in `server/storage.ts`

### Routing
- Uses wouter for client-side routing
- Unit shortcut routes: `/north`, `/east`, `/south`, `/west`
- Module-specific routes: `/module/:moduleId`
- Protected dashboard routes for authenticated users

## Recent Changes

### August 6, 2025 - Victorian Scrollbar Ultimate Size
- **Enhancement**: Maximized Victorian scrollbar with 160px arrow controls
- **Final Implementation**:
  - Arrow controls are now 160px for ultimate visibility and prominence
  - Scrollbar width extended to 900px for grand visual presence
  - Calligraphy text sized at 22px with 64px line height for the larger scrollbar
  - Enhanced visual effects: deep shadows (12px 24px), increased brightness (1.4) and saturation
  - Hover effects scale arrows to 110% for better interaction feedback
  - Disabled arrows show with 40% opacity and grayscale effect
  - Perfect alignment with 8px spacing between arrows and scrollbar
  - Scrollbar height increased to 16px (h-16) for better proportion
  - Container height increased to h-40 to accommodate the larger arrows
  - Border thickness increased to 4px for the larger design
- **Result**: Massive 160px Victorian arrows with 900px wide scrollbar for maximum visual impact

### December 6, 2024 - Critical Scrollbar Fix
- **Issue**: Multiple conflicting scrollbar implementations were present, violating user requirement
- **Solution**: 
  - Removed all vertical scrollbar components (`victorian-scrollbar.tsx`, `victorian-scrollbar-simple.tsx`, `module-horizontal-scrollbar.tsx`)
  - Restored `HorizontalVictorianScrollbar` to unit pages
  - Updated CSS to hide ALL native browser scrollbars globally
  - Fixed location detection to include shortcut routes (`/north`, `/east`, etc.)
  - Added proper data attributes for scroller navigation
- **Result**: Only the horizontal Victorian scroller with filigree pen is now visible site-wide

## Development Guidelines
- Follow fullstack_js guidelines for component architecture
- Minimize file count by collapsing similar components
- Use Drizzle migrations with `npm run db:push`
- Prefer in-memory storage unless database is specifically requested
- Always validate request bodies with Zod schemas
- Use TanStack Query v5 object form for all queries

## Key Files
- `client/src/components/horizontal-victorian-scrollbar.tsx` - The ONLY allowed scroller
- `client/src/pages/unit.tsx` - Unit pages with horizontal scroller
- `client/src/index.css` - Global CSS with scrollbar hiding rules
- `shared/schema.ts` - Database schema definitions
- `server/storage.ts` - Storage interface and operations

## Notes
- No vertical scrolling is permitted anywhere on the site
- The horizontal Victorian scroller must include the filigree pen writing animation
- All pages must maintain Victorian aesthetic consistency