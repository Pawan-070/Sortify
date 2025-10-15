# EcoSort - Smart Waste Segregation App

## Overview

EcoSort is an AI-powered waste segregation application that helps users classify waste items into three categories: dry, wet, and recyclable. The app uses smartphone cameras to capture images of waste items and leverages OpenAI's GPT-4 Vision API to provide instant classification results with educational guidance on proper disposal methods.

The application is designed with a mobile-first approach, prioritizing quick decision-making and environmental education through clear visual feedback and consistent user experience patterns.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast HMR and optimized production builds
- Wouter for lightweight client-side routing (no React Router dependency)

**UI Component System**
- Shadcn UI component library (New York style variant) built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Material Design principles adapted for eco-sustainability theme
- Custom color palette: Primary green (142 71% 45%), category-specific colors for instant recognition (orange for dry, brown for wet, blue for recyclable)
- Typography: Inter for UI text, Space Grotesk for headers and category labels
- Full dark mode support with reduced saturation adjustments

**State Management**
- TanStack Query (React Query) v5 for server state management and caching
- React Context for theme management (light/dark mode toggle)
- Local component state for camera and image capture functionality

### Backend Architecture

**Server Framework**
- Express.js with TypeScript running on Node.js
- ESM module system throughout the codebase
- Custom middleware for request logging and error handling

**API Design**
- RESTful endpoints under `/api` prefix
- `/api/classify-waste` - POST endpoint for image classification
- `/api/scans` - GET endpoint for retrieving scan history
- JSON request/response format with proper error status codes

**AI Integration**
- OpenAI GPT-4o-mini vision model for waste classification
- System prompt engineered to classify into three categories with confidence scores
- Structured JSON response format including category, item name, confidence (0-1), and educational description

### Data Storage Solutions

**Current Implementation**
- In-memory storage using Map data structure (`MemStorage` class)
- Interface-based storage abstraction (`IStorage`) for future database migration
- Stores waste scan records with: id (UUID), category, item name, image URL, confidence, description, timestamp

**Database Ready**
- Drizzle ORM configured with PostgreSQL dialect
- Schema defined in `shared/schema.ts` using drizzle-orm/pg-core
- Neon serverless PostgreSQL as the target database (configured but not yet actively used)
- Migration system ready via drizzle-kit

**Data Models**
- `WasteScan` table: id (varchar/UUID primary key), category (text), itemName (text), imageUrl (text), confidence (real), description (text), timestamp (timestamp with default now)
- Zod validation schemas generated from Drizzle schema using drizzle-zod

### Authentication and Authorization

Currently, the application does not implement authentication or authorization mechanisms. All API endpoints are publicly accessible. This is appropriate for the current use case as it's a utility application focused on waste classification without user accounts.

### External Dependencies

**Third-Party APIs**
- OpenAI API (GPT-4o-mini vision model) - Primary AI service for image classification and waste categorization
- Requires `OPENAI_API_KEY` environment variable

**Database Services**
- Neon Serverless PostgreSQL - Cloud PostgreSQL database (configured via `@neondatabase/serverless` package)
- Requires `DATABASE_URL` environment variable
- Connection pooling handled by Neon's serverless driver

**UI Component Libraries**
- Radix UI - Unstyled, accessible component primitives (accordion, dialog, dropdown, popover, tabs, toast, etc.)
- Embla Carousel - Carousel/slider functionality
- CMDK - Command palette component
- React Hook Form with Zod resolvers for form validation
- Lucide React - Icon library

**Development Tools**
- Replit-specific plugins: vite-plugin-runtime-error-modal, vite-plugin-cartographer, vite-plugin-dev-banner
- Google Fonts (Inter, Space Grotesk) loaded via CDN

**Key Design Decisions**
- Chose in-memory storage initially for rapid prototyping with clear migration path to PostgreSQL
- Selected GPT-4o-mini for cost-effective vision API usage while maintaining accuracy
- Implemented camera access with fallback to file upload for device compatibility
- Used Shadcn UI for rapid development of consistent, accessible components
- Structured codebase with shared schema between client and server for type safety