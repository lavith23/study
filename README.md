# Student Hub

A multi-page Node.js student website with login, friends, live chat, voice call, and collaborative board.

## Run locally

1. `cd c:\Users\DELL\Desktop\study`
2. `npm install`
3. `npm start`
4. Open `http://localhost:3000`

## Publish your app so friends can join

### Option 1: Deploy on Render

1. Create a free account at https://render.com
2. Create a new Web Service and connect your GitHub repository
3. Set build command: `npm install`
4. Set start command: `npm start`
5. Deploy

Render will assign a public URL that your friends can open.

### Option 2: Deploy on Railway

1. Create a free account at https://railway.app
2. Create a new project and deploy from GitHub
3. Railway detects Node.js automatically
4. Use `npm start` as the start command if needed

### Option 3: Publish quickly from your PC

If you want to share the app immediately without full hosting, use a tunnel service:

- `npx localtunnel --port 3000`
- or install and run `ngrok http 3000`

This gives you a temporary public URL that friends can open.

## Notes

- The app already uses `process.env.PORT`, so hosting platforms can assign the correct port.
- Use the `Procfile` if you deploy to platforms like Heroku or Render.
- Make sure your repository includes `package.json`, `app.js`, `views/`, and `public/`.

## Example login accounts

- alice / alice123
- bob / bob123
- charlie / charlie123
