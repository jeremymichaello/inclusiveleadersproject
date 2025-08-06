# The Inclusive Leader's Project

## Overview

The Inclusive Leader's Project is a professional development web application designed to facilitate collaborative learning through structured educational modules. The platform combines individual progress tracking with team-based collaboration, providing a comprehensive learning management system for leadership development.

The application is built as a full-stack solution using React with TypeScript for the frontend, Express.js for the backend, and PostgreSQL for data persistence. It features a module-based learning structure organized into four thematic units (North, East, South, West), each containing multiple educational modules with interactive content, progress tracking, and team collaboration features.

## Recent Changes

### August 6, 2025
- **Rotating Video Backgrounds**: Implemented video rotation system for landing page that changes each time user logs in
  - Added three rotating background videos (original, forest, star shine)
  - Videos cycle through sequence on each successful login event
  - System tracks login events and stores current video index in localStorage
  - Added cross-tab communication for consistent video rotation
  - Included development test panel to verify rotation functionality

- **Authentication Restricted to Unit Pages**: Modified auth flow so create account prompts only appear on unit landing pages
  - Landing page now accessible without authentication for preview  
  - Module pages allow public browsing without authentication requirements
  - Create account/login prompts only trigger when accessing unit landing pages (/north, /east, /south, /west)
  - Users can preview all content before being asked to create accounts
  - Maintains seamless preview experience across landing and module pages
  - Removed login/signup buttons from landing page and module pages per user requirement

- **Leather Texture Top Banners**: Applied consistent leather texture styling to unit and module page headers
  - Added leather texture background to unit landing page top banners
  - Applied same texture to module page title headers
  - Matches dashboard's layered leather texture effect with gradient overlays
  - Maintains Victorian book aesthetic across all navigation pages
  - Uses imported leather texture asset with proper transparency and visual depth

- **Horizontal Scrolling Module Pages**: Implemented page-turning navigation within individual modules
  - Created ModuleHorizontalScrollbar component with Victorian styling and pen cursor
  - Restructured modules with horizontal sections: Overview, Learning Objectives, Content, Activities, Reflection, Completion
  - Added 3D card effects and smooth page-turning animations matching unit pages
  - Section indicators show current position and allow direct navigation
  - Maintains parchment background and consistent design language
  - Module content now navigates horizontally like unit landing pages
- **Replit Authentication Integration**: Switched to Replit's built-in OAuth system for real Google authentication
  - Uses Replit's secure OAuth page that handles actual Google/Microsoft sign-in
  - Maintains custom branded modal that shows before redirecting to Replit auth
  - Beautiful loading overlay with parchment theme during authentication
  - Proper session management with PostgreSQL-based session storage
  - Logout button added to unit pages with user profile display
  - Authentication works across all four units with single sign-on
  - **Result**: Real Google OAuth authentication with secure session management

- **Unified Authentication System**: Implemented complete auth system across all four unit pages
  - PostgreSQL database integration for user progress tracking  
  - Authentication required only when starting modules, browsing remains public
  - Protected API endpoints with proper middleware (isAuthenticated)
  - User progress queries only run when authenticated to prevent errors
  - All four units (North, East, South, West) share same auth system and database
  - Fixed server errors with proper authentication middleware on team routes
  - **Result**: Single sign-on works across entire application with seamless experience

### August 5, 2025
- **Module and Unit Pages - Parchment Theme**: Added beautiful parchment background with calligraphy styling
  - Applied parchment background image to all Unit and Module landing pages
  - Implemented elegant calligraphy-style typography using Playfair Display serif font
  - Color scheme: Deep brown (#5D2E0F) for headings, saddle brown (#8B4513) for text
  - Semi-transparent cream overlays (rgba(255, 248, 230, 0.7-0.9)) for readability
  - Decorative borders and shadow effects for authentic manuscript appearance
  - Module cards feature warm color palette with ivory backgrounds
  - All text styled with serif fonts and appropriate letter spacing for calligraphy effect
  - **Important**: Main dashboard and landing page styling remain unchanged

- **Interactive Victorian Scrollbar**: Implemented elegant quill-themed scrollbar with movement animations
  - Custom Victorian-styled scrollbar with authentic quill feather design
  - Dynamic quill movement based on scroll direction (tilts down when scrolling down, up when scrolling up)
  - Ink squirt effect when scrolling down - pen releases ink drops that fade out
  - Ink drops along the scrollbar track showing scroll history
  - Golden glow effects and smooth animations using cubic-bezier transitions
  - Clickable scrollbar track for direct navigation to specific scroll positions
  - Keyboard navigation support (Arrow keys, Home, End)
  - Accessibility features with proper ARIA labels and screen reader support
  - **Only visible on unit landing pages and module pages** (excluded from all other pages)
  - Removed percentage display for cleaner aesthetic

- **Scrollable Page Layout**: Made all pages scrollable except main landing and dashboard
  - Added `overflow-auto` to all unit, module, analytics, and feature pages
  - Landing page and dashboard remain fixed layout as requested
  - Ensures proper content accessibility on all screen sizes
  - Maintains responsive design across all devices

- **Compass Element Fine-Tuning**: Made final positioning adjustments
  - West plate: Moved down additional 0.1 inches for visual balance
  - East plate: Moved down additional 0.1 inches to match west plate
  - All other elements maintain their locked positions
  - Positions remain fixed with responsive scaling only

- **Simplified Landing Page**: Removed all interactive elements and navigation from landing page at user request
  - Removed all compass rose nameplate images and navigation buttons
  - Removed all directional unit links (North, East, South, West)
  - Removed video control buttons and accessibility controls
  - Updated video background to use new video file: Video_Generated_Link_Provided_wzxb4f_1754405250778.mp4
  - Maintained accessibility features with screen reader support
  - Landing page now serves as a pure video background display

- **Removed Share and Notification Features**: Eliminated social media sharing functionality and notification system from the application at user request
  - Removed Share button and Social Media Share component from bottom navigation
  - Removed Notifications button and notification panel from dashboard
  - Removed push notification handlers from service worker
  - Removed leadership canvas sharing API endpoint and storage method
  - Cleaned up notification-related types and schema references
  - Updated delivery methods in time capsules to exclude 'notification' option

- **Modified Authentication Flow**: Changed authentication to occur at module level instead of landing page
  - Users can now browse modules without authentication
  - Authentication is required only when starting a module
  - Added ModuleAuthModal component for in-module authentication
  - Updated routing to allow unauthenticated access to unit and module pages
  - Modified Unit and Module pages to handle both authenticated and unauthenticated states
  - Added "Explore Modules" button to landing page for browsing without login

- **Fixed Dashboard Compass Positioning**: Established locked positioning for all compass elements
  - Compass star: Moved down 0.5 inches from original position
  - ILP medallion: Moved down 0.5 inches, increased to double size (2x), added coin flip animation every 45 seconds
  - West plate: Moved 1 inch to the left from original position
  - East plate: Moved 1 inch to the right from original position
  - North plate: Final position after adjustments
  - South plate: Moved up 1 inch from original position
  - **CRITICAL**: All positions are now locked and must never be moved - only responsive scaling allowed
  - Elements maintain golden glow effects and responsive sizing across all devices

- **Removed Title Images**: Eliminated "Inclusive", "Leaders", and "Project" text images from dashboard
  - Removed entire title section to focus on compass interface
  - Compass now has more visual prominence and space
  - Maintained all compass functionality and positioning

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

The client application is built using **React 18** with **TypeScript** and follows a component-based architecture. The application uses **Vite** as the build tool for fast development and optimized production builds. Key architectural decisions include:

- **UI Framework**: Utilizes **shadcn/ui** components built on top of **Radix UI** primitives for accessibility and customization
- **Styling**: **Tailwind CSS** for utility-first styling with custom theme variables for consistent branding
- **State Management**: **TanStack Query (React Query)** for server state management and caching
- **Routing**: **Wouter** for lightweight client-side routing
- **Form Handling**: **React Hook Form** with **Zod** for validation

The frontend follows a page-based structure with reusable components, implementing a responsive design with video backgrounds and themed interfaces for different learning units.

### Backend Architecture

The server is built using **Express.js** with **TypeScript** in ESM format. The architecture emphasizes type safety and modular organization:

- **API Design**: RESTful API endpoints with consistent error handling and response formatting
- **Authentication**: **Replit Auth** integration using OpenID Connect with **Passport.js** strategies
- **Session Management**: PostgreSQL-based session storage using **connect-pg-simple**
- **Request Logging**: Custom middleware for API request logging and performance monitoring
- **Error Handling**: Centralized error handling with proper HTTP status codes and user-friendly messages

### Data Storage Solutions

The application uses **PostgreSQL** as the primary database with **Drizzle ORM** for type-safe database interactions:

- **Database Provider**: **Neon** serverless PostgreSQL for scalable cloud hosting
- **Schema Management**: **Drizzle Kit** for migrations and schema synchronization
- **Connection Pooling**: Neon serverless connection pooling for efficient database access
- **Type Safety**: Full TypeScript integration between database schema and application code

The database schema supports user management, team collaboration, learning content organization, and detailed progress tracking with JSONB fields for flexible data storage.

### Authentication and Authorization

Authentication is handled through **Replit Auth** which provides:

- **SSO Integration**: Single sign-on with Google and Microsoft accounts
- **Session Persistence**: Secure session management with PostgreSQL storage
- **User Profile Management**: Automatic user creation and profile synchronization
- **Team-based Access Control**: Role-based permissions within team contexts

The system supports both individual learning paths and team-based collaborative learning with invite code functionality.

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connectivity
- **drizzle-orm**: Type-safe ORM for database operations
- **@tanstack/react-query**: Server state management and caching
- **@radix-ui/***: Accessible UI component primitives
- **express**: Web server framework
- **passport**: Authentication middleware

### Development and Build Tools
- **vite**: Frontend build tool and development server
- **typescript**: Static type checking
- **tailwindcss**: Utility-first CSS framework
- **esbuild**: Backend bundling for production

### Authentication Services
- **Replit Auth**: Primary authentication provider
- **OpenID Connect**: Authentication protocol implementation

### Media and Assets
- **Cloudinary**: Video and image hosting for educational content
- **Google Fonts**: Typography (Playfair Display, Inter)

### UI and Styling
- **shadcn/ui**: Pre-built component library
- **lucide-react**: Icon library
- **class-variance-authority**: Component variant management
- **tailwind-merge**: Utility class merging

The application is designed to run on Replit's infrastructure with automatic provisioning of database and authentication services, making it easily deployable and scalable for educational institutions and professional development organizations.