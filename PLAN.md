# WondersRank - Project Plan

## Project Overview
WondersRank is a ranking application for world-famous tourist attractions where users vote on which attraction is more "breathtaking" in head-to-head matchups. The app uses the ELO rating system to determine global rankings.

## Current Features

### Pages
1. **Vote** (`/`) - Main voting page with head-to-head matchups
2. **Leaderboard** (`/leaderboard`) - Ranked list of all attractions sorted by ELO
3. **Explore** (`/attractions`) - Grid view of all attractions with search
4. **Visual Playbook** (`/visualplaybook`) - Design documentation and showcase

### Technical Stack
- **Frontend**: React + TypeScript + Vite
- **Routing**: wouter
- **Styling**: Tailwind CSS with glassmorphism theme
- **Animations**: framer-motion
- **API**: Express.js + PostgreSQL
- **Data Fetching**: TanStack React Query

## Planned Features

### 1. Attraction Detail Expansion (SPEC-attraction-modal.md)
- Click on attraction cards to expand and show full details
- Full description, larger image, all metadata
- URL hash sync (`#attraction/{id}`) for shareability
- Smooth expand/collapse animation
- Browser back button support

### 2. Image Preloading (use-image-preloader.ts)
- Preload images for smoother user experience
- Cache attraction images on page load

## Development History

### 2025-04-09 - Attractions Page Implementation
- Created `Attractions.tsx` with grid layout and search
- Added `/attractions` route in `App.tsx`
- Added "Explore" link to navigation

### 2025-04-09 - Expansion Feature Attempted
- Created `SPEC-attraction-modal.md` specification
- Implemented expandable card modal in Attractions.tsx
- **Result**: CRASHED - the modal implementation had issues

### 2025-04-09 - Revert Operation
- **Model**: opencode/minimax-m2.5-free
- **Action**: Deleted the modal expansion code that was causing crashes
- **Files affected**: 
  - Attractions.tsx (reverted to simple grid without modal)
  - App.tsx, Navigation.tsx, Layout.tsx (restored original versions)
- **Files lost**: SPEC-attraction-modal.md, PLAN.md

### 2025-04-09 - Restoration
- **Model**: opencode/minimax-m2.5-free
- **Action**: Restored Attractions.tsx (simple grid version), added route and navigation
- **Files restored**: SPEC-attraction-modal.md
- **Files created**: This PLAN.md

## Next Steps
1. Fix the modal expansion implementation - the previous attempt crashed
2. Test thoroughly before deploying expansion features
3. Consider alternative approaches if modal proves problematic

## Notes
- The crash occurred when trying to implement the expandable card feature
- The simple grid version of Attractions page works correctly
- Future implementation should be more conservative with complex features