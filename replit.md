# Overview

This is a full-stack web application for Diversified Electrical Technologies (DET), an electrical contracting company specializing in commercial, industrial, and retail projects. The application serves as a corporate website with job application functionality and includes an admin panel for employee management. Built with React and Express, it features a modern design using shadcn/ui components and integrates with Microsoft Azure for authentication and SendGrid for email notifications.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern component patterns
- **Routing**: Wouter for lightweight client-side routing
- **UI Library**: Extensive use of Radix UI primitives with shadcn/ui component system for consistent, accessible design
- **Styling**: Tailwind CSS with custom theme configuration and CSS variables for design tokens
- **State Management**: TanStack React Query for server state management and caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **API Design**: RESTful API endpoints with structured error handling and request logging
- **File Structure**: Modular design separating routes, services, and utilities

## Database Schema
- **Job Applications Table**: Stores comprehensive applicant information including personal details, education, work eligibility, and references
- **Projects Table**: Contains project portfolio data with categories, descriptions, and completion dates
- **Employees Table**: Manages employee records with Azure AD integration for authentication

## Authentication System
- **Microsoft Azure AD**: MSAL (Microsoft Authentication Library) integration for enterprise authentication
- **Admin Access**: Role-based access control for administrative functions
- **Session Management**: Browser session storage for authentication state

## Build and Deployment
- **Development**: Hot module replacement with Vite dev server
- **Production**: Optimized builds with code splitting and asset optimization
- **Server Bundling**: ESBuild for efficient server-side code bundling

# External Dependencies

## Authentication Services
- **Microsoft Azure AD**: Enterprise authentication and user management
- **Microsoft Graph API**: User directory access and organizational data

## Email Services
- **SendGrid**: Transactional email delivery for application notifications and contact form submissions

## Database
- **PostgreSQL**: Primary database for persistent data storage with connection pooling

## UI and Styling
- **Radix UI**: Accessible component primitives for consistent user interface
- **Tailwind CSS**: Utility-first CSS framework for responsive design
- **Lucide React**: Modern icon library for consistent iconography

## Development Tools
- **TypeScript**: Static type checking for enhanced code reliability
- **Drizzle Kit**: Database schema management and migrations
- **ESBuild**: Fast JavaScript bundler for production builds
- **Vite**: Development server and build tool with hot module replacement