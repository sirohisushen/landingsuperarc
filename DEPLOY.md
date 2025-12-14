# Deploy Guide

## Local Development

```bash
npm install
cp .env.example .env
# Edit .env with Firebase credentials
npm start
```

## Vercel (Recommended)

```bash
npm i -g vercel
vercel
# Add env vars when prompted
vercel --prod
```

Or use Vercel dashboard:
1. Push to GitHub
2. Import on vercel.com
3. Add environment variables
4. Deploy

## Environment Variables

Required for both local and production:

```
REACT_APP_FIREBASE_API_KEY=your_key
REACT_APP_FIREBASE_AUTH_DOMAIN=project.firebaseapp.com
REACT_APP_FIREBASE_PROJECT_ID=project-id
REACT_APP_FIREBASE_STORAGE_BUCKET=project.appspot.com
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=123456789
REACT_APP_FIREBASE_APP_ID=1:123:web:abc
```

Done!
