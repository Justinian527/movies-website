# Classic Movies Design System

## Product Context
A classic movie browsing website showcasing iconic films. Users can browse movies, search by title/director/genre, and view detailed information.

## Cinematic Style (Adapted)

### Colors
- Background: #050505 (deep space dark)
- Card Surface: #111111
- Text Primary: #FFFFFF
- Text Secondary: #999999
- Accent Gradient: linear-gradient(to right, #06B6D4, #EC4899) (cyan to pink)
- Accent Solid: #6366F1 (indigo)
- Rating Star: #FBBF24 (amber)
- Border: rgba(255, 255, 255, 0.05-0.1)

### Typography
- Primary font: Geist Sans (Inter-like)
- Hero Headings: size 3rem, weight 700, tracking-tight
- Section Headers: size 1.5rem, weight 600
- Movie Title: size 0.875rem, weight 600
- Body: size 0.875rem, weight 400, color #a1a1aa
- Small: size 0.75rem, weight 400

### Effects
- Card hover: scale(1.02), border color lightens
- Backdrop Blur: 12px for header
- Glassmorphism borders: 1px solid rgba(255,255,255,0.05)
- Poster hover: scale(1.05) with 500ms transition
- Image loading: subtle zoom animation

### Layout
- Max width: 72rem (1152px)
- Grid: responsive 1-4 columns
- Card aspect ratio: 2:3 for posters
- Spacing: 1.5rem (6) between cards
- Page padding: 3rem (12) top/bottom, 1.5rem (6) sides

### Components
- Movie Card: rounded-xl border, poster + title + year + rating
- Search Input: rounded-xl, icon prefix, focus glow
- Detail Page: two-column grid (poster | info)
- Header: sticky, backdrop-blur, border-bottom
- Badge: rounded-full for rating, pills for genre tags

### Interactions
- Link hover: color transition to indigo-400
- Button/scale: 1.02 on hover
- Focus ring: indigo-500/50
