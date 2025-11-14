# STHASI - AI Chat Interface

## Project Overview
STHASI is a modern AI chat interface inspired by T3.chat, built with Next.js 16 and featuring a sleek dark theme with gradient accents. The application provides a complete chat experience with sidebar navigation, conversation history, and advanced input features.

## Tech Stack

### Core Framework
- **Next.js**: 16.0.0 (with Turbopack)
- **React**: 19.2.0
- **TypeScript**: 5.x
- **Node.js**: Latest LTS

### UI & Styling
- **Tailwind CSS**: v4.1.9 (with PostCSS)
- **shadcn/ui**: Component library
- **Radix UI**: Primitive components
  - `@radix-ui/react-avatar`
  - `@radix-ui/react-dropdown-menu`
  - `@radix-ui/react-icons`
- **Lucide React**: Icon library
- **class-variance-authority**: Component variants
- **tailwind-merge**: Class merging utility
- **clsx**: Class name utility

### Development Tools
- **@tailwindcss/postcss**: PostCSS plugin
- **ESLint**: Code linting
- **TypeScript**: Type checking

## Project Structure

```
STHASI/
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Root layout with metadata
│   │   ├── page.tsx             # Main chat page
│   │   ├── loading.tsx          # Loading state
│   │   └── globals.css          # Global styles
│   ├── components/
│   │   ├── sidebar.tsx          # Sidebar with navigation & chat history
│   │   ├── chat-area.tsx        # Main chat area with welcome screen
│   │   └── ui/                  # shadcn/ui components
│   │       ├── avatar.tsx
│   │       ├── button.tsx
│   │       ├── dropdown-menu.tsx
│   │       └── input.tsx
│   ├── lib/
│   │   └── utils.ts             # Utility functions (cn)
│   └── types/
│       └── index.ts             # TypeScript type definitions
├── public/                      # Static assets
├── components.json              # shadcn/ui configuration
├── next.config.js               # Next.js configuration
├── postcss.config.js            # PostCSS configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── tsconfig.json                # TypeScript configuration
└── package.json                 # Dependencies & scripts
```

## Features Implemented

### 1. Sidebar Component (`sidebar.tsx`)
- **STHASI Branding**: Gradient text logo in header
- **New Chat Button**: Gradient background with plus icon
- **Navigation Grid**: 8 quick-access navigation items
  - Drive, Projects, AI Tools, Meetings
  - Notes, TODOs, Work, Personal
  - Each with custom icon and color
- **Search Bar**: Search through conversation threads
- **Chat History**: Organized by date ("Yesterday")
  - Truncated chat titles
  - Hover effects with translation
- **User Profile**: Avatar, name, and account tier
  - Avatar from Dicebear API
  - User: Syed Tahir Hussan
  - Tier: Free
- **Toggle Functionality**: Collapsible sidebar
- **Responsive Icons**: Color-coded with hover animations

### 2. Chat Area Component (`chat-area.tsx`)
- **Welcome Message**: "How can I help you, Syed?"
- **Action Buttons**: 4 category pills
  - Create (blue) - Sparkles icon
  - Explore (purple) - Map pin icon
  - Code (green) - Code icon
  - Learn (orange) - Book icon
- **Suggested Prompts**: 4 pre-defined questions
  - "How does AI work?"
  - "Are black holes real?"
  - "How many Rs are in the word 'strawberry'?"
  - "What is the meaning of life?"
- **Hover States**: Smooth transitions on interaction

### 3. Main Page (`page.tsx`)
- **Layout Management**: Sidebar + Chat Area
- **Input Area**: Advanced message input with features
  - **Model Selector**: Dropdown with multiple AI models
    - Gemini 2.5 Flash (default)
    - GPT-4o
    - Claude 3.5 Sonnet
  - **File Attachment**: Paperclip icon
  - **Image Generation**: Image icon
  - **Web Search Toggle**: Search icon with active state
  - **Voice Input**: Microphone with recording state
  - **Settings Menu**: Gear icon with options
  - **Send Button**: Paper plane icon
- **Theme Toggle**: Dark/Light mode switcher (top right)
- **Feature Indicators**: Visual feedback for active features
  - Web Search badge
  - Recording animation
- **State Management**: React hooks for UI state

### 4. UI Components (shadcn/ui)
- **Button**: Customizable button component
- **Input**: Styled input field
- **Avatar**: User profile image component
- **Dropdown Menu**: Model selector & settings menu

## Color Scheme

### Dark Theme (Default)
- **Background**: 
  - Primary: `slate-950`
  - Secondary: `slate-900`
  - Gradient: `from-slate-900 to-slate-950`
- **Borders**: `slate-800`
- **Text**:
  - Primary: `white`
  - Secondary: `slate-300`
  - Tertiary: `slate-400`
- **Accents**:
  - Primary: `rose-400` to `rose-700` (gradient)
  - Blue: `blue-400/500`
  - Purple: `purple-400`
  - Green: `green-400`
  - Orange: `orange-400`

### Light Theme
- **Background**: `white`, `slate-50`, `slate-100`
- **Borders**: `slate-200`, `slate-300`
- **Text**: `black`, `slate-700`
- **Accents**: Darker variants of dark theme colors

## Configuration Files

### `tsconfig.json`
- **Base URL**: `src`
- **Path Aliases**: `@/*` maps to `src/*`
- **JSX**: `react-jsx` (automatic runtime)
- **Strict Mode**: Enabled

### `postcss.config.js`
- **Plugin**: `@tailwindcss/postcss`

### `components.json` (shadcn/ui)
- **Style**: new-york
- **Base Color**: zinc
- **CSS Variables**: Enabled
- **RSC**: Enabled
- **TypeScript**: Enabled

### `next.config.js`
- Next.js 16 configuration
- Turbopack enabled for fast dev builds

## Scripts

```json
{
  "dev": "next dev",           // Start development server
  "build": "next build",       // Production build
  "start": "next start",       // Start production server
  "lint": "eslint ."           // Run linting
}
```

## Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Install Dependencies
```bash
cd STHASI
npm install --legacy-peer-deps
```

### Run Development Server
```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Build for Production
```bash
npm run build
npm start
```

## Key Dependencies

### Production
- `next`: 16.0.0
- `react`: 19.2.0
- `react-dom`: 19.2.0
- `tailwindcss`: 4.1.9
- `lucide-react`: Icon library
- `@radix-ui/*`: UI primitives
- `class-variance-authority`: Component variants
- `tailwind-merge`: Class merging
- `clsx`: Utility library

### Development
- `typescript`: 5.x
- `@types/react`: 19.x
- `@types/node`: 22.x
- `@tailwindcss/postcss`: 4.1.9
- `eslint`: Linting

## Design Principles

1. **Dark-First Design**: Primary dark theme with light mode support
2. **Gradient Accents**: Rose/pink gradients for primary actions
3. **Smooth Transitions**: Hover effects and state changes
4. **Icon-Rich UI**: Lucide React icons throughout
5. **Responsive Layout**: Mobile-friendly design
6. **Type Safety**: Full TypeScript implementation
7. **Component Modularity**: Reusable shadcn/ui components
8. **Accessibility**: Radix UI primitives ensure a11y

## Implementation Notes

### v0.dev Boilerplate
The project was bootstrapped using a v0.dev chat boilerplate which provided:
- Pre-built chat interface components
- Dark theme styling
- Input area with advanced features
- Sidebar navigation structure
- Responsive layout

### Customizations Made
1. **Branding**: Changed from "T3.chat" to "STHASI"
2. **Logo Styling**: Enhanced gradient text
3. **User Profile**: Updated to "Syed Tahir Hussan"
4. **Path Configuration**: Fixed TypeScript paths
5. **PostCSS Setup**: Updated to Tailwind v4 syntax

## Future Enhancements (Not Yet Implemented)

- [ ] Backend integration with AI models
- [ ] Real conversation management
- [ ] Message persistence
- [ ] User authentication
- [ ] Settings panel
- [ ] Export chat functionality
- [ ] File upload handling
- [ ] Voice input implementation
- [ ] Web search integration
- [ ] Mobile responsive optimization
- [ ] Keyboard shortcuts
- [ ] Thread management (create/delete/rename)

## Development Status

**Current Phase**: UI Complete ✅
**Next Phase**: Backend Integration

All UI components are functional with mock data. The interface successfully replicates the T3.chat design with STHASI branding.

---

**Last Updated**: November 8, 2025
**Version**: 1.0.0
**Status**: Development