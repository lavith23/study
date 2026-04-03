# Firebase Setup Guide for Study Portal

## Step 1: Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"**
3. Enter project name (e.g., "study-portal")
4. Accept the terms and click **"Create project"**
5. Wait for project to be created

## Step 2: Create a Web App

1. In Firebase Console, click the **Web** icon (</> symbol)
2. Register app - enter a name (e.g., "study-portal-web")
3. Click **"Register app"**
4. Copy the Firebase config object:

```javascript
{
  "apiKey": "YOUR_API_KEY",
  "authDomain": "YOUR_PROJECT.firebaseapp.com",
  "projectId": "YOUR_PROJECT_ID",
  "storageBucket": "YOUR_PROJECT.appspot.com",
  "messagingSenderId": "YOUR_MESSAGING_SENDER_ID",
  "appId": "YOUR_APP_ID"
}
```

## Step 3: Update .env.local

Replace the placeholder values in `.env.local` with your Firebase credentials:

```
NEXT_PUBLIC_FIREBASE_API_KEY=YOUR_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=YOUR_PROJECT.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=YOUR_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=YOUR_PROJECT.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=YOUR_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID=YOUR_APP_ID
```

## Step 4: Enable Authentication

1. In Firebase Console, go to **Authentication** (left sidebar)
2. Click **"Get started"**
3. In "Sign-in method" tab, enable **Email/Password**
4. Toggle it on and click **"Save"**

## Step 5: Create Firestore Database

1. Go to **Firestore Database** (left sidebar)
2. Click **"Create database"**
3. Choose **"Start in production mode"**
4. Select your region (closest to your users)
5. Click **"Create"**

## Step 6: Set Up Firestore Collections

After Firestore is created, you need to set up the following collections:

### Create Collections in Firestore Console:

Click the **"Start collection"** button and create these collections (they auto-create on first data write):

1. **`users`** - User profiles
   - Fields: `full_name`, `username`, `avatar_url`, `email`, `created_at`

2. **`work_items`** - Study work saved by users
   - Fields: `user_id`, `username`, `title`, `content`, `type`, `subject`, `rating`, `created_at`, `updated_at`

3. **`friend_requests`** - Friend request management
   - Fields: `from_user_id`, `to_user_id`, `status`, `created_at`

4. **`friends`** - Confirmed friend relationships
   - Fields: `user_id_1`, `user_id_2`, `created_at`

### Firestore Security Rules

Go to **Firestore Database** → **Rules** tab and replace with these security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // User profiles - readable by all, writable by self
    match /users/{userId} {
      allow read: if true;
      allow create, update: if request.auth.uid == userId;
      allow delete: if request.auth.uid == userId;
    }
    
    // Work items - readable by owner, writable by owner
    match /work_items/{document=**} {
      allow read, write: if request.auth.uid == resource.data.user_id;
      allow create: if request.auth.uid == request.resource.data.user_id;
    }
    
    // Friend requests - readable and writable by involved parties
    match /friend_requests/{document=**} {
      allow read: if request.auth.uid == resource.data.from_user_id || 
                     request.auth.uid == resource.data.to_user_id;
      allow create: if request.auth.uid == request.resource.data.from_user_id;
      allow update: if request.auth.uid == resource.data.to_user_id;
      allow delete: if request.auth.uid == resource.data.from_user_id || 
                       request.auth.uid == resource.data.to_user_id;
    }
    
    // Friends - readable by both users
    match /friends/{document=**} {
      allow read: if request.auth.uid == resource.data.user_id_1 || 
                     request.auth.uid == resource.data.user_id_2;
      allow create: if request.auth.uid == request.resource.data.user_id_1;
      allow delete: if request.auth.uid == resource.data.user_id_1 || 
                       request.auth.uid == resource.data.user_id_2;
    }
  }
}
```

## Step 7: Update Rules and Publish

1. Paste the security rules above
2. Click **"Publish"**

## Step 8: Test the App

1. Run the dev server: `npx next dev --port 3000`
2. Go to http://localhost:3000
3. Create a test account
4. Check Firebase Console → Authentication to see the new user
5. Check Firestore → Collections → users to see your profile created

## Testing the Features

### Authentication
- Sign up with email/password
- User should appear in Firebase Console → Authentication
- User profile should be created in Firestore

### Work Storage
- Go to 📚 Work tab
- Add new work item and click Save
- Check Firestore → work_items collection to verify it's saved

### Friends System
- Open 2 browser tabs (or incognito windows)
- Tab 1: Sign up as alice@test.com
- Tab 2: Sign up as bob@test.com
- Tab 1: Go to Friends sidebar, enter bob@test.com, click send request
- Tab 2: Accept the request
- Verify friends appear in both sidebars

## Troubleshooting

### "Firebase config is incomplete"
- Make sure all values in `.env.local` are filled
- Restart dev server: `npm run dev`

### "Firestore: Invalid request"
- Check that Firestore database is created and rules are published
- Verify user is authenticated before writing

### "User not found" when adding friends
- Check that the email exists in Firebase Authentication
- Make sure user profile was created in Firestore users collection

### Need help?
- Firebase Docs: https://firebase.google.com/docs
- Firestore Guide: https://firebase.google.com/docs/firestore
- Authentication: https://firebase.google.com/docs/auth
