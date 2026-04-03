# Dynamic Study Management Portal

A modern, feature-rich study management application built with Next.js, Tailwind CSS, and Supabase.

## Features

✨ **Add Note Form** - Create notes with title, subject, and content
📊 **Study Dashboard** - Stylish grid layout displaying all notes
🗑️ **Delete Functionality** - Remove notes with a single click
🔍 **Search & Filter** - Search by title and filter by subject
🎨 **Modern UI/UX** - Clean aesthetic with hover animations
⚡ **Real-time Updates** - Instant note creation and deletion

## Tech Stack

- **Frontend**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS
- **Database**: Supabase
- **Animations**: Framer Motion
- **Icons**: Heroicons
- **Language**: TypeScript

## Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── AddNoteForm.tsx       # Form to create new notes
│   ├── DeleteNoteButton.tsx  # Delete button with animation
│   ├── NoteCard.tsx          # Individual note card
│   ├── NoteGrid.tsx          # Grid layout for notes
│   ├── SearchAndFilter.tsx   # Search and subject filter
│   └── StudyDashboard.tsx    # Main dashboard component
├── types/
│   └── note.ts               # TypeScript types
└── utils/
    ├── actions.ts            # Server actions
    └── supabase/
        ├── client.ts         # Supabase client (browser)
        └── server.ts         # Supabase client (server)
```

## Setup Instructions

### 1. Prerequisites

- Node.js 16 or higher
- npm or yarn

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Supabase

1. Go to [Supabase](https://supabase.com/)
2. Create a new project
3. In the SQL Editor, create the `notes` table:

```sql
CREATE TABLE notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  subject TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
```

4. Copy your Supabase URL and Anon Key
5. Update `.env.local`:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see your app.

## Component Overview

### AddNoteForm
Client component for creating new notes. Includes:
- Title input
- Subject dropdown (Physics, Maths, Coding, Other)
- Content textarea
- Form validation and error handling

### NoteCard
Displays individual note with:
- Title and subject badge
- Content preview (truncated)
- Creation date
- Delete button

### SearchAndFilter
Provides:
- Title search bar
- Subject filter tabs
- Active state styling

### StudyDashboard
Main container component that:
- Fetches initial notes server-side
- Manages search and filter state
- Handles note refresh after operations

## TypeScript Types

```typescript
interface Note {
  id: string
  title: string
  subject: string
  content: string
  created_at: string
}

type Subject = 'Physics' | 'Maths' | 'Coding' | 'Other'
```

## Styling Features

- **Color Palette**: Slate grays with Indigo accents
- **Cards**: White background with soft shadows
- **Badges**: Subject-specific colors
  - Physics: Blue
  - Maths: Purple
  - Coding: Green
  - Other: Gray
- **Animations**: Framer Motion hover and tap effects
- **Responsive**: Mobile-first design

## Data Architecture

The `notes` table has the following schema:
- `id`: UUID (primary key)
- `title`: Text
- `subject`: Text (Physics, Maths, Coding, Other)
- `content`: Text
- `created_at`: Timestamp (auto-generated)
- `updated_at`: Timestamp (auto-generated)

## Key Implementation Details

### Server-Side Data Fetching
The app uses Next.js Server Components to fetch initial notes:
- No waterfall requests
- Secure server-side database access
- Optimized initial page load

### Client-Side Interactions
Interactive features use Client Components:
- Add Note Form (`use client`)
- Delete Button with confirmation
- Real-time search and filtering
- Framer Motion animations

### Supabase Integration
- Browser client for client-side operations
- Server client for secure data fetching
- Automatic cookie-based session management

## Deployment

### Deploy to Vercel (Recommended)

```bash
git push
# Automatically deployed on Vercel
```

### Manual Deployment

1. Build the app:
```bash
npm run build
```

2. Deploy to your hosting platform (Netlify, Railway, etc.)

## Troubleshooting

**Issue**: "Table does not exist"
- Solution: Ensure you've created the `notes` table in Supabase

**Issue**: "Cannot read property 'insert' undefined"
- Solution: Check your Supabase URL and anon key in `.env.local`

**Issue**: Notes not showing up
- Solution: Verify the notes table has proper Row Level Security (RLS) policies or disable RLS for development

## Future Enhancements

- User authentication
- Note sharing capabilities
- Export notes to PDF
- Dark mode toggle
- Categories/folders
- Rich text editor
- Tags system
- Note bookmarks
