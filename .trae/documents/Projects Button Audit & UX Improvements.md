## Scope & Goals
- Audit the “Projects” button and related UI to document current behavior, UX quality, accessibility, responsiveness, and performance
- Deliver a prioritized set of improvements with clear technical requirements, test coverage, and measurable success criteria

## Key Findings (Summary)
- Navigation toggles via local `viewMode` state; no `next/link` routing
- Button styling matches Tailwind pattern (`bg-secondary` / `hover:bg-accent`, `group-hover` icon/text)
- Good baseline focus styling; missing explicit ARIA states for toggle/active
- Projects area uses a context-heavy architecture with memoized selectors; views are not lazy-loaded
- Responsive grids present; consistent design via shadcn/ui; no test framework present in repo

## Proposed Improvements
### Accessibility
- Add `aria-pressed` to the “Projects” toggle for active state
- Add `aria-label` and `aria-current="page"` (or `data-state`) on active item
- Ensure keyboard navigation covers all quick-access items; add key handlers (Enter/Space)

### Navigation & Information Architecture
- Keep local `viewMode` but standardize active-state semantics across Quick Access items
- Persist selected view in Projects (e.g., `selectedView` to localStorage) for user continuity

### Visual Design & Micro-Interactions
- Unify hover/active/toggle colors with design tokens; ensure contrast ≥ 4.5:1
- Adjust icon/text micro-interactions (duration/easing; reduce scale for motion sensitivity)
- Add tooltips to quick-access buttons for clarity

### Responsiveness
- Validate tap targets (≥ 44px touch height) and spacing on mobile
- Ensure sidebar grid and Projects views maintain readable density on small screens

### Performance
- Lazy-load Projects views (`grid`, `list`, `board`, `details`) via dynamic import
- Memoize heavy child components (`React.memo`); split context to reduce re-renders
- Virtualize large tables/grids; defer non-critical effects; add web-vitals instrumentation

## Implementation Steps
1) Sidebar a11y & semantics
- Update `Sidebar` nav items to expose `aria-pressed` and unified active styles
- Add keyboard handlers and tooltips; keep `aria-hidden` for icons

2) Projects view loading & memoization
- Dynamically import `ProjectsGrid`, `ProjectsList`, `KanbanBoard`, `ProjectDetails`
- Wrap list/grid rows/cards with `React.memo`; split provider concerns if needed

3) Responsiveness & density
- Enforce min hit-area sizes; adjust Tailwind classes for mobile density

4) Instrumentation & testing
- Add web-vitals reporting and profiling hooks
- Introduce `Vitest` + Testing Library for unit; `Playwright` for E2E

## Success Criteria
- Accessibility: Keyboard operable; screen reader announces active state; Lighthouse a11y ≥ 95
- Performance: Projects view TTI ≤ 2.0s on mid-tier device; INP ≤ 200ms; CLS ≤ 0.1
- UX: Clear active/toggle feedback; consistent hover/active styles; task flows validated by E2E tests

## Testing Requirements
- Unit: Sidebar toggle logic, a11y attributes; Projects context selectors
- Integration: View switching and selection; dynamic import boundaries
- E2E: Keyboard navigation across quick-access; Projects grid/list interactions; details opening

## Deliverables
- Audit report (current state, issues, solutions, implementation plan)
- Interactive prototypes (Sidebar states; Projects view transitions)
- Style guide updates (tokens for hover/active/contrast; spacing)
- Performance checklist and baseline measurements with web-vitals