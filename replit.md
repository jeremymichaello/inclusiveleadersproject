# The Inclusive Leader's Project

## Overview

The Inclusive Leader's Project is a professional development web application that facilitates collaborative learning through structured educational modules. It integrates individual progress tracking with team-based collaboration, functioning as a comprehensive learning management system for leadership development. The platform is designed as a full-stack solution, featuring a module-based learning structure across four thematic units (North, East, South, West), each offering interactive content and progress tracking.

The business vision is to provide a scalable and accessible platform for professional development, targeting educational institutions and professional organizations. Its market potential lies in offering a unique blend of individual learning and team collaboration, fostering a holistic approach to leadership skills development. The project aims to become a leading resource for inclusive leadership training, emphasizing collaborative growth and practical application.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

The client application is built with React 18 and TypeScript, employing a component-based architecture and Vite for development and production builds. Key choices include:

-   **UI Framework**: shadcn/ui components built on Radix UI for accessibility.
-   **Styling**: Tailwind CSS for utility-first styling with custom themes.
-   **State Management**: TanStack Query (React Query) for server state management.
-   **Routing**: Wouter for lightweight client-side routing.
-   **Form Handling**: React Hook Form with Zod for validation.
-   **Design Approach**: Responsive design with video backgrounds and themed interfaces for learning units, including Victorian book aesthetics, consistent leather textures on banners, and parchment themes with calligraphy styling for unit and module pages. Modules feature horizontal "page-turning" navigation with 3D card effects. Custom quill-themed scrollbars with dynamic animations are used on unit and module pages.

### Backend Architecture

The server is built with Express.js and TypeScript (ESM format), emphasizing type safety and modularity:

-   **API Design**: RESTful API endpoints with consistent error handling.
-   **Authentication**: Replit Auth integration via OpenID Connect with Passport.js strategies.
-   **Session Management**: PostgreSQL-based session storage using connect-pg-simple.
-   **Error Handling**: Centralized error handling with appropriate HTTP status codes.

### Data Storage Solutions

PostgreSQL is the primary database, integrated with Drizzle ORM for type-safe interactions:

-   **Database Provider**: Neon serverless PostgreSQL for cloud hosting.
-   **Schema Management**: Drizzle Kit for migrations and schema synchronization.
-   **Type Safety**: Full TypeScript integration between database schema and application code.
The database schema supports user management, team collaboration, content organization, and progress tracking using JSONB fields.

### Authentication and Authorization

Authentication leverages Replit Auth for:

-   **SSO Integration**: Single sign-on with Google and Microsoft accounts.
-   **Session Persistence**: Secure session management with PostgreSQL.
-   **User Profile Management**: Automatic user creation and synchronization.
-   **Access Control**: Role-based permissions within team contexts, supporting individual learning paths and team-based collaborative learning via invite codes. Authentication is required only when starting a module, allowing public browsing of content.

### Feature Specifications

-   **Navigation**: Landing page accessible without authentication, leading to a dashboard. Authentication prompts appear only when accessing unit landing pages (`/north`, `/east`, `/south`, `/west`).
-   **Landing Page**: Features rotating video backgrounds that cycle on each login, with cross-tab communication for consistency. It is a pure video background display, with all interactive elements removed.
-   **Dashboard**: Features a fixed-position compass interface with dynamic elements (e.g., ILP medallion with coin flip animation).
-   **Theming**: Consistent Victorian book aesthetic, utilizing leather textures, parchment backgrounds, calligraphy-style typography (Playfair Display), and warm color palettes.
-   **Interactive Elements**: Module pages feature horizontal scrolling with section indicators, and custom quill-themed scrollbars with dynamic animations.

## External Dependencies

### Core Framework Dependencies

-   `@neondatabase/serverless`: Serverless PostgreSQL database connectivity.
-   `drizzle-orm`: Type-safe ORM for database operations.
-   `@tanstack/react-query`: Server state management and caching.
-   `@radix-ui/*`: Accessible UI component primitives.
-   `express`: Web server framework.
-   `passport`: Authentication middleware.

### Development and Build Tools

-   `vite`: Frontend build tool and development server.
-   `typescript`: Static type checking.
-   `tailwindcss`: Utility-first CSS framework.

### Authentication Services

-   `Replit Auth`: Primary authentication provider for Google and Microsoft SSO.
-   `OpenID Connect`: Authentication protocol.

### Media and Assets

-   `Cloudinary`: Video and image hosting for educational content.
-   `Google Fonts`: Typography (Playfair Display, Inter).

### UI and Styling

-   `shadcn/ui`: Pre-built component library.
-   `lucide-react`: Icon library.
-   `class-variance-authority`: Component variant management.
-   `tailwind-merge`: Utility class merging.

The application is designed for deployment on Replit's infrastructure, leveraging its integrated database and authentication services.