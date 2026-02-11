# CLAUDE.md — 1v1 Trainer Attendance App

## Project Overview

A fitness trainer attendance tracking application built with React, TypeScript, and Next.js (App Router). Users can view upcoming 1-on-1 training sessions, log attendance, and review attendance history. Sessions integrate with Google Meet for virtual training.

## Tech Stack

- **Framework:** Next.js (App Router) with React and TypeScript
- **Styling:** Tailwind CSS with CSS custom properties (OKLCH color space)
- **UI Components:** shadcn/ui (48 components) built on Radix UI primitives
- **Forms:** react-hook-form
- **Theming:** next-themes (dark/light mode)
- **Notifications:** sonner (toast library)
- **Icons:** lucide-react
- **Variant Styling:** class-variance-authority (CVA)

## Project Structure

```
/
├── attendance.ts              # Core utility functions (formatDate, formatTime, createAttendanceRecord, showAttendanceToast)
├── attendance 2.ts            # Type definitions (AttendanceRecord, SessionData)
├── session.ts                 # Mock session data (MOCK_SESSION_DATA)
├── globals.css                # Global CSS with design tokens, theme variables, dark mode
├── Guidelines.md              # Design system guidelines template
├── components/
│   ├── AttendanceHistory.tsx   # Displays past attendance records with empty state
│   ├── SessionCard.tsx         # Displays session info, trainer, Google Meet link
│   ├── figma/
│   │   └── ImageWithFallback.tsx  # Image component with error fallback
│   └── ui/                    # shadcn/ui component library (~48 components)
│       ├── button.tsx, card.tsx, dialog.tsx, form.tsx, ...
│       ├── utils.ts           # cn() helper (clsx + tailwind-merge)
│       └── use-mobile.ts      # useIsMobile hook (768px breakpoint)
```

## Key Types

```typescript
// From attendance 2.ts
interface AttendanceRecord {
  id: string;
  date: string;        // Formatted: "Mon, Jan 1, 2024"
  time: string;        // Formatted: "7:00 PM"
  sessionTitle: string;
  trainerName: string;
  status: 'attended';
}

interface SessionData {
  trainerName: string;
  sessionTitle: string;
  sessionTime: string;
  motivationalNote: string;
  meetLink: string;     // Google Meet URL
}
```

## Code Conventions

### Components
- Use functional components with TypeScript interfaces for props
- Mark client-side components with `"use client"` directive (Next.js App Router)
- Use `data-slot` attributes for semantic component identification (e.g., `data-slot="button"`)
- Follow compound component pattern (e.g., Card → CardHeader, CardContent, CardFooter)
- Spread remaining props with `{...props}` for composition flexibility

### Styling
- Use the `cn()` utility from `components/ui/utils.ts` for merging class names (handles Tailwind conflicts)
- Use CVA (`cva()`) for defining component variants (size, color, state)
- Theme via CSS custom properties defined in `globals.css`
- Colors use OKLCH color space
- Mobile breakpoint: 768px (see `use-mobile.ts`)

### Date/Time Formatting
- Dates: `"Mon, Jan 1, 2024"` format via `formatDate()` in `attendance.ts`
- Times: `"7:00 PM"` format via `formatTime()` in `attendance.ts`

### Accessibility
- Include ARIA attributes (aria-invalid, aria-describedby) on interactive elements
- Use semantic HTML and `role` attributes where appropriate
- Support `focus-visible` styles for keyboard navigation
- Provide screen-reader-only text with `sr-only` class

## Design System

- **Base font-size:** 14px
- **Border radius:** 0.625rem (10px), with sm/md/lg/xl variants
- **Font weights:** normal (400), medium (500)
- **Dark mode:** Full support via CSS custom properties and `next-themes`
- **Sidebar:** Dedicated CSS variables for sidebar theming
- **Charts:** 5-color palette defined as CSS variables

## Build & Development

This is an early-stage project. No `package.json`, build config, or test infrastructure is present in the repository yet. When setting these up:

- Use Next.js conventions (`next dev`, `next build`, `next start`)
- Install dependencies: `@radix-ui/*`, `lucide-react`, `sonner`, `react-hook-form`, `next-themes`, `class-variance-authority`, `clsx`, `tailwind-merge`
- Type imports reference `../types/attendance` — a `types/` directory should be created to house shared type definitions

## Known Issues

- `attendance 2.ts` contains type definitions but has a space in the filename — should be renamed (e.g., `types/attendance.ts`)
- Import paths reference `../types/attendance` which doesn't exist yet as a directory
- No `package.json` or build configuration present
- No tests or testing framework configured
