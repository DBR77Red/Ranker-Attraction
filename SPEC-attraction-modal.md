# Attraction Detail Expansion - Specification

## Overview
When a user clicks on an attraction card in the Attractions page, the card expands in place to reveal the complete attraction information below it.

## Current State
- Cards show: name, location, truncated description (2 lines), visitor count, ELO score, rank
- Full description and larger image are not accessible

## Required Features

### Expandable Card Behavior
- **Trigger**: Click on any attraction card
- **Expansion**: Card grows downward to reveal full details below it, keeping user on the same page
- **URL sync**: Hash updates to `#attraction/{id}` for shareability
- **Content to display**:
  - Full-size image at the top of expanded area
  - Attraction name (large heading)
  - Full description text (not truncated)
  - Location
  - Visitor count
  - ELO score
  - Global rank
- **Collapse**: Click the expanded card again, or click another card (only one expanded at a time)
- **Back navigation**: Browser back button closes the expanded view

### UI/UX Guidelines
- Maintain glassmorphism style consistent with the app theme
- Smooth expand/collapse animation (height transition)
- Expanded content pushed down the grid naturally
- Only one card expanded at a time
- Responsive: works on mobile and desktop

## Technical Implementation Notes
- Use framer-motion for smooth height animations
- Add `expandedId` state to Attractions.tsx
- Use `useEffect` to sync URL hash with expanded state
- Handle browser back/forward navigation

## Acceptance Criteria
1. Clicking any attraction card expands it to show full details
2. Full description is visible (not truncated)
3. Image is displayed at larger size in expanded area
4. URL hash updates for shareability
5. Only one card expanded at a time
6. Animation is smooth
7. Browser back button closes expanded view