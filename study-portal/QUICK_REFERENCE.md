# 🎯 Quick Reference - Study Portal

## Installation (3 Steps)

```bash
# 1. Install dependencies
npm install

# 2. Create .env.local with Supabase credentials
NEXT_PUBLIC_SUPABASE_URL=your_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key

# 3. Start dev server
npm run dev
```

## Supabase Setup (SQL - Run in Supabase Editor)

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

## Component Quick Guide

| Component | Purpose | Type |
|-----------|---------|------|
| `page.tsx` | Home page, fetches notes | Server |
| `StudyDashboard` | Main container, state mgmt | Client |
| `AddNoteForm` | Create note form | Client |
| `NoteCard` | Display single note | Client |
| `NoteGrid` | Grid layout with animation | Client |
| `DeleteNoteButton` | Delete with confirmation | Client |
| `SearchAndFilter` | Search bar + filter tabs | Client |

## File Types Summary

- **7 Components** (6 Client, 1 Container)
- **1 Type Definition** (Note interface)
- **2 Supabase Clients** (Browser & Server)
- **1 Server Action** (getNotes fetch)

## Key APIs Used

- `@supabase/supabase-js` - Database
- `framer-motion` - Animations
- `@heroicons/react` - Icons
- `tailwindcss` - Styling

## Features Checklist

- ✅ Add notes with title/subject/content
- ✅ Display in responsive grid
- ✅ Search by title (real-time)
- ✅ Filter by subject (tabs)
- ✅ Delete with confirmation
- ✅ Smooth animations
- ✅ TypeScript types
- ✅ Server + Client components
- ✅ Mobile responsive
- ✅ Error handling

## Environment Variables

```
NEXT_PUBLIC_SUPABASE_URL     → Your Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY → Your public anon key
```

## Available Scripts

```bash
npm run dev          # Start dev server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
```

## Styling Reference

**Colors**:
- Background: `bg-slate-50`
- Cards: `bg-white`
- Primary: `indigo-600`
- Physics: `blue-100`
- Maths: `purple-100`
- Coding: `green-100`

**Responsive**:
- Mobile: 1 column
- Tablet: 2 columns (`md:`)
- Desktop: 3 columns (`lg:`)

## Database Schema

```typescript
interface Note {
  id: string                    // UUID
  title: string                // Note title
  subject: Subject              // Physics|Maths|Coding|Other
  content: string              // Full note content
  created_at: string           // ISO timestamp
}
```

## Common Tasks

### Change Subjects
Edit `src/types/note.ts` → Update `Subject` type

### Change Colors
Edit `src/components/NoteCard.tsx` → Update `subjectColors` object

### Add Authentication
1. Enable Auth in Supabase
2. Install `@supabase/auth-helpers-nextjs`
3. Wrap app with SessionProvider

### Deploy
```bash
# Vercel (easiest)
git push origin main  # Auto-deploys

# Build for any hosting
npm run build
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Table not found | Run CREATE TABLE in Supabase SQL Editor |
| Notes not showing | Check RLS policies in Supabase |
| Form errors | Verify .env.local has correct credentials |
| Port 3000 in use | `npm run dev -- -p 3001` |

## External Resources

- [Supabase Docs](https://supabase.com/docs)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://www.framer.com/motion)

---

**Start**: `npm run dev` → Open http://localhost:3000