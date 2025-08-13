# Overview

TuneMatch is an AI-powered music recommendation web application that provides personalized song suggestions based on user personality traits. The application combines a fun personality quiz with OpenAI-powered music recommendations, presenting users with curated YouTube music links that match their unique personality profile.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for fast development and building
- **UI Library**: shadcn/ui components built on Radix UI primitives for accessibility and consistency
- **Styling**: Tailwind CSS with custom CSS variables for theming and responsive design
- **Routing**: Wouter for lightweight client-side routing with three main pages (welcome, quiz, results)
- **State Management**: React hooks for local state and TanStack Query for server state management
- **Form Handling**: Custom quiz hook managing question progression and answer collection

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints for quiz questions and music recommendations
- **Error Handling**: Centralized error middleware with proper HTTP status codes
- **Request Validation**: Zod schema validation for type-safe API requests

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon serverless database for scalable PostgreSQL hosting
- **Schema**: User management schema with extensible design for future features
- **Migrations**: Drizzle Kit for database schema management and migrations

## Authentication and Authorization
- **Current State**: Basic user schema prepared but not actively implemented in the quiz flow
- **Session Management**: PostgreSQL session store configured for future authentication needs
- **Security**: Environment variable based configuration for API keys and database credentials

## External Service Integrations
- **AI Service**: OpenRouter API integration for generating music recommendations using GPT-4o-mini
- **Music Platform**: YouTube integration for music link generation and playback
- **Validation**: Zod schemas ensure type safety between frontend and backend data exchange
- **Error Handling**: Comprehensive error boundaries and user feedback for external service failures

## Development and Deployment
- **Monorepo Structure**: Shared types and utilities between client and server
- **Build System**: Vite for frontend bundling and esbuild for backend compilation
- **Development Tools**: Hot module replacement, TypeScript checking, and Replit integration
- **Path Resolution**: Centralized alias configuration for clean import paths across the application