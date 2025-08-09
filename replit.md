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

### August 9, 2025 - Module 1.6 Enhanced with Bias Interruption Framework
- **Updated Module 1.6 Content**: Incorporated comprehensive bias interruption framework based on neuroscience and cognitive behavioral insights
  - Changed title to "Bias Interruption—From Neuroscience to Practice"
  - Added Dr. Jennifer Eberhardt's TED talk on disrupting racial bias
  - Included Joan C. Williams' Bias Interrupters Toolkit as additional reading
  - Expanded learning points to include cognitive heuristics, neuroscience insights, and systematic protocols
  - Enhanced activity to design protocols for hiring, student discipline, and resource allocation
  - Added implementation intentions (if-then planning) for automatic bias interruption
- **Updated Educator Spotlight**: Changed to Dr. Kira Hudson Banks
  - Professor of Psychology at Saint Louis University
  - Co-founder of Institute for Healing Justice and Equity
  - Ferguson Commission racial equity consultant
  - Creator of "Raising Equity" podcast and YouTube series
  - Expert in discrimination, racial identity, and intergroup relations
- **Narrative Enhancements**:
  - Integrated neuroscience of bias (amygdala, ACC, prefrontal cortex roles)
  - Added CBT thinking traps as bias recognition tools
  - Included multiple bias dimensions (race, gender, disability, accent, etc.)
  - Provided specific protocol examples (60-second pause, decision trees, noise audits)
  - Emphasized systematic over individual solutions
- **Result**: Module 1.6 now provides evidence-based, practical tools for bias interruption at neural, cognitive, and organizational levels with expert guidance from Dr. Banks

### August 9, 2025 - Table of Contents Navigation Bars
- **Added TOC Bar to Unit Pages**: Added a horizontal navigation bar below the main header showing all 8 modules
  - Shows module titles on desktop, module numbers (e.g., "1.1") on mobile
  - Active module highlighted with darker background
  - Completed modules shown with green check mark and border
  - Click navigation to jump between modules
- **Added TOC Bar to Module Pages**: Added a horizontal navigation bar for section navigation
  - Shows full section names on desktop, abbreviated names on mobile  
  - Active section highlighted with darker background
  - Supports custom phase names for different modules (e.g., Cynefin domains for 1.3, Art of Gathering phases for 1.4)
- **No TOC for Dashboard**: Dashboard uses compass navigation system with unit plates
- **Result**: Improved navigation and orientation for users browsing through content

### August 9, 2025 - Database Cleanup & Optimization
- **Database Optimization**: Reduced from 52 tables to 9 essential tables
- **Tables Removed**: 43 unused tables including achievements, badges, simulations, analytics, etc.
- **Tables Kept**: 
  - `sessions` - Authentication sessions
  - `users` - User accounts
  - `teams` - Team management
  - `team_members` - Team membership
  - `units` - Course units (North, East, South, West)
  - `modules` - Course modules
  - `user_progress` - User progress tracking
  - `team_progress` - Team progress tracking
  - `notes` - User notes
- **Code Cleanup**: 
  - Simplified `schema.ts` from 1100+ lines to ~220 lines
  - Reduced `storage.ts` from 3166 lines to ~700 lines
  - Reduced `routes.ts` from 3147 lines to ~400 lines
- **Result**: Cleaner codebase, faster database operations, reduced maintenance overhead

### August 8, 2025 - Module 1.4 Framework Implementation
- **Added**: Complete Priya Parker "Art of Gathering" framework to Module 1.4
- **Framework Implementation**:
  - Narrative content: 9 comprehensive paragraphs on transformative gatherings
  - Phase names: Specific Purpose, Generous Authority, Never Start with Logistics, Creating Rituals, Transformative Gatherings
  - Phase 1 content: Creating specific, disputable purposes for meetings
  - Core activities: Questions focused on transforming routine gatherings
  - Key concepts: Emphasis on purpose over logistics
- **Educator Spotlight Update**:
  - Art McCoy: Executive Director, Gephardt Institute for Civic and Community Engagement
  - Institution: Washington University in St. Louis
  - Image: Professional photo from Washington University
  - Bio: Focus on civic engagement and community transformation
- **Result**: Module 1.4 now fully implements Priya Parker's framework with Art McCoy as educator spotlight

### August 6, 2025 - Complete Mobile Responsiveness Audit
- **Issue**: Content was cut off on iPhone screens due to fixed sizing and poor responsive design
- **Comprehensive Mobile Fixes**:
  - **Victorian Scrollbar**: Made fully responsive with clamp() functions
    - Arrow controls: 160px → clamp(60px, 12vw, 160px)
    - Scrollbar width: 900px → clamp(200px, 60vw, 900px) 
    - Text size: 22px → clamp(12px, 3vw, 22px)
    - Positioning: Fixed bottom positioning for mobile screens
  - **Unit Pages**: Removed hardcoded margins (1.8in, 1.5in) and made responsive
    - Header height: 160px → clamp(80px, 20vw, 160px)
    - Button sizing and text scaling for mobile
    - Image sizing with responsive clamp functions
    - Flex layouts optimized for small screens
  - **Module Pages**: Applied same responsive fixes as unit pages
    - Section card sizing: responsive width and height
    - Touch-friendly button sizes
  - **Navigation Header**: Completely redesigned for mobile
    - Logo: Shows "ILP" on mobile, full name on desktop
    - Navigation: Icon-only on mobile, labels on larger screens
    - User controls: Responsive sizing and layout
  - **Dashboard**: Mobile-optimized compass layout
    - Compass size: min(90vw, 85vh, 600px) for better mobile fit
    - Plate positioning: Removed fixed inch measurements
    - Touch-friendly sizing for all interactive elements
  - **Global CSS**: Added comprehensive mobile CSS rules
    - Proper box-sizing for all elements
    - Mobile-first responsive design patterns
    - Touch-friendly minimum sizes (44px)
    - Overflow protection for mobile screens
- **Result**: All elements now scale proportionally and fit within viewport on all devices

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