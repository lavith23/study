# Study Portal - Complete Setup Guide

## Quick Start (5 minutes)

### Step 1: Clone/Open the Project
```bash
cd study-portal
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Configure Supabase

#### 3a. Create Supabase Project
1. Go to [https://supabase.com](https://supabase.com)
2. Sign up or log in
3. Click "New Project"
4. Fill in project details and create

#### 3b. Create Database Table
1. In Supabase dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy and paste this SQL:

```sql
CREATE TABLE notes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  subject TEXT NOT NULL CHECK (subject IN ('Physics', 'Maths', 'Coding', 'Other')),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index for faster queries
CREATE INDEX idx_notes_created_at ON notes(created_at DESC);

-- Optional: Enable RLS (Row Level Security) - set to OFF for development
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

-- If RLS is enabled, create policies to allow all operations
CREATE POLICY "Allow all operations" ON notes FOR ALL USING (true) WITH CHECK (true);
```

4. Click **Run**

#### 3c. Get Credentials
1. Go to **Project Settings → API**
2. Copy **Project URL** (looks like `https://xxxxx.supabase.co`)
3. Copy **anon public** key
4. Save these values

### Step 4: Configure Environment Variables
1. Open `.env.local` in the project root
2. Replace the values:

```
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
```

### Step 5: Start Development Server
```bash
npm run dev
```

Visit `http://localhost:3000` - Your app is ready! 🎉

---

## Architecture Overview

### Component Hierarchy

```
page.tsx (Server Component)
  └── StudyDashboard (Client Component)
      ├── AddNoteForm (Client Component - Form)
      ├── SearchAndFilter (Client Component - Controls)
      └── NoteGrid (Motion Component)
          └── NoteCard (Motion Component)
              └── DeleteNoteButton (Client Component)
```

### Data Flow

1. **Initial Load**: `page.tsx` → Server fetches notes → Passed to `StudyDashboard`
2. **Add Note**: User fills form → Client sends to Supabase → Refresh notes
3. **Delete Note**: User clicks trash → Confirmation → Delete from Supabase → Refresh
4. **Search/Filter**: State updates → NoteGrid re-renders with filtered results

### File Purposes

| File | Purpose | Type |
|------|---------|------|
| `page.tsx` | Entry point, fetches initial data | Server |
| `StudyDashboard.tsx` | Main container, manages state | Client |
| `AddNoteForm.tsx` | Create note form | Client |
| `NoteCard.tsx` | Individual note display | Client |
| `NoteGrid.tsx` | Grid layout with animations | Client |
| `DeleteNoteButton.tsx` | Delete with confirmation | Client |
| `SearchAndFilter.tsx` | Search and filter controls | Client |
| `client.ts` | Supabase browser client | Browser |
| `server.ts` | Supabase server client | Server |
| `actions.ts` | Server functions | Server |

---

## Features Explained

### 1. Add Note Form
- **Title input**: Any text, required
- **Subject dropdown**: Physics, Maths, Coding, Other
- **Content textarea**: Full note content, required
- **Validation**: All fields required before submission
- **Error handling**: Shows error messages if something goes wrong

### 2. Note Cards
Each card displays:
- **Title**: Truncated to 2 lines
- **Subject badge**: Color-coded by subject
- **Content preview**: First 3 lines
- **Date**: Formatted as "Mar 15, 2024"
- **Delete button**: Trash icon, hover to delete

### 3. Search Functionality
- **Real-time search**: Filters as you type
- **Case-insensitive**: "physics" matches "Physics"
- **Title-based**: Searches only in note titles

### 4. Filter Tabs
- **All**: Shows all notes
- **Physics**: Only physics notes
- **Maths**: Only maths notes
- **Coding**: Only coding notes
- **Other**: Only other notes
- **Active styling**: Blue tab shows current selection

### 5. Animations (Framer Motion)
- **Card hover**: Scale up slightly + move up
- **Grid appear**: Stagger animation when loading
- **Button hover**: Button scales and changes color
- **Tab press**: Click animation feedback

---

## Styling Breakdown

### Colors
- **Background**: `bg-slate-50` (soft gray)
- **Cards**: `bg-white` (clean white)
- **Primary**: `indigo-600` (modern blue)
- **Badges**:
  - Physics: Blue (`bg-blue-100`)
  - Maths: Purple (`bg-purple-100`)
  - Coding: Green (`bg-green-100`)
  - Other: Gray (`bg-slate-100`)

### Responsive Design
- **Mobile**: 1 column
- **Tablet**: 2 columns (`md:grid-cols-2`)
- **Desktop**: 3 columns (`lg:grid-cols-3`)

### Components
- **Cards**: Rounded corners, subtle shadows, border
- **Buttons**: Rounded, indigo color, hover effects
- **Inputs**: Border focus state with ring effect
- **Badges**: Pill-shaped, color-coded

---

## Deployment Guide

### Deploy to Vercel (Easiest)

1. **Push to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/study-portal.git
git push -u origin main
```

2. **Connect to Vercel**
- Go to [vercel.com](https://vercel.com)
- Click "Import Project"
- Select your GitHub repository
- Add environment variables (NEXT_PUBLIC_SUPABASE_URL and KEY)
- Click Deploy

3. **Done!** Your app is live

### Deploy to Other Platforms

**Netlify**:
- Connect GitHub repository
- Build command: `npm run build`
- Publish directory: `.next`
- Add environment variables

**AWS Amplify**:
- Connect GitHub
- Select Next.js preset
- Add environment variables
- Deploy

---

## Troubleshooting

### Problem: "Cannot GET /"
**Cause**: Port 3000 already in use
**Solution**:
```bash
npm run dev -- -p 3001
```

### Problem: "Table 'notes' does not exist"
**Cause**: Forgot to create table in Supabase
**Solution**:
1. Go to Supabase SQL Editor
2. Run the CREATE TABLE query (see Setup Step 3b)

### Problem: Notes not showing/appearing
**Cause**: RLS policies blocking access
**Solution**:
1. In Supabase, go to **Authentication → Policies**
2. Check if RLS is enabled
3. Either disable RLS for development or add "Allow all" policy

### Problem: Form submission fails silently
**Cause**: Check environment variables
**Solution**:
1. Verify `.env.local` has correct values
2. Check if the credentials are for the correct project
3. Restart dev server after changing `.env.local`

### Problem: Delete button not working
**Cause**: RLS policies or incorrect ID
**Solution**:
1. Verify the note ID is passed correctly
2. Check Supabase RLS policies allow DELETE
3. Check browser console for error messages

---

## Advanced Customization

### Add More Subjects
Edit `src/types/note.ts`:
```typescript
type Subject = 'Physics' | 'Maths' | 'Coding' | 'CS' | 'Biology'
```

Then update in `AddNoteForm.tsx` and `NoteCard.tsx` with color mapping.

### Change Colors
Edit `src/components/NoteCard.tsx`:
```typescript
const subjectColors: Record<string, string> = {
  Physics: 'bg-red-100 text-red-800',  // Changed from blue
  // ...
}
```

### Add More Grace Animations
Edit `src/components/NoteGrid.tsx` to customize `containerVariants` and `itemVariants`.

### Add Authentication
1. Enable Authentication in Supabase
2. Install `@supabase/auth-helpers-nextjs`
3. Wrap app with `SessionContextProvider`
4. Add login/logout UI

---

## Performance Tips

1. **Image Optimization**: Use Next.js `<Image>` component
2. **Code Splitting**: Components are already code-split
3. **Caching**: Server components cache by default
4. **Database**: Add indexes for faster queries (already done in SQL)

---

## Security Considerations

1. **Anon Key**: Safe to expose in browser (read-only by default)
2. **RLS Policies**: Configure in Supabase for production
3. **Environment Variables**: Never commit `.env.local`
4. **Input Validation**: Forms validate client and server side

---

## Next Steps

1. ✅ Complete setup with Supabase
2. 📝 Add some test notes
3. 🎨 Customize colors and styling
4. 🚀 Deploy to Vercel
5. 🔧 Add authentication (optional)
6. 📱 Test on mobile devices

