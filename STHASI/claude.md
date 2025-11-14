# STHASI - Complete Project Documentation & Architecture Guide

**Version:** 2.2
**Last Updated:** November 13, 2025
**Status:** Development (MVP Phase - 82% Complete)
**Project Type:** AI-Powered Productivity Suite

---

## 📋 Table of Contents

1. [Executive Summary](#executive-summary)
2. [Project Architecture](#project-architecture)
3. [Technology Stack](#technology-stack)
4. [Feature Map - Complete Overview](#feature-map---complete-overview)
5. [Component Documentation](#component-documentation)
6. [Implementation Details](#implementation-details)
7. [Mock Data Structure](#mock-data-structure)
8. [UI/UX Analysis](#uiux-analysis)
9. [Data Flow & State Management](#data-flow--state-management)
10. [Backend Integration Points](#backend-integration-points)
11. [Missing Features & Todo List](#missing-features--todo-list)
12. [Development Guidelines](#development-guidelines)

---

## 📖 Executive Summary

### What is STHASI?

**STHASI** is an advanced, AI-powered productivity suite that combines three powerful applications into a single, unified platform:

1. **AI Chat Interface** - Multi-model conversational AI with advanced features
2. **Drive** - Complete cloud file management system (Dropbox-inspired)
3. **Projects** - Comprehensive project management platform

### Project Goals

- Provide a **modern, intuitive interface** for AI interactions
- Offer **complete file management** with collaboration features
- Enable **powerful project management** with AI assistance
- Maintain **100% type safety** with TypeScript
- Ensure **responsive design** across all devices
- Support **dark/light themes** throughout

### Current Status

| Feature Area | Progress | Status |
|--------------|----------|--------|
| **Core Infrastructure** | 100% | ✅ Complete |
| **AI Chat Interface** | 95% | ✅ Nearly Complete |
| **Drive Feature** | 100% | ✅ Complete |
| **Projects Feature** | 82% | 🚧 In Progress |
| **Backend Integration** | 5% | 🚧 In Progress |
| **Mobile Optimization** | 40% | 🚧 In Progress |

---

## 🏗️ Project Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      STHASI Platform                        │
├─────────────────────────────────────────────────────────────┤
│  Next.js 16 App Router (React 19 + TypeScript)            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐     │
│  │   AI Chat    │  │    Drive     │  │   Projects   │     │
│  │  Interface   │  │  Management  │  │  Management  │     │
│  └──────────────┘  └──────────────┘  └──────────────┘     │
│                                                              │
├─────────────────────────────────────────────────────────────┤
│           State Management (React Context API)              │
├─────────────────────────────────────────────────────────────┤
│           shadcn/ui Components + Radix UI Primitives        │
├─────────────────────────────────────────────────────────────┤
│           Tailwind CSS v4 + Dark Mode Support               │
└─────────────────────────────────────────────────────────────┘
```

### Directory Structure

```
STHASI/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout with fonts, analytics
│   │   ├── page.tsx                # Main app (view switching logic)
│   │   ├── loading.tsx             # Loading state
│   │   └── globals.css             # Global styles & Tailwind config
│   │
│   ├── components/
│   │   ├── ui/                     # 25+ shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── input.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── dropdown-menu.tsx
│   │   │   └── ... (22+ more)
│   │   │
│   │   ├── drive/                  # 56 Drive components
│   │   │   ├── file-grid.tsx
│   │   │   ├── file-upload.tsx
│   │   │   ├── file-preview.tsx
│   │   │   ├── share-dialog.tsx
│   │   │   ├── drive-analytics.tsx
│   │   │   └── ... (51+ more)
│   │   │
│   │   ├── projects/               # 10 Project components
│   │   │   ├── projects-dashboard.tsx
│   │   │   ├── kanban-board.tsx
│   │   │   ├── task-card.tsx
│   │   │   └── ... (7+ more)
│   │   │
│   │   ├── sidebar.tsx             # Main navigation sidebar
│   │   ├── chat-area.tsx           # Welcome screen
│   │   ├── chat-conversation.tsx   # Message display
│   │   ├── prompt-input.tsx        # Enhanced input area
│   │   ├── model-selector.tsx      # Model picker
│   │   ├── drive-panel.tsx         # Drive main wrapper
│   │   ├── projects-panel.tsx      # Projects main wrapper
│   │   └── ... (15+ more)
│   │
│   ├── contexts/
│   │   ├── drive-context.tsx       # Drive state management
│   │   └── projects-context.tsx    # Projects state management
│   │
│   ├── types/
│   │   ├── index.ts                # Legacy types
│   │   ├── chat.ts                 # Chat message types
│   │   ├── drive.ts                # Drive file types (40+ interfaces)
│   │   └── projects.ts             # Project types (40+ interfaces)
│   │
│   ├── lib/
│   │   ├── utils.ts                # Utility functions (cn)
│   │   ├── mock-data.ts            # Chat mock data
│   │   ├── mock-drive-data.ts      # Drive mock data (12 files, 6 folders)
│   │   ├── mock-projects-data.ts   # Projects mock data (5 projects, 8 members)
│   │   └── drive-utils.ts          # Drive utility functions
│   │
│   └── hooks/
│       ├── use-drive-shortcuts.ts  # Keyboard shortcuts for Drive
│       └── use-drag-drop.ts        # Drag & drop functionality
│
├── public/                         # Static assets
├── components.json                 # shadcn/ui configuration
├── next.config.js                  # Next.js 16 config
├── postcss.config.js               # PostCSS config (Tailwind v4)
├── tailwind.config.ts              # Tailwind CSS configuration
├── tsconfig.json                   # TypeScript configuration
└── package.json                    # Dependencies & scripts
```

### Application Flow

```
User Opens App
    ↓
Root Layout Loaded (layout.tsx)
    ↓
Main Page Component (page.tsx)
    ↓
Providers Initialized
    ├── ProjectsProvider (wraps everything)
    └── DriveProvider (wraps everything)
    ↓
Sidebar Rendered (sidebar.tsx)
    ↓
View Mode Switch (chat | drive | projects)
    ├── Chat Mode → ChatArea/ChatConversation + PromptInput
    ├── Drive Mode → DriveMainArea (56 components)
    └── Projects Mode → ProjectsPanel (10 components)
```

---

## 🛠️ Technology Stack

### Core Framework
- **Next.js**: 16.0.0 (App Router with Turbopack)
- **React**: 19.2.0
- **TypeScript**: 5.x
- **Node.js**: Latest LTS

### UI & Styling
- **Tailwind CSS**: v4.1.9 (PostCSS plugin)
- **shadcn/ui**: Component library (25+ components)
- **Radix UI**: Primitive components (40+ packages)
  - `@radix-ui/react-avatar`
  - `@radix-ui/react-dialog`
  - `@radix-ui/react-dropdown-menu`
  - `@radix-ui/react-tooltip`
  - `@radix-ui/react-checkbox`
  - ... (35+ more)
- **Lucide React**: Icon library (v0.454.0)
- **class-variance-authority**: Component variants
- **tailwind-merge**: Class merging utility
- **clsx**: Class name utility

### AI & Chat
- **ai**: Vercel AI SDK (v5.0.89)
- **@ai-sdk/openai**: OpenAI provider (v2.0.64)
- **@ai-sdk/ui-utils**: UI utilities (v1.2.11)
- **nanoid**: Unique ID generation (v5.1.6)
- **react-markdown**: Markdown rendering (v10.1.0)

### Notifications & UI Enhancements
- **sonner**: Toast notifications (v1.7.4)
- **next-themes**: Theme management (v0.4.6)
- **react-day-picker**: Date picker (v9.8.0)
- **react-hook-form**: Form management (v7.60.0)
- **zod**: Schema validation (v3.25.76)

### Data Visualization
- **recharts**: Chart library (v2.15.4)
- **react-window**: Virtual scrolling (v2.2.3)

### Analytics
- **@vercel/analytics**: Analytics tracking (v1.3.1)

### Development Tools
- **@tailwindcss/postcss**: PostCSS plugin (v4.1.17)
- **ESLint**: Code linting
- **TypeScript**: Type checking (v5)
- **@types/react**: React type definitions (v19)
- **@types/node**: Node.js type definitions (v22)

---

## 🗺️ Feature Map - Complete Overview

### 1️⃣ AI Chat Interface (95% Complete)

#### ✅ Implemented Features

**Core Chat Functionality**
- ✅ Multi-model support (Gemini 2.5 Flash, GPT-4o, Claude 3.5 Sonnet, Llama 3.2)
- ✅ Model selector dropdown with icons
- ✅ Message input with Enter key support
- ✅ Send button with loading states
- ✅ Message streaming (word-by-word animation)
- ✅ User/assistant message bubbles
- ✅ Message versioning system
- ✅ Conversation branches
- ✅ Message editing with version history
- ✅ Message regeneration with different models
- ✅ Copy message content
- ✅ Theme toggle (dark/light mode)

**Advanced Features**
- ✅ Sources/citations display
- ✅ Reasoning/thinking process display
- ✅ Tool execution display (MCP tools)
- ✅ Web search toggle (UI ready)
- ✅ Voice input toggle (UI ready)
- ✅ File attachment button (UI ready)
- ✅ Image generation button (UI ready)
- ✅ Settings menu
- ✅ Chat history in sidebar
- ✅ Welcome screen with suggestions
- ✅ Action category buttons (Create, Explore, Code, Learn)
- ✅ Pre-defined suggestion prompts

**UI/UX Polish**
- ✅ Smooth animations and transitions
- ✅ Loading states and indicators
- ✅ Responsive design
- ✅ Keyboard shortcuts
- ✅ Hover effects
- ✅ Visual feedback for active features

#### ❌ Missing Features (5% Remaining)

**Backend Integration**
- ❌ Real AI API integration (OpenAI, Anthropic, Google)
- ❌ Streaming response from actual API
- ❌ Function calling implementation
- ❌ File upload handling
- ❌ Web search integration (Tavily, Perplexity)
- ❌ Voice input recording & transcription
- ❌ Image generation API integration

**Persistence & Storage**
- ❌ Chat history persistence (database)
- ❌ Conversation saving/loading
- ❌ Export chat functionality
- ❌ Share conversation links
- ❌ User authentication

---

### 2️⃣ Drive Feature (100% Complete)

#### ✅ Implemented Features (All 20 Todos Complete)

**Core File Management**
- ✅ File upload (drag-and-drop + file picker)
- ✅ Folder creation and navigation
- ✅ File/folder renaming
- ✅ File/folder deletion
- ✅ File download
- ✅ File moving between folders
- ✅ Star/favorite files
- ✅ Batch operations (multi-select)
- ✅ File sorting (name, date, size, type)
- ✅ File filtering (type, size, date)

**Views & Navigation**
- ✅ Grid view with thumbnails
- ✅ List view with details
- ✅ Folder tree sidebar
- ✅ Breadcrumb navigation
- ✅ Filter tabs (All, Recents, Starred, Shared)
- ✅ Quick actions bar
- ✅ Recent files widget
- ✅ Suggested files display

**Search & Discovery**
- ✅ Full-text search
- ✅ Advanced filters (type, size, date)
- ✅ Saved searches
- ✅ Recent search history
- ✅ Search within folders

**File Preview**
- ✅ Image preview with full-screen
- ✅ Video player with controls
- ✅ Audio player
- ✅ Code syntax highlighting
- ✅ PDF preview (placeholder)
- ✅ Navigation between files (arrow keys)
- ✅ Preview actions (share, star, download)

**Sharing & Collaboration**
- ✅ Share dialog with permissions
- ✅ Public link generation
- ✅ Permission levels (view, comment, edit)
- ✅ Expiration dates
- ✅ Password protection
- ✅ Email invitations
- ✅ Copy link to clipboard
- ✅ Sharing status badges (Only you, Shared, Public)

**Storage Management**
- ✅ Storage quota visualization
- ✅ Storage breakdown by file type
- ✅ Compact storage meter
- ✅ Low storage warnings
- ✅ Storage insights dashboard
- ✅ Duplicate file detection
- ✅ Largest files identification
- ✅ Old file cleanup suggestions

**Analytics**
- ✅ Storage growth chart (line)
- ✅ File type distribution (pie)
- ✅ Upload trends (bar)
- ✅ Most accessed files
- ✅ Unused files warnings
- ✅ Activity timeline

**UX Enhancements**
- ✅ Hover quick actions on files
- ✅ Empty states with helpful tips
- ✅ Toast notifications
- ✅ Keyboard shortcuts (17 shortcuts)
- ✅ Keyboard shortcuts help dialog
- ✅ Tooltips with shortcut hints
- ✅ Activity timeline with user tracking
- ✅ Templates & quick create menu
- ✅ File count badges on folders

**56 Components Created:**
1. file-grid.tsx
2. file-list.tsx
3. file-upload.tsx
4. file-preview.tsx
5. file-actions.tsx
6. share-dialog.tsx
7. storage-quota.tsx
8. folder-tree.tsx
9. batch-operations.tsx
10. drive-search.tsx
11. recent-files.tsx
12. drive-analytics.tsx
13. keyboard-shortcuts-info.tsx
14. breadcrumb-nav.tsx
15. saved-searches.tsx
16. storage-insights.tsx
17. recent-searches-dropdown.tsx
18. empty-state.tsx
19. activity-timeline.tsx
20. template-create-menu.tsx
21. quick-actions.tsx
22. suggested-files.tsx
23. filter-tabs.tsx
24. compact-storage-meter.tsx
25. drive-navigation.tsx
26. create-folder-dialog.tsx
27. create-document-dialog.tsx
28. create-menu.tsx
29. upload-menu.tsx
30. modify-menu.tsx
31. selection-toolbar.tsx
32. duplicate-warning-dialog.tsx
33. virtualized-file-grid.tsx
34. edit-file-dialog.tsx
35. annotate-file-dialog.tsx
36. file-comparison-dialog.tsx
37. file-comments-panel.tsx
38. comment-thread.tsx
39. mention-input.tsx
40. multi-share-dialog.tsx
41. batch-share-dialog.tsx
42. file-request-dialog.tsx
43. sign-file-dialog.tsx
44. transfer-copy-dialog.tsx
45. web-shortcut-dialog.tsx
46. google-drive-import-dialog.tsx
47. get-app-dialog.tsx
48. folder-upload.tsx
49. conflict-resolver.tsx
50. sync-status.tsx
51. offline-indicator.tsx
52. active-users-indicator.tsx
53. user-cursors.tsx
54. mobile-file-grid.tsx
55. mobile-bottom-sheet.tsx
56. swipeable-file-card.tsx

#### 💡 Suggested Advanced Improvements

**Real-time Collaboration**
- ⭐ Live cursor tracking
- ⭐ Presence indicators
- ⭐ Real-time file editing
- ⭐ Conflict resolution
- ⭐ WebSocket integration

**Mobile Optimization**
- ⭐ Touch gestures (swipe, pinch)
- ⭐ Mobile-optimized layouts
- ⭐ Camera integration
- ⭐ Offline mode with sync
- ⭐ Push notifications

**Advanced Features**
- ⭐ File versioning with history
- ⭐ Trash/recycle bin
- ⭐ File annotations
- ⭐ Side-by-side comparison
- ⭐ Drag-and-drop file movement
- ⭐ Virtual scrolling (1000+ files)
- ⭐ Right-click context menus
- ⭐ Duplicate detection on upload

**Integrations**
- ⭐ Google Drive import/export
- ⭐ Dropbox sync
- ⭐ OneDrive integration
- ⭐ AWS S3 backend
- ⭐ Image thumbnails generation

---

### 3️⃣ Projects Feature (75% Complete)

#### ✅ Implemented Features (Phase 1 - 85%)

**Core Infrastructure (100%)**
- ✅ Complete TypeScript type system (40+ interfaces)
- ✅ Mock data for 5 sample projects
- ✅ Mock data for 8 team members
- ✅ Mock data for 12+ tasks
- ✅ State management with React Context
- ✅ 45+ action functions (CRUD + Subtasks + Comments + Expenses + Files + Dependencies)

**UI Components (100%)**
- ✅ Projects sidebar navigation
- ✅ Projects main area
- ✅ Projects dashboard with metrics
- ✅ List view (sortable table)
- ✅ Grid view (card-based)
- ✅ Kanban board (drag-and-drop)
- ✅ Project details page (tabbed)
- ✅ Create project wizard (4 steps)
- ✅ Task card component
- ✅ Task detail dialog

**Dashboard Features**
- ✅ AI insights banner
- ✅ 4 key metric cards
- ✅ Budget utilization tracking
- ✅ Team member overview
- ✅ Completion rate visualization
- ✅ Recent projects list
- ✅ Project health overview

**Task Management (95%)**
- ✅ Task creation and display
- ✅ Task status (7 statuses)
- ✅ Task priority (Low, Medium, High, Urgent)
- ✅ Task assignments
- ✅ Task dependencies (full visualization with critical path)
- ✅ Time tracking (complete widget with timer & logs)
- ✅ Subtasks (fully implemented with nested UI, progress rollup, reordering)
- ❌ Task templates
- ❌ Task automation
- ❌ Recurring tasks
- ❌ Workload balancing

**Project Templates**
- ✅ Website Redesign template
- ✅ Mobile App Development template
- ✅ Marketing Campaign template
- ✅ Product Launch template
- ✅ Research Project template
- ✅ Infrastructure Upgrade template

#### 🚧 Remaining Features (25% to implement)

**Views (87.5%)**
- ✅ Dashboard view
- ✅ List view
- ✅ Grid view
- ✅ Kanban board view
- ✅ Gantt chart view (interactive with zoom & milestones)
- ✅ Calendar view (monthly grid with drag-drop)
- ✅ Timeline view (vertical chronological)

**Collaboration (85%)**
- ✅ Comment count display
- ✅ Activity timeline (basic)
- ✅ Comment threads (nested replies with reactions)
- ✅ @mentions (autocomplete for team members)
- ✅ Rich text input with formatting
- ✅ Reaction emojis (8 types)
- ✅ Edit/delete comments
- ✅ CommentSystem wrapper component integrated
- ✅ Full comment CRUD in context (addComment, updateComment, deleteComment, addReaction, removeReaction)
- ❌ Real-time collaborative editing
- ❌ Integrated chat
- ❌ Live notifications
- ❌ Video conferencing
- ❌ Screen sharing

**File Management (75%)**
- ✅ Attachment count display
- ✅ File upload (drag-and-drop)
- ✅ File browser with search
- ✅ File type summaries
- ✅ Link to Drive integration
- ✅ Download/delete actions
- ✅ Full file CRUD in context (attachFile, updateFile, removeFile, getProjectFiles, getTaskFiles)
- ✅ ProjectDocument type extended with taskId support
- ❌ File preview
- ❌ Version control
- ❌ Document search

**Analytics & Reporting (40%)**
- ✅ Basic project metrics
- ✅ Project health indicators
- ✅ Budget tracking (complete dashboard with categories)
- ✅ Expense analytics (totals, approved, pending)
- ✅ Time tracking analytics (estimated vs actual)
- ❌ Burndown charts
- ❌ Custom KPI tracking
- ❌ Resource allocation visualization
- ❌ Team performance analytics
- ❌ Export functionality

**Financial Tracking (85%)**
- ✅ Budget dashboard (full overview with alerts)
- ✅ Expense tracking UI (form, approval workflow, history)
- ✅ Budget by category (breakdown with progress bars)
- ✅ Budget utilization tracking
- ✅ Over-budget warnings
- ✅ Full expense CRUD in context (addExpense, updateExpense, deleteExpense, approveExpense, rejectExpense)
- ✅ Automatic budget updates on expense approval
- ❌ Invoice generation
- ❌ Budget forecasting
- ❌ Profitability analysis

**AI Features (8%)**
- ✅ AI insights display (mock data)
- ❌ Smart project planning
- ❌ Risk prediction
- ❌ Resource optimization
- ❌ Automated task breakdown
- ❌ Intelligent scheduling
- ❌ Sentiment analysis
- ❌ AI co-pilot
- ❌ AI meeting assistant
- ❌ Natural language project creation

**Client Portal (0%)**
- ❌ Branded client access
- ❌ Selective visibility
- ❌ Progress reports
- ❌ Approval workflows
- ❌ Feedback collection

**Automation & Workflows (0%)**
- ❌ Workflow builder UI
- ❌ Automation rules
- ❌ If-this-then-that logic
- ❌ Email automation
- ❌ Status change triggers

**Integrations (0%)**
- ❌ GitHub/GitLab integration
- ❌ Slack/Teams integration
- ❌ Calendar sync
- ❌ CRM integration
- ❌ API endpoints

**Quality Assurance (0%)**
- ❌ Review workflows
- ❌ Checklist templates
- ❌ Quality gates
- ❌ Approval chains
- ❌ Audit trails

**Knowledge Base (0%)**
- ❌ Project wiki
- ❌ Lessons learned repository
- ❌ Best practices library
- ❌ Searchable history
- ❌ Onboarding guides

**Mobile Features (0%)**
- ❌ Offline mode
- ❌ Voice task creation
- ❌ Push notifications
- ❌ Mobile time tracking
- ❌ GPS check-ins

---

#### 🎯 Next Steps - Implementation Roadmap

**Phase 1: Complete Core Task Management (Target: 75% → 85%)** ✅ COMPLETED Nov 13, 2025

1. **Subtasks Management Integration** (Priority: HIGH) ✅ DONE
   - ✅ Enhanced `task-detail-dialog.tsx` to display subtasks
   - ✅ Added subtask creation UI with nested task form
   - ✅ Implemented progress rollup (parent task % = avg of subtask %)
   - ✅ Added drag-to-reorder UI (ready for library integration)
   - ✅ Added expand/collapse functionality
   - ✅ Updated `projects-context.tsx` with:
     - ✅ `addSubtask(taskId, subtask)`
     - ✅ `updateSubtask(taskId, subtaskId, updates)`
     - ✅ `deleteSubtask(taskId, subtaskId)`
     - ✅ `reorderSubtasks(taskId, subtaskIds)`
     - ✅ `getSubtasks(taskId)`
   
2. **Time Tracking Integration into Task UI** (Priority: HIGH) ✅ DONE
   - ✅ Integrated `TimeTrackingWidget` into `task-detail-dialog.tsx`
   - ✅ Added time tracking section in task details tab
   - ✅ Display time spent info on `task-card.tsx` (compact mode)
   - ✅ Added quick timer start/stop functionality
   - ✅ Show overbudget warnings with red indicators
   - ✅ Manual time entry support

3. **Enhanced Projects Context Methods** (Priority: HIGH) ✅ DONE
   - ✅ Added comment methods:
     - ✅ `addComment(projectId, taskId, comment)`
     - ✅ `updateComment(commentId, updates)`
     - ✅ `deleteComment(commentId)`
     - ✅ `addReaction(commentId, emoji, userId)`
     - ✅ `removeReaction(commentId, emoji, userId)`
   - ✅ Added expense methods:
     - ✅ `addExpense(projectId, expense)`
     - ✅ `approveExpense(expenseId)`
     - ✅ `rejectExpense(expenseId, reason)`
     - ✅ `updateExpense(expenseId, updates)`
     - ✅ `deleteExpense(expenseId)`
     - ✅ `getProjectExpenses(projectId)`
   - ✅ Added file methods:
     - ✅ `attachFile(projectId, taskId, file)`
     - ✅ `removeFile(fileId)`
     - ✅ `updateFile(fileId, updates)`
     - ✅ `getProjectFiles(projectId)`
     - ✅ `getTaskFiles(taskId)`
   - ✅ Added dependency methods:
     - ✅ `addDependency(taskId, dependsOnTaskId)`
     - ✅ `removeDependency(taskId, dependsOnTaskId)`
     - ✅ `getDependencies(taskId)`
     - ✅ `getBlockedTasks(taskId)`

4. **Comment System Integration** (Priority: MEDIUM) ✅ DONE
   - ✅ Created `comment-system.tsx` wrapper component
   - ✅ Integrated into task detail dialog (Activity tab)
   - ✅ Full comment threading with nested replies
   - ✅ Reaction emojis support (8 types)
   - ✅ @mention functionality via MentionInput
   - ✅ Edit/delete capabilities for authors
   - ✅ Real-time comment count updates

5. **Technical Fixes** ✅ DONE
   - ✅ Fixed TypeScript errors in `folder-tree.tsx`
   - ✅ Fixed `virtualized-file-grid.tsx` import issues
   - ✅ Extended `ProjectDocument` interface with `taskId` field
   - ✅ Build passes successfully

**Phase 2: Advanced Features (Target: 85% → 95%)**

5. **Real-time Collaboration** (Priority: MEDIUM)
   - Implement WebSocket connection
   - Add presence indicators (who's viewing)
   - Live cursor positions
   - Collaborative editing locks
   - Real-time updates for task changes
   - Notification system for mentions/assignments

6. **Advanced Analytics** (Priority: MEDIUM)
   - Burndown chart component
   - Velocity tracking (story points per sprint)
   - Team performance dashboard
   - Resource allocation heatmap
   - Time tracking reports
   - Budget vs actual reports
   - Export to PDF/CSV

7. **Task Templates & Automation** (Priority: LOW)
   - Task template library
   - Template creation wizard
   - Recurring task scheduler
   - Automation rules builder
   - Status change triggers
   - Auto-assignment rules

8. **File Management Enhancements** (Priority: LOW)
   - File preview in modal
   - Version history tracking
   - Full-text search in documents
   - Thumbnail generation
   - Drag-and-drop from desktop

**Phase 3: Backend Integration (Target: 95% → 100%)**

9. **API Integration**
   - Replace mock data with API calls
   - Implement proper authentication
   - Add error handling and retries
   - Add optimistic updates
   - Implement data caching
   - Add offline support

10. **Database Schema**
   - Design PostgreSQL/MongoDB schema
   - Create migration scripts
   - Set up indexes for performance
   - Implement full-text search
   - Add audit logging

**Quick Wins (Can implement anytime):**
- ✨ Keyboard shortcuts for task actions (Ctrl+N for new task, etc.)
- ✨ Dark mode refinements for new components
- ✨ Loading skeletons for async operations
- ✨ Empty state illustrations
- ✨ Onboarding tour for new users
- ✨ Tooltips for all action buttons
- ✨ Accessibility improvements (ARIA labels, keyboard nav)
- ✨ Mobile responsive layout fixes
- ✨ Print-friendly project reports
- ✨ Drag-and-drop task reordering in list view

**Technical Debt to Address:**
- ✅ Fixed DriveFile type mismatch (folder-tree.tsx null vs undefined)
- ✅ Fixed virtualized-file-grid.tsx react-window import
- ✅ Extended ProjectDocument type with taskId field
- 🔧 Add proper TypeScript types for all component props
- 🔧 Implement error boundaries for all major sections
- 🔧 Add unit tests for context methods
- 🔧 Add integration tests for critical flows
- 🔧 Optimize render performance (React.memo, useMemo)
- 🔧 Code splitting for better bundle size
- 🔧 Remove unused dependencies

#### 💡 Suggested Advanced Improvements

**AI-Powered Enhancements**
- ⭐ Automated sprint planning
- ⭐ Smart task prioritization
- ⭐ Risk prediction with ML
- ⭐ Resource optimization algorithms
- ⭐ Burnout detection
- ⭐ Meeting summarization

**Advanced Project Management**
- ⭐ Critical path analysis
- ⭐ Multi-project portfolio view
- ⭐ Capacity planning
- ⭐ What-if scenario modeling
- ⭐ Project comparison reports
- ⭐ Executive dashboards

**Enterprise Features**
- ⭐ Role-based access control (RBAC)
- ⭐ Single sign-on (SSO)
- ⭐ Audit logs
- ⭐ Compliance reporting
- ⭐ API rate limiting
- ⭐ White-label branding

---

## 📦 Component Documentation

### Core Application Components

#### 1. `page.tsx` - Main Application
**Location:** `src/app/page.tsx`
**Purpose:** Main entry point orchestrating the entire application

**Key Features:**
- View mode switching (chat, drive, projects)
- Theme management (dark/light)
- Sidebar toggle
- Provider wrappers (ProjectsProvider, DriveProvider)
- Message state management
- Streaming logic
- Message editing and branching

**State Management:**
```typescript
- viewMode: "chat" | "drive" | "projects"
- theme: "light" | "dark"
- sidebarOpen: boolean
- message: string
- messages: ChatMessage[]
- status: ChatStatus
- webSearchEnabled: boolean
- isRecording: boolean
- selectedModel: string
- branches: ConversationBranch[]
- editingMessage: { messageKey, versionId, content, from } | null
```

**Key Functions:**
- `toggleTheme()` - Switch between dark/light mode
- `handleVoiceInput()` - Toggle recording state
- `streamResponse()` - Word-by-word streaming animation
- `addUserMessage()` - Add user message and trigger response
- `handleSend()` - Send message handler
- `handleBranch()` - Create conversation branch
- `handleRegenerate()` - Regenerate assistant response
- `handleEdit()` - Open edit dialog
- `handleSaveEdit()` - Save edited message

---

#### 2. `sidebar.tsx` - Navigation Sidebar
**Location:** `src/components/sidebar.tsx`
**Purpose:** Main navigation hub for the entire application

**Features:**
- STHASI branding header
- New Chat button
- Quick Access grid (10 items)
  - Drive (toggles to/from Drive view)
  - Projects (toggles to/from Projects view)
  - AI Tools, Email, Meetings, Schedule, Notes, TODOs, Work, Personal
- Search threads input (chat mode only)
- Dynamic content area:
  - Chat history in chat mode
  - Drive navigation in drive mode
- Theme toggle
- User profile footer
- Sidebar collapse button

**Props:**
```typescript
interface SidebarProps {
  onToggleSidebar?: () => void
  onOpenDrive?: () => void
  onOpenProjects?: () => void
  onNewChat?: () => void
  viewMode?: "chat" | "drive" | "projects"
  theme?: "light" | "dark"
  onToggleTheme?: () => void
}
```

**Visual States:**
- Active item highlighting (Drive/Projects)
- Expanded/collapsed Quick Access
- Hover animations on nav items

---

#### 3. `chat-conversation.tsx` - Message Display
**Location:** `src/components/chat-conversation.tsx`
**Purpose:** Display all chat messages with advanced features

**Features:**
- User/assistant message bubbles
- Message streaming animation
- Message version selector
- Sources/citations display
- Reasoning/thinking display
- Tool execution display
- Copy message button
- Branch conversation button
- Regenerate response button
- Edit message button
- Model selection for regeneration
- Auto-scroll to bottom

**Props:**
```typescript
interface ChatConversationProps {
  messages: ChatMessage[]
  isStreaming: boolean
  onCopy: (content: string) => void
  onBranch: (messageKey: string, model?: string) => void
  onRegenerate: (messageKey: string, model?: string) => void
  onEdit: (messageKey: string, versionId: string) => void
  availableModels: { id: string; name: string }[]
}
```

---

#### 4. `prompt-input.tsx` - Enhanced Input Area
**Location:** `src/components/prompt-input.tsx`
**Purpose:** Advanced message input with multiple features

**Features:**
- Auto-resizing textarea
- Model selector dropdown
- File attachment button
- Image generation button
- Web search toggle (with active indicator)
- Voice input toggle (with recording state)
- Settings menu
- Send button
- Enter key support
- Loading/disabled states

**Props:**
```typescript
interface PromptInputProps {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  disabled?: boolean
  webSearchEnabled: boolean
  onWebSearchToggle: () => void
  isRecording: boolean
  onVoiceToggle: () => void
  selectedModel: string
  onModelChange: (model: string) => void
}
```

---

### Drive Components (56 Total)

#### Key Drive Components

**1. `drive-panel.tsx` - Main Drive Wrapper**
- 3-column layout
- Quick actions bar
- Suggested files
- Filter tabs
- Left sidebar (folders, storage)
- Center content area (files)
- Right sidebar (recent files)
- Compact storage meter

**2. `file-grid.tsx` - Grid View**
- Responsive grid (2-4 columns)
- File/folder cards with thumbnails
- Hover quick actions (preview, share, download)
- Sharing status badges
- File type icons
- Progress indicators
- Multi-select support
- Empty states

**3. `file-upload.tsx` - Upload Component**
- Drag-and-drop zone
- File picker
- Progress tracking
- Validation (size, type)
- Multiple file support
- Toast notifications
- Cancel upload

**4. `file-preview.tsx` - Preview Modal**
- Full-screen modal
- Image viewer
- Video player
- Audio player
- Code syntax highlighting
- PDF preview (placeholder)
- Navigate between files
- Quick actions (share, star, download)

**5. `share-dialog.tsx` - Sharing Configuration**
- Public link toggle
- Permission levels (view, comment, edit)
- Expiration dates (1, 7, 30, 90 days)
- Password protection
- Download settings
- Comment settings
- Email invitations
- Copy link button

**6. `drive-analytics.tsx` - Analytics Dashboard**
- Storage growth chart (line)
- File type distribution (pie)
- Upload trends (bar)
- Most accessed files
- Unused files warnings
- Storage breakdown

**7. `keyboard-shortcuts-info.tsx` - Help Dialog**
- Complete shortcut list (17 shortcuts)
- Categorized by function
- Visual key representations
- Search functionality

**New Components Added (November 2025):**
11. time-tracking-widget.tsx - Complete time tracking with timer & logs
12. mention-input.tsx - Rich text input with @mentions and #task refs
13. comment-thread.tsx - Nested comments with reactions
14. expense-tracker.tsx - Expense management with approval workflow
15. budget-tab.tsx - Budget dashboard with category breakdown
16. gantt-chart-view.tsx - Interactive Gantt chart with zoom
17. calendar-view.tsx - Monthly calendar with task display
18. timeline-view.tsx - Vertical chronological timeline
19. task-dependencies-graph.tsx - Dependency visualization with critical path
20. project-files-tab.tsx - File management with Drive integration
21. comment-system.tsx - Comment system wrapper with threading ✨ NEW (Nov 13)

**Total Components:** 21 (10 original + 11 new)

**Additional Components:** (39 more - see directory structure above)

---

### Projects Components (10 Total)

#### Key Projects Components

**1. `projects-panel.tsx` - Main Wrapper**
- Simple wrapper integrating sidebar and main area

**2. `projects-sidebar-nav.tsx` - Navigation**
- Search projects
- View switcher (8 views)
- Collapsible sections:
  - Favorites
  - Recent
  - Active
  - Archived
- Project items with status indicators

**3. `projects-dashboard.tsx` - Dashboard**
- AI insights banner
- 4 key metrics cards
- Budget utilization
- Team member overview
- Completion rate
- Recent projects
- Active projects
- Project health overview

**4. `projects-list.tsx` - List View**
- Sortable table (8 columns)
- Project details
- Team avatars
- Timeline info
- Dropdown actions
- Responsive design

**5. `projects-grid.tsx` - Grid View**
- Card-based layout (2-4 columns)
- Progress tracking
- Stats display
- Team avatars
- Health badges
- Timeline/budget info

**6. `kanban-board.tsx` - Kanban View**
- Drag-and-drop columns
- Customizable workflows
- Task cards with:
  - Priority
  - Tags
  - Progress
  - Assignees
  - Due dates
- Overdue indicators

**7. `project-details.tsx` - Details Page**
- Comprehensive overview
- 6 tabs:
  - Overview
  - Tasks
  - Milestones
  - Team
  - Budget
  - Activity
- AI insights
- Key metrics
- Team members
- Milestones tracker
- Activity timeline

**8. `create-project-dialog.tsx` - Creation Wizard**
- 4-step wizard:
  1. Template selection (6 templates)
  2. Project details (name, description, dates, priority, visibility)
  3. Team member selection
  4. Settings configuration
- Progress stepper
- Validation at each step

**9. `task-card.tsx` - Task Display**
- Priority indicators
- Status badges (7 statuses)
- Progress bar
- Assignee avatars
- Due dates
- Overdue warnings
- Comment/attachment counts
- Compact/full view modes

**10. `task-detail-dialog.tsx` - Task Details**
- Editable information
- Status/priority management
- Assignee management
- Time tracking
- Tags/labels
- 4 tabs:
  - Details
  - Activity
  - Subtasks
  - Attachments
- Reporter info
- Description editing

---

## 💾 Implementation Details

### State Management Architecture

#### 1. Chat State (Local Component State)
**Location:** `src/app/page.tsx`

**State Variables:**
```typescript
const [messages, setMessages] = useState<ChatMessage[]>([])
const [status, setStatus] = useState<ChatStatus>("ready")
const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null)
const [selectedModel, setSelectedModel] = useState("gemini-2.5-flash")
const [branches, setBranches] = useState<ConversationBranch[]>([])
const [currentBranchId, setCurrentBranchId] = useState<string | null>(null)
const [messageVersionIndices, setMessageVersionIndices] = useState<Record<string, number>>({})
const [editingMessage, setEditingMessage] = useState<{...} | null>(null)
```

**Message Structure:**
```typescript
type ChatMessage = {
  key: string                     // Unique message identifier
  from: "user" | "assistant"      // Message sender
  versions: MessageVersion[]      // Multiple versions for regeneration
  sources?: Source[]              // Citations/references
  reasoning?: Reasoning           // Thinking process
  tools?: Tool[]                  // MCP tool executions
}

type MessageVersion = {
  id: string                      // Version identifier
  content: string                 // Message content
  createdAt?: number              // Timestamp
  modelUsed?: string              // Model used for this version
}
```

---

#### 2. Drive State (React Context)
**Location:** `src/contexts/drive-context.tsx`

**Context Provider:**
```typescript
const DriveProvider: React.FC<{ children: React.ReactNode }>
```

**State Variables:**
```typescript
const [files, setFiles] = useState<DriveFile[]>(mockFiles)
const [folders, setFolders] = useState<Folder[]>(mockFolders)
const [currentFolder, setCurrentFolder] = useState<string | null>(null)
const [selectedFiles, setSelectedFiles] = useState<string[]>([])
const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
const [sortBy, setSortBy] = useState<SortOption>("name")
const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc")
const [searchQuery, setSearchQuery] = useState("")
const [filterType, setFilterType] = useState<FileType | "all">("all")
const [filterSize, setFilterSize] = useState<{ min: number; max: number } | null>(null)
const [filterDate, setFilterDate] = useState<{ start: Date; end: Date } | null>(null)
const [storageQuota, setStorageQuota] = useState<StorageQuota>(mockStorageQuota)
const [recentFiles, setRecentFiles] = useState<DriveFile[]>([])
const [starredFiles, setStarredFiles] = useState<string[]>([])
```

**Context Methods (30+ functions):**
```typescript
// File operations
uploadFile: (file: DriveFile) => void
downloadFile: (fileId: string) => void
deleteFile: (fileId: string) => void
renameFile: (fileId: string, newName: string) => void
moveFile: (fileId: string, folderId: string) => void
starFile: (fileId: string) => void
shareFile: (fileId: string, settings: ShareSettings) => void

// Folder operations
createFolder: (name: string, parentId?: string) => void
deleteFolder: (folderId: string) => void
navigateToFolder: (folderId: string | null) => void

// Selection
selectFile: (fileId: string) => void
selectMultiple: (fileIds: string[]) => void
clearSelection: () => void

// View & Filter
setViewMode: (mode: "grid" | "list") => void
setSortBy: (option: SortOption) => void
toggleSortOrder: () => void
setSearchQuery: (query: string) => void
setFilterType: (type: FileType | "all") => void

// Computed values
filteredFiles: DriveFile[]
filteredFolders: Folder[]
currentFolderData: Folder | null
breadcrumbs: { id: string; name: string }[]
```

---

#### 3. Projects State (React Context)
**Location:** `src/contexts/projects-context.tsx`

**Context Provider:**
```typescript
const ProjectsProvider: React.FC<{ children: React.ReactNode }>
```

**State Variables:**
```typescript
const [projects, setProjects] = useState<Project[]>(mockProjects)
const [currentView, setCurrentView] = useState<ProjectView>("dashboard")
const [selectedProject, setSelectedProject] = useState<string | null>(null)
const [teamMembers, setTeamMembers] = useState<TeamMember[]>(mockTeamMembers)
const [tasks, setTasks] = useState<Task[]>(mockTasks)
const [filterStatus, setFilterStatus] = useState<ProjectStatus | "all">("all")
const [filterPriority, setFilterPriority] = useState<Priority | "all">("all")
const [searchQuery, setSearchQuery] = useState("")
const [sortBy, setSortBy] = useState<"name" | "deadline" | "progress">("name")
```

**Context Methods (30+ functions):**
```typescript
// Project operations
createProject: (project: Project) => void
updateProject: (id: string, updates: Partial<Project>) => void
deleteProject: (id: string) => void
archiveProject: (id: string) => void
favoriteProject: (id: string) => void

// Task operations
createTask: (task: Task) => void
updateTask: (id: string, updates: Partial<Task>) => void
deleteTask: (id: string) => void
assignTask: (taskId: string, userId: string) => void
moveTask: (taskId: string, status: TaskStatus) => void

// Team operations
addTeamMember: (member: TeamMember) => void
removeTeamMember: (memberId: string) => void
updateMemberRole: (memberId: string, role: string) => void

// View & Navigation
setCurrentView: (view: ProjectView) => void
selectProject: (projectId: string | null) => void
setFilterStatus: (status: ProjectStatus | "all") => void

// Computed values
filteredProjects: Project[]
activeProjects: Project[]
archivedProjects: Project[]
favoriteProjects: Project[]
currentProjectData: Project | null
projectTasks: Task[]
```

---

### Data Flow Diagram

```
User Action (UI Event)
    ↓
Component Event Handler
    ↓
├─ Chat: Local State Update
│  ├─ setMessages()
│  ├─ setStatus()
│  └─ streamResponse()
│
├─ Drive: Context Method Call
│  ├─ uploadFile()
│  ├─ deleteFile()
│  └─ DriveContext.Provider
│
└─ Projects: Context Method Call
   ├─ createProject()
   ├─ updateTask()
   └─ ProjectsContext.Provider
    ↓
State Update (useState/Context)
    ↓
React Re-render
    ↓
UI Update (Visual Feedback)
    ↓
[Optional] Side Effects
    ├─ Toast Notification
    ├─ Animation
    └─ Auto-scroll
```

---

## 📚 Mock Data Structure

### Chat Mock Data
**Location:** `src/lib/mock-data.ts`

```typescript
// Initial welcome messages
export const initialMessages: ChatMessage[] = [
  {
    key: "welcome-1",
    from: "assistant",
    versions: [{
      id: "welcome-1-v1",
      content: "Hello! I'm STHASI, your AI assistant. How can I help you today?"
    }]
  }
]

// Random responses for demo
export const mockResponses: string[] = [
  "That's a great question! Let me explain...",
  "I understand what you're asking. Here's what I think...",
  // ... 10+ more responses
]

// Mock sources/citations
export const mockSources: Source[] = [
  { href: "https://example.com/article", title: "Example Article" },
  { href: "https://research.org/paper", title: "Research Paper" }
]

// Mock reasoning/thinking
export const mockReasoning: Reasoning = {
  content: "Let me think about this step by step...",
  duration: 2500
}

// Mock tool executions
export const mockTools: Tool[] = [
  {
    name: "web_search",
    description: "Search the web for information",
    status: "completed",
    parameters: { query: "example search" },
    result: "Found 10 results"
  }
]
```

---

### Drive Mock Data
**Location:** `src/lib/mock-drive-data.ts`

```typescript
// 12 Sample files across different types
export const mockFiles: DriveFile[] = [
  {
    id: "1",
    name: "Presentation.pdf",
    type: "pdf",
    size: 2547483,
    createdAt: new Date("2024-11-01"),
    modifiedAt: new Date("2024-11-08"),
    owner: "Syed Tahir Hussan",
    folderId: "folder-1",
    starred: false,
    tags: ["work", "important"],
    thumbnail: "https://...",
    shareSettings: {
      isPublic: false,
      sharedWith: [
        { userId: "user-1", permission: "view", addedAt: new Date() },
        { userId: "user-2", permission: "edit", addedAt: new Date() }
      ]
    }
  },
  // ... 11 more files
]

// 6 Sample folders
export const mockFolders: Folder[] = [
  {
    id: "folder-1",
    name: "Documents",
    parentId: null,
    createdAt: new Date("2024-01-01"),
    modifiedAt: new Date("2024-11-08"),
    fileCount: 8,
    size: 15000000,
    color: "blue"
  },
  // ... 5 more folders
]

// Storage quota
export const mockStorageQuota: StorageQuota = {
  used: 85899345920,      // ~80 GB
  total: 107374182400,    // 100 GB
  fileTypeBreakdown: {
    images: 30000000000,  // 30 GB
    videos: 25000000000,  // 25 GB
    documents: 15000000000, // 15 GB
    audio: 10000000000,   // 10 GB
    other: 5899345920     // ~5.5 GB
  }
}

// Recent activity
export const mockActivity: Activity[] = [
  {
    id: "1",
    type: "upload",
    fileId: "1",
    fileName: "Presentation.pdf",
    userId: "user-1",
    userName: "Syed Tahir Hussan",
    timestamp: new Date(),
    details: "Uploaded new file"
  },
  // ... 9 more activities
]

// AI insights
export const mockAIInsights: AIInsight[] = [
  {
    id: "1",
    type: "duplicate",
    severity: "warning",
    message: "Found 3 duplicate files that could be cleaned up",
    actionable: true,
    files: ["file-1", "file-2", "file-3"]
  },
  // ... more insights
]
```

---

### Projects Mock Data
**Location:** `src/lib/mock-projects-data.ts`

```typescript
// 8 Team members
export const mockTeamMembers: TeamMember[] = [
  {
    id: "user-1",
    name: "Syed Tahir Hussan",
    email: "syed@sthasi.com",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Syed",
    role: "Project Manager",
    skills: ["Leadership", "Planning", "Communication"],
    availability: "full-time",
    hourlyRate: 75,
    assignedTasks: 8,
    completedTasks: 24
  },
  // ... 7 more members
]

// 5 Sample projects
export const mockProjects: Project[] = [
  {
    id: "proj-1",
    name: "E-commerce Platform Redesign",
    description: "Complete overhaul of our e-commerce platform...",
    status: "in-progress",
    priority: "high",
    startDate: new Date("2024-10-01"),
    endDate: new Date("2024-12-31"),
    progress: 65,
    budget: { allocated: 150000, spent: 87500 },
    teamMembers: ["user-1", "user-2", "user-3"],
    tasks: ["task-1", "task-2", "task-3"],
    milestones: ["mile-1", "mile-2"],
    tags: ["e-commerce", "frontend", "backend"],
    health: "on-track",
    visibility: "team",
    isFavorite: true,
    createdBy: "user-1",
    createdAt: new Date("2024-09-25"),
    updatedAt: new Date("2024-11-08")
  },
  // ... 4 more projects
]

// 12+ Sample tasks
export const mockTasks: Task[] = [
  {
    id: "task-1",
    projectId: "proj-1",
    title: "Design new product page layout",
    description: "Create mockups for the new product page...",
    status: "in-progress",
    priority: "high",
    assignee: "user-2",
    reporter: "user-1",
    dueDate: new Date("2024-11-15"),
    estimatedHours: 16,
    actualHours: 10,
    progress: 60,
    tags: ["design", "ui/ux"],
    subtasks: [],
    dependencies: [],
    attachments: ["file-1", "file-2"],
    comments: ["comment-1"],
    createdAt: new Date("2024-11-01"),
    updatedAt: new Date("2024-11-08")
  },
  // ... 11 more tasks
]

// 5 Milestones
export const mockMilestones: Milestone[] = [
  {
    id: "mile-1",
    projectId: "proj-1",
    name: "Design Phase Complete",
    description: "All design mockups approved",
    dueDate: new Date("2024-11-20"),
    status: "in-progress",
    progress: 75,
    dependencies: ["task-1", "task-2"]
  },
  // ... 4 more milestones
]

// AI insights for projects
export const mockProjectInsights: AIInsight[] = [
  {
    id: "insight-1",
    type: "risk",
    severity: "warning",
    message: "Project E-commerce Platform Redesign is at risk of missing deadline",
    confidence: 0.82,
    actionable: true,
    suggestedAction: "Consider adding 2 more developers to backend team"
  },
  // ... more insights
]

// 6 Project templates
export const mockProjectTemplates: ProjectTemplate[] = [
  {
    id: "template-1",
    name: "Website Redesign",
    description: "Complete website redesign project template",
    category: "marketing",
    defaultTasks: [...],
    defaultMilestones: [...],
    estimatedDuration: 90,
    suggestedTeamSize: 5
  },
  // ... 5 more templates
]
```

---

## 🎨 UI/UX Analysis

### Design System

#### Color Palette

**Dark Theme (Default):**
```css
Background Colors:
- slate-950   /* Primary background */
- slate-900   /* Secondary background */
- slate-800   /* Border color */

Text Colors:
- white       /* Primary text */
- slate-300   /* Secondary text */
- slate-400   /* Tertiary text */
- slate-500   /* Muted text */

Accent Colors (Gradients):
- primary: rose-600 to rose-700
- blue-400/500
- purple-400/500
- green-400/500
- orange-400/500
- yellow-400/500
- cyan-400/500
- pink-400/500
- teal-400/500
```

**Light Theme:**
```css
Background Colors:
- white       /* Primary background */
- slate-50    /* Secondary background */
- slate-100   /* Tertiary background */
- slate-200   /* Border color */

Text Colors:
- black       /* Primary text */
- slate-700   /* Secondary text */
- slate-600   /* Tertiary text */

Accent Colors:
- Same as dark theme but darker variants
```

#### Typography

```css
Font Families:
- sans: Geist (variable font)
- mono: Geist Mono (variable font)

Font Sizes:
- text-xs: 0.75rem (12px)
- text-sm: 0.875rem (14px)
- text-base: 1rem (16px)
- text-lg: 1.125rem (18px)
- text-xl: 1.25rem (20px)
- text-2xl: 1.5rem (24px)
- text-3xl: 1.875rem (30px)

Font Weights:
- font-normal: 400
- font-medium: 500
- font-semibold: 600
- font-bold: 700
```

#### Spacing System

```css
Padding/Margin Scale:
- 0.5: 0.125rem (2px)
- 1: 0.25rem (4px)
- 1.5: 0.375rem (6px)
- 2: 0.5rem (8px)
- 2.5: 0.625rem (10px)
- 3: 0.75rem (12px)
- 4: 1rem (16px)
- 5: 1.25rem (20px)
- 6: 1.5rem (24px)
- 8: 2rem (32px)
- 10: 2.5rem (40px)
- 12: 3rem (48px)
```

#### Border Radius

```css
- rounded: 0.25rem (4px)
- rounded-md: 0.375rem (6px)
- rounded-lg: 0.5rem (8px)
- rounded-xl: 0.75rem (12px)
- rounded-2xl: 1rem (16px)
- rounded-full: 9999px
```

---

### Component Patterns

#### Button Variants

```typescript
// Primary button (gradient)
<Button className="bg-gradient-to-r from-primary to-primary/90">
  Action
</Button>

// Secondary button
<Button variant="secondary">
  Cancel
</Button>

// Ghost button
<Button variant="ghost">
  More
</Button>

// Destructive button
<Button variant="destructive">
  Delete
</Button>
```

#### Input Fields

```typescript
// Standard input
<Input
  placeholder="Search..."
  className="h-8 bg-secondary border-border"
/>

// Textarea with auto-resize
<textarea
  className="min-h-[60px] max-h-[200px] resize-none"
  rows={1}
/>
```

#### Dialog Pattern

```typescript
<Dialog open={isOpen} onOpenChange={setIsOpen}>
  <DialogTrigger asChild>
    <Button>Open Dialog</Button>
  </DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Dialog Title</DialogTitle>
      <DialogDescription>Dialog description</DialogDescription>
    </DialogHeader>
    {/* Content */}
    <DialogFooter>
      <Button onClick={handleSave}>Save</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
```

---

### Animation Patterns

#### Transitions

```css
/* Standard transition */
transition-all duration-200 ease-in-out

/* Hover effects */
hover:scale-110 transition-transform
hover:translate-x-1 transition-all
hover:bg-accent transition-colors

/* Focus states */
focus:ring-2 focus:ring-primary focus:ring-offset-2
```

#### Loading States

```typescript
// Spinner
<Loader2 className="w-4 h-4 animate-spin" />

// Pulse effect
<div className="animate-pulse bg-muted h-4 w-full rounded" />

// Progress bar
<Progress value={progress} className="h-2" />
```

#### Skeleton Loaders

```typescript
<div className="space-y-2">
  <div className="h-4 bg-muted animate-pulse rounded" />
  <div className="h-4 bg-muted animate-pulse rounded w-3/4" />
  <div className="h-4 bg-muted animate-pulse rounded w-1/2" />
</div>
```

---

### Responsive Design Breakpoints

```css
/* Tailwind default breakpoints */
sm: 640px   /* Small devices (phones) */
md: 768px   /* Medium devices (tablets) */
lg: 1024px  /* Large devices (laptops) */
xl: 1280px  /* Extra large devices (desktops) */
2xl: 1536px /* 2X large devices (large desktops) */

/* Common patterns */
/* Mobile first */
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

/* Hidden on mobile */
<div className="hidden md:block">

/* Sidebar responsive */
<div className="w-full md:w-64 lg:w-72">
```

---

### Accessibility (a11y)

#### ARIA Labels

```typescript
// Buttons
<button aria-label="Close sidebar" title="Close sidebar">
  <X className="w-4 h-4" />
</button>

// Icons without text
<Search aria-hidden="true" className="w-4 h-4" />
<span className="sr-only">Search</span>

// Dialog roles
<div role="dialog" aria-modal="true" aria-labelledby="dialog-title">
  <h2 id="dialog-title">Dialog Title</h2>
</div>
```

#### Keyboard Navigation

```typescript
// Tab index
<div tabIndex={0} onKeyDown={handleKeyDown}>

// Keyboard shortcuts
useEffect(() => {
  const handleKeyPress = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      closeDialog()
    }
    if (e.ctrlKey && e.key === 'k') {
      e.preventDefault()
      openSearch()
    }
  }
  window.addEventListener('keydown', handleKeyPress)
  return () => window.removeEventListener('keydown', handleKeyPress)
}, [])
```

---

## 🔄 Data Flow & State Management

### State Management Strategy

**Current Approach:** Combination of Local State and React Context

#### When to Use Local State (useState)

✅ **Use for:**
- UI-only state (modals open/closed, dropdowns, tooltips)
- Form inputs before submission
- Temporary selections
- Animation states
- Component-specific state that doesn't need to be shared

**Example:**
```typescript
const [isOpen, setIsOpen] = useState(false)
const [searchQuery, setSearchQuery] = useState("")
const [selectedTab, setSelectedTab] = useState("overview")
```

#### When to Use Context (React Context API)

✅ **Use for:**
- Global application state
- Data shared across multiple components
- State that needs to persist during navigation
- Complex state with multiple related pieces

**Current Contexts:**
1. `DriveContext` - All Drive-related state
2. `ProjectsContext` - All Projects-related state

**Example:**
```typescript
// Provider
<DriveProvider>
  <App />
</DriveProvider>

// Consumer
const { files, uploadFile, deleteFile } = useDrive()
```

---

### Prop Drilling vs Context

**Current Implementation:**

❌ **Avoid prop drilling:**
```typescript
// Bad: Passing props through 5 levels
<ComponentA files={files}>
  <ComponentB files={files}>
    <ComponentC files={files}>
      <ComponentD files={files}>
        <ComponentE files={files} />
```

✅ **Use Context instead:**
```typescript
// Good: Use Context
<DriveProvider>
  <ComponentA>
    <ComponentB>
      <ComponentC>
        <ComponentD>
          <ComponentE /> {/* Uses useDrive() hook */}
```

---

### Future State Management Options

For scaling beyond MVP:

1. **Zustand** (Recommended for medium projects)
   - Simpler than Redux
   - Less boilerplate than Context
   - Great DevTools
   - Excellent TypeScript support

2. **Redux Toolkit** (For large, complex projects)
   - Industry standard
   - Powerful middleware
   - Time-travel debugging
   - Extensive ecosystem

3. **Jotai/Recoil** (For atomic state management)
   - Fine-grained reactivity
   - Minimal re-renders
   - Great for performance

---

## 🔌 Backend Integration Points

### API Endpoints Needed

#### Authentication & Users
```typescript
POST   /api/auth/register          // User registration
POST   /api/auth/login             // User login
POST   /api/auth/logout            // User logout
GET    /api/auth/session           // Get current session
POST   /api/auth/refresh           // Refresh token
GET    /api/users/profile          // Get user profile
PATCH  /api/users/profile          // Update user profile
```

#### AI Chat
```typescript
POST   /api/chat/message           // Send message
POST   /api/chat/stream            // Streaming endpoint (SSE)
GET    /api/chat/history           // Get chat history
POST   /api/chat/branch            // Create conversation branch
PATCH  /api/chat/message/:id       // Edit message
DELETE /api/chat/message/:id       // Delete message
POST   /api/chat/regenerate        // Regenerate response
POST   /api/chat/export            // Export conversation

// File upload for chat
POST   /api/chat/upload            // Upload file attachment

// Web search integration
POST   /api/tools/search           // Web search
POST   /api/tools/image-gen        // Image generation
```

#### Drive
```typescript
// Files
GET    /api/drive/files            // List files
POST   /api/drive/files            // Upload file
GET    /api/drive/files/:id        // Get file details
PATCH  /api/drive/files/:id        // Update file metadata
DELETE /api/drive/files/:id        // Delete file
POST   /api/drive/files/:id/copy   // Copy file
POST   /api/drive/files/:id/move   // Move file
GET    /api/drive/files/:id/download // Download file

// Folders
GET    /api/drive/folders          // List folders
POST   /api/drive/folders          // Create folder
GET    /api/drive/folders/:id      // Get folder details
PATCH  /api/drive/folders/:id      // Update folder
DELETE /api/drive/folders/:id      // Delete folder

// Sharing
POST   /api/drive/share            // Share file/folder
GET    /api/drive/shared           // Get shared items
PATCH  /api/drive/share/:id        // Update sharing settings
DELETE /api/drive/share/:id        // Revoke sharing

// Search
GET    /api/drive/search           // Search files/folders

// Storage
GET    /api/drive/storage          // Get storage quota

// Analytics
GET    /api/drive/analytics        // Get drive analytics
GET    /api/drive/activity         // Get activity log
```

#### Projects
```typescript
// Projects
GET    /api/projects               // List projects
POST   /api/projects               // Create project
GET    /api/projects/:id           // Get project details
PATCH  /api/projects/:id           // Update project
DELETE /api/projects/:id           // Delete project
POST   /api/projects/:id/archive   // Archive project
POST   /api/projects/:id/favorite  // Favorite project

// Tasks
GET    /api/projects/:id/tasks     // List tasks
POST   /api/projects/:id/tasks     // Create task
GET    /api/tasks/:id              // Get task details
PATCH  /api/tasks/:id              // Update task
DELETE /api/tasks/:id              // Delete task
POST   /api/tasks/:id/assign       // Assign task
POST   /api/tasks/:id/comment      // Add comment

// Team
GET    /api/projects/:id/team      // Get team members
POST   /api/projects/:id/team      // Add team member
DELETE /api/projects/:id/team/:userId // Remove member
PATCH  /api/projects/:id/team/:userId // Update member role

// Milestones
GET    /api/projects/:id/milestones // List milestones
POST   /api/projects/:id/milestones // Create milestone
PATCH  /api/milestones/:id         // Update milestone
DELETE /api/milestones/:id         // Delete milestone

// Analytics
GET    /api/projects/:id/analytics // Get project analytics
GET    /api/projects/dashboard     // Get dashboard data

// AI Features
POST   /api/projects/ai/insights   // Get AI insights
POST   /api/projects/ai/suggest    // Get AI suggestions
POST   /api/projects/ai/optimize   // AI optimization
```

---

### WebSocket Events (Real-time Features)

```typescript
// Drive real-time events
socket.on('file:uploaded', (data) => { ... })
socket.on('file:modified', (data) => { ... })
socket.on('file:deleted', (data) => { ... })
socket.on('folder:created', (data) => { ... })
socket.on('user:online', (data) => { ... })
socket.on('cursor:move', (data) => { ... })

// Projects real-time events
socket.on('project:updated', (data) => { ... })
socket.on('task:created', (data) => { ... })
socket.on('task:moved', (data) => { ... })
socket.on('comment:added', (data) => { ... })
socket.on('member:joined', (data) => { ... })
```

---

### Data Validation Schemas (Zod)

```typescript
import { z } from 'zod'

// Chat message validation
const messageSchema = z.object({
  content: z.string().min(1).max(10000),
  model: z.enum(['gemini-2.5-flash', 'gpt-4o', 'claude-3.5-sonnet']),
  attachments: z.array(z.string()).optional(),
  webSearch: z.boolean().optional()
})

// File upload validation
const fileUploadSchema = z.object({
  file: z.instanceof(File),
  folderId: z.string().optional(),
  tags: z.array(z.string()).optional()
})

// Project creation validation
const projectSchema = z.object({
  name: z.string().min(3).max(100),
  description: z.string().max(1000).optional(),
  startDate: z.date(),
  endDate: z.date(),
  priority: z.enum(['low', 'medium', 'high', 'urgent']),
  budget: z.number().positive().optional(),
  teamMembers: z.array(z.string()).min(1)
})
```

---

### Error Handling Pattern

```typescript
// API wrapper with error handling
async function apiCall<T>(
  endpoint: string,
  options?: RequestInit
): Promise<{ data: T | null; error: string | null }> {
  try {
    const response = await fetch(endpoint, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers
      }
    })

    if (!response.ok) {
      const error = await response.json()
      return { data: null, error: error.message || 'An error occurred' }
    }

    const data = await response.json()
    return { data, error: null }
  } catch (error) {
    return {
      data: null,
      error: error instanceof Error ? error.message : 'Network error'
    }
  }
}

// Usage in component
const handleUpload = async (file: File) => {
  const formData = new FormData()
  formData.append('file', file)

  const { data, error } = await apiCall<DriveFile>('/api/drive/files', {
    method: 'POST',
    body: formData
  })

  if (error) {
    toast.error(error)
    return
  }

  if (data) {
    toast.success('File uploaded successfully')
    // Update local state
    uploadFile(data)
  }
}
```

---

## 📝 Missing Features & Todo List

### Priority 1: Critical for MVP (Next 2-4 Weeks)

#### Backend Integration (0% → 80%)
- [ ] Set up Next.js API routes
- [ ] Implement authentication (NextAuth.js)
- [ ] Connect to database (PostgreSQL/MongoDB)
- [ ] Create REST API endpoints
- [ ] Implement file storage (AWS S3/Cloudflare R2)
- [ ] Set up AI API integration (OpenAI, Anthropic)
- [ ] Implement streaming responses (SSE)
- [ ] Add error handling and validation

#### AI Chat Enhancements (95% → 100%)
- [ ] Real AI API integration
- [ ] File upload implementation
- [ ] Web search integration (Tavily API)
- [ ] Voice input recording & transcription
- [ ] Image generation integration
- [ ] Chat history persistence
- [ ] Export conversation functionality

#### Projects Core Features (24% → 60%)
- [ ] Complete task subtasks UI
- [ ] Implement task dependencies visualization
- [ ] Add time tracking functionality
- [ ] Create Gantt chart view
- [ ] Build calendar view
- [ ] Implement timeline view
- [ ] Add file upload for projects
- [ ] Create milestone management UI
- [ ] Build comment threads system

---

### Priority 2: Growth Features (Month 2-3)

#### Projects Advanced (60% → 85%)
- [ ] Implement real-time collaboration
- [ ] Add @mentions in comments
- [ ] Create notification center
- [ ] Build budget dashboard
- [ ] Add expense tracking
- [ ] Implement burndown charts
- [ ] Create custom report builder
- [ ] Add team performance analytics

#### Drive Enhancements (100% → 110%)
- [ ] Implement drag-and-drop file movement
- [ ] Add right-click context menus
- [ ] Create duplicate detection on upload
- [ ] Implement virtual scrolling for 1000+ files
- [ ] Add file versioning
- [ ] Create trash/recycle bin
- [ ] Implement file annotations
- [ ] Add side-by-side comparison

#### Mobile Optimization (0% → 70%)
- [ ] Create mobile-responsive layouts
- [ ] Implement touch gestures
- [ ] Add mobile navigation
- [ ] Create mobile file upload
- [ ] Implement mobile preview
- [ ] Add mobile project views
- [ ] Create mobile task management

---

### Priority 3: Scale Features (Month 4-6)

#### AI-Powered Features
- [ ] Smart project planning
- [ ] Risk prediction algorithms
- [ ] Resource optimization
- [ ] Automated task breakdown
- [ ] Intelligent scheduling
- [ ] Sentiment analysis
- [ ] AI co-pilot chat
- [ ] Meeting summarization

#### Integrations
- [ ] GitHub/GitLab integration
- [ ] Slack/Teams webhooks
- [ ] Google Calendar sync
- [ ] Zoom/Meet integration
- [ ] Jira import/export
- [ ] Asana integration
- [ ] Trello import
- [ ] Email integration

#### Enterprise Features
- [ ] Single sign-on (SSO)
- [ ] Role-based access control (RBAC)
- [ ] Audit logs
- [ ] Compliance reporting
- [ ] White-label branding
- [ ] Custom domains
- [ ] API rate limiting
- [ ] Advanced permissions

---

### Priority 4: Polish & Optimization

#### Performance
- [ ] Implement code splitting
- [ ] Add lazy loading
- [ ] Optimize bundle size
- [ ] Add service workers (PWA)
- [ ] Implement caching strategies
- [ ] Add image optimization
- [ ] Optimize database queries
- [ ] Add CDN for static assets

#### Testing
- [ ] Unit tests (Jest)
- [ ] Integration tests
- [ ] E2E tests (Playwright/Cypress)
- [ ] Performance testing
- [ ] Accessibility testing
- [ ] Security testing
- [ ] Load testing
- [ ] Cross-browser testing

#### Documentation
- [ ] API documentation
- [ ] Component Storybook
- [ ] User guides
- [ ] Video tutorials
- [ ] Developer onboarding
- [ ] Deployment guide
- [ ] Architecture documentation
- [ ] Best practices guide

---

## 🚀 Development Guidelines

### Code Style & Conventions

#### TypeScript Best Practices

```typescript
// ✅ Always use explicit types
function uploadFile(file: File): Promise<DriveFile> { ... }

// ✅ Use interfaces for objects
interface User {
  id: string
  name: string
  email: string
}

// ✅ Use type for unions/intersections
type Status = 'pending' | 'completed' | 'error'

// ❌ Avoid 'any'
const data: any = ... // Bad

// ✅ Use 'unknown' or proper typing
const data: unknown = ... // Good
```

#### Component Structure

```typescript
'use client' // Only if needed

import React from 'react'
import { ComponentProps } from '@/types'

// Types/Interfaces at top
interface MyComponentProps {
  title: string
  onAction: () => void
  children?: React.ReactNode
}

// Component definition
export function MyComponent({ title, onAction, children }: MyComponentProps) {
  // Hooks at top
  const [state, setState] = useState<string>('')

  // Event handlers
  const handleClick = () => {
    onAction()
  }

  // Early returns
  if (!title) return null

  // Main JSX
  return (
    <div className="...">
      <h1>{title}</h1>
      {children}
      <button onClick={handleClick}>Action</button>
    </div>
  )
}
```

#### File Naming Conventions

```
Components: kebab-case
- file-grid.tsx
- project-dashboard.tsx
- task-card.tsx

Types: kebab-case
- drive.ts
- projects.ts
- chat.ts

Utils: kebab-case
- drive-utils.ts
- format-date.ts

Hooks: camelCase with 'use' prefix
- useDrive.ts
- useDriveShortcuts.ts
```

---

### Git Workflow

#### Branch Naming

```bash
feature/ai-chat-streaming       # New feature
fix/drive-upload-error          # Bug fix
refactor/projects-context       # Refactoring
docs/api-documentation          # Documentation
test/drive-components           # Tests
chore/dependency-update         # Maintenance
```

#### Commit Messages

```bash
# Format: type(scope): description

feat(chat): add message streaming animation
fix(drive): resolve file upload error
refactor(projects): optimize task filtering
docs(readme): update installation instructions
test(drive): add file-grid component tests
chore(deps): update tailwindcss to 4.1.9

# Use semantic commit types:
# feat, fix, docs, style, refactor, test, chore, perf
```

---

### Testing Strategy

#### Unit Tests (Jest + React Testing Library)

```typescript
// Example: file-grid.test.tsx
import { render, screen } from '@testing-library/react'
import { FileGrid } from '@/components/drive/file-grid'

describe('FileGrid', () => {
  it('renders file cards correctly', () => {
    const files = mockFiles.slice(0, 3)
    render(<FileGrid files={files} />)

    expect(screen.getByText('File 1.pdf')).toBeInTheDocument()
    expect(screen.getByText('File 2.jpg')).toBeInTheDocument()
  })

  it('handles file selection', () => {
    const handleSelect = jest.fn()
    render(<FileGrid files={mockFiles} onSelect={handleSelect} />)

    fireEvent.click(screen.getByText('File 1.pdf'))
    expect(handleSelect).toHaveBeenCalledWith('file-1')
  })
})
```

#### Integration Tests

```typescript
// Example: drive-upload.integration.test.tsx
describe('Drive Upload Flow', () => {
  it('uploads file and displays in grid', async () => {
    render(
      <DriveProvider>
        <FileUpload />
        <FileGrid />
      </DriveProvider>
    )

    const file = new File(['content'], 'test.pdf', { type: 'application/pdf' })
    const input = screen.getByLabelText('Upload file')

    await userEvent.upload(input, file)

    expect(await screen.findByText('test.pdf')).toBeInTheDocument()
  })
})
```

#### E2E Tests (Playwright)

```typescript
// Example: chat.e2e.test.ts
import { test, expect } from '@playwright/test'

test('send message and receive response', async ({ page }) => {
  await page.goto('http://localhost:3000')

  // Type message
  await page.fill('textarea[placeholder="Message..."]', 'Hello AI')

  // Click send
  await page.click('button[aria-label="Send message"]')

  // Wait for response
  await expect(page.locator('.message-assistant')).toBeVisible()

  // Verify response content
  const response = await page.locator('.message-assistant').textContent()
  expect(response).toBeTruthy()
})
```

---

### Performance Optimization

#### React Optimization

```typescript
// ✅ Use React.memo for expensive components
export const FileCard = React.memo(({ file }: FileCardProps) => {
  // Component logic
})

// ✅ Use useMemo for expensive calculations
const filteredFiles = useMemo(() => {
  return files.filter(file =>
    file.name.toLowerCase().includes(searchQuery.toLowerCase())
  )
}, [files, searchQuery])

// ✅ Use useCallback for functions passed as props
const handleFileSelect = useCallback((fileId: string) => {
  selectFile(fileId)
}, [selectFile])

// ✅ Lazy load large components
const DriveAnalytics = lazy(() => import('@/components/drive/drive-analytics'))
```

#### Bundle Optimization

```javascript
// next.config.js
module.exports = {
  experimental: {
    optimizePackageImports: [
      '@radix-ui/react-dialog',
      'lucide-react'
    ]
  },

  // Analyze bundle size
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name(module) {
              const packageName = module.context.match(
                /[\\/]node_modules[\\/](.*?)([\\/]|$)/
              )[1]
              return `npm.${packageName.replace('@', '')}`
            }
          }
        }
      }
    }
    return config
  }
}
```

---

### Deployment Checklist

#### Pre-Deployment

- [ ] All tests passing
- [ ] No console errors/warnings
- [ ] Bundle size optimized
- [ ] Environment variables configured
- [ ] Database migrations ready
- [ ] API endpoints tested
- [ ] Error handling implemented
- [ ] Loading states added
- [ ] Accessibility checked
- [ ] Mobile responsiveness verified

#### Vercel Deployment

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy to preview
vercel

# Deploy to production
vercel --prod

# Set environment variables
vercel env add DATABASE_URL
vercel env add OPENAI_API_KEY
```

#### Environment Variables

```env
# .env.local (example)
DATABASE_URL=postgresql://...
NEXTAUTH_SECRET=...
NEXTAUTH_URL=http://localhost:3000

# AI APIs
OPENAI_API_KEY=sk-...
ANTHROPIC_API_KEY=sk-...
GOOGLE_AI_API_KEY=...

# File Storage
AWS_ACCESS_KEY_ID=...
AWS_SECRET_ACCESS_KEY=...
AWS_S3_BUCKET=...

# Search
TAVILY_API_KEY=...

# Analytics
NEXT_PUBLIC_VERCEL_ANALYTICS_ID=...
```

---

## 📚 Additional Resources

### Documentation Links

- [Next.js 16 Docs](https://nextjs.org/docs)
- [React 19 Docs](https://react.dev)
- [Tailwind CSS v4](https://tailwindcss.com)
- [shadcn/ui](https://ui.shadcn.com)
- [Radix UI](https://www.radix-ui.com)
- [Vercel AI SDK](https://sdk.vercel.ai)
- [Lucide Icons](https://lucide.dev)

### Learning Resources

- [Next.js Learn](https://nextjs.org/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [React TypeScript Cheatsheet](https://react-typescript-cheatsheet.netlify.app)
- [Tailwind CSS Playground](https://play.tailwindcss.com)

---

## 🎯 Quick Start for New Developers

### 1. Setup Development Environment

```bash
# Clone repository
git clone <repo-url>
cd STHASI

# Install dependencies
npm install --legacy-peer-deps

# Start development server
npm run dev

# Open browser
open http://localhost:3000
```

### 2. Understand Project Structure

1. Read this `claude.md` file completely
2. Explore `src/app/page.tsx` (main entry point)
3. Check `src/components/sidebar.tsx` (navigation)
4. Review Context providers in `src/contexts/`
5. Examine mock data in `src/lib/`

### 3. Make Your First Change

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes
# - Edit files
# - Test locally
# - Commit changes

git add .
git commit -m "feat(scope): description"
git push origin feature/my-feature

# Create pull request
```

### 4. Testing Your Changes

```bash
# Run type checking
npm run build

# Run linter
npm run lint

# Test in browser
# - Try dark/light theme
# - Test all three views (chat, drive, projects)
# - Check mobile responsiveness
# - Verify no console errors
```

---

## 🔮 Future Vision

### Year 1 Goals
- ✅ Complete MVP with all three features
- ✅ Launch public beta
- ✅ Onboard 1000 users
- ✅ Implement real-time collaboration
- ✅ Add mobile apps (iOS, Android)

### Year 2 Goals
- 🎯 AI-powered automation
- 🎯 Enterprise features (SSO, RBAC)
- 🎯 Third-party integrations (10+)
- 🎯 API for developers
- 🎯 White-label solution

### Year 3 Goals
- 🚀 AI co-pilot assistant
- 🚀 Advanced analytics and insights
- 🚀 Multi-workspace support
- 🚀 Marketplace for extensions
- 🚀 Global CDN and edge deployment

---

## 📞 Support & Contact

### For Questions
- Create GitHub issue
- Join Discord server
- Email: support@sthasi.com

### Contributing
- Read CONTRIBUTING.md
- Follow code style guide
- Submit pull requests
- Review others' PRs

---

**Last Updated:** November 13, 2025
**Document Version:** 2.2
**Project Status:** Development (MVP Phase - 82% Complete)
**Maintained by:** STHASI Development Team

---

## 📝 Recent Changes (November 13, 2025)

### Phase 2 Implementation - Advanced Features & Real-time Collaboration ✅ NEW

**Completed Features:**
- ✅ **WebSocket Client Infrastructure**: Complete real-time collaboration foundation with event handlers for project updates, task changes, comments, and presence tracking
- ✅ **Presence Indicators**: Live user presence display showing who's viewing projects/tasks with avatars and online status
- ✅ **Advanced Analytics Charts**:
  - ✅ Burndown Chart: Sprint progress visualization with ideal vs actual burndown, velocity tracking, and risk indicators
  - ✅ Velocity Chart: Team velocity tracking across sprints with trend lines, commitment accuracy, and performance insights
- ✅ **Notification Center**: Comprehensive notification system with real-time toast notifications, filtering, grouping by date, and mark as read functionality
- ✅ **Global Keyboard Shortcuts**: Complete keyboard navigation system with 17+ shortcuts for navigation, creation, and task management
- ✅ **Keyboard Shortcuts Dialog**: Searchable help dialog showing all available shortcuts grouped by category
- ✅ **Mobile Responsive Enhancements**: Optimized kanban board and projects grid for mobile viewports with touch-friendly layouts
- ✅ **UI Components**: Added Kbd component for displaying keyboard shortcuts

**Metrics:**
- Projects Feature: 75% → 82% (+7%)
- Overall MVP: 75% → 82% (+7%)
- Backend Integration: 0% → 5% (+5% - WebSocket infrastructure)
- Mobile Optimization: 0% → 40% (+40%)
- New Components: 8
- New Hooks: 1 (use-keyboard-shortcuts)
- New Utilities: 1 (websocket-client)
- Build Status: ✅ Passing

**Files Created:**
- `src/lib/websocket-client.ts` - WebSocket client with reconnection and heartbeat
- `src/components/projects/presence-indicator.tsx` - Real-time presence UI
- `src/components/projects/burndown-chart.tsx` - Sprint burndown visualization
- `src/components/projects/velocity-chart.tsx` - Team velocity analytics
- `src/components/notification-center.tsx` - Notification management UI
- `src/hooks/use-keyboard-shortcuts.ts` - Keyboard shortcut management hook
- `src/components/projects/keyboard-shortcuts-dialog.tsx` - Help dialog
- `src/components/ui/kbd.tsx` - Keyboard key display component
- `src/components/projects/phase2-demo.tsx` - Integration demo/example

**Files Enhanced:**
- `src/components/projects/kanban-board.tsx` - Mobile responsive improvements
- `src/components/projects/projects-grid.tsx` - Mobile responsive improvements

**New Capabilities:**
1. **Real-time Collaboration**:
   - WebSocket event system (16 event types)
   - Automatic reconnection with exponential backoff
   - Heartbeat mechanism for connection health
   - Presence tracking for active users
   
2. **Advanced Analytics**:
   - Sprint burndown with ideal/actual comparison
   - Risk detection and projections
   - Team velocity trends and insights
   - Commitment accuracy tracking
   
3. **Enhanced UX**:
   - Global keyboard shortcuts (Ctrl+N, Ctrl+K, etc.)
   - Notification center with filtering and grouping
   - Mobile-optimized layouts
   - Searchable keyboard shortcuts help

**Technical Improvements:**
- TypeScript types for WebSocket events
- Responsive breakpoints throughout (sm, md, lg, xl)
- Touch-friendly mobile layouts
- Accessibility improvements (ARIA labels, keyboard navigation)

### Phase 1 Implementation - Projects Feature Enhancement ✅

**Completed Features:**
- ✅ **Subtasks Management**: Full CRUD with nested UI, progress rollup, expand/collapse
- ✅ **Time Tracking Integration**: Widget embedded in task dialog, badges on cards, overbudget warnings
- ✅ **Comment System**: Complete threading, reactions, @mentions, edit/delete functionality
- ✅ **Enhanced Context**: 15+ new methods for subtasks, comments, expenses, files, dependencies
- ✅ **File Management**: Full CRUD operations with taskId support in ProjectDocument
- ✅ **Expense Tracking**: Complete workflow with approval, automatic budget updates
- ✅ **TypeScript Fixes**: Resolved folder-tree.tsx and virtualized-file-grid.tsx errors

**Metrics:**
- Projects Feature: 60% → 75% (+15%)
- Overall MVP: 70% → 75% (+5%)
- New Components: 1 (comment-system.tsx)
- New Context Methods: 15+
- Build Status: ✅ Passing

**Files Modified:**
- `src/contexts/projects-context.tsx` - Added 15+ methods, 2 state arrays
- `src/components/projects/task-detail-dialog.tsx` - Subtasks UI, TimeTracking, Comments
- `src/components/projects/comment-system.tsx` - New wrapper component
- `src/types/projects.ts` - Extended ProjectDocument with taskId
- `src/components/drive/folder-tree.tsx` - Fixed null vs undefined
- `src/components/drive/virtualized-file-grid.tsx` - Fixed import

---

*This document serves as the single source of truth for the STHASI project. All developers, designers, and stakeholders should refer to this document for complete project information.*
