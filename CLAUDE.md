# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` - Start development server (http://localhost:3000)
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Architecture

This is a Next.js 16 project using the App Router with React 19, Tailwind CSS v4, and TypeScript.

### Key Files

- `app/layout.tsx` - Root layout with Geist font configuration
- `app/page.tsx` - Home page component
- `app/globals.css` - Global styles with Tailwind v4 imports and CSS custom properties

### Path Aliases

Use `@/*` to import from the project root (configured in tsconfig.json).

### Styling

Uses Tailwind CSS v4 with CSS-first configuration via `@import "tailwindcss"` in globals.css. Theme customization uses `@theme inline` blocks and CSS custom properties for colors.
