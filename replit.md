# Resume Builder

## Overview

A React-based resume builder application that guides users through a multi-step wizard to create professional resumes with live preview and PDF export functionality. The application features a comprehensive form system, multiple professional templates, and a modern component-based architecture built on React and TypeScript.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React 18 with TypeScript** for type safety and modern React features including hooks and functional components
- **Multi-step wizard pattern** using centralized state management in the main `ResumeBuilder` component to guide users through seven distinct steps: Personal Details → Experience → Education → Skills → Custom Sections → Template Selection → Preview/Download
- **Form handling** with React Hook Form for robust form state management and Zod validation schemas for type-safe data validation
- **Component library** built on Radix UI primitives with shadcn/ui styling system for consistent, accessible components
- **Client-side routing** using Wouter for lightweight navigation between pages
- **State management** combining React Query for server state caching and local React state for form data persistence

### UI/UX Design System
- **Utility-first CSS** approach using Tailwind CSS with custom design tokens and CSS variables for theming
- **Professional color palette** featuring primary blue (#2563EB), success green (#10B981), and accent orange (#F59E0B) with comprehensive dark/light mode support
- **Typography hierarchy** using Inter (interface), Source Serif Pro (resume content), and Poppins (headings) fonts with consistent scaling
- **Responsive layout system** with mobile-first approach, breakpoint-specific designs, and adaptive split-screen layout (40% form, 60% preview on desktop)
- **Accessibility-focused** components with ARIA labels, keyboard navigation, and semantic HTML structure

### Form and Data Architecture
- **Progressive data collection** through a seven-step wizard with form validation at each step using Zod schemas
- **Dynamic form fields** supporting add/remove functionality for arrays (work experiences, education entries, skills lists)
- **Real-time validation** with immediate user feedback and comprehensive error handling
- **Data persistence** across wizard steps with form state management and local storage capabilities
- **Type-safe data models** with TypeScript interfaces for all form data structures

### Template and Preview System
- **Live preview engine** with real-time updates reflecting form changes instantly
- **Multiple template categories** including Traditional, Modern, Creative, Executive, and ATS-optimized designs
- **Template customization** supporting different color schemes, font families, and layout variations
- **PDF generation** using jsPDF and html2canvas for client-side document export
- **Responsive preview** adapting to different screen sizes and maintaining professional formatting

### Build and Development System
- **Vite** for fast development server with Hot Module Replacement and optimized production builds
- **Express.js backend** with TypeScript support for API endpoints and server-side functionality
- **PostCSS processing** with Tailwind CSS compilation and autoprefixer for cross-browser compatibility
- **ESBuild** for efficient server-side bundling with ES modules support
- **Path aliases** for clean imports (@/, @shared/, @assets/) improving code organization

### Development Tooling
- **Strict TypeScript configuration** with comprehensive type checking and modern ES features
- **Drizzle ORM** setup for future database integration with PostgreSQL support
- **Component examples** in dedicated examples directory for development testing and documentation
- **Hot reloading** in development environment with error overlay for debugging

## External Dependencies

### UI and Styling
- **Radix UI** (@radix-ui/*) - Headless, accessible component primitives for complex UI elements like dialogs, dropdowns, and form controls
- **Tailwind CSS** - Utility-first CSS framework for rapid UI development with design system consistency
- **shadcn/ui** - Pre-built component library providing styled Radix components with professional design
- **class-variance-authority** - Utility for creating component variants and conditional styling
- **Lucide React** - Modern icon library with consistent iconography throughout the application

### Form Management and Validation
- **React Hook Form** - Performant form library with minimal re-renders and comprehensive validation support
- **Zod** - TypeScript-first schema validation for form data and API responses
- **@hookform/resolvers** - Integration between React Hook Form and validation libraries

### State Management and Data Fetching
- **TanStack React Query** (@tanstack/react-query) - Server state management with caching, synchronization, and error handling
- **Wouter** - Lightweight client-side router for single-page application navigation

### PDF Generation and Export
- **jsPDF** - Client-side PDF generation library for resume export functionality
- **html2canvas** - HTML to canvas conversion for high-quality PDF rendering

### Database and Backend (Configured for Future Use)
- **Drizzle ORM** - Type-safe SQL query builder with PostgreSQL dialect support
- **@neondatabase/serverless** - Serverless PostgreSQL driver for database connectivity
- **Express.js** - Web framework for API endpoints and server-side functionality

### Development and Build Tools
- **Vite** - Next-generation frontend build tool with fast HMR and optimized bundling
- **TypeScript** - Static type checking for enhanced developer experience and code reliability
- **ESBuild** - Fast JavaScript bundler for server-side code compilation