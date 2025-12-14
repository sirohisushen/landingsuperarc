# SuperArc Landing Page

React-wrapped landing page for easy Vercel deployment with environment variables.

## Quick Start

```bash
npm install
cp .env.example .env
# Add your Firebase credentials to .env
npm start
```

## Deploy to Vercel

```bash
vercel
# Add environment variables in dashboard
vercel --prod
```

## Structure

```
├── public/
│   ├── assets/
│   │   ├── styles.css
│   │   └── script.js
│   ├── content.html
│   └── index.html
├── src/
│   ├── App.js        (React wrapper)
│   ├── firebase.js   (Firebase config with env)
│   └── index.js
├── .env.example
├── package.json
└── vercel.json
```

## Environment Variables

Add to `.env` locally or Vercel dashboard:

```
REACT_APP_FIREBASE_API_KEY
REACT_APP_FIREBASE_AUTH_DOMAIN
REACT_APP_FIREBASE_PROJECT_ID
REACT_APP_FIREBASE_STORAGE_BUCKET
REACT_APP_FIREBASE_MESSAGING_SENDER_ID
REACT_APP_FIREBASE_APP_ID
```

Get these from [Firebase Console](https://console.firebase.google.com/)

---

Made with ⚡ by SuperArc
